// Orbit Dash 3D — three.js (WebGPU renderer, WebGL2 fallback)
import * as THREE from 'three/webgpu';
import { pass, uniform, vec3, float, time, positionLocal, normalView, positionViewDirection,
  mx_fractal_noise_float, mix, texture } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { setOrientation, goHome } from './shared.js';
import { createPerfStats, perfLines } from './perfstats.js';

setOrientation('portrait');

const TAU = Math.PI * 2;
const RINGS = [2.2, 4.0];               // orbit radii (world units)
const PR = 0.3, ROCK_R = 0.36, GEM_R = 0.3;
const rnd = (a, b) => a + Math.random() * (b - a);
const params = new URLSearchParams(location.search);

// ---------- storage ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let best = +store.get('od_best', 0) || 0;
let muted = store.get('od_muted', '0') === '1';

// ---------- audio (synthesized) ----------
let ac = null, master = null;
function initAudio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ac.destination);
  } catch (e) { ac = null; }
}
function tone(f1, f2, dur, type, vol, delay) {
  if (!ac || muted) return;
  const t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(dur, vol) {
  if (!ac || muted) return;
  const len = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; f.type = 'lowpass'; f.frequency.value = 1200; g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(master); s.start();
}
const sfx = {
  tap() { tone(420, 640, 0.08, 'triangle', 0.16); },
  gem(c) { const b = 660 * Math.pow(1.06, Math.min(c, 12)); tone(b, b * 1.5, 0.12, 'sine', 0.22); tone(b * 1.5, b * 2, 0.14, 'sine', 0.15, 0.06); },
  lap() { tone(880, 880, 0.25, 'sine', 0.1); tone(1320, 1320, 0.3, 'sine', 0.08, 0.09); },
  die() { noise(0.5, 0.5); tone(300, 40, 0.6, 'sawtooth', 0.22); }
};
function vib(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

// ---------- nebula texture (baked once on the CPU) ----------
function hash3(x, y, z) {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const l = (a, b, t) => a + (b - a) * t;
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
           l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
function fbm(x, y, z, oct) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, z * f); f *= 2; a *= 0.5; }
  return s;
}
const sstep = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
function bakeNebula(w, h) {
  const data = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) {
    const phi = j / (h - 1) * Math.PI;
    for (let i = 0; i < w; i++) {
      const th = i / w * Math.PI * 2;
      const x = Math.sin(phi) * Math.cos(th), y = Math.cos(phi), z = Math.sin(phi) * Math.sin(th);
      const a = sstep(0.45, 0.85, fbm(x * 2.2 + 3, y * 2.2, z * 2.2, 5));
      const b = sstep(0.5, 0.85, fbm(x * 3.4 + 11, y * 3.4 + 7, z * 3.4, 4));
      const k = (j * w + i) * 4;
      data[k] = a * 255; data[k + 1] = b * 255; data[k + 2] = 0; data[k + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, w, h);
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

// ---------- HUD canvas ----------
const hud = document.getElementById('hud'), hctx = hud.getContext('2d');
let W = 0, H = 0, HDPR = 1, UI = 0;

async function main() {
  // ---------- renderer ----------
  // Phones have dense screens, so MSAA buys little there and costs bandwidth; desktops keep it.
  const isPhone = (window.devicePixelRatio || 1) >= 2 && matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGPURenderer({ antialias: !isPhone, trackTimestamp: true, forceWebGL: params.has('webgl') });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x02030a);
  document.getElementById('app').appendChild(renderer.domElement);
  await renderer.init();
  const backendName = renderer.backend && renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
  console.log('OrbitDash renderer backend: ' + backendName);
  const perf = createPerfStats(renderer);

  const QUALITY = [2, 1.75, 1.5, 1.25, 1, 0.85];   // pixel-ratio steps for adaptive resolution
  let qi = 0;
  while (qi < QUALITY.length - 1 && QUALITY[qi] > (window.devicePixelRatio || 1)) qi++;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 500);
  const ELEV = 0.95;                          // camera tilt above the orbital plane (radians)
  let camDist = 25;

  // lights
  scene.add(new THREE.HemisphereLight(0x5a6cff, 0x1a0820, 0.7));
  const sunLight = new THREE.PointLight(0xffb066, 60, 0, 1.4);
  scene.add(sunLight);

  // ---------- nebula backdrop ----------
  // The noise is baked once into a small texture (R = cloud layer A, G = cloud layer B) on the CPU,
  // so the GPU only does one texture lookup per pixel instead of 7 octaves of 3D noise.
  const uNebA = uniform(new THREE.Color(0x1d3b8a)), uNebB = uniform(new THREE.Color(0x6a1b5a));
  const bgMat = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  const nebTex = bakeNebula(256, 128);
  const neb = texture(nebTex);
  bgMat.colorNode = vec3(0.003, 0.004, 0.012)
    .add(uNebA.mul(neb.r.mul(0.22)))
    .add(uNebB.mul(neb.g.mul(0.16)));
  const bg = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 24), bgMat);
  bg.renderOrder = -1;
  scene.add(bg);

  // ---------- stars ----------
  const STARS = 1400, starGroup = new THREE.Group();
  const stars = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshBasicMaterial(), STARS);
  {
    const m = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < STARS; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(rnd(70, 150));
      m.position.copy(v); m.scale.setScalar(rnd(0.12, 0.32)); m.updateMatrix();
      stars.setMatrixAt(i, m.matrix);
      c.setHSL(rnd(0.55, 0.68), rnd(0.2, 0.6), 0.8).multiplyScalar(Math.random() < 0.04 ? 4 : rnd(0.3, 1.1));
      stars.setColorAt(i, c);
    }
  }
  starGroup.add(stars); scene.add(starGroup);

  // ---------- sun ----------
  const sunMat = new THREE.MeshBasicNodeMaterial();
  const sn = mx_fractal_noise_float(positionLocal.mul(2.6).add(vec3(time.mul(0.18), time.mul(0.11), time.mul(-0.07))), 4, 2.0, 0.5, 1.0);
  const fres = float(1).sub(normalView.dot(positionViewDirection.negate()).abs()).pow(2.0);
  sunMat.colorNode = mix(vec3(1.0, 0.22, 0.02), vec3(1.0, 0.68, 0.22), sn.mul(0.5).add(0.5).clamp())
    .mul(0.95).add(vec3(1.0, 0.35, 0.05).mul(fres).mul(1.2));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.85, 64, 32), sunMat);
  scene.add(sun);

  // ---------- orbits ----------
  const ringMats = [], beadGroups = [];
  for (let i = 0; i < 2; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x66ddff });
    const torus = new THREE.Mesh(new THREE.TorusGeometry(RINGS[i], 0.022, 8, 220), mat);
    torus.rotation.x = Math.PI / 2;
    scene.add(torus);
    const N = i ? 84 : 48;
    const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat, N);
    const m = new THREE.Object3D();
    for (let k = 0; k < N; k++) {
      const a = k / N * TAU;
      m.position.set(Math.cos(a) * RINGS[i], 0, Math.sin(a) * RINGS[i]); m.scale.setScalar(0.045); m.updateMatrix();
      beads.setMatrixAt(k, m.matrix);
    }
    const g = new THREE.Group(); g.add(beads); scene.add(g);
    ringMats.push(mat); beadGroups.push(g);
  }

  // ---------- shared geometry / materials ----------
  function rockGeo(seed) {
    const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      // displacement is a pure function of position so shared vertices stay welded
      const k = 0.8 + 0.2 * Math.sin(v.x * 4.1 + seed) * Math.sin(v.y * 3.3 + seed * 1.7) * Math.sin(v.z * 3.9 + seed * 2.3)
        + 0.08 * Math.sin(v.x * 9 + v.y * 7 + seed);
      p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k);
    }
    g.computeVertexNormals();
    return g;
  }
  const rockGeos = [1, 2, 3, 4, 5, 6].map(s => rockGeo(s * 1.37));
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x6b5866, roughness: 0.9, metalness: 0.05, flatShading: true, emissive: 0xff2050, emissiveIntensity: 0.22 });
  const rockMatMove = new THREE.MeshStandardMaterial({ color: 0x7a5a40, roughness: 0.85, metalness: 0.05, flatShading: true, emissive: 0xff7a10, emissiveIntensity: 0.3 });
  const haloGeo = new THREE.TorusGeometry(0.55, 0.02, 6, 48);
  const haloMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.15, 0.3).multiplyScalar(2.2) });
  const haloMatMove = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.0, 0.45, 0.08).multiplyScalar(2.4) });
  const gemGeo = new THREE.OctahedronGeometry(1, 0);
  const gemMat = new THREE.MeshStandardMaterial({ color: 0x8dffc0, roughness: 0.15, metalness: 0.35, flatShading: true, emissive: 0x22ff88, emissiveIntensity: 1.5 });

  // ---------- player ----------
  const playerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.8, 3.0) });
  const player = new THREE.Mesh(new THREE.SphereGeometry(PR, 32, 16), playerMat);
  const playerLight = new THREE.PointLight(0x66ddff, 10, 6, 1.5);
  player.add(playerLight);
  scene.add(player);

  const TRAIL = 26;
  const trailMat = new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const trailMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), trailMat, TRAIL);
  trailMesh.frustumCulled = false;
  scene.add(trailMesh);

  // ---------- particles ----------
  const MAXP = 700;
  const partMat = new THREE.MeshBasicMaterial({ blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
  const partMesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), partMat, MAXP);
  partMesh.frustumCulled = false;
  partMesh.count = 0;
  scene.add(partMesh);
  partMesh.setColorAt(0, new THREE.Color());   // allocate instanceColor
  trailMesh.setColorAt(0, new THREE.Color());

  // ---------- post-processing: bloom ----------
  const pipeline = new THREE.RenderPipeline(renderer);
  const scenePass = pass(scene, camera);
  const sceneColor = scenePass.getTextureNode('output');
  const bloomPass = bloom(sceneColor, 0.85, 0.45, 0.6);
  if (isPhone) bloomPass.setResolutionScale(0.25);   // glow is blurry anyway; quarter-res saves a lot on phones
  pipeline.outputNode = sceneColor.add(bloomPass);

  // ---------- layout ----------
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    HDPR = Math.min(window.devicePixelRatio || 1, 2);
    hud.width = Math.round(W * HDPR); hud.height = Math.round(H * HDPR);
    UI = Math.min(W, H * 0.62);
    renderer.setPixelRatio(QUALITY[qi]);
    renderer.setSize(W, H);
    camera.aspect = W / H;
    const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), th = tv * camera.aspect;
    const half = RINGS[1] + 0.75;
    camDist = Math.max(half / th * 1.02 + half * Math.cos(ELEV) * 0.45, (half * Math.sin(ELEV) + 1.6) / tv * 1.25);
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- game state ----------
  let state = 'menu', paused = false, t = 0, stateT = 0;
  let objs = [], parts = [], floats = [];
  let score = 0, combo = 0, laps = 0, nextAt = 0, shake = 0, flash = 0, newBest = false, menuFlip = 0;
  const P = { ang: -Math.PI / 2, ring: 1, rf: RINGS[1], start: 0, x: 0, z: 0, trail: [] };

  const progress = () => (P.ang - P.start) / TAU;
  const speed = () => 1.7 + Math.min(1.5, progress() * 0.09);
  const hue = () => (190 + laps * 28) % 360;

  function clearObjs() { for (const o of objs) scene.remove(o.mesh); objs = []; }
  function start() {
    state = 'play'; stateT = 0; paused = false;
    clearObjs(); parts = []; floats = [];
    score = 0; combo = 0; laps = 0; newBest = false;
    P.start = P.ang; P.trail = [];
    nextAt = P.ang + 1.0;
    setHue();
  }

  // ---------- spawning (fair: never two rocks on different orbits too close together) ----------
  const needGap = w => Math.max(0.55, w * 0.32);
  const rockMeet = (a, v, w) => P.ang + w * (a - P.ang) / (w - v);
  function canRock(ring, meet, w) {
    const g = needGap(w);
    for (const o of objs) if (o.type === 'rock' && !o.dead && o.ring !== ring && Math.abs(o.meet - meet) < g) return false;
    return true;
  }
  function addObj(type, ring, a, v, w) {
    const o = { type, ring, ang: a, v: v || 0, born: t, dead: false, fade: 1, counted: false,
      x: 0, z: 0, phase: Math.random() * TAU, spin: new THREE.Vector3(rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)) };
    o.meet = type === 'rock' ? rockMeet(a, o.v, w) : a;
    if (type === 'rock') {
      const g = new THREE.Group();
      o.body = new THREE.Mesh(rockGeos[(Math.random() * rockGeos.length) | 0], o.v ? rockMatMove : rockMat);
      o.body.scale.setScalar(ROCK_R);
      o.body.rotation.set(rnd(0, TAU), rnd(0, TAU), 0);
      const halo = new THREE.Mesh(haloGeo, o.v ? haloMatMove : haloMat);
      halo.rotation.x = Math.PI / 2;
      g.add(o.body, halo);
      o.mesh = g;
    } else {
      o.mesh = new THREE.Mesh(gemGeo, gemMat);
      o.body = o.mesh;
    }
    o.mesh.scale.setScalar(0.001);
    scene.add(o.mesh);
    objs.push(o);
    return o;
  }
  function spawn(w) {
    const prog = progress(), a = P.ang + Math.PI * 1.15, r = Math.random();
    let ring = Math.random() < 0.5 ? 0 : 1;
    if (r < 0.13) {
      if (!objs.some(o => o.type === 'rock' && o.ring === ring && Math.abs(o.meet - a) < 0.4)) addObj('gem', ring, a);
    } else if (r < 0.28) {
      if (!canRock(ring, a, w)) ring = 1 - ring;
      if (canRock(ring, a, w)) { addObj('rock', ring, a, 0, w); addObj('gem', 1 - ring, a); }
    } else if (r < 0.42 && prog > 1.5) {
      const v = -w * rnd(0.35, 0.6), m = rockMeet(a, v, w);
      if (!canRock(ring, m, w)) ring = 1 - ring;
      if (canRock(ring, m, w)) addObj('rock', ring, a, v, w);
    } else {
      if (!canRock(ring, a, w)) ring = 1 - ring;
      if (canRock(ring, a, w)) addObj('rock', ring, a, 0, w);
    }
    nextAt = P.ang + rnd(0.55, 0.95) * Math.max(0.5, 1 - prog * 0.03);
  }

  // ---------- effects ----------
  function burst(x, y, z, n, col, spd, life, size) {
    for (let i = 0; i < n; i++) {
      const d = new THREE.Vector3().randomDirection(), s = rnd(0.3, 1) * spd;
      d.y *= 0.6;
      parts.push({ x, y, z, vx: d.x * s, vy: d.y * s, vz: d.z * s, life: rnd(0.5, 1) * life, max: life,
        c: new THREE.Color(col), r: rnd(0.5, 1) * (size || 0.07) });
    }
    if (parts.length > MAXP) parts.splice(0, parts.length - MAXP);
  }
  function addFloat(text, x, y, z, color, size) { floats.push({ text, x, y, z, oy: 0, c: color, s: size, life: 1 }); }
  const hueColor = (l, mul) => new THREE.Color().setHSL(hue() / 360, 1, l).multiplyScalar(mul || 1);

  function die() {
    state = 'over'; stateT = 0;
    shake = 0.6; flash = 1;
    burst(P.x, 0, P.z, 90, new THREE.Color(3, 3, 3), 7, 1.2, 0.09);
    burst(P.x, 0, P.z, 60, hueColor(0.6, 3), 4.5, 1.4, 0.08);
    player.visible = false;
    sfx.die(); vib(80);
    if (score > best) { best = score; newBest = true; store.set('od_best', best); }
  }
  function collect(o) {
    o.dead = true; o.fade = 0.35;
    combo++;
    const pts = 3 + Math.min(combo - 1, 7);
    score += pts;
    burst(o.x, 0, o.z, 26, new THREE.Color(0.5, 3, 1.4), 3.5, 0.7, 0.06);
    addFloat('+' + pts, o.x, 0.6, o.z, '#9dffc6', UI * 0.055);
    sfx.gem(combo); vib(12);
  }
  function setHue() {
    const h = hue() / 360;
    playerLight.color.setHSL(h, 1, 0.6);
    uNebA.value.setHSL((h + 0.05) % 1, 0.7, 0.35);
    uNebB.value.setHSL((h + 0.45) % 1, 0.6, 0.3);
  }

  // ---------- update ----------
  function update(dt) {
    t += dt; stateT += dt;
    for (const p of parts) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const k = 1 - 2.2 * dt; p.vx *= k; p.vy *= k; p.vz *= k; p.life -= dt;
    }
    parts = parts.filter(p => p.life > 0);
    for (const f of floats) { f.oy -= UI * 0.12 * dt; f.life -= dt; }
    floats = floats.filter(f => f.life > 0);
    shake = Math.max(0, shake - dt * 1.4);
    flash = Math.max(0, flash - dt * 2.5);

    if (state === 'menu') {
      P.ang += dt * 1.3;
      menuFlip -= dt;
      if (menuFlip <= 0) { P.ring = 1 - P.ring; menuFlip = rnd(0.7, 1.6); }
    }
    if (state === 'menu' || (state === 'play' && !paused)) {
      if (state === 'play') P.ang += speed() * dt;
      P.rf += (RINGS[P.ring] - P.rf) * Math.min(1, dt * 18);
      P.x = Math.cos(P.ang) * P.rf; P.z = Math.sin(P.ang) * P.rf;
      P.trail.unshift({ x: P.x, z: P.z });
      if (P.trail.length > TRAIL) P.trail.pop();
    }
    if (state !== 'play' || paused) return;

    const w = speed();
    const l = Math.floor(progress());
    if (l > laps) {
      laps = l; setHue(); sfx.lap();
      addFloat('LAP ' + (laps + 1), 0, 0.2, 1.55, `hsl(${hue()},100%,75%)`, UI * 0.06);
    }
    if (P.ang >= nextAt) spawn(w);

    for (const o of objs) {
      if (o.dead) continue;
      o.ang += o.v * dt;
      const R = RINGS[o.ring];
      o.x = Math.cos(o.ang) * R; o.z = Math.sin(o.ang) * R;
      const behind = P.ang - o.ang, d = Math.hypot(o.x - P.x, o.z - P.z);
      if (o.type === 'rock') {
        if (d < (PR + ROCK_R) * 0.8) { die(); return; }
        if (!o.counted && behind > 0.25) { o.counted = true; score++; }
      } else {
        if (d < PR + GEM_R + 0.12) collect(o);
        else if (!o.counted && behind > 0.3) { o.counted = true; combo = 0; }
      }
      if (behind > 1.3) o.dead = true;
    }
  }

  // ---------- sync 3D scene with game state ----------
  const easeOutBack = x => { const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const dummy = new THREE.Object3D(), tmpC = new THREE.Color();
  function syncScene(dt) {
    const h = hue() / 360;
    // orbits: the one you're on glows
    for (let i = 0; i < 2; i++) {
      const on = P.ring === i && state !== 'over';
      ringMats[i].color.setHSL(h, 0.9, 0.6).multiplyScalar(on ? 1.6 : 0.35);
      beadGroups[i].rotation.y += dt * (i ? 0.25 : -0.35);
    }
    sun.rotation.y += dt * 0.15;
    sun.scale.setScalar(1 + 0.03 * Math.sin(t * 3));
    starGroup.rotation.y += dt * 0.006;

    // objects
    for (const o of objs) {
      if (o.dead) o.fade -= dt * 3;
      const s = o.dead ? Math.max(0, o.fade) / (o.type === 'gem' ? 0.35 : 1) : easeOutBack(Math.min(1, (t - o.born) / 0.35));
      o.mesh.position.set(Math.cos(o.ang) * RINGS[o.ring], 0, Math.sin(o.ang) * RINGS[o.ring]);
      if (o.type === 'rock') {
        o.mesh.scale.setScalar(Math.max(0.001, s));
        o.body.rotation.x += o.spin.x * dt * (o.v ? 2 : 1);
        o.body.rotation.y += o.spin.y * dt;
      } else {
        const gs = o.dead ? 1 + (1 - s) * 1.5 : s;
        o.mesh.scale.set(GEM_R * 0.75 * gs, GEM_R * gs, GEM_R * 0.75 * gs);
        if (o.dead) o.mesh.scale.multiplyScalar(Math.max(0.001, s));
        o.mesh.position.y = 0.12 * Math.sin(t * 3 + o.phase);
        o.mesh.rotation.y += dt * 2.2;
      }
    }
    for (let i = objs.length - 1; i >= 0; i--) {
      if (objs[i].dead && objs[i].fade <= 0) { scene.remove(objs[i].mesh); objs.splice(i, 1); }
    }

    // player + trail
    player.position.set(P.x, 0, P.z);
    player.scale.setScalar(1 + 0.06 * Math.sin(t * 10));
    playerLight.intensity = player.visible ? 10 : 0;
    const showTrail = state !== 'over';
    trailMesh.count = showTrail ? P.trail.length : 0;
    for (let i = 0; i < trailMesh.count; i++) {
      const p = P.trail[i], k = 1 - i / TRAIL;
      dummy.position.set(p.x, 0, p.z); dummy.scale.setScalar(PR * 0.85 * k); dummy.updateMatrix();
      trailMesh.setMatrixAt(i, dummy.matrix);
      trailMesh.setColorAt(i, tmpC.setHSL(h, 1, 0.55).multiplyScalar(0.9 * k * k));
    }
    trailMesh.instanceMatrix.needsUpdate = true;
    if (trailMesh.instanceColor) trailMesh.instanceColor.needsUpdate = true;

    // particles
    partMesh.count = parts.length;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i], k = Math.max(0, p.life / p.max);
      dummy.position.set(p.x, p.y, p.z); dummy.scale.setScalar(p.r * (0.4 + 0.6 * k));
      dummy.rotation.set(p.x * 3, p.z * 3, 0); dummy.updateMatrix();
      partMesh.setMatrixAt(i, dummy.matrix);
      partMesh.setColorAt(i, tmpC.copy(p.c).multiplyScalar(k));
    }
    partMesh.instanceMatrix.needsUpdate = true;
    if (partMesh.instanceColor) partMesh.instanceColor.needsUpdate = true;

    // camera: gentle sway, a slow drift on the menu, shake on impact
    const sway = state === 'menu' ? 1.6 : 0.6;
    const yaw = Math.sin(t * 0.23) * 0.08 * sway, el = ELEV + Math.sin(t * 0.31) * 0.03 * sway;
    camera.position.set(Math.sin(yaw) * Math.cos(el) * camDist, Math.sin(el) * camDist, Math.cos(yaw) * Math.cos(el) * camDist);
    if (shake > 0) camera.position.add(new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).multiplyScalar(shake));
    camera.lookAt(0, 0, -0.9);
  }

  // ---------- HUD ----------
  let fps = 0, fpsFrames = 0, fpsTime = 0, lowTime = 0, fpsLogs = 0;
  function text(str, x, y, size, color, weight, alpha, align) {
    hctx.globalAlpha = alpha === undefined ? 1 : alpha;
    hctx.font = `${weight || 800} ${Math.round(size)}px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`;
    hctx.fillStyle = color; hctx.textAlign = align || 'center'; hctx.textBaseline = 'middle';
    hctx.fillText(str, x, y);
    hctx.globalAlpha = 1;
  }
  function drawMute() {
    const x = W - 34, y = 34, c = 'rgba(255,255,255,0.6)';
    hctx.save(); hctx.strokeStyle = c; hctx.fillStyle = c; hctx.lineWidth = 2; hctx.lineCap = 'round';
    hctx.beginPath(); hctx.moveTo(x - 10, y - 4); hctx.lineTo(x - 5, y - 4); hctx.lineTo(x + 1, y - 10); hctx.lineTo(x + 1, y + 10); hctx.lineTo(x - 5, y + 4); hctx.lineTo(x - 10, y + 4); hctx.closePath(); hctx.fill();
    if (muted) { hctx.beginPath(); hctx.moveTo(x + 5, y - 5); hctx.lineTo(x + 13, y + 5); hctx.moveTo(x + 13, y - 5); hctx.lineTo(x + 5, y + 5); hctx.stroke(); }
    else { hctx.beginPath(); hctx.arc(x + 2, y, 7, -0.8, 0.8); hctx.stroke(); hctx.beginPath(); hctx.arc(x + 2, y, 12, -0.8, 0.8); hctx.stroke(); }
    hctx.restore();
  }
  // back-to-launcher button, left of the mute button (menu / game-over only)
  const HOME_X = () => W - 84, HOME_Y = 34;
  function drawHome() {
    const x = HOME_X(), y = HOME_Y, c = 'rgba(255,255,255,0.6)';
    hctx.save(); hctx.strokeStyle = c; hctx.lineWidth = 2.2; hctx.lineCap = 'round'; hctx.lineJoin = 'round';
    hctx.beginPath(); hctx.moveTo(x + 6, y - 10); hctx.lineTo(x - 4, y); hctx.lineTo(x + 6, y + 10); hctx.stroke();
    hctx.beginPath(); hctx.moveTo(x - 4, y); hctx.lineTo(x + 12, y); hctx.stroke();
    hctx.restore();
  }
  const proj = new THREE.Vector3();
  function drawHUD() {
    hctx.setTransform(HDPR, 0, 0, HDPR, 0, 0);
    hctx.clearRect(0, 0, W, H);
    if (flash > 0) { hctx.fillStyle = `rgba(255,255,255,${flash * 0.5})`; hctx.fillRect(0, 0, W, H); }
    const hu = hue();
    for (const f of floats) {
      proj.set(f.x, f.y, f.z).project(camera);
      text(f.text, (proj.x + 1) / 2 * W, (1 - proj.y) / 2 * H + f.oy, f.s, f.c, 800, Math.min(1, f.life * 2));
    }
    const big = Math.min(UI * 0.15, 72), mid = Math.min(UI * 0.06, 28), small = Math.min(UI * 0.045, 20);
    const pulse = 0.55 + 0.45 * Math.sin(t * 4);
    hctx.shadowColor = 'rgba(0,0,0,0.6)'; hctx.shadowBlur = 8;
    if (state === 'menu') {
      text('ORBIT', W / 2, H * 0.12, big, '#ffffff', 900);
      text('DASH 3D', W / 2, H * 0.12 + big * 0.95, big, `hsl(${hu},100%,70%)`, 900);
      if (best > 0) text('BEST ' + best, W / 2, H * 0.12 + big * 1.9, small, 'rgba(255,255,255,0.65)', 600);
      text('Tap to switch orbits', W / 2, H * 0.84, mid, 'rgba(255,255,255,0.9)', 600);
      text('Dodge rocks  •  Grab gems', W / 2, H * 0.84 + mid * 1.4, small, 'rgba(255,255,255,0.6)', 500);
      text('TAP TO START', W / 2, H * 0.94, mid, '#ffffff', 800, pulse);
    } else if (state === 'play') {
      text(String(score), W / 2, H * 0.09, big, '#ffffff', 900);
      text('BEST ' + Math.max(best, score), W / 2, H * 0.09 + big * 0.75, small, 'rgba(255,255,255,0.55)', 600);
      if (combo > 1) text('GEM x' + combo, W / 2, H * 0.09 + big * 0.75 + small * 1.5, small, '#9dffc6', 700);
      if (paused) {
        hctx.fillStyle = 'rgba(0,0,0,0.55)'; hctx.fillRect(0, 0, W, H);
        text('PAUSED', W / 2, H * 0.5, big * 0.8, '#ffffff', 900);
        text('Tap to resume', W / 2, H * 0.5 + big * 0.8, mid, 'rgba(255,255,255,0.8)', 600, pulse);
      }
    } else {
      const k = Math.min(1, stateT * 3);
      hctx.fillStyle = `rgba(2,3,10,${0.4 * k})`; hctx.fillRect(0, 0, W, H);
      text('SCORE', W / 2, H * 0.12, mid, 'rgba(255,255,255,0.65)', 700, k);
      text(String(score), W / 2, H * 0.12 + big * 0.95, big * 1.3, '#ffffff', 900, k);
      if (newBest) text('NEW BEST!', W / 2, H * 0.12 + big * 2.05, mid, '#ffd25a', 900, k * pulse);
      else text('BEST ' + best, W / 2, H * 0.12 + big * 2.05, mid, 'rgba(255,255,255,0.65)', 700, k);
      if (stateT > 0.7) text('TAP TO RETRY', W / 2, H * 0.92, mid, '#ffffff', 800, pulse);
    }
    // FPS counter
    const fc = fps >= 55 ? '#6dff9a' : fps >= 40 ? '#ffd25a' : '#ff5a6e';
    text(fps + ' FPS', 14, 22, 17, fc, 800, 1, 'left');
    text(backendName + ' · ' + QUALITY[qi] + 'x', 14, 42, 12, 'rgba(255,255,255,0.55)', 600, 1, 'left');
    perfLines(perf.stats).forEach((l, i) => text(l, 14, 58 + i * 14, 11, 'rgba(200,230,255,0.7)', 600, 1, 'left'));
    hctx.shadowBlur = 0;
    drawMute();
    if (state !== 'play') drawHome();
  }

  // ---------- input ----------
  function press(x, y) {
    initAudio();
    if (ac && ac.state === 'suspended') ac.resume();
    if (x !== null && Math.hypot(x - (W - 34), y - 34) < 28) {
      muted = !muted; store.set('od_muted', muted ? '1' : '0');
      if (master) master.gain.value = muted ? 0 : 0.5;
      return;
    }
    if (state !== 'play' && x !== null && Math.hypot(x - HOME_X(), y - HOME_Y) < 26) { goHome(); return; }
    if (state === 'menu') { start(); return; }
    if (state === 'over') { if (stateT > 0.7) { player.visible = true; start(); } return; }
    if (paused) { paused = false; return; }
    P.ring = 1 - P.ring;
    sfx.tap();
    burst(P.x, 0, P.z, 8, hueColor(0.65, 2), 2.5, 0.3, 0.05);
  }
  hud.addEventListener('pointerdown', e => { e.preventDefault(); press(e.clientX, e.clientY); });
  window.addEventListener('keydown', e => {
    if (['Space', 'Enter', 'ArrowUp', 'ArrowDown'].includes(e.code)) { e.preventDefault(); if (!e.repeat) press(null, null); }
    if (e.code === 'KeyP' && state === 'play') paused = !paused;
  });
  function pauseGame() {
    if (state === 'play') paused = true;
    if (ac && ac.state === 'running') ac.suspend();
  }
  window.onAppPause = pauseGame;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame(); });

  // test hooks (used by automated checks)
  window.__od = { get state() { return state; }, get score() { return score; }, get fps() { return fps; },
    get backend() { return backendName; }, get quality() { return QUALITY[qi]; }, get perf() { return perf.stats; }, press, objs: () => objs, P };

  // ---------- loop ----------
  setHue();
  let last = performance.now();
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const raw = Math.max(0, (now - last) / 1000), dt = Math.min(0.05, raw);
    last = now;
    fpsFrames++; fpsTime += raw;
    if (fpsTime >= 0.5) {
      fps = Math.round(fpsFrames / fpsTime);
      perf.sample(fps);
      // adaptive resolution: drop render scale if the device can't hold ~55 FPS
      if (fps < 55 && t > 3 && !document.hidden) lowTime += fpsTime; else lowTime = 0;
      if (lowTime >= 2 && qi < QUALITY.length - 1) { qi++; lowTime = 0; resize(); }
      if (++fpsLogs % 4 === 0) console.log(`OrbitDash fps=${fps} scale=${QUALITY[qi]} state=${state}`);
      fpsFrames = 0; fpsTime = 0;
    }
    perf.begin();
    update(dt);
    syncScene(dt);
    pipeline.render();
    drawHUD();
    perf.end();
  });
}

main().catch(err => {
  console.error(err);
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 16px system-ui;text-align:center;padding:24px;background:#04050c';
  d.textContent = 'Could not start 3D graphics on this device: ' + (err && err.message ? err.message : err);
  document.body.appendChild(d);
});
