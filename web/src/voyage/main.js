// Orbit Dash: VOYAGE — first-person run through the solar system.
// Core engine: renderer, flight model, obstacles & patterns, collisions, controls, scoring.
// Celestial bodies live in bodies.js, the cockpit in cockpit.js, the 2D HUD in hud.js.
import * as THREE from 'three/webgpu';
import { pass, uniform, texture, vec3 } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { store, fbm, sstep, clamp, lerp, rnd, createAudio, vib, setOrientation, goHome } from '../shared.js';
import { createPerfStats, perfLines } from '../perfstats.js';
import { createBodies } from './bodies.js';
import { createCockpit } from './cockpit.js';
import { createHUD } from './hud.js';

setOrientation('landscape');
const params = new URLSearchParams(location.search);
const TAU = Math.PI * 2;
const CORR_R = 22;            // radius of the flyable corridor
const SHIP_R = 1.1;
const SPAWN_AHEAD = 1400;     // obstacles are placed this far ahead
const KM = 120;               // km per world unit (for display)
const G = 0.12, GRAV_CAP = 16;

const audio = createAudio();
const settings = { tilt: store.get('ov_tilt', '0') === '1', invert: store.get('ov_invert', '0') === '1' };
let best = +store.get('ov_best', 0) || 0;

// ---------- corridor centre line (gentle race-track curves in x and y) ----------
const cx = s => 95 * Math.sin(s * 0.00071) + 32 * Math.sin(s * 0.0019 + 1.3);
const cy = s => 42 * Math.sin(s * 0.00053 + 0.7) + 16 * Math.sin(s * 0.0016 + 2.1);
const dcx = s => 95 * 0.00071 * Math.cos(s * 0.00071) + 32 * 0.0019 * Math.cos(s * 0.0019 + 1.3);
const dcy = s => 42 * 0.00053 * Math.cos(s * 0.00053 + 0.7) + 16 * 0.0016 * Math.cos(s * 0.0016 + 2.1);

function rockGeo(seed, stretch) {
  const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.78 + 0.22 * Math.sin(v.x * 4.1 + seed) * Math.sin(v.y * 3.3 + seed * 1.7) * Math.sin(v.z * 3.9 + seed * 2.3)
      + 0.09 * Math.sin(v.x * 9 + v.y * 7 + seed);
    p.setXYZ(i, v.x * k * stretch, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}

function bakeNebula(w, h, seed) {
  const data = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    const phi = j / (h - 1) * Math.PI;
    for (let i = 0; i < w; i++) {
      const th = i / w * TAU, x = Math.sin(phi) * Math.cos(th), y = Math.cos(phi), z = Math.sin(phi) * Math.sin(th);
      const k = (j * w + i) * 4;
      data[k] = sstep(0.5, 0.72, fbm(x * 2.2 + seed, y * 2.2, z * 2.2, 5)) * 255;
      data[k + 1] = sstep(0.52, 0.74, fbm(x * 3.4 + seed + 11, y * 3.4 + 7, z * 3.4, 4)) * 255;
      data[k + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h);
  tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.wrapS = THREE.RepeatWrapping; tex.needsUpdate = true;
  return tex;
}

const hudCanvas = document.getElementById('hud');

async function main() {
  // ================= renderer =================
  const isPhone = (window.devicePixelRatio || 1) >= 2 && matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGPURenderer({ antialias: !isPhone, reversedDepthBuffer: true, trackTimestamp: true, forceWebGL: params.has('webgl') });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0x010208);
  document.getElementById('app').appendChild(renderer.domElement);
  await renderer.init();
  const backendName = renderer.backend && renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
  console.log('Voyage renderer backend: ' + backendName);
  const perf = createPerfStats(renderer);

  const QUALITY = [2, 1.75, 1.5, 1.25, 1, 0.85, 0.7];
  let qi = 0;
  while (qi < QUALITY.length - 1 && QUALITY[qi] > Math.min(window.devicePixelRatio || 1, isPhone ? 1.75 : 2)) qi++;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.3, 60000);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  const hemi = new THREE.HemisphereLight(0x7088ff, 0x24121a, 0.6);
  const sunLight = new THREE.DirectionalLight(0xfff0dd, 3.2);
  scene.add(hemi, sunLight, sunLight.target);
  const uSunDir = uniform(new THREE.Vector3(1, 0, 0));

  // ---------- sky (follows the camera) ----------
  const sky = new THREE.Group(); scene.add(sky);
  const uNebA = uniform(new THREE.Color(0x1d3b8a)), uNebB = uniform(new THREE.Color(0x6a1b5a));
  const nebMat = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false });
  const neb = texture(bakeNebula(256, 128, 3.7));
  nebMat.colorNode = vec3(0.002, 0.003, 0.009).add(uNebA.mul(neb.r.mul(0.24))).add(uNebB.mul(neb.g.mul(0.17)));
  const nebula = new THREE.Mesh(new THREE.SphereGeometry(30000, 48, 24), nebMat);
  sky.add(nebula);
  const STARS = 1700;
  const stars = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial(), STARS);
  {
    const m = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < STARS; i++) {
      m.position.copy(new THREE.Vector3().randomDirection().multiplyScalar(rnd(24000, 28000)));
      m.scale.setScalar(rnd(28, 80)); m.updateMatrix(); stars.setMatrixAt(i, m.matrix);
      c.setHSL(rnd(0.52, 0.7), rnd(0.15, 0.55), 0.82).multiplyScalar(Math.random() < 0.05 ? 4 : rnd(0.35, 1.2));
      stars.setColorAt(i, c);
    }
  }
  stars.frustumCulled = false;
  sky.add(stars);

  // ---------- modules ----------
  const bodies = createBodies({ scene, uSunDir, isPhone });
  const cockpit = createCockpit();
  camera.add(cockpit.group);
  const hud = createHUD(hudCanvas);

  // ---------- instanced pools ----------
  const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
  class Pool {
    constructor(geo, mat, max, colors) {
      this.mesh = new THREE.InstancedMesh(geo, mat, max);
      this.mesh.frustumCulled = false;
      this.free = [];
      for (let i = max - 1; i >= 0; i--) { this.free.push(i); this.mesh.setMatrixAt(i, ZERO); }
      if (colors) for (let i = 0; i < max; i++) this.mesh.setColorAt(i, new THREE.Color(1, 1, 1));
      scene.add(this.mesh);
    }
    alloc() { return this.free.length ? this.free.pop() : -1; }
    release(i) { this.mesh.setMatrixAt(i, ZERO); this.free.push(i); }
    flush() { this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true; }
  }
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, metalness: 0.04, flatShading: true, emissive: 0x1a0904 });
  const rockGeos = [rockGeo(1.3, 1), rockGeo(2.9, 1.35), rockGeo(4.4, 0.85), rockGeo(6.1, 1.15)];
  const rockPools = rockGeos.map(g => new Pool(g, rockMat, 200, true));
  const decoPool = new Pool(rockGeos[1], rockMat, 420, true);
  const orbPool = new Pool(new THREE.IcosahedronGeometry(0.85, 1),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.1, 0.45) }), 260, false);
  const lineMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.7, 1.0), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const LINES = 240;
  const linePool = new Pool(new THREE.BoxGeometry(1, 1, 1), lineMat, LINES, false);
  const partPool = new Pool(new THREE.IcosahedronGeometry(1, 0),
    new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), 600, true);

  // individual meshes for rarer things
  const gateGeo = new THREE.TorusGeometry(9.5, 0.3, 10, 80), gateGeo2 = new THREE.TorusGeometry(8.3, 0.08, 6, 60);
  const gateMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 2.0, 2.7) });
  const shieldMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 1.5, 3.2), wireframe: true });
  const shieldCore = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 1.8, 3.4) });
  const magnetMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 0.6, 3.0) });
  const cometHeadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 3.3, 3.6) });
  const cometTailGeo = new THREE.ConeGeometry(2.4, 80, 14, 1, true); cometTailGeo.translate(0, 40, 0);
  const cometTailMat = new THREE.MeshBasicNodeMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  {
    const { positionLocal, float } = await import('three/tsl');
    cometTailMat.colorNode = vec3(0.35, 0.8, 1.5).mul(float(1).sub(positionLocal.y.div(80)).clamp(0, 1).pow(1.6));
  }
  function makeMesh(kind) {
    const g = new THREE.Group();
    if (kind === 'gate') { g.add(new THREE.Mesh(gateGeo, gateMat)); const inner = new THREE.Mesh(gateGeo2, gateMat); g.add(inner); g.userData.inner = inner; }
    else if (kind === 'shield') { g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 0), shieldMat), new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), shieldCore)); }
    else if (kind === 'magnet') { const m = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.42, 10, 24, Math.PI), magnetMat); m.rotation.z = Math.PI; g.add(m); }
    else if (kind === 'comet') { g.add(new THREE.Mesh(new THREE.SphereGeometry(2.6, 16, 12), cometHeadMat)); const tail = new THREE.Mesh(cometTailGeo, cometTailMat); g.add(tail); g.userData.tail = tail; }
    scene.add(g);
    return g;
  }
  const meshPools = { gate: [], shield: [], magnet: [], comet: [] };
  function takeMesh(kind) { const p = meshPools[kind]; const m = p.pop() || makeMesh(kind); m.visible = true; return m; }
  function giveMesh(kind, m) { m.visible = false; meshPools[kind].push(m); }

  // ---------- post-processing ----------
  const pipeline = new THREE.RenderPipeline(renderer);
  const scenePass = pass(scene, camera);
  const sceneColor = scenePass.getTextureNode('output');
  const bloomPass = bloom(sceneColor, 0.9, 0.5, 0.62);
  if (isPhone) { bloomPass.setResolutionScale(0.25); bloomPass._nMips = 2; }   // 2 blur levels: ~3 ms less CPU per frame on the phone
  pipeline.outputNode = sceneColor.add(bloomPass);

  let W = 0, H = 0;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setPixelRatio(QUALITY[qi]);
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    hud.resize(W, H, Math.min(window.devicePixelRatio || 1, 2));
  }
  window.addEventListener('resize', resize);
  resize();

  // ================= game state =================
  let state = 'menu', t = 0, stateT = 0, runT = 0;
  let s = 0, prevS = 0, speed = 45;
  const ship = { u: 0, v: 0, vu: 0, vv: 0 };
  let hull = 3, invuln = 0, slow = 0, energy = 0.5, boosting = false, magnet = 0;
  let score = 0, combo = 0, comboT = 0, newBest = false, lastClose = 0;
  let shake = 0, flash = null, banner = null, popups = [];
  let zones = [], sysCount = 0, nextS = 0, decoS = 0, reachedName = 'THE SUN';
  let obs = [], deco = [], parts = [];
  const stars0 = [];   // per system: { x, y, s, color } of its star (kept after the mesh is disposed)
  let camRoll = 0, camYaw = 0, camPitch = 0, fovNow = 62;

  // ---------- route ----------
  function appendSystem() {
    const zs = bodies.systemZones(sysCount);
    let start = zones.length ? zones[zones.length - 1].end : 0;
    zs.forEach((z, i) => {
      zones.push({ ...z, sys: sysCount, idx: i, count: zs.length, start, end: start + z.len,
        bodyS: start + (z.kind === 'star' ? Math.min(900, z.len * 0.3) : z.len * 0.62),
        body: null, L: null, created: false, disposed: false, announced: false, prevSd: null, crossed: false });
      start += z.len;
    });
    sysCount++;
  }
  function ensureRoute() { while (!zones.length || zones[zones.length - 1].end < s + 26000) appendSystem(); }
  function zoneAt(sv) { for (const z of zones) if (sv >= z.start && sv < z.end) return z; return zones[zones.length - 1]; }
  const difficulty = (z, sv) => z.sys + (z.idx + clamp((sv - z.start) / z.len, 0, 1)) / z.count;

  function bodyPos(z, out) {
    out.x = cx(z.bodyS) + z.L.x * z.body.D;
    out.y = cy(z.bodyS) + z.L.y * z.body.D;
    out.z = s - z.bodyS;
    return out;
  }
  function manageBodies() {
    for (const z of zones) {
      if (z.def && !z.created && z.bodyS - s < 13000) {
        const a = z.kind === 'star' ? rnd(0.15, 0.85) * Math.PI : rnd(0, TAU);   // stars sit to the side / above
        z.L = { x: Math.cos(a) * (z.kind === 'star' ? (Math.random() < 0.5 ? -1 : 1) : 1), y: Math.sin(a) * (z.kind === 'star' ? 0.6 : 1) };
        const n = Math.hypot(z.L.x, z.L.y); z.L.x /= n; z.L.y /= n;
        z.body = bodies.create(z.def, z.L);
        z.created = true;
        if (z.body.isStar) {
          stars0[z.sys] = { x: cx(z.bodyS) + z.L.x * z.body.D, y: cy(z.bodyS) + z.L.y * z.body.D, s: z.bodyS, color: z.body.lightColor };
        }
      }
      if (z.body && !z.disposed && s - z.bodyS > 7000) { z.body.dispose(); z.body = null; z.disposed = true; }
    }
  }

  // ---------- object helpers ----------
  const tmpC = new THREE.Color();
  function addRock(sv, ox, oy, r, extra) {
    const v = (Math.random() * rockPools.length) | 0, idx = rockPools[v].alloc();
    if (idx < 0) return null;
    const o = { type: 'rock', s: sv, ox, oy, r, v, idx, rx: rnd(0, TAU), ry: rnd(0, TAU), sx: rnd(-1.4, 1.4), sy: rnd(-1.4, 1.4), vx: 0, vy: 0, pivot: null };
    if (extra) Object.assign(o, extra);
    rockPools[v].mesh.setColorAt(idx, tmpC.setHSL(rnd(0.03, 0.1), rnd(0.1, 0.35), rnd(0.32, 0.55)));
    obs.push(o);
    return o;
  }
  function addOrb(sv, ox, oy) {
    const idx = orbPool.alloc(); if (idx < 0) return;
    obs.push({ type: 'orb', s: sv, ox, oy, idx, ph: Math.random() * TAU });
  }
  function addThing(type, sv, ox, oy, extra) {
    const o = { type, s: sv, ox, oy, mesh: takeMesh(type) };
    if (extra) Object.assign(o, extra);
    obs.push(o);
    return o;
  }
  function removeObj(o) {
    if (o.type === 'rock') rockPools[o.v].release(o.idx);
    else if (o.type === 'orb') orbPool.release(o.idx);
    else giveMesh(o.type, o.mesh);
    o.dead = true;
  }

  // a safe lane through a pattern: rocks are never placed on it, orbs are
  function makeLane(s0, len) {
    const a = { x: rnd(-12, 12), y: rnd(-10, 10) };
    const b = { x: clamp(a.x + rnd(-12, 12), -14, 14), y: clamp(a.y + rnd(-10, 10), -12, 12) };
    return sv => { const k = clamp((sv - s0) / len, 0, 1); return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) }; };
  }
  function scatterRocks(s0, len, n, rMin, rMax, lane, spread) {
    for (let i = 0, tries = 0; i < n && tries < n * 6; tries++) {
      const sv = s0 + rnd(0, len), a = rnd(0, TAU), rr = Math.sqrt(Math.random()) * (spread || CORR_R + 4), r = rnd(rMin, rMax);
      const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
      if (lane) { const p = lane(sv); if (Math.hypot(x - p.x, y - p.y) < r + 4.6) continue; }
      addRock(sv, x, y, r); i++;
    }
  }
  function laneOrbs(lane, s0, len, n) { for (let i = 0; i < n; i++) { const sv = s0 + len * (i + 0.5) / n, p = lane(sv); addOrb(sv, p.x, p.y); } }

  // ---------- patterns (each returns its length) ----------
  const P = {
    scatter(s0, D) {
      const len = 300, lane = makeLane(s0, len);
      scatterRocks(s0, len, Math.round(6 + D * 4), 1.4, 3.4 + D * 0.4, lane);
      if (Math.random() < 0.7) laneOrbs(lane, s0, len, 6);
      return len;
    },
    belt(s0, D) {
      const len = 440, lane = makeLane(s0, len);
      scatterRocks(s0, len, Math.round(15 + D * 4), 1.6, 4.6, lane);
      laneOrbs(lane, s0, len, 7);
      return len;
    },
    orbs(s0) {
      if (Math.random() < 0.5) {
        const lane = makeLane(s0, 220); laneOrbs(lane, s0, 220, 9);
      } else {
        const R = rnd(6, 11), ph = rnd(0, TAU), dir = Math.random() < 0.5 ? 1 : -1;
        for (let i = 0; i < 14; i++) addOrb(s0 + i * 18, Math.cos(ph + dir * i * 0.45) * R, Math.sin(ph + dir * i * 0.45) * R);
      }
      return 250;
    },
    gate(s0, D) {
      const a = rnd(0, TAU), rr = rnd(0, 10), gx = Math.cos(a) * rr, gy = Math.sin(a) * rr;
      const lane = sv => { const k = clamp((sv - s0) / 120, 0, 1); return { x: gx * k, y: gy * k }; };
      laneOrbs(lane, s0, 110, 5);
      addThing('gate', s0 + 140, gx, gy, { spin: rnd(-1, 1) });
      if (D > 0.5) scatterRocks(s0 + 40, 160, 4, 1.5, 3, sv => ({ x: gx, y: gy }), CORR_R + 4);
      return 200;
    },
    wall(s0, D) {
      const ha = rnd(0, TAU), hr = rnd(0, 10), hx = Math.cos(ha) * hr, hy = Math.sin(ha) * hr;
      const hole = lerp(8, 5.6, clamp(D / 3, 0, 1)), sw = s0 + 160;
      for (let x = -CORR_R - 3; x <= CORR_R + 3; x += 5.4) {
        for (let y = -CORR_R - 3; y <= CORR_R + 3; y += 5.4) {
          const px = x + rnd(-1.2, 1.2), py = y + rnd(-1.2, 1.2), r = rnd(2.2, 3.1);
          if (Math.hypot(px, py) > CORR_R + 3) continue;
          if (Math.hypot(px - hx, py - hy) < hole + r) continue;
          addRock(sw + rnd(-5, 5), px, py, r);
        }
      }
      const lane = sv => { const k = clamp((sv - s0) / 150, 0, 1); return { x: hx * k, y: hy * k }; };
      laneOrbs(lane, s0, 150, 6);
      addOrb(sw, hx, hy);
      return 230;
    },
    spinner(s0, D) {
      const arms = D > 1.5 ? 4 : 3, w = rnd(0.7, 1.1) * (1 + D * 0.12) * (Math.random() < 0.5 ? -1 : 1), a0 = rnd(0, TAU);
      for (let k = 0; k < arms; k++) for (const rad of [7.2, 11.6, 16, 20.4]) {
        addRock(s0 + 120, 0, 0, 2.3, { pivot: { rad, ang0: a0 + k * TAU / arms, w } });
      }
      for (let i = 0; i < 6; i++) addOrb(s0 + 30 + i * 20, 0, 0);
      return 200;
    },
    drift(s0, D) {
      const n = Math.round(3 + D * 1.5);
      for (let i = 0; i < n; i++) {
        const sv = s0 + i * 70 + rnd(0, 30), ta = (sv - s) / Math.max(60, speed);
        const c = { x: rnd(-14, 14), y: rnd(-12, 12) }, a = rnd(0, TAU), vm = rnd(7, 14) * (1 + D * 0.15);
        const vx = Math.cos(a) * vm, vy = Math.sin(a) * vm;
        addRock(sv, c.x - vx * ta, c.y - vy * ta, rnd(2.4, 4.2), { vx, vy });
      }
      return n * 70 + 60;
    },
    comet(s0, D) {
      const sv = s0 + 200, ta = (sv - s) / Math.max(60, speed);
      const c = { x: rnd(-10, 10), y: rnd(-9, 9) }, a = rnd(0, TAU), vm = rnd(42, 64) * (1 + D * 0.1);
      const vx = Math.cos(a) * vm, vy = Math.sin(a) * vm, off = rnd(-0.35, 0.35);
      addThing('comet', sv, c.x - vx * (ta + off), c.y - vy * (ta + off), { vx, vy, r: 3.2 });
      const lane = makeLane(s0, 260); laneOrbs(lane, s0, 260, 5);
      return 280;
    },
    power(s0) {
      const lane = makeLane(s0, 160); laneOrbs(lane, s0, 130, 4);
      const p = lane(s0 + 160);
      addThing(hull < 3 && Math.random() < 0.7 ? 'shield' : 'magnet', s0 + 160, p.x, p.y);
      return 200;
    }
  };
  function pickPattern(z, D) {
    const w = [];
    const add = (f, wt) => { if (wt > 0) w.push([f, wt]); };
    if (z.kind === 'warp') { add(P.orbs, 3); add(P.gate, 3); add(P.scatter, 0.6); }
    else if (z.kind === 'belt') { add(P.belt, 5); add(P.wall, 2); add(P.drift, 1.5); add(P.orbs, 0.8); add(P.spinner, D > 0.4 ? 0.8 : 0); }
    else {
      add(P.scatter, 3); add(P.orbs, 1.6); add(P.gate, 1.2);
      add(P.wall, D > 0.2 ? 1.3 : 0); add(P.drift, D > 0.12 ? 1.1 : 0);
      add(P.spinner, D > 0.4 ? 1 : 0); add(P.comet, D > 0.55 ? 0.8 : 0);
    }
    add(P.power, 0.3 + (hull < 3 ? 0.45 : 0));
    let tot = 0; for (const x of w) tot += x[1];
    let r = Math.random() * tot;
    for (const x of w) { if ((r -= x[1]) <= 0) return x[0]; }
    return w[0][0];
  }
  function ringZoneNear(sv) {
    for (const z of zones) if (z.body && z.body.ring && Math.abs(sv - z.bodyS) < 460) return z;
    return null;
  }
  function spawnPatterns() {
    while (nextS < s + SPAWN_AHEAD) {
      const z = zoneAt(nextS);
      const rz = ringZoneNear(nextS);
      if (rz) {
        // ring crossing: no obstacles, just guide orbs through the safe part of the ring
        if (!rz.guided) {
          rz.guided = true;
          const sr = rz.body.ring.safeRadials.reduce((b, r) => Math.abs(r - rz.body.D) < Math.abs(b - rz.body.D) ? r : b, rz.body.ring.safeRadials[0]);
          const off = rz.body.D - sr;
          for (let i = 0; i < 12; i++) addOrb(rz.bodyS - 360 + i * 34, rz.L.x * off * Math.min(1, i / 5), rz.L.y * off * Math.min(1, i / 5));
        }
        nextS = rz.bodyS + 470;
        continue;
      }
      const D = difficulty(z, nextS);
      const len = nextS < 700 ? P.orbs(nextS) : pickPattern(z, D)(nextS, D);
      nextS += len + lerp(240, 110, clamp(D / 2.5, 0, 1)) * clamp(speed / 120, 0.8, 2.6);
    }
  }
  function spawnDeco() {
    while (decoS < s + 2200) {
      const z = zoneAt(decoS), belt = z.kind === 'belt';
      const n = belt ? 4 : (Math.random() < 0.25 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const idx = decoPool.alloc(); if (idx < 0) break;
        const a = rnd(0, TAU), rr = rnd(38, belt ? 200 : 260);
        deco.push({ s: decoS + rnd(0, 20), x: cx(decoS) + Math.cos(a) * rr, y: cy(decoS) + Math.sin(a) * rr * (belt ? 0.45 : 1),
          r: belt ? rnd(2, 16) : rnd(3, 10), idx, rx: rnd(0, TAU), ry: rnd(0, TAU), sx: rnd(-0.5, 0.5), sy: rnd(-0.5, 0.5) });
        decoPool.mesh.setColorAt(idx, tmpC.setHSL(rnd(0.03, 0.1), rnd(0.1, 0.3), rnd(0.25, 0.45)));
      }
      decoS += 20;
    }
  }

  // ---------- effects ----------
  function burst(x, y, sv, n, col, spd, life, size, carry) {
    for (let i = 0; i < n; i++) {
      const idx = partPool.alloc(); if (idx < 0) break;
      const d = new THREE.Vector3().randomDirection(), k = rnd(0.25, 1) * spd;
      parts.push({ x, y, s: sv, vx: d.x * k, vy: d.y * k, vs: d.z * k + (carry || 0), life: rnd(0.5, 1) * life, max: life, r: rnd(0.5, 1) * size, c: col.clone(), idx });
    }
  }
  function popup(text, sv, x, y, color, size) { popups.push({ text, s: sv, x, y, color, size: size || 20, life: 1.1 }); }
  function showBanner(text, sub) { banner = { text, sub, life: 3.2 }; }

  function hit(msg, x, y, sv) {
    if (invuln > 0 || state !== 'play') return;
    hull--; invuln = 1.6; slow = 1; combo = 0; shake = 0.9;
    flash = { r: 255, g: 40, b: 50, a: 0.55 };
    burst(x, y, s + 12, 40, new THREE.Color(2.2, 1.2, 0.6), 14, 1.0, 0.25, speed * 0.85);
    audio.noise(0.45, 0.55, 900); audio.tone(180, 50, 0.4, 'sawtooth', 0.2);
    vib(hull <= 0 ? 300 : 120);
    if (msg) popup(msg, s + 30, cx(s) + ship.u, cy(s) + ship.v + 3, '#ff6a6a', 22);
    if (hull <= 0) die();
  }
  function die() {
    state = 'dying'; stateT = 0;
    burst(cx(s) + ship.u, cy(s) + ship.v, s + 8, 120, new THREE.Color(3, 2.2, 1.2), 30, 1.6, 0.5);
    audio.noise(1.2, 0.8, 600); audio.tone(120, 30, 1.2, 'sawtooth', 0.3);
    audio.engine(false);
    if (Math.round(score) > best) { best = Math.round(score); newBest = true; store.set('ov_best', best); }
  }

  // ---------- run control ----------
  function resetWorld() {
    for (const o of obs) if (!o.dead) removeObj(o);
    for (const d of deco) decoPool.release(d.idx);
    for (const p of parts) partPool.release(p.idx);
    for (const z of zones) if (z.body && !z.disposed) z.body.dispose();
    obs = []; deco = []; parts = []; popups = []; zones = []; sysCount = 0; stars0.length = 0;
    s = 0; prevS = 0; nextS = 300; decoS = 0;
    ship.u = ship.v = ship.vu = ship.vv = 0;
    ensureRoute(); manageBodies();
  }
  function start() {
    resetWorld();
    state = 'play'; stateT = 0; runT = 0;
    hull = 3; invuln = 0; slow = 0; energy = 0.5; magnet = 0;
    score = 0; combo = 0; comboT = 0; newBest = false; speed = 70; banner = null; reachedName = 'THE SUN';
    calibrateTilt();
    audio.init(); audio.engine(true, 0, false);
    showBanner('DEPARTING', zones[0].name);
  }
  function pause() { if (state === 'play') { state = 'paused'; audio.engine(false); } audio.suspend(); }

  // ================= input =================
  const keys = {};
  let joy = null; const boostPtrs = new Set();
  let tiltRaw = null, tiltZero = 0;
  window.addEventListener('devicemotion', e => {
    const g = e.accelerationIncludingGravity; if (!g || g.x == null) return;
    const a = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * Math.PI / 180;
    tiltRaw = { sx: g.x * Math.cos(a) - g.y * Math.sin(a), sy: g.x * Math.sin(a) + g.y * Math.cos(a), gz: g.z };
  });
  function calibrateTilt() { tiltZero = tiltRaw ? tiltRaw.gz : 4.9; }
  function readInput() {
    let jx = 0, jy = 0;
    if (joy) {
      const dx = joy.x - joy.ox, dy = joy.y - joy.oy, len = Math.hypot(dx, dy), m = Math.min(1, len / joy.radius);
      if (len > 0.001) { jx = dx / len * m; jy = -dy / len * m; }
    } else if (settings.tilt && tiltRaw) {
      jx = clamp(-tiltRaw.sx / (9.81 * 0.42), -1, 1);
      jy = clamp(-(tiltRaw.gz - tiltZero) / (9.81 * 0.35), -1, 1);
    }
    if (keys.ArrowLeft || keys.KeyA) jx = -1; if (keys.ArrowRight || keys.KeyD) jx = 1;
    if (keys.ArrowUp || keys.KeyW) jy = 1; if (keys.ArrowDown || keys.KeyS) jy = -1;
    if (Math.hypot(jx, jy) < 0.07) { jx = 0; jy = 0; }
    if (settings.invert) jy = -jy;
    const boost = boostPtrs.size > 0 || keys.Space || keys.ShiftLeft || keys.ShiftRight;
    return { jx, jy, boost };
  }
  function onButton(id) {
    audio.init();
    if (id === 'start' || id === 'retry') start();
    else if (id === 'home') goHome();
    else if (id === 'pause') pause();
    else if (id === 'resume') { state = 'play'; audio.init(); audio.engine(true, 0, false); calibrateTilt(); }
    else if (id === 'mute') audio.toggleMute();
    else if (id === 'toggleControls') { settings.tilt = !settings.tilt; store.set('ov_tilt', settings.tilt ? '1' : '0'); }
    else if (id === 'toggleInvert') { settings.invert = !settings.invert; store.set('ov_invert', settings.invert ? '1' : '0'); }
    else if (id === 'calibrate') calibrateTilt();
  }
  hudCanvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    const id = hud.hit(e.clientX, e.clientY);
    if (id) { onButton(id); return; }
    if (state !== 'play') return;
    if (e.clientX < W * 0.5) { if (!joy) joy = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: e.clientX, y: e.clientY, radius: Math.min(70, H * 0.16) }; }
    else boostPtrs.add(e.pointerId);
  });
  hudCanvas.addEventListener('pointermove', e => { if (joy && e.pointerId === joy.id) { joy.x = e.clientX; joy.y = e.clientY; } });
  const up = e => { if (joy && e.pointerId === joy.id) joy = null; boostPtrs.delete(e.pointerId); };
  hudCanvas.addEventListener('pointerup', up); hudCanvas.addEventListener('pointercancel', up);
  window.addEventListener('keydown', e => {
    keys[e.code] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.code === 'Enter' && (state === 'menu' || state === 'over')) start();
    if (e.code === 'KeyP' || e.code === 'Escape') { if (state === 'play') pause(); else if (state === 'paused') onButton('resume'); }
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });
  window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
  window.onAppPause = pause;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  // ================= update =================
  let gravX = 0, gravY = 0, inputNow = { jx: 0, jy: 0, boost: false };
  const bp = { x: 0, y: 0, z: 0 };
  function update(dt) {
    t += dt; stateT += dt;
    if (flash) { flash.a -= dt * 1.6; if (flash.a <= 0) flash = null; }
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    shake = Math.max(0, shake - dt * 2);
    for (const p of popups) p.life -= dt;
    popups = popups.filter(p => p.life > 0);

    const playing = state === 'play';
    if (state === 'paused') return;
    ensureRoute(); manageBodies();
    const z = zoneAt(s);

    // ----- speed -----
    inputNow = playing ? readInput() : { jx: Math.sin(t * 0.4) * 0.25, jy: Math.sin(t * 0.27) * 0.2, boost: false };
    boosting = playing && inputNow.boost && energy > 0.02;
    if (boosting) energy = Math.max(0, energy - dt * 0.26);
    let target;
    if (state === 'menu') target = 55;
    else if (state === 'dying' || state === 'over') target = Math.max(0, speed - 120 * dt) * 0.98;
    else {
      runT += dt;
      // ramps fast: ~170 after 30 s, ~230 after 1 min, ~310 after 2 min, ~360 after 3 min; +45 per star system
      const base = Math.min(460, 90 + 330 * (1 - Math.exp(-runT / 110)) + z.sys * 45);
      target = base * (boosting ? 1.55 : 1) * (z.kind === 'warp' ? 1.7 : 1) * (1 - 0.45 * slow);
    }
    speed = lerp(speed, target, 1 - Math.exp(-dt * 2.5));
    slow = Math.max(0, slow - dt * 0.6);
    invuln = Math.max(0, invuln - dt);
    magnet = Math.max(0, magnet - dt);
    prevS = s; s += speed * dt;

    // ----- gravity from nearby bodies -----
    const camX = cx(s) + ship.u, camY = cy(s) + ship.v;
    gravX = 0; gravY = 0;
    for (const zz of zones) {
      const b = zz.body; if (!b || !b.ready) continue;
      bodyPos(zz, bp);
      const dx = bp.x - camX, dy = bp.y - camY, dz = bp.z, d2 = dx * dx + dy * dy + dz * dz, d = Math.sqrt(d2);
      if (d > b.radius * 9 + 2000) continue;
      const acc = Math.min(GRAV_CAP, G * b.mass / d2) * (b.isStar ? 0.12 : 1);
      gravX += acc * dx / d; gravY += acc * dy / d;
    }
    const gl = Math.hypot(gravX, gravY); if (gl > GRAV_CAP) { gravX *= GRAV_CAP / gl; gravY *= GRAV_CAP / gl; }
    if (!playing) { gravX = gravY = 0; }

    // ----- steering -----
    if (state !== 'dying' && state !== 'over') {
      const maxLat = 26 + speed * 0.05, k = 1 - Math.exp(-dt * 5);
      ship.vu = lerp(ship.vu, inputNow.jx * maxLat, k);
      ship.vv = lerp(ship.vv, inputNow.jy * maxLat, k);
      ship.u += (ship.vu + gravX) * dt; ship.v += (ship.vv + gravY) * dt;
      const r = Math.hypot(ship.u, ship.v);
      if (r > CORR_R) { ship.u *= CORR_R / r; ship.v *= CORR_R / r; }
    }

    // ----- announcements -----
    if (playing) {
      for (const zz of zones) {
        if (!zz.announced && s >= zz.start) {
          zz.announced = true;
          if (zz.start === 0) continue;
          if (zz.kind === 'warp') showBanner('WARP DRIVE ENGAGED', 'INTERSTELLAR SPACE');
          else if (zz.idx === 0) showBanner('ARRIVING', bodies.systemName(zz.sys));
          else showBanner('ENTERING', zz.name);
          reachedName = zz.name;
          if (zz.start > 0) { score += 100; audio.tone(660, 990, 0.35, 'sine', 0.12); audio.tone(990, 1320, 0.4, 'sine', 0.1, 0.12); }
        }
      }
    }
    if (playing) { spawnPatterns(); score += speed * dt * 0.05 * (boosting ? 2 : 1); }
    spawnDeco();

    // ----- obstacles -----
    const mult = boosting ? 2 : 1;
    if (playing) { comboT += dt; if (comboT > 2.6) combo = 0; }
    for (const o of obs) {
      if (o.dead) continue;
      if (o.vx) { o.ox += o.vx * dt; o.oy += o.vy * dt; }
      if (o.pivot) { const a = o.pivot.ang0 + o.pivot.w * t; o.ox = Math.cos(a) * o.pivot.rad; o.oy = Math.sin(a) * o.pivot.rad; }
      if (o.type === 'orb' && magnet > 0 && playing && o.s - s < 160 && o.s > s) {
        const k = Math.min(1, dt * 5); o.ox += (ship.u - o.ox) * k; o.oy += (ship.v - o.oy) * k;
      }
      if (playing && prevS < o.s && o.s <= s) {
        const d = Math.hypot(ship.u - o.ox, ship.v - o.oy), wx = cx(o.s) + o.ox, wy = cy(o.s) + o.oy;
        if (o.type === 'rock' || o.type === 'comet') {
          if (d < o.r + SHIP_R) hit(o.type === 'comet' ? 'COMET HIT' : null, wx, wy, o.s);
          else if (d < o.r + SHIP_R + 2.4 && t - lastClose > 0.35 && invuln <= 0) {
            lastClose = t; score += 15 * mult; popup('CLOSE! +' + 15 * mult, o.s, wx, wy + 2, '#9fe6ff', 18);
            audio.tone(900, 1400, 0.08, 'triangle', 0.08);
          }
        } else if (o.type === 'orb') {
          if (d < 2.9 || (magnet > 0 && d < 9)) {
            combo++; comboT = 0;
            const pts = (10 + Math.min(combo, 10) * 2) * mult;
            score += pts; energy = Math.min(1, energy + 0.06);
            popup('+' + pts, o.s, wx, wy + 1.5, '#ffd25a', 18);
            burst(wx, wy, s + 16, 8, new THREE.Color(3, 2, 0.5), 6, 0.4, 0.1, speed);
            const f = 620 * Math.pow(1.05, Math.min(combo, 14)); audio.tone(f, f * 1.5, 0.1, 'sine', 0.13);
            removeObj(o);
          }
        } else if (o.type === 'gate') {
          if (d < 8.3) {
            const perfect = d < 3;
            const pts = (perfect ? 75 : 25) * mult; score += pts; energy = Math.min(1, energy + (perfect ? 0.15 : 0.08));
            popup(perfect ? 'PERFECT +' + pts : 'GATE +' + pts, o.s, wx, wy + 4, '#5fe3ff', perfect ? 26 : 20);
            audio.tone(520, 1040, 0.25, 'triangle', 0.14);
            flash = { r: 80, g: 220, b: 255, a: 0.18 };
          }
        } else if (o.type === 'shield' || o.type === 'magnet') {
          if (d < 3.4) {
            if (o.type === 'shield') { if (hull < 3) { hull++; popup('HULL REPAIRED', o.s, wx, wy + 2, '#7fd8ff', 22); } else { score += 50 * mult; popup('+' + 50 * mult, o.s, wx, wy + 2, '#7fd8ff', 20); } }
            else { magnet = 9; popup('MAGNET', o.s, wx, wy + 2, '#e08aff', 22); }
            flash = { r: 90, g: 170, b: 255, a: 0.3 };
            audio.tone(400, 1200, 0.3, 'sine', 0.15); vib(25);
            removeObj(o);
          }
        }
      }
      if (!o.dead && o.s < s - 40) removeObj(o);
    }
    obs = obs.filter(o => !o.dead);

    // ----- ring crossings -----
    for (const zz of zones) {
      const b = zz.body; if (!b || !b.ring || !b.ready || zz.crossed) continue;
      bodyPos(zz, bp);
      const n = b.ring.normal, dx = camX - bp.x, dy = camY - bp.y, dz = -bp.z;
      const sd = dx * n.x + dy * n.y + dz * n.z;
      if (zz.prevSd !== null && Math.sign(sd) !== Math.sign(zz.prevSd)) {
        zz.crossed = true;
        if (playing) {
          const rx = dx - sd * n.x, ry = dy - sd * n.y, rz = dz - sd * n.z, radial = Math.hypot(rx, ry, rz);
          if (b.ring.solid(radial)) hit('RING IMPACT', camX, camY, s + 10);
          else { score += 150 * mult; popup('RING THREADED +' + 150 * mult, s + 40, camX, camY + 4, '#ffe6a0', 26); audio.tone(440, 1760, 0.5, 'triangle', 0.15); }
        }
      }
      zz.prevSd = sd;
    }

    // ----- deco / particles -----
    for (const d of deco) if (!d.dead && s - d.s > 60) { decoPool.release(d.idx); d.dead = true; }
    deco = deco.filter(d => !d.dead);
    for (const p of parts) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.s += p.vs * dt;
      const k = 1 - 2 * dt; p.vx *= k; p.vy *= k; p.vs *= k; p.life -= dt;
      if (p.life <= 0) { partPool.release(p.idx); p.dead = true; }
    }
    parts = parts.filter(p => !p.dead);

    if (state === 'dying' && stateT > 1.3) { state = 'over'; stateT = 0; }
    if (playing) audio.engine(true, clamp((speed - 70) / 300, 0, 1), boosting);
  }

  // ================= sync scene =================
  const dummy = new THREE.Object3D(), v3 = new THREE.Vector3();
  const lineState = [];
  for (let i = 0; i < LINES; i++) lineState.push({ x: rnd(-60, 60), y: rnd(-40, 40), s: rnd(0, 300), idx: linePool.alloc() });
  function sync(dt) {
    const camX = cx(s) + ship.u, camY = cy(s) + ship.v;
    // camera orientation follows the corridor, banks with steering
    const k = 1 - Math.exp(-dt * 6);
    camYaw = lerp(camYaw, -Math.atan(dcx(s)) - ship.vu * 0.0045, k);
    camPitch = lerp(camPitch, Math.atan(dcy(s)) + ship.vv * 0.0035, k);
    camRoll = lerp(camRoll, clamp(-ship.vu * 0.011, -0.45, 0.45), k);
    camera.position.set(camX, camY, 0);
    camera.rotation.set(camPitch, camYaw, camRoll);
    if (shake > 0) {
      camera.position.x += rnd(-1, 1) * shake * 0.6; camera.position.y += rnd(-1, 1) * shake * 0.6;
      camera.rotation.z += rnd(-1, 1) * shake * 0.03;
    }
    const z = zoneAt(s);
    const warp = z.kind === 'warp' && state === 'play';
    const fovT = clamp(62 + (speed - 80) * 0.035 + (boosting ? 7 : 0) + (warp ? 8 : 0), 62, 92);
    fovNow = lerp(fovNow, fovT * (W < H ? 1.25 : 1), k);
    if (Math.abs(camera.fov - fovNow) > 0.05) { camera.fov = fovNow; camera.updateProjectionMatrix(); }
    sky.position.copy(camera.position);

    // sun light from this system's star
    const st = stars0[z.sys] || stars0[stars0.length - 1];
    if (st) {
      v3.set(st.x - camX, st.y - camY, s - st.s).normalize();
      uSunDir.value.copy(v3);
      sunLight.position.copy(camera.position).addScaledVector(v3, 100);
      sunLight.target.position.copy(camera.position);
      if (st.color) sunLight.color.copy(st.color);
      uNebA.value.setHSL((0.62 + z.sys * 0.23) % 1, 0.7, 0.33);
      uNebB.value.setHSL((0.88 + z.sys * 0.31) % 1, 0.6, 0.28);
    }

    // bodies
    for (const zz of zones) {
      if (!zz.body) continue;
      bodyPos(zz, bp);
      zz.body.group.position.set(bp.x, bp.y, bp.z);
      zz.body.update(dt, camera);
    }
    bodies.update(dt);

    // obstacles
    for (const o of obs) {
      const x = cx(o.s) + o.ox, y = cy(o.s) + o.oy, zr = s - o.s;
      if (o.type === 'rock') {
        dummy.position.set(x, y, zr);
        dummy.rotation.set(o.rx + t * o.sx, o.ry + t * o.sy, 0);
        dummy.scale.setScalar(o.r); dummy.updateMatrix();
        rockPools[o.v].mesh.setMatrixAt(o.idx, dummy.matrix);
      } else if (o.type === 'orb') {
        dummy.position.set(x, y, zr); dummy.rotation.set(t * 2 + o.ph, t * 3, 0);
        dummy.scale.setScalar(1 + 0.15 * Math.sin(t * 6 + o.ph)); dummy.updateMatrix();
        orbPool.mesh.setMatrixAt(o.idx, dummy.matrix);
      } else {
        o.mesh.position.set(x, y, zr);
        if (o.type === 'gate') { o.mesh.rotation.z += dt * 0.4; o.mesh.userData.inner.rotation.z -= dt * 1.6; }
        else if (o.type === 'shield' || o.type === 'magnet') { o.mesh.rotation.y += dt * 2; o.mesh.rotation.x += dt * 0.7; }
        else if (o.type === 'comet') {
          v3.set(-o.vx, -o.vy, 0).normalize();
          o.mesh.userData.tail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3);
        }
      }
    }
    for (const d of deco) {
      dummy.position.set(d.x, d.y, s - d.s); dummy.rotation.set(d.rx + t * d.sx, d.ry + t * d.sy, 0);
      dummy.scale.setScalar(d.r); dummy.updateMatrix(); decoPool.mesh.setMatrixAt(d.idx, dummy.matrix);
    }
    for (const p of parts) {
      const kk = Math.max(0, p.life / p.max);
      dummy.position.set(p.x, p.y, s - p.s); dummy.rotation.set(p.x, p.y, 0);
      dummy.scale.setScalar(p.r * (0.3 + 0.7 * kk)); dummy.updateMatrix();
      partPool.mesh.setMatrixAt(p.idx, dummy.matrix);
      partPool.mesh.setColorAt(p.idx, tmpC.copy(p.c).multiplyScalar(kk));
    }
    // speed streaks
    const len = clamp(speed * 0.05, 0.4, 20) * (boosting ? 1.6 : 1) * (warp ? 1.8 : 1);
    lineMat.color.setRGB(warp ? 0.5 : 0.45, warp ? 0.8 : 0.62, warp ? 1.6 : 0.95).multiplyScalar(clamp((speed - 30) / 150, 0.15, 1.2));
    for (const l of lineState) {
      if (s - l.s > 10 || Math.abs(l.x - camX) > 70 || Math.abs(l.y - camY) > 50) {
        l.s = s + rnd(40, 320); l.x = camX + rnd(-60, 60); l.y = camY + rnd(-40, 40);
      }
      dummy.position.set(l.x, l.y, s - l.s); dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.05, 0.05, len); dummy.updateMatrix();
      linePool.mesh.setMatrixAt(l.idx, dummy.matrix);
    }
    for (const p of rockPools) p.flush();
    decoPool.flush(); orbPool.flush(); partPool.flush(); linePool.flush();

    cockpit.update(dt, { boost: boosting, hull, speedFrac: clamp((speed - 70) / 300, 0, 1), t, damageFlash: flash && flash.r > 200 && flash.g < 100 ? flash.a : 0 });
  }

  // ================= HUD state =================
  const proj = new THREE.Vector3();
  function project(x, y, z) {
    proj.set(x, y, z).project(camera);
    if (proj.z > 1 || proj.z < -1) return null;
    return { x: (proj.x + 1) / 2 * W, y: (1 - proj.y) / 2 * H };
  }
  let fps = 0;
  function hudState() {
    const z = zoneAt(s);
    let next = null;
    for (const zz of zones) if (zz.def && zz.bodyS > s) { next = zz; break; }
    const warnings = [];
    if (state === 'play') {
      const gl = Math.hypot(gravX, gravY);
      if (gl > 4) warnings.push({ text: 'GRAVITY WELL', dir: { x: gravX / gl, y: -gravY / gl } });
      for (const o of obs) if (o.type === 'comet' && o.s > s && o.s - s < speed * 2.6) {
        const p = project(cx(o.s) + o.ox, cy(o.s) + o.oy, s - o.s);
        const dir = p ? { x: p.x - W / 2, y: p.y - H / 2 } : null;
        if (dir) { const l = Math.hypot(dir.x, dir.y) || 1; dir.x /= l; dir.y /= l; }
        warnings.push({ text: 'COMET INCOMING', dir }); break;
      }
      for (const zz of zones) if (zz.body && zz.body.ring && !zz.crossed && zz.bodyS - s > 0 && zz.bodyS - s < speed * 4.5) { warnings.push({ text: 'RING CROSSING — FIND THE GAP', dir: null }); break; }
      if (hull === 1) warnings.push({ text: 'HULL CRITICAL', dir: null });
    }
    const pops = [];
    for (const p of popups) {
      const q = project(p.x, p.y, s - p.s); if (!q) continue;
      pops.push({ text: p.text, x: q.x, y: q.y - (1.1 - p.life) * 40, color: p.color, alpha: Math.min(1, p.life * 2), size: p.size });
    }
    return {
      mode: state === 'dying' ? 'play' : state, t,
      fps, backend: backendName, quality: QUALITY[qi], perfLines: perfLines(perf.stats),
      score: Math.round(score), best, newBest, mult: boosting ? 2 : 1, combo,
      speedKmS: speed * 0.21, hull: Math.max(0, hull), maxHull: 3, boost: energy, boosting, magnet,
      zoneName: z.name, nextName: next ? next.name : '', nextDistKm: next ? Math.max(0, Math.round((next.bodyS - s) * KM)) : 0,
      zoneProgress: clamp((s - z.start) / z.len, 0, 1), systemName: bodies.systemName(z.sys),
      banner: banner ? { text: banner.text, sub: banner.sub, alpha: Math.min(1, banner.life * 1.5, (3.2 - banner.life) * 3) } : null,
      warnings, popups: pops,
      joystick: joy ? { ox: joy.ox, oy: joy.oy, x: joy.x, y: joy.y, radius: joy.radius } : null,
      tiltMode: settings.tilt, invertY: settings.invert, muted: audio.muted,
      flash: flash ? { r: flash.r, g: flash.g, b: flash.b, a: Math.max(0, flash.a) } : null,
      edge: state === 'play' ? clamp((Math.hypot(ship.u, ship.v) / CORR_R - 0.78) / 0.22, 0, 1) : 0,
      reachedName, distanceKm: Math.round(s * KM),
      showHelp: state === 'play' && runT < 6
    };
  }

  // test hooks for automated checks
  window.__ov = {
    get state() { return state; }, get s() { return s; }, get speed() { return speed; }, get hull() { return hull; },
    get score() { return Math.round(score); }, get fps() { return fps; }, get perf() { return perf.stats; }, get zone() { return zoneAt(s).name; },
    get ship() { return ship; }, get obs() { return obs; }, keys, start, setHull(h) { hull = h; },
    warpTo(sv) { s = sv; prevS = sv; nextS = sv + 300; decoS = sv; }
  };

  // ================= loop =================
  resetWorld();
  let last = performance.now(), fpsFrames = 0, fpsTime = 0, lowTime = 0;
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const raw = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, raw);
    last = now;
    fpsFrames++; fpsTime += raw;
    if (fpsTime >= 0.5) {
      fps = Math.round(fpsFrames / fpsTime);
      perf.sample(fps);
      if (fps < 52 && t > 4 && !document.hidden && state !== 'paused') lowTime += fpsTime; else lowTime = 0;
      if (lowTime >= 2 && qi < QUALITY.length - 1) { qi++; lowTime = 0; resize(); }
      fpsFrames = 0; fpsTime = 0;
    }
    perf.begin();
    update(dt);
    sync(dt);
    bodies.runBakes(isPhone ? 3 : 6);
    pipeline.render();
    hud.draw(hudState());
    perf.end();
  });
}

main().catch(err => {
  console.error(err);
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 16px system-ui;text-align:center;padding:24px;background:#02030a;z-index:9';
  d.textContent = 'Could not start 3D graphics on this device: ' + (err && err.message ? err.message : err);
  document.body.appendChild(d);
});
