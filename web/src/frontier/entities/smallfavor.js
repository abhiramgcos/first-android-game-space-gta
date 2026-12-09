// Open Reach slice: the *Small Favor* scene in the Ashen Drift (docs/OPEN_REACH.md §1).
// A hollow ore drum spins about its own axis; Juno Pike's tug is tied to it by a cable that winds tighter every turn.
// Pure scene + physics. Story logic (who said what, flags, rewards) lives in game/openreach.js.
//
//   createSmallFavor(ctx, { position, axis, up })  -> SF
//   SF = { group, drum: { radius, half }, tension 0..1, freed, coupling (shootable), tug: { position },
//          update(dt), localOf(worldPos, out), angleBlocked(localPos) -> bool, slotOpenIn() -> seconds,
//          endPoint(sign, out), tractorPoint(out), setBeam(fromVec3 | null), release(), tugGoTo(vec3 | null, speed),
//          spawnLoose(pos, vel), loose: { position, active }, dispose() }
// Drum frame: local +X = drum axis. The spinner (shell ribs, baffle, coupling) rotates about local X.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const R = 26, HALF = 45, SLOT = 1.25;              // drum radius, half length, baffle slot width (rad)
const CABLE_PTS = 40;
const TAU = Math.PI * 2;

function colorize(geo, r, g, b) {
  const n = geo.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}
function tugGeometry() {
  // a stubby recovery tug, nose toward −Z: hull, cab, two engine pods, a winch boom at the stern
  const parts = [];
  const hull = new THREE.BoxGeometry(5, 3.2, 11); parts.push(colorize(hull, 0.85, 0.62, 0.2));
  const cab = new THREE.BoxGeometry(3.4, 2, 3.4); cab.translate(0, 2.5, -2.5); parts.push(colorize(cab, 0.9, 0.9, 0.86));
  const glass = new THREE.BoxGeometry(3, 1, 0.2); glass.translate(0, 2.7, -4.25); parts.push(colorize(glass, 0.3, 0.9, 1.4));
  for (const sx of [-1, 1]) {
    const pod = new THREE.CylinderGeometry(1.1, 1.3, 6, 8); pod.rotateX(Math.PI / 2); pod.translate(sx * 3.6, -0.4, 1.5); parts.push(colorize(pod, 0.35, 0.36, 0.4));
    const glow = new THREE.CircleGeometry(0.9, 8); glow.translate(sx * 3.6, -0.4, 4.55); parts.push(colorize(glow, 1.6, 1.1, 0.4));
  }
  const boom = new THREE.BoxGeometry(0.8, 0.8, 4); boom.translate(0, 1.6, 6.5); parts.push(colorize(boom, 0.3, 0.3, 0.32));
  const stripe = new THREE.BoxGeometry(5.1, 0.6, 11.1); stripe.translate(0, -0.6, 0); parts.push(colorize(stripe, 0.12, 0.12, 0.14));
  const g = mergeGeometries(parts.map(p => p.toNonIndexed()));
  g.computeVertexNormals();
  return g;
}
function drumGeometry() {
  // open-ended shell with heavy rings; the slit and baffle are separate meshes
  const parts = [];
  const shell = new THREE.CylinderGeometry(R, R, HALF * 2, 28, 1, true); shell.rotateZ(Math.PI / 2);
  parts.push(colorize(shell, 0.42, 0.36, 0.3));
  for (let i = -2; i <= 2; i++) {
    const ring = new THREE.TorusGeometry(R + 0.8, 1.4, 6, 28); ring.rotateY(Math.PI / 2); ring.translate(i * HALF / 2, 0, 0);
    parts.push(colorize(ring, 0.28, 0.24, 0.2));
  }
  // rust streaks: thin longitudinal bars
  for (let j = 0; j < 8; j++) {
    const a = j / 8 * TAU, bar = new THREE.BoxGeometry(HALF * 2 - 4, 0.6, 2.4);
    bar.translate(0, R + 0.4, 0); bar.rotateX(a);
    parts.push(colorize(bar, 0.55, 0.3, 0.16));
  }
  const g = mergeGeometries(parts.map(p => p.toNonIndexed()));
  g.computeVertexNormals();
  return g;
}
function baffleGeometry() {
  // the mid-drum bulkhead: a disc with one wedge-shaped slot (centred on angle 0 = local +Y)
  const g = new THREE.CircleGeometry(R - 0.5, 32, Math.PI / 2 + SLOT / 2, TAU - SLOT);
  g.rotateY(Math.PI / 2);
  return colorize(g, 0.3, 0.27, 0.24);
}

// a stand-alone tug (Juno's docking assist later in the game)
export function createTugMesh() {
  const m = new THREE.Mesh(tugGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0.35, flatShading: true }));
  m.name = 'smallFavorTug';
  return m;
}

export function createSmallFavor(ctx, opts) {
  const group = new THREE.Group();
  group.name = 'smallFavor';
  // frame: local X along the drum axis
  const axis = opts.axis.clone().normalize();
  const up = opts.up.clone().sub(axis.clone().multiplyScalar(opts.up.dot(axis))).normalize();
  const side = new THREE.Vector3().crossVectors(axis, up);
  group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(axis, up, side));
  group.position.copy(opts.position);
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.35, flatShading: true, side: THREE.DoubleSide });
  const spinner = new THREE.Group();
  group.add(spinner);
  const drumMesh = new THREE.Mesh(drumGeometry(), mat);
  spinner.add(drumMesh);
  const baffle = new THREE.Mesh(baffleGeometry(), mat);
  spinner.add(baffle);
  // the slot glows faintly so you can read it from outside the drum
  const slotGlow = new THREE.Mesh(
    new THREE.CircleGeometry(R - 0.5, 8, Math.PI / 2 - SLOT / 2, SLOT).rotateY(Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.15, 0.6, 0.35), transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
  spinner.add(slotGlow);
  // the release coupling: on the shell near the +X end
  const COUP = new THREE.Vector3(HALF * 0.55, R + 1.4, 0);
  const coupMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.6, 2.6) });
  const coupMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), coupMat);
  coupMesh.position.copy(COUP);
  spinner.add(coupMesh);

  const tugMesh = new THREE.Mesh(tugGeometry(), mat);
  group.add(tugMesh);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 6, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.4) }));
  beacon.position.set(0, 3.8, -2.5);
  tugMesh.add(beacon);

  // cable (tug → wrap around the drum → coupling) and the Kestrel's tractor beam: preallocated lines
  const cablePos = new Float32Array(CABLE_PTS * 3);
  const cableGeo = new THREE.BufferGeometry(); cableGeo.setAttribute('position', new THREE.BufferAttribute(cablePos, 3));
  const cable = new THREE.Line(cableGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(1.4, 1.1, 0.5) }));
  cable.frustumCulled = false;
  group.add(cable);
  const beamPos = new Float32Array(6);
  const beamGeo = new THREE.BufferGeometry(); beamGeo.setAttribute('position', new THREE.BufferAttribute(beamPos, 3));
  const beam = new THREE.Line(beamGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(0.6, 2.4, 3) }));
  beam.frustumCulled = false; beam.visible = false;
  ctx.scene.add(beam);

  // a coolant drum knocked out of the Kestrel's hold
  const looseMesh = new THREE.Mesh(colorize(new THREE.CylinderGeometry(1.1, 1.1, 2.4, 10), 0.3, 0.75, 1.0),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.4, emissive: new THREE.Color(0.05, 0.3, 0.5) }));
  looseMesh.visible = false;
  ctx.scene.add(looseMesh);

  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion();
  const tugLocal = new THREE.Vector3(HALF * 0.55, R + 95, 18);     // starts well clear of the drum
  const SF = {
    group,
    drum: { radius: R, half: HALF, slot: SLOT },
    angle: 0, omega: 0.34,           // rad/s
    wound: 0.6,                      // radians of cable wound round the drum
    tension: 0, freed: false, cut: false, frozen: false,     // frozen: the Guild is on its way, the winch is locked
    tug: { position: new THREE.Vector3() },
    coupling: {
      position: new THREE.Vector3(), radius: 2.4, alive: true, hp: 40,
      hit(dmg) { if (!this.alive) return; this.hp -= dmg; coupMat.color.setRGB(3.2, 2.2 - this.hp / 40 * 1.6, 2.6); if (this.hp <= 0) { this.alive = false; SF.onCouplingShot && SF.onCouplingShot(); } }
    },
    loose: { position: new THREE.Vector3(), velocity: new THREE.Vector3(), active: false },
    onCouplingShot: null,
    tugTarget: null, tugSpeed: 14,

    localOf(p, out) { return out.copy(p).applyMatrix4(inv); },
    toWorld(local, out) { return out.copy(local).applyMatrix4(group.matrixWorld); },
    // is the baffle solid at this local position (radial angle measured in the drum frame)?
    angleBlocked(lp) {
      const a = Math.atan2(lp.z, lp.y) - SF.angle;                 // angle relative to the slot centre
      const d = Math.atan2(Math.sin(a), Math.cos(a));
      return Math.abs(d) > SLOT / 2 - 0.08;
    },
    // seconds until the slot next lines up with the angle of `lp` (0 when it is open now)
    slotWait(lp) {
      const a = Math.atan2(lp.z, lp.y) - SF.angle;
      let d = Math.atan2(Math.sin(a), Math.cos(a));
      if (Math.abs(d) <= SLOT / 2 - 0.08) return 0;
      d = ((a % TAU) + TAU) % TAU;
      return d / Math.max(0.01, SF.omega);
    },
    endPoint(sign, out) { return SF.toWorld(_w.set(sign * (HALF + 14), 0, 0), out); },
    couplingWorld(out) { return coupMesh.getWorldPosition(out); },
    setBeam(from) {
      if (!from) { beam.visible = false; return; }
      beam.visible = true;
      SF.couplingWorld(_v);
      beamPos[0] = from.x; beamPos[1] = from.y; beamPos[2] = from.z;
      beamPos[3] = _v.x; beamPos[4] = _v.y; beamPos[5] = _v.z;
      beamGeo.attributes.position.needsUpdate = true;
    },
    release() { SF.freed = true; },
    tugGoTo(p, speed) { SF.tugTarget = p ? p.clone() : null; SF.tugSpeed = speed || 14; },
    spawnLoose(p, vel) { SF.loose.active = true; SF.loose.position.copy(p); SF.loose.velocity.copy(vel); looseMesh.visible = true; },
    takeLoose() { SF.loose.active = false; looseMesh.visible = false; },

    update(dt) {
      SF.angle += SF.omega * dt;
      spinner.rotation.x = SF.angle;
      spinner.updateMatrixWorld(true);
      // winding: while tied, the cable takes up and pulls the tug in
      if (!SF.freed && !SF.cut && !SF.frozen) {
        SF.wound += SF.omega * dt;
        SF.tension = Math.min(1, SF.tension + dt / 150);
        tugLocal.y = R + 95 - 62 * SF.tension;
        tugLocal.z = 18 - 10 * SF.tension;
      } else if (!SF.tugTarget) {
        tugLocal.y += dt * 3; tugLocal.z += dt * 2;              // drift clear
      }
      if (SF.tugTarget) {
        // fly (world space) toward a target
        SF.localOf(SF.tugTarget, _v);
        _w.subVectors(_v, tugLocal);
        const l = _w.length();
        if (l > 1) tugLocal.addScaledVector(_w, Math.min(1, SF.tugSpeed * dt / l));
      }
      tugMesh.position.copy(tugLocal);
      // the tug faces away from the drum, stern (winch) toward it
      _v.set(0, tugLocal.y, tugLocal.z).normalize();
      tugMesh.quaternion.setFromUnitVectors(_w.set(0, 0, -1), _v);
      SF.toWorld(tugLocal, SF.tug.position);
      SF.couplingWorld(SF.coupling.position);
      beacon.visible = (performance.now() % 900) < 450;
      // cable
      if (!SF.freed && !SF.cut) {
        cable.visible = true;
        _v.set(0, 1.6, 8.5).applyQuaternion(_q.copy(tugMesh.quaternion));        // the winch boom at the stern
        const ax = tugLocal.x + _v.x, ay = tugLocal.y + _v.y, az = tugLocal.z + _v.z;
        // tangent point on the drum circle (local YZ) seen from the tug, then wrap back to the coupling
        const rt = Math.hypot(ay, az), at = Math.atan2(az, ay);
        const tA = at + Math.acos(Math.min(1, R / Math.max(R + 0.01, rt)));
        // the coupling sits at local +Y on the spinner, i.e. at angle SF.angle; wrap from the tangent point to it,
        // plus one extra loop for every full turn already wound (drawn as a slow helix along the axis)
        const span = Math.min(SF.wound, 5 * TAU);
        const sweep = ((SF.angle - tA) % TAU + TAU) % TAU + Math.floor(span / TAU) * TAU;
        const helix = Math.min(14, span * 0.6);
        cablePos[0] = ax; cablePos[1] = ay; cablePos[2] = az;
        const n = CABLE_PTS - 1;
        for (let i = 1; i <= n; i++) {
          const f = (i - 1) / (n - 1), ang = tA + f * sweep, rr = R + 1.6 + 0.25 * f;
          cablePos[i * 3] = COUP.x - (1 - f) * helix; cablePos[i * 3 + 1] = Math.cos(ang) * rr; cablePos[i * 3 + 2] = Math.sin(ang) * rr;
        }
        cableGeo.attributes.position.needsUpdate = true;
      } else cable.visible = false;
      // loose drum
      if (SF.loose.active) {
        SF.loose.position.addScaledVector(SF.loose.velocity, dt);
        looseMesh.position.copy(SF.loose.position);
        looseMesh.rotation.x += dt * 1.3; looseMesh.rotation.z += dt * 0.7;
      }
    },
    dispose() {
      ctx.scene.remove(beam); ctx.scene.remove(looseMesh);
      if (group.parent) group.parent.remove(group);
      group.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      beamGeo.dispose(); looseMesh.geometry.dispose(); looseMesh.material.dispose();
      mat.dispose(); coupMat.dispose(); slotGlow.material.dispose(); cable.material.dispose(); beam.material.dispose();
    }
  };
  SF.update(0);
  return SF;
}
