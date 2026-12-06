// Voyage: celestial bodies (stars, planets, moons, rings).
// All surface detail is baked on the CPU into textures, incrementally (time-budgeted queue),
// so the GPU only does texture lookups — no per-pixel noise in shaders.
import * as THREE from 'three/webgpu';
import { texture, uv, vec2, vec3, float, mix, time, normalView, normalWorld,
  positionViewDirection, positionLocal } from 'three/tsl';
import { vnoise, fbm, sstep, clamp } from '../shared.js';

const TAU = Math.PI * 2;
const C = hex => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];

// ---------- deterministic RNG ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- colour ramps (allocation-free) ----------
function rampInto(o, stops, t) {
  if (t <= stops[0][0]) { const c = stops[0][1]; o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; return; }
  for (let i = 1; i < stops.length; i++) {
    const b = stops[i];
    if (t <= b[0]) {
      const a = stops[i - 1], k = (t - a[0]) / (b[0] - a[0] || 1), ca = a[1], cb = b[1];
      o[0] = ca[0] + (cb[0] - ca[0]) * k; o[1] = ca[1] + (cb[1] - ca[1]) * k; o[2] = ca[2] + (cb[2] - ca[2]) * k;
      return;
    }
  }
  const c = stops[stops.length - 1][1]; o[0] = c[0]; o[1] = c[1]; o[2] = c[2];
}
function mixInto(o, c, k) { o[0] += (c[0] - o[0]) * k; o[1] += (c[1] - o[1]) * k; o[2] += (c[2] - o[2]) * k; }
function hsl(h, s, l) {
  const c = new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);
  return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
}
const S = (...pairs) => pairs.map(([t, hex]) => [t, typeof hex === 'number' ? C(hex) : hex]);

// ---------- palettes ----------
const PAL = {
  mercury: S([0, 0x2e2925], [0.45, 0x7d746c], [0.75, 0xa89e93], [1, 0xd6cec4]),
  moon: S([0, 0x3a3a3e], [0.5, 0x8c8c90], [0.8, 0xb4b4b6], [1, 0xe0e0e0]),
  venus: S([0, 0x8a5420], [0.35, 0xc48a45], [0.65, 0xe7c27e], [1, 0xfdeac0]),
  ocean: S([0, 0x1d6fae], [0.5, 0x124a8a], [1, 0x071a45]),
  land: S([0, 0x3d7a33], [0.35, 0x2b5a26], [0.6, 0x7d6e45], [0.85, 0xb7a27a], [1, 0xe8e0d0]),
  desert: C(0xd2b27a), ice: C(0xf0f5ff),
  mars: S([0, 0x4a1c0c], [0.4, 0x9c3f1b], [0.7, 0xc96a35], [1, 0xe7a978]),
  marsMoon: S([0, 0x2f2722], [0.6, 0x6e6258], [1, 0x9b8f84]),
  jupiter: S([0, 0x7c4e33], [0.25, 0xb98a61], [0.5, 0xf0dfc2], [0.72, 0xc08655], [0.88, 0x9a6440], [1, 0xeadac0]),
  saturn: S([0, 0x9c7f52], [0.4, 0xd5bd8a], [0.7, 0xeedcae], [1, 0xfaf0d6]),
  uranus: S([0, 0x6fb8c4], [0.5, 0x92d8e0], [1, 0xc4f0f2]),
  neptune: S([0, 0x15307f], [0.45, 0x2d58c6], [0.8, 0x4c7de2], [1, 0x8fb2f5]),
  icyMoon: S([0, 0x6c6460], [0.5, 0xb5aaa0], [1, 0xe8e2da])
};

// ---------- painters: (x,y,z,o) -> o = [r,g,b,a] 0..255 ----------
function makePainter(def) {
  const sd = def.seed || 0;
  switch (def.paint) {
    case 'rocky': {
      const st = def.stops;
      return (x, y, z, o) => {
        const h = fbm(x * 2.2 + sd, y * 2.2, z * 2.2, 5);
        const c = fbm(x * 6.5 + sd * 1.7, y * 6.5, z * 6.5, 3);
        const c2 = fbm(x * 15 + sd, y * 15, z * 15, 2);
        const crater = sstep(0.6, 0.66, c) * 0.18 - sstep(0.66, 0.72, c) * 0.32
          + (sstep(0.62, 0.66, c2) - sstep(0.66, 0.7, c2)) * 0.14;
        rampInto(o, st, (h - 0.5) * 2.4 + 0.5 + crater); o[3] = 255;
      };
    }
    case 'venus': {
      const st = def.stops;
      return (x, y, z, o) => {
        const q = fbm(x * 1.6 + sd, y * 1.6, z * 1.6, 3);
        const h = fbm(x * 2.0 + q * 2.5, y * 3.4 + q * 1.5, z * 2.0 + sd, 5);
        rampInto(o, st, (h - 0.5) * 2.6 + 0.5 + y * 0.06); o[3] = 255;
      };
    }
    case 'earth': {
      const ocean = def.ocean || PAL.ocean, land = def.land || PAL.land, desert = def.desert || PAL.desert, ice = PAL.ice;
      const SEA = def.sea || 0.52;
      return (x, y, z, o) => {
        const h = fbm(x * 1.7 + sd, y * 1.7, z * 1.7, 6);
        const lat = Math.abs(y);
        if (lat + (h - 0.5) * 0.35 > 0.84) { o[0] = ice[0]; o[1] = ice[1]; o[2] = ice[2]; }
        else if (h > SEA) {
          rampInto(o, land, (h - SEA) * 5.5);
          const d = sstep(0.42, 0.12, lat) * sstep(0.45, 0.6, vnoise(x * 5 + sd, y * 5, z * 5));
          mixInto(o, desert, d * 0.8);
        } else rampInto(o, ocean, (SEA - h) * 5);
        o[3] = 255;
      };
    }
    case 'clouds':
      return (x, y, z, o) => {
        const c = fbm(x * 2.4 + sd + 40, y * 3.6, z * 2.4, 5);
        o[0] = 255; o[1] = 255; o[2] = 255; o[3] = sstep(0.5, 0.72, c) * 235;
      };
    case 'mars': {
      const st = def.stops;
      return (x, y, z, o) => {
        const h = fbm(x * 2.0 + sd, y * 2.0, z * 2.0, 5);
        const d = fbm(x * 5 + sd, y * 5, z * 5, 2);
        rampInto(o, st, (h - 0.5) * 2.5 + 0.5 - sstep(0.55, 0.7, d) * 0.25);
        if (Math.abs(y) + (h - 0.5) * 0.2 > 0.9) mixInto(o, [240, 228, 220], 0.9);
        o[3] = 255;
      };
    }
    case 'gas': {
      const st = def.stops, turb = def.turb ?? 0.14, freq = def.freq ?? 13, detail = def.detail ?? 0.6, sp = def.spot;
      return (x, y, z, o) => {
        const w = fbm(x * 1.8 + sd, y * 1.8, z * 1.8, 3) - 0.5;
        const lat = y + w * turb;
        const band = Math.sin(lat * freq + sd) * 0.5 + 0.5;
        const band2 = Math.sin(lat * freq * 2.3 + sd * 1.3) * 0.5 + 0.5;
        const fine = fbm(x * 2.5 + sd, y * 18, z * 2.5, 3) - 0.5;
        rampInto(o, st, band * 0.65 + band2 * 0.2 + fine * detail + 0.08);
        if (sp) {
          const lon = Math.atan2(z, x), la = Math.asin(clamp(y, -1, 1));
          let dl = lon - sp.lon; if (dl > Math.PI) dl -= TAU; if (dl < -Math.PI) dl += TAU;
          const d = (dl / sp.ru) * (dl / sp.ru) + ((la - sp.lat) / sp.rv) * ((la - sp.lat) / sp.rv);
          if (d < 1.4) {
            const k = sstep(1.3, 0.25, d) * (0.8 + 0.2 * Math.sin(d * 14 + w * 6));
            mixInto(o, sp.color, k);
          }
        }
        o[3] = 255;
      };
    }
    case 'star':          // grayscale granulation
      return (x, y, z, o) => {
        const g = fbm(x * 9 + sd, y * 9, z * 9, 4), g2 = vnoise(x * 34 + sd, y * 34, z * 34);
        const v = clamp((g - 0.5) * 2.4 + 0.5 + (g2 - 0.5) * 0.3, 0, 1) * 255;
        o[0] = v; o[1] = v; o[2] = v; o[3] = 255;
      };
  }
  throw new Error('unknown painter ' + def.paint);
}

// ---------- texture cache + incremental bake queue ----------
const texCache = new Map();          // key -> { tex, done, waiters[] }
const queue = [];
const trig = new Map();              // width -> {cos,sin}
const outPx = [0, 0, 0, 255];

function trigFor(w) {
  let t = trig.get(w);
  if (!t) {
    t = { cos: new Float32Array(w), sin: new Float32Array(w) };
    for (let i = 0; i < w; i++) { const th = (i + 0.5) / w * TAU; t.cos[i] = Math.cos(th); t.sin[i] = Math.sin(th); }
    trig.set(w, t);
  }
  return t;
}
function getTex(key, w, h, painter, { srgb = true, mips = true, wrapT = THREE.ClampToEdgeWrapping } = {}) {
  let e = texCache.get(key);
  if (e) return e;
  const data = new Uint8Array(w * h * 4);
  const tex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = wrapT;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = mips ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  tex.generateMipmaps = mips;
  tex.anisotropy = 4;
  e = { tex, done: false, waiters: [] };
  texCache.set(key, e);
  queue.push({ e, w, h, data, painter, row: 0, tr: trigFor(w) });
  return e;
}
function bakeRow(j) {
  const { w, h, data, painter, tr } = j;
  const phi = (j.row + 0.5) / h * Math.PI;           // row 0 = bottom of the sphere (v = 0)
  const sp = Math.sin(phi), y = -Math.cos(phi);
  let k = j.row * w * 4;
  for (let i = 0; i < w; i++, k += 4) {
    // matches THREE.SphereGeometry's uv layout: dir = (-cos(2πu), y, sin(2πu))
    painter(-tr.cos[i] * sp, y, tr.sin[i] * sp, outPx);
    data[k] = outPx[0]; data[k + 1] = outPx[1]; data[k + 2] = outPx[2]; data[k + 3] = outPx[3];
  }
}
function runBakes(budgetMs) {
  if (!queue.length) return;
  const t0 = performance.now();
  while (queue.length) {
    const j = queue[0];
    bakeRow(j);
    if (++j.row >= j.h) {
      queue.shift();
      j.e.tex.needsUpdate = true; j.e.done = true;
      const ws = j.e.waiters.splice(0); for (const cb of ws) cb();
    }
    if (performance.now() - t0 >= budgetMs) break;
  }
}

let glowTex = null;
function getGlowTex() {
  if (glowTex) return glowTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.12, 'rgba(255,255,255,0.75)');
  gr.addColorStop(0.3, 'rgba(255,255,255,0.22)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.05)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  glowTex = new THREE.CanvasTexture(cv); glowTex.colorSpace = THREE.SRGBColorSpace;
  return glowTex;
}

// ---------- system definitions ----------
const PREFIX = ['VELA', 'NOX', 'KORU', 'ZEPHYR', 'ORIA', 'TALOS', 'MYRA', 'ARX', 'CYGNI', 'HELIX', 'SOLEN', 'IKARA', 'DRAVO', 'LUMEN', 'PYXA', 'THESSA'];
const ATMO = {
  earth: { c: [0.35, 0.62, 1.0], p: 2.2, s: 2.2, k: 1.035 },
  venus: { c: [1.0, 0.85, 0.55], p: 2.0, s: 1.8, k: 1.04 },
  mars: { c: [1.0, 0.55, 0.35], p: 3.0, s: 0.9, k: 1.025 },
  jupiter: { c: [1.0, 0.85, 0.65], p: 3.5, s: 0.7, k: 1.02 },
  saturn: { c: [1.0, 0.9, 0.7], p: 3.5, s: 0.6, k: 1.02 },
  uranus: { c: [0.6, 0.95, 1.0], p: 2.6, s: 1.2, k: 1.03 },
  neptune: { c: [0.4, 0.6, 1.0], p: 2.6, s: 1.4, k: 1.03 }
};

function solarSystem() {
  const k = n => '0:' + n;
  return [
    { name: 'THE SUN', kind: 'star', len: 3200, def: { key: k('sun'), name: 'THE SUN', type: 'star', r: 950, color: [1.0, 0.78, 0.45], seed: 3 } },
    { name: 'MERCURY', kind: 'planet', len: 3200, def: { key: k('mercury'), name: 'MERCURY', type: 'rocky', paint: 'rocky', stops: PAL.mercury, r: 42, seed: 11 } },
    { name: 'VENUS', kind: 'planet', len: 3400, def: { key: k('venus'), name: 'VENUS', type: 'rocky', paint: 'venus', stops: PAL.venus, r: 92, seed: 23, atmo: ATMO.venus } },
    { name: 'EARTH', kind: 'planet', len: 3800, def: { key: k('earth'), name: 'EARTH', type: 'rocky', paint: 'earth', r: 100, seed: 37, clouds: true, atmo: ATMO.earth, tilt: 0.41,
      moons: [{ r: 27, stops: PAL.moon }] } },
    { name: 'MARS', kind: 'planet', len: 3600, def: { key: k('mars'), name: 'MARS', type: 'rocky', paint: 'mars', stops: PAL.mars, r: 58, seed: 41, atmo: ATMO.mars, tilt: 0.44,
      moons: [{ r: 9, stops: PAL.marsMoon }, { r: 7, stops: PAL.marsMoon }] } },
    { name: 'ASTEROID BELT', kind: 'belt', len: 6000, def: null },
    { name: 'JUPITER', kind: 'planet', len: 4500, def: { key: k('jupiter'), name: 'JUPITER', type: 'gas', paint: 'gas', stops: PAL.jupiter, r: 430, seed: 5, atmo: ATMO.jupiter,
      turb: 0.14, freq: 13, detail: 0.6, tilt: 0.05, spin: 0.03,
      spot: { lon: 0.6, lat: -0.38, ru: 0.32, rv: 0.13, color: C(0xb5482c) },
      moons: [{ r: 24, stops: S([0, 0x7a6a20], [0.5, 0xd8c060], [1, 0xf3e8a0]) }, { r: 21, stops: PAL.icyMoon }, { r: 34, stops: PAL.moon }, { r: 31, stops: PAL.marsMoon }] } },
    { name: 'SATURN', kind: 'planet', len: 4500, def: { key: k('saturn'), name: 'SATURN', type: 'gas', paint: 'gas', stops: PAL.saturn, r: 300, seed: 9, atmo: ATMO.saturn,
      turb: 0.08, freq: 10, detail: 0.35, tilt: 0.47, spin: 0.028, ring: 'saturn', gap: 38, ringColors: [C(0xc9b48a), C(0xeee0bf)] } },
    { name: 'URANUS', kind: 'planet', len: 4000, def: { key: k('uranus'), name: 'URANUS', type: 'ice', paint: 'gas', stops: PAL.uranus, r: 170, seed: 13, atmo: ATMO.uranus,
      turb: 0.04, freq: 7, detail: 0.12, tilt: 1.7, spin: 0.02, ring: 'uranus', ringColors: [C(0x9fb4c0), C(0xdde8ee)] } },
    { name: 'NEPTUNE', kind: 'planet', len: 4000, def: { key: k('neptune'), name: 'NEPTUNE', type: 'ice', paint: 'gas', stops: PAL.neptune, r: 165, seed: 17, atmo: ATMO.neptune,
      turb: 0.06, freq: 8, detail: 0.2, tilt: 0.49, spin: 0.022,
      spot: { lon: -1.2, lat: -0.35, ru: 0.22, rv: 0.1, color: C(0x0c1a52) },
      moons: [{ r: 18, stops: S([0, 0x8a7a78], [0.5, 0xd8c8c4], [1, 0xfff0ec]) }] } },
    { name: 'INTERSTELLAR SPACE', kind: 'warp', len: 5000, def: null }
  ];
}

function procSystem(sys) {
  const R = mulberry32(sys * 7919 + 13);
  const pick = a => a[Math.floor(R() * a.length)];
  const between = (a, b) => a + R() * (b - a);
  const starName = pick(PREFIX) + '-' + (100 + Math.floor(R() * 900));
  const k = n => sys + ':' + n;
  const starKinds = [
    { color: [1.0, 0.42, 0.22], r: 720 },   // red dwarf
    { color: [0.55, 0.7, 1.15], r: 1150 },  // blue giant
    { color: [1.0, 0.96, 0.9], r: 900 },    // white
    { color: [1.0, 0.8, 0.5], r: 960 }      // yellow
  ];
  const sk = pick(starKinds);
  const zones = [{ name: starName, kind: 'star', len: 3200, def: { key: k('star'), name: starName, type: 'star', r: sk.r, color: sk.color, seed: R() * 50 } }];
  const n = 5 + Math.floor(R() * 4);                     // 5..8 bodies incl. the belt
  const beltAt = 1 + Math.floor(R() * (n - 1));
  const ringAt = (beltAt + 1 + Math.floor(R() * (n - 1))) % n;
  let letter = 0;
  for (let i = 0; i < n; i++) {
    if (i === beltAt) { zones.push({ name: starName + ' BELT', kind: 'belt', len: 6000, def: null }); continue; }
    const name = starName + ' ' + String.fromCharCode(98 + letter++);
    const hue = R(), seed = R() * 100;
    const ringed = i === ringAt || (R() < 0.15);
    let type = ringed ? pick(['gas', 'gas', 'ice']) : pick(['rocky', 'venus', 'earth', 'mars', 'gas', 'ice']);
    let def;
    if (type === 'gas' || type === 'ice') {
      const giant = type === 'gas';
      const r = giant ? between(260, 450) : between(150, 210);
      const stops = giant
        ? S([0, hsl(hue, 0.45, 0.3)], [0.3, hsl(hue + 0.04, 0.45, 0.55)], [0.55, hsl(hue + 0.08, 0.35, 0.82)], [0.8, hsl(hue - 0.03, 0.5, 0.45)], [1, hsl(hue, 0.3, 0.85)])
        : S([0, hsl(hue, 0.5, 0.35)], [0.5, hsl(hue, 0.5, 0.55)], [1, hsl(hue, 0.45, 0.78)]);
      const ac = hsl(hue, 0.6, 0.7);
      def = { key: k('p' + i), name, type, paint: 'gas', stops, r, seed,
        turb: giant ? between(0.08, 0.18) : between(0.03, 0.07), freq: giant ? between(9, 16) : between(5, 9),
        detail: giant ? between(0.35, 0.65) : between(0.1, 0.25), tilt: between(0, 0.6), spin: between(0.015, 0.035),
        atmo: { c: [ac[0] / 255, ac[1] / 255, ac[2] / 255], p: 3, s: 0.9, k: 1.025 },
        spot: R() < 0.5 ? { lon: between(-3, 3), lat: between(-0.5, 0.5), ru: between(0.15, 0.3), rv: between(0.07, 0.13), color: hsl(hue + 0.5, 0.5, 0.35) } : null };
      if (ringed) {
        def.ring = R() < 0.6 ? 'saturn' : 'uranus';
        def.gap = Math.max(28, 38 - (sys - 1) * 5);
        def.ringColors = [hsl(hue + 0.05, 0.25, 0.55), hsl(hue + 0.08, 0.2, 0.85)];
      }
      if (R() < 0.6) { def.moons = []; const m = 1 + Math.floor(R() * 3); for (let j = 0; j < m; j++) def.moons.push({ r: between(12, 30), stops: PAL.moon }); }
    } else {
      const r = between(40, 115);
      if (type === 'rocky') def = { paint: 'rocky', stops: S([0, hsl(hue, 0.15, 0.15)], [0.5, hsl(hue, 0.15, 0.45)], [1, hsl(hue, 0.12, 0.8)]) };
      else if (type === 'venus') def = { paint: 'venus', stops: S([0, hsl(hue, 0.6, 0.3)], [0.4, hsl(hue, 0.55, 0.5)], [0.7, hsl(hue + 0.03, 0.5, 0.7)], [1, hsl(hue, 0.4, 0.9)]), atmo: { c: [1, 0.9, 0.7], p: 2, s: 1.6, k: 1.04 } };
      else if (type === 'earth') def = { paint: 'earth', clouds: true, ocean: S([0, hsl(hue, 0.6, 0.4)], [0.5, hsl(hue, 0.7, 0.28)], [1, hsl(hue, 0.8, 0.12)]),
        land: S([0, hsl(hue + 0.35, 0.4, 0.35)], [0.4, hsl(hue + 0.3, 0.4, 0.25)], [0.7, hsl(hue + 0.1, 0.3, 0.45)], [1, hsl(hue, 0.1, 0.85)]),
        desert: hsl(hue + 0.12, 0.45, 0.6), sea: between(0.47, 0.56), atmo: { c: [0.4, 0.65, 1.0], p: 2.2, s: 2, k: 1.035 } };
      else def = { paint: 'mars', stops: S([0, hsl(hue, 0.6, 0.15)], [0.4, hsl(hue, 0.6, 0.35)], [0.7, hsl(hue + 0.03, 0.55, 0.5)], [1, hsl(hue, 0.5, 0.7)]), atmo: { c: [1, 0.6, 0.4], p: 3, s: 0.8, k: 1.025 } };
      Object.assign(def, { key: k('p' + i), name, type: 'rocky', r, seed, tilt: between(0, 0.5), spin: between(0.02, 0.05) });
      if (R() < 0.5) def.moons = [{ r: between(6, 18), stops: PAL.moon }];
    }
    zones.push({ name, kind: 'planet', len: type === 'gas' || type === 'ice' ? 4500 : Math.round(between(3200, 3800)), def });
  }
  zones.push({ name: 'INTERSTELLAR SPACE', kind: 'warp', len: 5000, def: null });
  return { name: starName, zones };
}

// ---------- module ----------
export function createBodies({ scene, uSunDir, isPhone }) {
  const systems = new Map();
  function sysData(i) {
    let s = systems.get(i);
    if (!s) { s = i === 0 ? { name: 'SOLAR SYSTEM', zones: solarSystem() } : procSystem(i); systems.set(i, s); }
    return s;
  }
  const PLANET_W = 512, PLANET_H = 256, MOON_W = 256, MOON_H = 128;

  function atmoMaterial(a) {
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const ndv = normalView.dot(positionViewDirection).clamp(0, 1);
    const rim = float(1).sub(ndv).pow(a.p);
    const lit = normalWorld.dot(uSunDir).mul(0.8).add(0.3).clamp(0.04, 1.1);
    m.colorNode = vec3(a.c[0], a.c[1], a.c[2]).mul(rim).mul(lit).mul(a.s);
    return m;
  }

  // radial profile for rings: returns { tex, alpha: Float32Array, inner, outer, D, safeRadials }
  function bakeRing(def, r) {
    const N = 512, data = new Uint8Array(N * 4), alpha = new Float32Array(N);
    const [c1, c2] = def.ringColors || [C(0xc9b48a), C(0xeee0bf)];
    let inner, outer, D, safeRadials, isSolidBand;
    if (def.ring === 'saturn') {
      inner = r * 1.3; outer = r * 2.3;
      D = inner + (outer - inner) * 0.55;
      const g = (def.gap || 38) / 2;
      safeRadials = [D];
      isSolidBand = rad => Math.abs(rad - D) >= g;
      for (let i = 0; i < N; i++) {
        const rad = inner + (outer - inner) * i / (N - 1);
        const n = vnoise(rad * 0.045 + def.seed, 0.5, 0.5) * 0.6 + vnoise(rad * 0.21, 3.1, def.seed) * 0.4;
        let a = 0.45 + 0.5 * n;
        a *= Math.min(1, (rad - inner) / 18 + 0.25) * Math.min(1, (outer - rad) / 25 + 0.25);
        const dg = Math.abs(rad - D) - g;                      // crisp, fully clear gap
        if (dg < 0) a = 0; else a *= Math.min(1, 0.35 + dg / 3);
        alpha[i] = a;
        const k = clamp(n * 1.3 - 0.15, 0, 1);
        data[i * 4] = c1[0] + (c2[0] - c1[0]) * k; data[i * 4 + 1] = c1[1] + (c2[1] - c1[1]) * k;
        data[i * 4 + 2] = c1[2] + (c2[2] - c1[2]) * k; data[i * 4 + 3] = a * 255;
      }
    } else {
      D = r * 2.0; inner = r * 1.5; outer = r * 2.4;
      const bands = [[D - 26, D - 20], [D - 3, D + 3], [D + 17, D + 23]];
      safeRadials = [D - 11.5, D + 11.5];
      isSolidBand = rad => bands.some(b => rad >= b[0] && rad <= b[1]);
      for (let i = 0; i < N; i++) {
        const rad = inner + (outer - inner) * i / (N - 1);
        let a = 0.05 + 0.03 * vnoise(rad * 0.1 + def.seed, 1, 2);    // faint dust, never solid
        let col = c1;
        for (const b of bands) {
          const m = Math.min(rad - b[0], b[1] - rad);
          if (m > -0.8) { a = Math.max(a, clamp(0.95 * (m + 0.8) / 1.2, 0, 0.95)); col = c2; }
        }
        alpha[i] = a;
        data[i * 4] = col[0]; data[i * 4 + 1] = col[1]; data[i * 4 + 2] = col[2]; data[i * 4 + 3] = a * 255;
      }
    }
    const tex = new THREE.DataTexture(data, N, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
    tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = tex.minFilter = THREE.LinearFilter;
    tex.generateMipmaps = false; tex.needsUpdate = true;
    // collision = what you see: solid where the band exists and the drawn density is substantial
    const solid = rad => {
      if (rad < inner || rad > outer) return false;
      const a = alpha[Math.round((rad - inner) / (outer - inner) * (N - 1))];
      return a > 0.2 && isSolidBand(rad);
    };
    return { tex, inner, outer, D, safeRadials, solid };
  }

  function ringMaterial(ringTex, inner, outer) {
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false });
    const t = positionLocal.xy.length().sub(inner).div(outer - inner);
    const smp = texture(ringTex, vec2(t, 0.5));
    m.colorNode = smp.rgb.mul(normalWorld.dot(uSunDir).abs().mul(0.75).add(0.3));
    m.opacityNode = smp.a;
    return m;
  }

  function create(def, L) {
    const r = def.r, group = new THREE.Group();
    group.visible = false;
    scene.add(group);
    const sysKey = def.key.split(':')[0];
    const body = { def, radius: r, mass: 0, D: 0, isStar: def.type === 'star', lightColor: null, ready: false, group, ring: null };
    const disposables = [];
    const spinners = [];         // [object3D, rate]
    let glow = null, disposed = false;
    const entries = [];
    const track = m => { disposables.push(m); return m; };

    if (body.isStar) {
      const c = def.color;
      body.lightColor = new THREE.Color(Math.min(1, c[0]), Math.min(1, c[1]), Math.min(1, c[2]));
      body.mass = r * r * r * 2.0;
      body.D = r * 1.3 + 250;
      const e = getTex(def.key + ':gran', 256, 128, makePainter({ paint: 'star', seed: def.seed }), { srgb: false, mips: true, wrapT: THREE.RepeatWrapping });
      entries.push(e);
      const mat = track(new THREE.MeshBasicNodeMaterial());
      const t1 = texture(e.tex, uv().add(vec2(time.mul(0.004), 0))).r;
      const t2 = texture(e.tex, uv().mul(vec2(2.0, 1.6)).add(vec2(time.mul(-0.007), time.mul(0.003)))).r;
      const g = t1.mul(0.6).add(t2.mul(0.4));
      const limb = normalView.dot(positionViewDirection).clamp(0, 1).pow(0.45);
      const dark = vec3(c[0] * 0.75, c[1] * 0.45, c[2] * 0.3), bright = vec3(Math.min(1.2, c[0] * 1.15), Math.min(1.2, c[1] * 1.15 + 0.1), Math.min(1.2, c[2] * 1.15 + 0.15));
      mat.colorNode = mix(dark, bright, g).mul(limb.mul(0.85).add(0.35)).mul(1.5);
      const sphere = new THREE.Mesh(track(new THREE.SphereGeometry(r, 64, 32)), mat);
      group.add(sphere); spinners.push([sphere, 0.01]);
      const gmat = track(new THREE.MeshBasicMaterial({ map: getGlowTex(), color: new THREE.Color(c[0] * 0.75, c[1] * 0.75, c[2] * 0.75),
        transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow = new THREE.Mesh(track(new THREE.PlaneGeometry(r * 4, r * 4)), gmat);
      group.add(glow);
    } else {
      const giant = def.type === 'gas' || def.type === 'ice';
      body.mass = r * r * r * (def.type === 'gas' ? 0.35 : def.type === 'ice' ? 0.5 : 1.0);
      body.D = r * 1.15 + 90;
      const seg = r >= 150 ? [64, 32] : [48, 24];
      const pivot = new THREE.Group(); pivot.rotation.z = def.tilt || 0; group.add(pivot);
      const e = getTex(def.key + ':map', PLANET_W, PLANET_H, makePainter(def));
      entries.push(e);
      const mat = track(new THREE.MeshStandardMaterial({ map: e.tex, roughness: 1, metalness: 0 }));
      const planet = new THREE.Mesh(track(new THREE.SphereGeometry(r, seg[0], seg[1])), mat);
      planet.rotation.y = (def.seed || 0) % TAU;
      pivot.add(planet); spinners.push([planet, def.spin || (giant ? 0.025 : 0.04)]);
      if (def.clouds) {
        const ce = getTex(def.key + ':clouds', PLANET_W, PLANET_H, makePainter({ paint: 'clouds', seed: def.seed }));
        entries.push(ce);
        const cm = track(new THREE.MeshStandardMaterial({ map: ce.tex, transparent: true, depthWrite: false, roughness: 1, metalness: 0 }));
        const clouds = new THREE.Mesh(track(new THREE.SphereGeometry(r * 1.012, seg[0], seg[1])), cm);
        pivot.add(clouds); spinners.push([clouds, (def.spin || 0.04) * 1.35]);
      }
      if (def.atmo) {
        const am = track(atmoMaterial(def.atmo));
        group.add(new THREE.Mesh(track(new THREE.SphereGeometry(r * def.atmo.k, seg[0], seg[1])), am));
      }
      if (def.ring) {
        const rd = bakeRing(def, r);
        disposables.push(rd.tex);
        const tilt = 0.44;                                       // ~25° away from facing the player
        const n = new THREE.Vector3(L.y * Math.sin(tilt), -L.x * Math.sin(tilt), Math.cos(tilt)).normalize();
        const ring = new THREE.Mesh(track(new THREE.RingGeometry(rd.inner, rd.outer, 160, 1)), track(ringMaterial(rd.tex, rd.inner, rd.outer)));
        ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
        ring.renderOrder = 2;
        group.add(ring);
        body.D = rd.D;
        body.ring = { normal: n, solid: rd.solid, safeRadials: rd.safeRadials, inner: rd.inner, outer: rd.outer };
      }
      // moons: on the far side of the planet (+L), kept well clear of the corridor line
      if (def.moons) {
        const Lv = new THREE.Vector3(L.x, L.y, 0), perp = new THREE.Vector3(-L.y, L.x, 0), zA = new THREE.Vector3(0, 0, 1);
        const corr = new THREE.Vector3(-L.x * body.D, -L.y * body.D, 0);   // corridor line passes here (relative to body centre)
        def.moons.forEach((m, mi) => {
          const me = getTex(sysKey + ':moon:' + mi + ':' + def.key, MOON_W, MOON_H, makePainter({ paint: 'rocky', stops: m.stops || PAL.moon, seed: (def.seed || 0) + mi * 7.3 }));
          entries.push(me);
          const ang = (mi / def.moons.length - 0.5) * 2.4 + 0.3;
          const dir = Lv.clone().multiplyScalar(0.9).addScaledVector(perp, Math.sin(ang) * 1.1).addScaledVector(zA, Math.cos(ang * 1.7) * 0.8).normalize();
          let dist = r * (1.5 + mi * 0.45) + m.r * 2;
          const pos = new THREE.Vector3();
          for (let tries = 0; tries < 20; tries++) {
            pos.copy(dir).multiplyScalar(dist);
            const lat = Math.hypot(pos.x - corr.x, pos.y - corr.y);
            if (lat > m.r + 55 && (!body.ring || dist < body.ring.inner - m.r - 10 || dist > body.ring.outer + m.r + 10)) break;
            dist += r * 0.25 + 20;
          }
          const mm = track(new THREE.MeshStandardMaterial({ map: me.tex, roughness: 1, metalness: 0 }));
          const moon = new THREE.Mesh(track(new THREE.SphereGeometry(m.r, 32, 16)), mm);
          moon.position.copy(pos);
          group.add(moon); spinners.push([moon, 0.05 + mi * 0.01]);
        });
      }
    }

    // ready once every texture this body uses is baked
    let pending = 0;
    const done = () => { if (--pending <= 0 && !disposed) { body.ready = true; group.visible = true; } };
    for (const e of entries) if (!e.done) { pending++; e.waiters.push(done); }
    if (pending === 0) { body.ready = true; group.visible = true; }

    body.update = (dt, camera) => {
      for (const [o, rate] of spinners) o.rotation.y += rate * dt;
      if (glow && camera) glow.quaternion.copy(camera.quaternion);
    };
    body.dispose = () => {
      disposed = true;
      scene.remove(group);
      for (const d of disposables) d.dispose();          // baked planet/moon/star textures stay cached
    };
    return body;
  }

  return {
    systemZones: i => sysData(i).zones,
    systemName: i => sysData(i).name,
    create,
    runBakes,
    update() {},
    get baking() { return queue.length; }
  };
}
