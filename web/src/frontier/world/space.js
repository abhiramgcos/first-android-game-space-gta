// Frontier space sector world (World API, docs/ARCHITECTURE.md §7).
// Deep-space sky (baked nebula sphere + instanced star sprites + sun billboard, following the camera), star light,
// the enterable planet + moon (voyage/bodies.js painters), 2–3 tumbling asteroid fields (GPU spin, destructible small
// rocks), a station or cruiser-wreck landmark with a debris field, space dust, and the hidden jump gate.
import * as THREE from 'three/webgpu';
import { uniform, texture, vec2, vec3, float, uv, smoothstep, time, sin, abs, atan, exp, instancedBufferAttribute } from 'three/tsl';
import { fbm, sstep } from '../../shared.js';
import { createBodies } from '../../voyage/bodies.js';
import { mulberry32, hashString } from '../core/util.js';
import { InstancedPool } from '../core/pool.js';
import { ENVIRONMENTS } from './environments.js';
import { Model, rockGeometry, makeRockMaterial, makePropMaterial, createMotes, createColliderSet, sphereCollider,
  torusCollider, instantiateColliders, sphereVsCollider, rayVsCollider, buildStation, buildWreck, buildGate, addDebrisPiece } from './props.js';

const TAU = Math.PI * 2;
const PLANET_R = 700, PLANET_D = 1800, BOUNDS_R = 2500, GATE_R = 45;
const nowMs = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

// ---------- nebula masks (baked once per session; tinted + rotated per sector) ----------
// r = bright nebula (stronger in the galactic band), g = secondary clouds, b = dark dust lanes. UV layout = SphereGeometry.
let nebulaData = null;
const NEB_W = 192, NEB_H = 96;
const BAND_N = new THREE.Vector3(0.28, 0.92, -0.27).normalize();
function bakeNebulaData() {
  const data = new Uint8Array(NEB_W * NEB_H * 4);
  for (let j = 0; j < NEB_H; j++) {
    const phi = (j + 0.5) / NEB_H * Math.PI, sp = Math.sin(phi), y = -Math.cos(phi);
    for (let i = 0; i < NEB_W; i++) {
      const th = (i + 0.5) / NEB_W * TAU, x = -Math.cos(th) * sp, z = Math.sin(th) * sp;
      const bd = x * BAND_N.x + y * BAND_N.y + z * BAND_N.z, band = Math.exp(-bd * bd * 9);
      const a = fbm(x * 2.1 + 3.7, y * 2.1, z * 2.1, 4), b = fbm(x * 3.3 + 11, y * 3.3 + 7, z * 3.3, 3);
      const d = fbm(x * 5.5 - 4, y * 5.5, z * 5.5 + 9, 2);
      const k = (j * NEB_W + i) * 4;
      data[k] = Math.min(255, (sstep(0.44, 0.74, a) * (0.45 + 0.75 * band) + band * 0.12) * 255);
      data[k + 1] = sstep(0.5, 0.74, b) * 255;
      data[k + 2] = sstep(0.5, 0.68, d) * band * 255;
      data[k + 3] = 255;
    }
  }
  return data;
}
// 64² random values (bilinear + repeat = cheap tileable value noise) for planet close-up detail
let detailData = null;
function makeDetailTexture() {
  if (!detailData) {
    const R = mulberry32(0xde7a11), S = 64;
    detailData = new Uint8Array(S * S * 4);
    for (let i = 0; i < S * S; i++) { const v = (R() * 0.7 + R() * 0.3) * 255; detailData[i * 4] = v; detailData[i * 4 + 1] = R() * 255; detailData[i * 4 + 3] = 255; }
  }
  const t = new THREE.DataTexture(detailData, 64, 64, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.colorSpace = THREE.NoColorSpace; t.needsUpdate = true;
  return t;
}

const C255 = hex => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
const stopsOf = list => list ? list.map(([t, hex]) => [t, C255(hex)]) : undefined;

// scratch
const _n = new THREE.Vector3(), _n2 = new THREE.Vector3(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion(), _m4 = new THREE.Matrix4(), _c = new THREE.Color(), _Z = new THREE.Vector3(0, 0, 1);

// Campaign extras in `plan` (game/campaign.js; absent in Endless and the Arena, which then get the exact same layout as before):
//   env        a recoloured environment (world/environments.js envVariant) instead of the preset
//   key        unique texture-cache key for this planet's look
//   belt       true: an asteroid-belt sector — a long band of rock fields, no planet to land on, a distant gas giant instead
//   tint       belt rock tint (hue 0..1)
//   backdrops  [{ id, name, look, r }] the other planets of the star system, drawn far away in the sky
export function createSpaceWorld(ctx, plan) {
  plan = plan || {};
  const t0 = nowMs();
  const envId = ENVIRONMENTS[plan.envId] ? plan.envId : 'desert';
  const env = plan.env || ENVIRONMENTS[envId];
  const belt = !!plan.belt;
  const seed = (((plan.seed | 0) >>> 0) ^ hashString('space:' + (plan.index || 0))) >>> 0;
  const R = mulberry32(seed);
  const isPhone = !!(ctx && ctx.isPhone);
  const starColor = plan.starColor && plan.starColor.isColor ? plan.starColor.clone() : new THREE.Color(1, 0.92, 0.8);
  const group = new THREE.Group(); group.name = 'world:space';
  const geos = [], mats = [], texs = [], pools = [];
  const camFar = ctx && ctx.camera && ctx.camera.far ? ctx.camera.far : 30000;
  const SKY_R = Math.max(7000, Math.min(20000, camFar * 0.66));

  // ============ layout (canonical frame rotated by a random yaw) ============
  const yaw = R() * TAU;
  const rot = v => v.applyAxisAngle(THREE.Object3D.DEFAULT_UP, yaw);
  // belts: the "planet" is a huge gas giant far outside the sector (scenery only)
  const PR = belt ? 2600 : PLANET_R;
  const planetPos = belt ? rot(new THREE.Vector3(-0.35, -0.28, -1).setLength(9000)) : rot(new THREE.Vector3(0, -160, -1790).setLength(PLANET_D));
  const spawnPos = rot(new THREE.Vector3(170, 90, 640));
  const sunDir = rot(new THREE.Vector3(0.88 + (R() - 0.5) * 0.3, 0.36 + (R() - 0.5) * 0.3, 0.22 + (R() - 0.5) * 0.3).normalize());
  const moonR = 80 + R() * 40;
  const moonPos = rot(new THREE.Vector3(0.85, 0.48 + (R() - 0.5) * 0.3, 0.25).normalize().multiplyScalar(PR + 560)).add(planetPos);
  const spawnFwd = new THREE.Vector3().subVectors(planetPos, spawnPos).normalize();

  // ============ lights ============
  const sun = new THREE.DirectionalLight(starColor, 3.1);
  sun.position.copy(sunDir).multiplyScalar(1000);
  sun.target.position.set(0, 0, 0);
  const hemiSky = starColor.clone().lerp(new THREE.Color(0x6a80ff), 0.6), hemiGround = new THREE.Color(0x24121a);
  const hemi = new THREE.HemisphereLight(hemiSky, hemiGround, 0.42);
  group.add(sun, sun.target, hemi);

  // ============ sky: nebula, stars, sun (follows the camera) ============
  const sky = new THREE.Group(); sky.name = 'sky';
  const skyRot = new THREE.Group();
  skyRot.quaternion.setFromEuler(new THREE.Euler(R() * TAU, R() * TAU, R() * TAU));
  sky.add(skyRot); group.add(sky);
  {
    if (!nebulaData) nebulaData = bakeNebulaData();
    const tex = new THREE.DataTexture(nebulaData, NEB_W, NEB_H, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.wrapS = THREE.RepeatWrapping; tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.colorSpace = THREE.NoColorSpace; tex.needsUpdate = true;
    texs.push(tex);
    const hue = (() => { const h = {}; starColor.getHSL(h); return h.h; })();
    const cA = new THREE.Color().setHSL((hue + 0.55 + R() * 0.15) % 1, 0.75, 0.42);
    const cB = new THREE.Color().setHSL((hue + 0.85 + R() * 0.2) % 1, 0.65, 0.36);
    const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
    const n = texture(tex, uv());
    m.colorNode = vec3(0.0025, 0.003, 0.009).add(vec3(cA.r, cA.g, cA.b).mul(n.r.mul(0.34))).add(vec3(cB.r, cB.g, cB.b).mul(n.g.mul(0.2)))
      .mul(float(1).sub(n.b.mul(0.7)));
    const geo = new THREE.SphereGeometry(SKY_R, 48, 24);
    const neb = new THREE.Mesh(geo, m);
    neb.renderOrder = 20; neb.frustumCulled = false; neb.name = 'nebula';
    skyRot.add(neb); geos.push(geo); mats.push(m);
  }
  {
    const count = isPhone ? 1300 : 2000, D = SKY_R * 0.9;
    const pa = new Float32Array(count * 4), ca = new Float32Array(count * 4);
    for (let i = 0; i < count;) {
      const u = R() * 2 - 1, th = R() * TAU, s = Math.sqrt(1 - u * u);
      const x = s * Math.cos(th), y = u, z = s * Math.sin(th);
      const bd = x * BAND_N.x + y * BAND_N.y + z * BAND_N.z;
      if (R() > 0.3 + 0.7 * Math.exp(-bd * bd * 12)) continue;
      const bright = R() < 0.045, k = i * 4;
      pa[k] = x * D; pa[k + 1] = y * D; pa[k + 2] = z * D;
      pa[k + 3] = D * 0.0034 * (bright ? 1.7 + R() * 0.8 : 0.55 + R() * 0.9);
      _c.setHSL(0.55 + R() * 0.17 - (R() < 0.25 ? 0.5 : 0), 0.2 + R() * 0.45, 0.8).multiplyScalar(bright ? 3 + R() * 2 : 0.35 + R() * 0.9);
      ca[k] = _c.r; ca[k + 1] = _c.g; ca[k + 2] = _c.b; ca[k + 3] = R();
      i++;
    }
    const P = instancedBufferAttribute(new THREE.InstancedBufferAttribute(pa, 4));
    const Cc = instancedBufferAttribute(new THREE.InstancedBufferAttribute(ca, 4));
    const m = new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    m.positionNode = P.xyz;
    m.scaleNode = P.w;
    const d = uv().sub(0.5).length().mul(2);
    m.colorNode = Cc.rgb.mul(sin(time.mul(2.2).add(Cc.a.mul(60))).mul(0.15).add(0.85));
    m.opacityNode = float(1).sub(smoothstep(0.0, 1.0, d)).pow(2);
    const stars = new THREE.Sprite(m);
    stars.count = count; stars.frustumCulled = false; stars.renderOrder = 15; stars.name = 'stars';
    skyRot.add(stars); mats.push(m);
  }
  {
    const m = new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const p = uv().sub(0.5).mul(2), d = p.length();
    const core = float(1).sub(smoothstep(0.035, 0.06, d));
    const glow = exp(d.mul(-9)).mul(1.7).add(exp(d.mul(-3.2)).mul(0.32));
    const rays = abs(sin(atan(p.y, p.x).mul(3))).pow(28).mul(exp(d.mul(-5))).mul(0.55);
    const sc = starColor, wc = starColor.clone().lerp(new THREE.Color(1, 1, 1), 0.65);
    m.colorNode = vec3(wc.r, wc.g, wc.b).mul(core.mul(9)).add(vec3(sc.r, sc.g, sc.b).mul(glow.add(rays)));
    m.opacityNode = float(1);
    const s = new THREE.Sprite(m);
    s.position.copy(sunDir).multiplyScalar(SKY_R * 0.8);
    s.scale.setScalar(SKY_R * 0.5);
    s.frustumCulled = false; s.renderOrder = 16; s.name = 'sun';
    sky.add(s); mats.push(m);
  }

  // ============ planet + moon (voyage/bodies.js painters) ============
  const look = env.planetLook;
  const uSunDir = uniform(sunDir.clone());
  const bodies = createBodies({ scene: group, uSunDir, isPhone });
  const variant = (seed >>> 5) & 1;
  const key = plan.key || ('frontier-' + envId + '-' + variant);
  const ringC = (h, s, l) => { const k = new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l); return [k.r * 255, k.g * 255, k.b * 255]; };
  const tiltR = R();
  const def = belt ? {
    key: key + ':giant', name: 'GIANT', type: 'gas', paint: 'gas', r: PR, seed: 40 + (seed % 50),
    stops: [[0, ringC(plan.tint || 0, 0.4, 0.28)], [0.3, ringC((plan.tint || 0) + 0.05, 0.42, 0.52)], [0.55, ringC((plan.tint || 0) + 0.09, 0.3, 0.8)],
      [0.8, ringC((plan.tint || 0) - 0.03, 0.45, 0.42)], [1, ringC(plan.tint || 0, 0.3, 0.84)]],
    turb: 0.14, freq: 11, detail: 0.45, tilt: 0.25 + tiltR * 0.3, spin: 0.006,
    atmo: { c: ringC(plan.tint || 0, 0.6, 0.7).map(v => v / 255), p: 3, s: 0.9, k: 1.025 },
    ring: 'saturn', gap: 60, ringColors: [ringC((plan.tint || 0) + 0.05, 0.25, 0.55), ringC((plan.tint || 0) + 0.08, 0.2, 0.85)]
  } : {
    key: key + ':planet', name: plan.planetName || 'PLANET', type: 'rocky', paint: look.paint, r: PLANET_R,
    seed: 7 + variant * 31 + (hashString(envId) % 40), tilt: 0.2 + tiltR * 0.35, spin: 0.004,
    stops: stopsOf(look.stops), ocean: stopsOf(look.ocean), land: stopsOf(look.land),
    desert: look.desert !== undefined ? C255(look.desert) : undefined, sea: look.sea,
    clouds: !!look.clouds, atmo: look.atmo, moons: [{ r: moonR, stops: stopsOf(look.moon) }]
  };
  const body = bodies.create(def, { x: 1, y: 0 });
  body.group.position.copy(planetPos);
  bodies.runBakes(isPhone ? 320 : 400);
  const bodyMaps = [];
  let planetMesh = null, moonMesh = null;
  body.group.traverse(o => {
    if (!o.isMesh) return;
    if (o.material && o.material.map) bodyMaps.push(o.material.map);
    const r = o.geometry && o.geometry.parameters ? o.geometry.parameters.radius : 0;
    if (!belt && Math.abs(r - PLANET_R) < 1e-3 && o.material && o.material.map) planetMesh = o;
    else if (!belt && Math.abs(r - moonR) < 1e-3) moonMesh = o;
  });
  if (moonMesh) moonMesh.position.subVectors(moonPos, planetPos);
  if (planetMesh) {                       // close-up detail + (lava / crystal) self-illumination
    const detail = makeDetailTexture(); texs.push(detail);
    const nm = new THREE.MeshStandardNodeMaterial({ roughness: 1, metalness: 0 });
    const base = texture(planetMesh.material.map, uv());
    const dt = texture(detail, uv().mul(vec2(96, 48))).r.mul(0.6).add(texture(detail, uv().mul(vec2(331, 165))).g.mul(0.4));
    nm.colorNode = base.rgb.mul(dt.mul(0.42).add(0.79));
    if (look.emissive) { const e = look.emissive; nm.emissiveNode = base.rgb.mul(base.rgb).mul(vec3(e[0], e[1], e[2]).mul(1.6)); }
    planetMesh.material = nm; mats.push(nm);
  }
  // ============ distant planets: a ringed gas giant + worlds of the other planet types (scenery, out of reach) ============
  // Own RNG so the rest of the sector layout (and the Arena server's copy of it) stays the same.
  const backdrops = [];
  {
    const RB = mulberry32((seed ^ 0xb4c7d15) >>> 0);
    const pDir = planetPos.clone().normalize(), dirs = [];
    const others = Object.keys(ENVIRONMENTS).filter(id => id !== envId);
    for (let i = others.length - 1; i > 0; i--) { const j = Math.floor(RB() * (i + 1)); const t = others[i]; others[i] = others[j]; others[j] = t; }
    // campaign: the other planets of this star system (no extra gas giant; belts already have one up close)
    const custom = Array.isArray(plan.backdrops) && plan.backdrops.length ? plan.backdrops : null;
    const n = custom ? Math.min(custom.length, isPhone ? 3 : 4) : isPhone ? 3 : 4;
    for (let i = 0; i < n; i++) {
      let dir = null;
      for (let t = 0; t < 60 && !dir; t++) {
        const th = RB() * TAU, y = (RB() - 0.5) * 0.9, s = Math.sqrt(1 - y * y);
        const d = new THREE.Vector3(Math.cos(th) * s, y, Math.sin(th) * s);
        if (d.dot(pDir) > Math.cos(0.75) || d.dot(sunDir) > Math.cos(0.45)) continue;
        if (dirs.some(o => o.dot(d) > Math.cos(0.6))) continue;
        dir = d;
      }
      if (!dir) continue;
      dirs.push(dir);
      let bdef, dist;
      if (custom) {                                      // a sibling planet of the system, with its own recoloured look
        const c = custom[i], lk = c.look;
        bdef = { key: 'frontier-bg-' + c.id, name: c.name, type: 'rocky', paint: lk.paint, r: c.r || 500,
          seed: 11 + (hashString(c.id) % 50), tilt: RB() * 0.5, spin: 0.012,
          stops: stopsOf(lk.stops), ocean: stopsOf(lk.ocean), land: stopsOf(lk.land),
          desert: lk.desert !== undefined ? C255(lk.desert) : undefined, sea: lk.sea, clouds: !!lk.clouds && !isPhone, atmo: lk.atmo };
        dist = 4800 + RB() * 2800;
      } else if (i === 0) {                              // gas giant with rings
        const hue = RB(), c = (h, s, l) => { const k = new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l); return [k.r * 255, k.g * 255, k.b * 255]; };
        bdef = { key: 'frontier-bg-gas-' + (seed % 7), name: 'GIANT', type: 'gas', paint: 'gas', r: 900 + RB() * 300, seed: RB() * 100,
          stops: [[0, c(hue, 0.45, 0.3)], [0.3, c(hue + 0.04, 0.45, 0.55)], [0.55, c(hue + 0.08, 0.35, 0.82)], [0.8, c(hue - 0.03, 0.5, 0.45)], [1, c(hue, 0.3, 0.85)]],
          turb: 0.1 + RB() * 0.08, freq: 9 + RB() * 6, detail: 0.45, tilt: 0.2 + RB() * 0.4, spin: 0.01,
          atmo: { c: c(hue, 0.6, 0.7).map(v => v / 255), p: 3, s: 0.9, k: 1.025 },
          ring: RB() < 0.65 ? 'saturn' : 'uranus', gap: 60, ringColors: [c(hue + 0.05, 0.25, 0.55), c(hue + 0.08, 0.2, 0.85)] };
        dist = 8200 + RB() * 1200;
      } else {                                           // another planet type, its own look
        const id = others[(i - 1) % others.length], lk = ENVIRONMENTS[id].planetLook;
        bdef = { key: 'frontier-bg-' + id, name: ENVIRONMENTS[id].name, type: 'rocky', paint: lk.paint, r: 380 + RB() * 320,
          seed: 11 + (hashString(id) % 50), tilt: RB() * 0.5, spin: 0.012,
          stops: stopsOf(lk.stops), ocean: stopsOf(lk.ocean), land: stopsOf(lk.land),
          desert: lk.desert !== undefined ? C255(lk.desert) : undefined, sea: lk.sea, clouds: !!lk.clouds && !isPhone, atmo: lk.atmo };
        dist = 4600 + RB() * 2600;
      }
      const b = bodies.create(bdef, { x: 1, y: 0 });
      b.group.position.copy(dir).multiplyScalar(dist);
      b.group.traverse(o => { if (o.isMesh && o.material && o.material.map) bodyMaps.push(o.material.map); });
      backdrops.push(b);
    }
  }
  const planet = { position: planetPos, radius: PLANET_R, name: plan.planetName || def.name, envId };
  const planetCol = sphereCollider(planetPos.x, planetPos.y, planetPos.z, PLANET_R, null);
  const moonCol = sphereCollider(moonPos.x, moonPos.y, moonPos.z, moonR * 0.98, null);
  const bigCols = belt ? [] : [planetCol, moonCol];
  const tSky = nowMs();

  // ============ colliders + asteroid fields ============
  const cols = createColliderSet(64);
  const fields = [];
  if (belt) {
    // a long, gently curving band of overlapping fields across the sector, in front of the spawn
    const nF = 8, wob = R() * TAU;
    for (let f = 0; f < nF; f++) {
      const u = f / (nF - 1) * 2 - 1;
      const c = rot(new THREE.Vector3(u * 1700, Math.sin(u * 2.2 + wob) * 90, -380 - u * u * 320 + (R() - 0.5) * 120));
      const rad = 250 + R() * 80;
      if (c.distanceTo(spawnPos) < rad + 220) continue;
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.25, R() * TAU, (R() - 0.5) * 0.25));
      fields.push({ center: c, radius: rad, flat: 0.22 + R() * 0.08, q });
    }
  } else {
    const base = [[-900, 120, -300, 330], [950, -80, 200, 300], [-300, 260, 1300, 260], [600, 300, 1150, 240]];
    const nF = R() < 0.6 ? 3 : 2;
    const order = [0, 1, R() < 0.5 ? 2 : 3];
    for (let f = 0; f < nF; f++) {
      const b = base[order[f]];
      for (let t = 0; t < 20; t++) {
        const c = rot(new THREE.Vector3(b[0] + (R() - 0.5) * 300, b[1] + (R() - 0.5) * 200, b[2] + (R() - 0.5) * 300));
        const rad = b[3] * (0.85 + R() * 0.3);
        if (c.length() + rad * 0.5 > BOUNDS_R - 200) continue;
        if (c.distanceTo(spawnPos) < rad + 260 || c.distanceTo(planetPos) < PLANET_R + rad + 180) continue;
        // keep the spawn -> planet view clear
        _v.subVectors(planetPos, spawnPos); const L = _v.length(); _v.multiplyScalar(1 / L);
        const along = Math.max(0, Math.min(L, _v2.subVectors(c, spawnPos).dot(_v)));
        if (_v2.copy(spawnPos).addScaledVector(_v, along).distanceTo(c) < rad + 200) continue;
        if (fields.some(o => o.center.distanceTo(c) < o.radius + rad + 150)) continue;
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 1.2, R() * TAU, (R() - 0.5) * 1.2));
        fields.push({ center: c, radius: rad, flat: 0.32 + R() * 0.2, q });
        break;
      }
    }
  }
  const SMALL_VARIANTS = 4, BIG_VARIANTS = 2;
  const rockRecs = [];
  const tints = belt ? [plan.tint || 0.07, 0.3] : {
    desert: [0.06, 0.32], ice: [0.58, 0.12], lava: [0.02, 0.28], jungle: [0.09, 0.2], ocean: [0.08, 0.15], crystal: [0.74, 0.22]
  }[envId] || [0.07, 0.2];
  function addRock(x, y, z, r, big) {
    if (cols.overlaps(x, y, z, r * 0.95 + 4)) return false;
    if (_v.set(x, y, z).distanceTo(spawnPos) < r + 120) return false;
    const rec = { kind: 'asteroid', position: new THREE.Vector3(x, y, z), r, size: r, hp: r * 7, alive: true, destructible: r < 12,
      variant: big ? SMALL_VARIANTS + Math.floor(R() * BIG_VARIANTS) : Math.floor(R() * SMALL_VARIANTS), pool: null, idx: -1,
      color: new THREE.Color(), collider: null, q: new THREE.Quaternion().setFromEuler(new THREE.Euler(R() * TAU, R() * TAU, R() * TAU)),
      axis: new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).normalize(), rate: (0.06 + R() * 0.32) * Math.min(1, 14 / r) * (R() < 0.5 ? -1 : 1) };
    const odd = R();
    if (odd < 0.12) rec.color.setHSL(tints[0] + (R() - 0.5) * 0.05, tints[1] + 0.15, 0.36 + R() * 0.2);
    else rec.color.setHSL(0.06 + R() * 0.05, 0.06 + R() * 0.16, 0.26 + R() * 0.26);
    rec.collider = cols.add(sphereCollider(x, y, z, r * 0.86, rec));
    rockRecs.push(rec);
    return true;
  }
  {
    const perField = belt ? (isPhone ? 50 : 70) : isPhone ? 72 : 96;
    for (const f of fields) {
      const nHuge = 2 + (R() < 0.5 ? 1 : 0);
      for (let i = 0, t = 0; i < nHuge && t < 40; t++) {
        _v.set((R() - 0.5) * 1.1, (R() - 0.5) * 1.1 * f.flat, (R() - 0.5) * 1.1).multiplyScalar(f.radius).applyQuaternion(f.q).add(f.center);
        if (addRock(_v.x, _v.y, _v.z, 60 + R() * 60, true)) i++;
      }
      for (let i = 0, t = 0; i < perField && t < perField * 8; t++) {
        const u = R() * 2 - 1, th = R() * TAU, s = Math.sqrt(1 - u * u), rr = Math.cbrt(R()) * f.radius;
        _v.set(s * Math.cos(th) * rr, u * rr * f.flat, s * Math.sin(th) * rr).applyQuaternion(f.q).add(f.center);
        const r = 3 + 37 * Math.pow(R(), 2.3);
        if (addRock(_v.x, _v.y, _v.z, r, r > 30)) i++;
      }
    }
  }
  const rockMat = makeRockMaterial({ spin: true }); mats.push(rockMat);
  const rockPools = [];
  for (let v = 0; v < SMALL_VARIANTS + BIG_VARIANTS; v++) {
    const recs = rockRecs.filter(r => r.variant === v);
    if (!recs.length) { rockPools.push(null); continue; }
    const big = v >= SMALL_VARIANTS;
    const m = new Model(mulberry32(seed ^ (v * 7919)));
    m.add(rockGeometry((seed % 9973) + v * 131, big ? 2 : 1, { amp: big ? 0.24 : 0.2, cuts: big ? 4 : 3 }), { c: 0xffffff, j: 0.14 });
    const geo = m.build();
    const ctr = new THREE.InstancedBufferAttribute(new Float32Array(recs.length * 3), 3);
    const spin = new THREE.InstancedBufferAttribute(new Float32Array(recs.length * 4), 4);
    geo.setAttribute('ctr', ctr); geo.setAttribute('spin', spin);
    const pool = new InstancedPool(geo, rockMat, recs.length, { colors: true, parent: group, name: 'rocks' + v });
    for (const rec of recs) {
      rec.pool = pool; rec.idx = pool.alloc();
      pool.setTransform(rec.idx, rec.position, rec.q, rec.r);
      pool.setColor(rec.idx, rec.color);
      ctr.setXYZ(rec.idx, rec.position.x, rec.position.y, rec.position.z);
      spin.setXYZW(rec.idx, rec.axis.x, rec.axis.y, rec.axis.z, rec.rate);
    }
    pool.commit();
    rockPools.push(pool); pools.push(pool); geos.push(geo);
  }
  const tRocks = nowMs();

  // ============ landmark: station or cruiser wreck + debris field ============
  const propMat = makePropMaterial({ roughness: 0.55, metalness: 0.42 }); mats.push(propMat);
  let landmarkPos = null, ring = null, landmarkKind = 'station', stationInfo = null;
  const staticRef = { kind: 'structure', destructible: false, alive: true };
  {
    const isStation = plan.station != null ? !!plan.station : ((plan.index || 0) + (seed & 1)) % 2 === 0;   // campaign: trading posts
    landmarkKind = isStation ? 'station' : 'wreck';
    let pos = null;
    for (let t = 0; t < 30 && !pos; t++) {
      const p = rot(new THREE.Vector3(650 + (R() - 0.5) * 400, 220 + (R() - 0.5) * 200, -900 + (R() - 0.5) * 400));
      if (t > 15) p.set((R() - 0.5) * 2600, (R() - 0.5) * 800, (R() - 0.5) * 2600);
      if (p.length() > BOUNDS_R - 450 || p.distanceTo(planetPos) < PLANET_R + 420 || p.distanceTo(spawnPos) < 450) continue;
      if (fields.some(f => f.center.distanceTo(p) < f.radius + 330)) continue;
      pos = p;
    }
    landmarkPos = pos || rot(new THREE.Vector3(650, 220, -900));
    const lq = new THREE.Quaternion().setFromEuler(new THREE.Euler((R() - 0.5) * 0.7, R() * TAU, (R() - 0.5) * 0.7));
    if (isStation) {          // docking ports: just outside the glowing ends of the two docking arms (local x ±59.8, y −40)
      const port = sx => new THREE.Vector3(sx * 74, -40, 0).applyQuaternion(lq).add(landmarkPos);
      const face = sx => new THREE.Vector3(-sx, 0, 0).applyQuaternion(lq);
      stationInfo = { position: landmarkPos, quaternion: lq, ports: [port(1), port(-1)], faces: [face(1), face(-1)] };
    }
    const tmpl = isStation ? buildStation(mulberry32(seed ^ 0x57a7)) : buildWreck(mulberry32(seed ^ 0x3ec4));
    const mesh = new THREE.Mesh(tmpl.hull, propMat);
    mesh.position.copy(landmarkPos); mesh.quaternion.copy(lq); mesh.name = landmarkKind;
    group.add(mesh); geos.push(tmpl.hull);
    if (tmpl.ring) {
      ring = new THREE.Mesh(tmpl.ring, propMat);
      ring.position.copy(landmarkPos); ring.quaternion.copy(lq); ring.name = 'stationRing';
      group.add(ring); geos.push(tmpl.ring);
    }
    _m4.compose(landmarkPos, lq, _v.set(1, 1, 1));
    const lc = [];
    instantiateColliders(tmpl.colliders, _m4, 1, staticRef, lc);
    for (const c of lc) cols.add(c);
    // debris field
    const dm = new Model(mulberry32(seed ^ 0xdeb));
    const nD = isPhone ? 40 : 55;
    for (let i = 0, t = 0; i < nD && t < nD * 6; t++) {
      const u = R() * 2 - 1, th = R() * TAU, s = Math.sqrt(1 - u * u), rr = 95 + Math.pow(R(), 0.8) * 240;
      _v.set(s * Math.cos(th) * rr, u * rr * 0.45, s * Math.sin(th) * rr).applyQuaternion(lq).add(landmarkPos);
      const sz = 0.6 + R() * 0.9;
      if (cols.overlaps(_v.x, _v.y, _v.z, 9 * sz + 3)) continue;
      const cr = addDebrisPiece(dm, R, _v.x, _v.y, _v.z, sz);
      cols.add(sphereCollider(_v.x, _v.y, _v.z, cr * 0.75, staticRef));
      i++;
    }
    const dgeo = dm.build();
    const debris = new THREE.Mesh(dgeo, propMat); debris.name = 'debris'; debris.frustumCulled = false;
    group.add(debris); geos.push(dgeo);
  }

  // ============ jump gate (hidden until activated) ============
  const gate = buildGate(mulberry32(seed ^ 0x6a7e), GATE_R);
  const gateGroup = new THREE.Group(); gateGroup.name = 'jumpGate'; gateGroup.visible = false;
  let gatePos;
  {
    let best = null, bestS = -1e9;
    const n = 96, ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i + 0.5) / n * 2, r = Math.sqrt(1 - y * y), a = i * ga;
      const p = belt ? _v.set(Math.cos(a) * r, y * 0.4, Math.sin(a) * r).multiplyScalar(1100)
        : _v.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(PLANET_R + 560).add(planetPos);
      const len = p.length();
      if (len > BOUNDS_R - 400) continue;
      let ok = p.distanceTo(landmarkPos) > 420 && p.distanceTo(moonPos) > moonR + 320 && p.distanceTo(spawnPos) > 280;
      for (const f of fields) if (p.distanceTo(f.center) < f.radius + 240) ok = false;
      if (!ok) continue;
      const s = -len + R() * 150;
      if (s > bestS) { bestS = s; best = p.clone(); }
    }
    gatePos = best || (belt ? rot(new THREE.Vector3(0, 150, 1100)) : planetPos.clone().addScaledVector(_v.subVectors(spawnPos, planetPos).normalize(), PLANET_R + 560));
  }
  gateGroup.position.copy(gatePos);
  const gateFrame = new THREE.Mesh(gate.frame, propMat), gateInner = new THREE.Mesh(gate.inner, propMat);
  geos.push(gate.frame, gate.inner);
  const uOpen = uniform(0);
  let membrane;
  {
    const geo = new THREE.CircleGeometry(gate.innerR, 64);
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    const p = uv().sub(0.5).mul(2), r = p.length(), a = atan(p.y, p.x);
    const swirl = sin(a.mul(5).add(r.mul(14)).sub(time.mul(3.2))).mul(0.5).add(0.5);
    const rings = sin(r.mul(26).sub(time.mul(5))).mul(0.5).add(0.5).pow(4);
    const edge = smoothstep(0.6, 1.0, r), core = float(1).sub(smoothstep(0.0, 0.35, r));
    m.colorNode = vec3(0.22, 0.9, 1.35).mul(swirl.mul(0.3).add(rings.mul(0.35)).add(edge.mul(0.9)).add(core.mul(0.5)).mul(uOpen));
    membrane = new THREE.Mesh(geo, m); membrane.renderOrder = 8;
    geos.push(geo); mats.push(m);
  }
  gateGroup.add(gateFrame, gateInner, membrane);
  group.add(gateGroup);
  const gateCol = cols.add(torusCollider(gatePos.x, gatePos.y, gatePos.z, 0, 0, 1, GATE_R, 3.4, staticRef));
  gateCol.active = false;
  const gateN = new THREE.Vector3(0, 0, 1);

  // ============ space dust (parallax) ============
  const dust = createMotes({ count: isPhone ? 140 : 200, box: 240, size: 0.5, color: 0xa8bce0, opacity: 0.5, additive: true, rng: R });
  group.add(dust.object); mats.push(dust.object.material);

  const tEnd = nowMs();
  console.log('[frontier/world] space ' + envId + ': sky+planet ' + (tSky - t0).toFixed(1) + ' ms, rocks ' + (tRocks - tSky).toFixed(1) +
    ' ms, total ' + (tEnd - t0).toFixed(1) + ' ms; ' + rockRecs.length + ' asteroids in ' + fields.length + ' fields, ' + landmarkKind + ', baking ' + bodies.baking);

  // ============ runtime ============
  let enterArmed = true, gateActive = false, gateFired = false, openT = 0, alive = true;
  let prevSide = 0, hasPrev = false;
  const prevPos = new THREE.Vector3();
  const evEnter = { planet };
  const evGate = {};
  function emitEv(type, payload) { if (ctx && ctx.events && ctx.events.emit) ctx.events.emit(type, payload); }

  function destroyRock(rec) {
    if (!rec.alive) return;
    rec.alive = false; rec.hp = 0; rec.collider.active = false;
    rec.pool.free(rec.idx);
    const fx = ctx && ctx.fx;
    if (fx) {
      if (fx.explosion) fx.explosion(rec.position, Math.max(0.6, rec.r / 4), 0xffa060);
      if (fx.debris) fx.debris(rec.position, Math.round(6 + rec.r * 1.2), rec.color, Math.max(0.6, rec.r / 6));
    }
    emitEv('obstacleDestroyed', { position: rec.position.clone(), size: rec.r, kind: 'asteroid' });
  }

  const world = {
    kind: 'space', group, sunDir, envId, name: plan.name || 'SECTOR', planet: belt ? null : planet, landmark: landmarkKind, belt,
    station: stationInfo,          // { position, quaternion, ports: [Vector3 ×2], faces: [dir ×2] } when the landmark is a station
    bounds: { center: new THREE.Vector3(0, 0, 0), radius: BOUNDS_R },
    spawn: { position: spawnPos, forward: spawnFwd },
    hazardLevel: null, jumpGatePosition: null,
    asteroidFields: fields,

    update(dt, c) {
      const cx = c || ctx;
      if (cx && cx.scene && cx.scene.fog) cx.scene.fog = null;          // never let planet fog leak into space
      const cam = cx && cx.camera;
      if (cam) sky.position.copy(cam.position);
      body.update(dt, cam);
      for (let i = 0; i < backdrops.length; i++) backdrops[i].update(dt, cam);
      if (bodies.baking) bodies.runBakes(isPhone ? 2.5 : 4);
      if (ring) ring.rotateY(dt * 0.045);
      const p = cx && cx.player, pp = p && p.position;
      if (gateActive) {
        if (openT < 1) { openT = Math.min(1, openT + dt / 1.6); const k = openT * openT * (3 - 2 * openT); gateGroup.scale.setScalar(0.05 + 0.95 * k); uOpen.value = k; }
        gateInner.rotation.z -= dt * 0.9; gateFrame.rotation.z += dt * 0.08;
      }
      if (pp && p.alive !== false) {
        // atmosphere entry (once; re-armed after leaving radius * 1.12)
        const d = pp.distanceTo(planetPos);
        if (belt) { /* no planet to land on */ }
        else if (enterArmed && d < PLANET_R * 1.06) { enterArmed = false; emitEv('enterAtmosphere', evEnter); }
        else if (!enterArmed && d > PLANET_R * 1.12) enterArmed = true;
        // jump gate: crossing the ring plane inside the ring
        if (gateActive && !gateFired) {
          const side = _v.subVectors(pp, gatePos).dot(gateN);
          if (hasPrev && (side > 0) !== (prevSide > 0)) {
            const k = prevSide / ((prevSide - side) || 1e-6);
            _v2.lerpVectors(prevPos, pp, k).sub(gatePos);
            _v2.addScaledVector(gateN, -_v2.dot(gateN));
            if (_v2.length() < gate.innerR + 1) { gateFired = true; emitEv('jumpGate', evGate); }
          }
          prevSide = side; prevPos.copy(pp); hasPrev = true;
        }
      }
      for (let i = 0; i < rockPools.length; i++) if (rockPools[i]) rockPools[i].commit();
    },

    gravityAt(p, out) {
      if (belt) return out.set(0, 0, 0);
      _v.subVectors(planetPos, p);
      const d = _v.length(), lim = PLANET_R * 2.5;
      if (d >= lim || d < 1) return out.set(0, 0, 0);
      const k = 1 - (d - PLANET_R) / (lim - PLANET_R);
      return out.copy(_v).multiplyScalar(3 * Math.min(1, k) * k / d);
    },
    heightAt() { return -Infinity; },
    groundNormalAt(x, z, out) { return out.set(0, 1, 0); },
    hazardAt() { return null; },

    collideSphere(p, radius, outNormal) {
      let best = cols.collide(p.x, p.y, p.z, radius, outNormal);
      for (let i = 0; i < bigCols.length; i++) {
        const d = sphereVsCollider(bigCols[i], p.x, p.y, p.z, radius, _n);
        if (d > best) { best = d; outNormal.copy(_n); }
      }
      return best;
    },

    raycast(o, d, maxDist, out) {
      if (!(maxDist > 0)) return false;
      let best = Infinity, ref = null;
      if (cols.raycast(o.x, o.y, o.z, d.x, d.y, d.z, maxDist)) { best = cols.hit.t; ref = cols.hit.collider.ref; _n2.copy(cols.hit.normal); }
      for (let i = 0; i < bigCols.length; i++) {
        const t = rayVsCollider(bigCols[i], o.x, o.y, o.z, d.x, d.y, d.z, Math.min(maxDist, best), _n);
        if (t >= 0 && t < best) { best = t; ref = null; _n2.copy(_n); }
      }
      if (best === Infinity) return false;
      if (out) {
        out.dist = best;
        if (out.point) out.point.set(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best);
        if (out.normal) out.normal.copy(_n2);
        out.ref = ref && ref.destructible ? ref : (ref && ref.kind === 'asteroid' ? ref : null);
      }
      return true;
    },

    obstaclesNear(p, radius, out) {
      let n = cols.near(p, radius, out, 0);
      for (let i = 0; i < bigCols.length; i++) {
        const c = bigCols[i], rr = radius + c.radius;
        if (c.position.distanceToSquared(p) < rr * rr) out[n++] = c;
      }
      if (out.length > n) out.length = n;
      return n;
    },

    hitObstacle(ref, damage, point) {
      if (!ref || ref.kind !== 'asteroid' || !ref.destructible || !ref.alive || !(damage > 0)) return;
      ref.hp -= damage;
      if (ref.hp <= 0) destroyRock(ref);
    },

    spawnPoints(kind, count, out) {
      out = out || [];
      count = Math.max(0, count | 0);
      const rr = mulberry32((seed ^ hashString(kind || 'air') ^ Math.imul(++spawnCalls, 0x9e3779b1)) >>> 0);
      const put = (i, v) => { if (!out[i] || !out[i].isVector3) out[i] = new THREE.Vector3(); out[i].copy(v); };
      const pl = ctx && ctx.player;
      const center = pl && pl.position ? pl.position : spawnPos;
      let n = 0;
      if (kind === 'crate' || kind === 'core') {
        const anchors = fields.map(f => ({ c: f.center, r: f.radius * 0.9, flat: f.flat, q: f.q })).concat([{ c: landmarkPos, r: 300, flat: 0.5, q: null }]);
        for (let t = 0; t < count * 80 && n < count; t++) {
          const a = anchors[Math.floor(rr() * anchors.length)];
          const u = rr() * 2 - 1, th = rr() * TAU, s = Math.sqrt(1 - u * u), d = (0.25 + 0.75 * Math.cbrt(rr())) * a.r;
          _v.set(s * Math.cos(th) * d, u * d * a.flat, s * Math.sin(th) * d);
          if (a.q) _v.applyQuaternion(a.q);
          _v.add(a.c);
          if (_v.length() > BOUNDS_R - 150 || cols.overlaps(_v.x, _v.y, _v.z, 9)) continue;
          let ok = true;
          for (let k = 0; k < n; k++) if (out[k].distanceTo(_v) < (t < count * 40 ? 110 : 50)) { ok = false; break; }
          if (ok) put(n++, _v);
        }
      }
      // 'air' (and the fallback for every other kind): around the player at 400–1200, spread out
      for (let t = 0; n < count && t < count * 120; t++) {
        const u = rr() * 2 - 1, th = rr() * TAU, s = Math.sqrt(1 - u * u), d = 400 + rr() * 800;
        _v.set(s * Math.cos(th), u * 0.6, s * Math.sin(th)).normalize().multiplyScalar(d).add(center);
        if (_v.length() > BOUNDS_R - 200) { _v.setLength(BOUNDS_R - 200 - rr() * 300); }
        if (_v.distanceTo(planetPos) < PLANET_R * 1.15 + 80 || _v.distanceTo(moonPos) < moonR + 80) continue;
        if (cols.overlaps(_v.x, _v.y, _v.z, 30)) continue;
        let ok = true;
        const minSep = t < count * 60 ? 260 : 120;
        for (let k = 0; k < n; k++) if (out[k].distanceTo(_v) < minSep) { ok = false; break; }
        if (ok) put(n++, _v);
      }
      out.length = n;
      return out;
    },

    activateJumpGate() {
      if (!gateActive) {
        gateActive = true; openT = 0; hasPrev = false; gateFired = false;
        const pl = ctx && ctx.player;
        _v.copy(pl && pl.position ? pl.position : spawnPos).sub(gatePos);
        if (_v.lengthSq() < 1) _v.set(0, 0, 1);
        gateN.copy(_v.normalize());
        gateGroup.quaternion.setFromUnitVectors(_Z, gateN);
        gateGroup.scale.setScalar(0.05);
        gateGroup.visible = true;
        gateCol.nx = gateN.x; gateCol.ny = gateN.y; gateCol.nz = gateN.z; gateCol.active = true;
        world.jumpGatePosition = gatePos;
      }
      return gatePos;
    },

    dispose() {
      if (!alive) return;
      alive = false;
      if (group.parent) group.parent.remove(group);
      body.dispose();
      for (const b of backdrops) b.dispose();
      for (const t of bodyMaps) t.dispose();          // GPU copies only; bodies.js keeps the baked pixels cached
      for (const p of pools) p.dispose();
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
      for (const t of texs) t.dispose();
      cols.clear();
    },

    _debug: { rockRecs, fields, cols, gatePos, moonPos, moonR, landmarkPos, bodies, body, timings: { sky: tSky - t0, rocks: tRocks - tSky, total: tEnd - t0 } }
  };
  let spawnCalls = 0;
  return world;
}
