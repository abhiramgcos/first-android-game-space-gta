// Frontier planet surface world (World API, docs/ARCHITECTURE.md §7).
// CPU heightmap (161² over 2000², per-face coloured low-poly terrain with a mountain rim), TSL sky dome with sun and an
// alien sky body, scene fog (with dust storms / blizzards), animated hazard plane, cloud layer at the exit altitude,
// GPU weather motes, battlefield + nature props (InstancedPools, spatial-hash colliders), jump pads, boundary wall.
import * as THREE from 'three/webgpu';
import { uniform, positionLocal, positionWorld, mix, smoothstep, vec2, vec3, float, dot, texture, time, uv, sin, abs,
  attribute, fract } from 'three/tsl';
import { mulberry32, hashString } from '../core/util.js';
import { InstancedPool } from '../core/pool.js';
import { ENVIRONMENTS } from './environments.js';
import { PROP_DEFS, buildPadBase, createColliderSet, instantiateColliders, makePropMaterial, createMotes } from './props.js';

const TAU = Math.PI * 2;
const N = 161, SIZE = 2000, HALF = SIZE / 2, CELL = SIZE / (N - 1), INV = 1 / CELL;
const PLAY_R = 900, EXIT_ALT = 420, WALL_R = 945;
const sstep = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
const nowMs = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

// ---------- fast seeded 2D value noise (lattice table) ----------
function makeNoise(seed) {
  const T = new Float32Array(65536);
  let st = (seed >>> 0) || 0x9e3779b9;
  for (let i = 0; i < 65536; i++) { st ^= st << 13; st ^= st >>> 17; st ^= st << 5; T[i] = (st >>> 0) / 4294967296; }
  const CR = Math.cos(0.65), SR = Math.sin(0.65);
  function n2(x, y) {
    const xf = Math.floor(x), yf = Math.floor(y);
    let fx = x - xf, fy = y - yf;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const x0 = xf & 255, x1 = (x0 + 1) & 255, y0 = (yf & 255) << 8, y1 = ((yf + 1) & 255) << 8;
    const a = T[y0 | x0], b = T[y0 | x1], c = T[y1 | x0], d = T[y1 | x1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function fbm(x, y, oct) {
    let s = 0, a = 0.5, n = 0;
    for (let i = 0; i < oct; i++) {
      s += a * n2(x, y); n += a; a *= 0.5;
      const nx = (x * CR - y * SR) * 2.03 + 17.3; y = (x * SR + y * CR) * 2.03 - 9.1; x = nx;
    }
    return s / n;
  }
  function ridged(x, y, oct) {
    let s = 0, a = 0.5, n = 0, w = 1;
    for (let i = 0; i < oct; i++) {
      let v = 1 - Math.abs(n2(x, y) * 2 - 1); v *= v; v *= w; w = Math.min(1, v * 2);
      s += a * v; n += a; a *= 0.5;
      const nx = (x * CR - y * SR) * 2.03 + 17.3; y = (x * SR + y * CR) * 2.03 - 9.1; x = nx;
    }
    return s / n;
  }
  // tileable fbm over the unit square (period p lattice cells at octave 0, p * 2^oct <= 256)
  function n2p(x, y, p) {
    const xf = Math.floor(x), yf = Math.floor(y);
    let fx = x - xf, fy = y - yf;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const x0 = ((xf % p) + p) % p, x1 = (x0 + 1) % p, y0 = (((yf % p) + p) % p) << 8, y1 = (((yf + 1) % p + p) % p) << 8;
    const a = T[y0 | x0], b = T[y0 | x1], c = T[y1 | x0], d = T[y1 | x1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  }
  function pfbm(u, v, p, oct) {
    let s = 0, a = 0.5, n = 0, f = p;
    for (let i = 0; i < oct; i++) { s += a * n2p(u * f, v * f, f); n += a; a *= 0.5; f *= 2; }
    return s / n;
  }
  return { n2, fbm, ridged, pfbm };
}

// Tileable noise texture (R, G = two independent fbm fields) for lava / swamp / water / clouds.
// The CPU data is baked once per session (fixed noise); every world gets its own GPU texture (disposed with it).
const tileCache = new Map();
let tileNoise = null;
function bakeTile(size, period, oct) {
  const key = size + ':' + period + ':' + oct;
  let data = tileCache.get(key);
  if (!data) { data = bakeTileData(size, period, oct); tileCache.set(key, data); }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}
function bakeTileData(size, period, oct) {
  const nz = tileNoise || (tileNoise = makeNoise(0x51ed27));
  const data = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const u = i / size, v = j / size, k = (j * size + i) * 4;
    const a = nz.pfbm(u, v, period, oct), b = nz.pfbm(u + 0.37, v + 0.71, period * 2, oct - 1);
    data[k] = Math.min(255, Math.max(0, (a - 0.5) * 2.2 * 255 + 128));
    data[k + 1] = Math.min(255, Math.max(0, (b - 0.5) * 2.2 * 255 + 128));
    data[k + 2] = 0; data[k + 3] = 255;
  }
  return data;
}

// ---------- terrain styles: (noise, rng) -> { h(x,z), glow?(x,z,y) } ----------
const STYLES = {
  dunes(nz, R) {          // red dune seas + flat-topped mesas with a second tier
    const ang = R() * Math.PI, ca = Math.cos(ang), sa = Math.sin(ang);
    return { h(x, z) {
      let h = (nz.fbm(x / 560, z / 560, 4) - 0.5) * 60 + 14;
      const s = (x * ca + z * sa) / 46 + nz.fbm(x / 310 + 11.3, z / 310 - 5.1, 2) * 7;
      const fr = s - Math.floor(s), dune = fr < 0.72 ? fr / 0.72 : (1 - fr) / 0.28;
      h += dune * dune * 12 * sstep(0.36, 0.64, nz.n2(x / 650 - 3.7, z / 650 + 8.2)) + (nz.n2(x / 45, z / 45) - 0.5) * 2.5;
      const m = nz.fbm(x / 370 + 3.1, z / 370 - 1.7, 3), mesa = sstep(0.585, 0.61, m);
      if (mesa > 0) {
        const top = 68 + sstep(0.665, 0.685, m) * 30 + (nz.n2(x / 60, z / 60) - 0.5) * 3;
        h += (Math.max(h, top) - h) * mesa;
      }
      return h;
    } };
  },
  glacier(nz) {           // ridged glacier ranges, snowfields, frozen lakes flattened to an ice sheet
    return { h(x, z) {
      let h = (nz.fbm(x / 470, z / 470, 4) - 0.42) * 120;
      const r = nz.ridged(x / 360, z / 360, 4);
      h += Math.pow(r, 2.2) * 170 * sstep(0.42, 0.62, nz.fbm(x / 720 + 5.5, z / 720 - 2.2, 3));
      if (h < 9) h += (2 - h) * sstep(9, 3.5, h);
      return h;
    } };
  },
  volcanic(nz, R) {       // rough basalt, lava rivers carved below the lava plane, volcanic cones with glowing calderas
    const cones = [];
    for (let i = 0; i < 3; i++) {
      const a = R() * TAU + i * 2.1, d = 280 + R() * 380;
      cones.push({ x: Math.cos(a) * d, z: Math.sin(a) * d, r: 150 + R() * 80, h: 105 + R() * 50 });
    }
    return {
      h(x, z) {
        let h = (nz.fbm(x / 420, z / 420, 4) - 0.45) * 80 + 22 + (nz.fbm(x / 55, z / 55, 2) - 0.5) * 9;
        let cm = 0;
        for (let i = 0; i < cones.length; i++) {
          const c = cones[i], d = Math.hypot(x - c.x, z - c.z) / c.r;
          if (d < 1) {
            const k = 1 - d; cm = Math.max(cm, k);
            h += Math.pow(k, 1.6) * c.h - (d < 0.17 ? (1 - d / 0.17) * c.h * 0.33 : 0);
          }
        }
        const rv = Math.abs(nz.fbm(x / 520 + 7.7, z / 520 + 1.3, 3) - 0.5);
        const ch = sstep(0.05, 0.012, rv) * (1 - sstep(0.05, 0.4, cm));
        return h + (-9 - h) * ch * 0.95;
      },
      glow(x, z) {
        for (let i = 0; i < cones.length; i++) {
          const c = cones[i], d = Math.hypot(x - c.x, z - c.z) / c.r;
          if (d < 0.12) return 1 - d / 0.12;
        }
        return 0;
      }
    };
  },
  hills(nz) {             // jungle hills with ridges; swamp basins just below the toxic plane
    return { h(x, z) {
      let h = (nz.fbm(x / 400, z / 400, 4) - 0.44) * 140;
      h += Math.pow(nz.ridged(x / 280 + 3, z / 280 - 7, 4), 3) * 60 * sstep(0.45, 0.65, nz.fbm(x / 600, z / 600 + 4, 2));
      if (h < 2) h = 2 + (h - 2) * 0.25;
      return h;
    } };
  },
  islands(nz) {           // archipelago: wide sea, beaches, green islands, a few volcanic peaks
    return { h(x, z) {
      const b = nz.fbm(x / 380, z / 380, 4);
      let h = (b - 0.53) * 240;
      if (h > 0) {
        h = h * 0.5 + Math.pow(Math.max(0, b - 0.62) * 5, 2) * 55;
        h += (nz.fbm(x / 70, z / 70, 2) - 0.5) * 6 * sstep(0, 10, h);
        if (h < 3.5) h *= 0.6;                // flat beaches
      } else h = Math.max(h * 0.7, -42);
      return h;
    } };
  },
  plateaus(nz) {          // terraced violet plateaus + crystal spire ridges
    return { h(x, z) {
      const b = nz.fbm(x / 430, z / 430, 4), t = (b - 0.28) * 7.5, lvl = Math.floor(t), fr = t - lvl;
      let h = (lvl + sstep(0.7, 0.95, fr)) * 30 - 6 + (nz.n2(x / 60, z / 60) - 0.5) * 3;
      h += Math.pow(nz.ridged(x / 110 + 9, z / 110 - 4, 2), 8) * 60 * sstep(0.5, 0.7, nz.fbm(x / 500 - 2, z / 500 + 6, 2));
      return h;
    } };
  }
};

// colour ramp helpers (linear RGB)
function makeRamp(stops) {
  const c = new THREE.Color();
  return stops.map(([t, hex]) => { c.set(hex); return [t, c.r, c.g, c.b]; });
}
function rampInto(o, st, t) {
  if (t <= st[0][0]) { const s = st[0]; o[0] = s[1]; o[1] = s[2]; o[2] = s[3]; return; }
  for (let i = 1; i < st.length; i++) {
    const b = st[i];
    if (t <= b[0]) {
      const a = st[i - 1], k = (t - a[0]) / (b[0] - a[0] || 1);
      o[0] = a[1] + (b[1] - a[1]) * k; o[1] = a[2] + (b[2] - a[2]) * k; o[2] = a[3] + (b[3] - a[3]) * k; return;
    }
  }
  const s = st[st.length - 1]; o[0] = s[1]; o[1] = s[2]; o[2] = s[3];
}
const lin = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
function mixInto(o, c, k) { o[0] += (c[0] - o[0]) * k; o[1] += (c[1] - o[1]) * k; o[2] += (c[2] - o[2]) * k; }

// scratch
const _n = new THREE.Vector3(), _n2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const _m4 = new THREE.Matrix4(), _v = new THREE.Vector3(), _UP = new THREE.Vector3(0, 1, 0), _IDQ = new THREE.Quaternion();
const _col = [0, 0, 0], _tint = new THREE.Color();

export function createSurfaceWorld(ctx, plan) {
  plan = plan || {};
  const t0 = nowMs();
  const env = plan.env || ENVIRONMENTS[plan.envId] || ENVIRONMENTS.desert;   // campaign planets pass a recoloured variant
  const seed = (((plan.seed | 0) >>> 0) ^ hashString('surface:' + env.id)) >>> 0;
  const R = mulberry32(seed);
  const isPhone = !!(ctx && ctx.isPhone);
  const nz = makeNoise(seed);
  const group = new THREE.Group(); group.name = 'world:surface:' + env.id;
  const geos = [], mats = [], texs = [], pools = [];
  const hazardLevel = env.hazard ? 0 : null;
  const minLand = hazardLevel === null ? -1e9 : hazardLevel + 2.5;

  // ============ heightfield ============
  const H = new Float32Array(N * N);
  const style = (STYLES[env.terrain.style] || STYLES.hills)(nz, R);
  const rimH = env.terrain.rim || 220;
  for (let j = 0, k = 0; j < N; j++) {
    const z = -HALF + j * CELL;
    for (let i = 0; i < N; i++, k++) {
      const x = -HALF + i * CELL, r = Math.sqrt(x * x + z * z);
      if (r > 845) {
        const rim = rimH + (nz.fbm(x / 150 + 40.5, z / 150 - 12.5, 2) - 0.5) * 150 + Math.max(0, r - 985) * 0.35;
        if (r >= 985) { H[k] = rim; continue; }               // outside the play area: mountains only
        const h = style.h(x, z);
        H[k] = h + (Math.max(h, rim) - h) * sstep(850, 985, r);
      } else H[k] = style.h(x, z);
    }
  }
  function heightAt(x, z) {
    let gx = (x + HALF) * INV, gz = (z + HALF) * INV;
    if (!(gx >= 0)) gx = 0; else if (gx > N - 1.0001) gx = N - 1.0001;
    if (!(gz >= 0)) gz = 0; else if (gz > N - 1.0001) gz = N - 1.0001;
    const ix = gx | 0, iz = gz | 0, fx = gx - ix, fz = gz - iz, k = iz * N + ix;
    if (fx + fz <= 1) return H[k] + (H[k + 1] - H[k]) * fx + (H[k + N] - H[k]) * fz;
    const h11 = H[k + N + 1];
    return h11 + (H[k + N] - h11) * (1 - fx) + (H[k + 1] - h11) * (1 - fz);
  }
  function groundNormalAt(x, z, out) {
    const e = 2.5;
    out.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e));
    return out.normalize();
  }
  function flatness(x, z, r) {
    const h0 = heightAt(x, z);
    let m = 0;
    for (let a = 0; a < 8; a++) {
      const ang = a * TAU / 8, c = Math.cos(ang), s = Math.sin(ang);
      m = Math.max(m, Math.abs(heightAt(x + c * r, z + s * r) - h0), Math.abs(heightAt(x + c * r * 0.5, z + s * r * 0.5) - h0));
    }
    return m;
  }
  function flatten(x0, z0, rad, blend, target) {
    const r2 = rad + blend;
    const i0 = Math.max(0, Math.floor((x0 - r2 + HALF) * INV)), i1 = Math.min(N - 1, Math.ceil((x0 + r2 + HALF) * INV));
    const j0 = Math.max(0, Math.floor((z0 - r2 + HALF) * INV)), j1 = Math.min(N - 1, Math.ceil((z0 + r2 + HALF) * INV));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const d = Math.hypot(-HALF + i * CELL - x0, -HALF + j * CELL - z0);
      if (d >= r2) continue;
      const k = j * N + i;
      H[k] += (target - H[k]) * (d <= rad ? 1 : sstep(r2, rad, d));
    }
  }

  const tHeights = nowMs();
  // ============ spawn + reserved sites (generators, jump pads) ============
  const spawnA = (env.sunAzimuth || 0) + (R() - 0.5) * 1.1;
  const spawnX = Math.sin(spawnA) * 640, spawnZ = Math.cos(spawnA) * 640;
  const cands = [];
  for (let gz = -780; gz <= 780; gz += 34) for (let gx = -780; gx <= 780; gx += 34) {
    const x = gx + (R() - 0.5) * 28, z = gz + (R() - 0.5) * 28;
    if (x * x + z * z > 770 * 770) continue;
    const h = heightAt(x, z);
    if (h < minLand + 1) continue;
    cands.push({ x, z, h, f: flatness(x, z, 16) });
  }
  const dist2 = (ax, az, bx, bz) => (ax - bx) * (ax - bx) + (az - bz) * (az - bz);
  function pickSpread(list, count, spacing, fromSpawn, maxFlat, avoid, avoidR, rng) {
    const pool = list.filter(c => c.f <= maxFlat && dist2(c.x, c.z, spawnX, spawnZ) >= fromSpawn * fromSpawn &&
      (!avoid || avoid.every(a => dist2(c.x, c.z, a.x, a.z) >= avoidR * avoidR)));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); const t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    const out = [];
    let sp = spacing;
    for (let pass = 0; pass < 5 && out.length < count; pass++, sp *= 0.78) {
      for (let i = 0; i < pool.length && out.length < count; i++) {
        const c = pool[i];
        if (out.indexOf(c) >= 0) continue;
        let ok = true;
        for (let k = 0; k < out.length; k++) if (dist2(c.x, c.z, out[k].x, out[k].z) < sp * sp) { ok = false; break; }
        if (ok) out.push(c);
      }
    }
    return out;
  }
  const nGen = Math.min(9, 3 + Math.floor((plan.index || 0) / 2) + 2);
  let genSites = pickSpread(cands, nGen, 260, 300, 7, null, 0, R);
  if (genSites.length < nGen) genSites = genSites.concat(pickSpread(cands, nGen - genSites.length, 200, 260, 16, genSites, 200, R));
  genSites = genSites.map(c => ({ x: c.x, z: c.z }));
  // jump pads: one near the spawn approach, the rest spread out
  const padSites = [];
  {
    const toC = Math.atan2(-spawnZ, -spawnX);
    let best = null, bestF = 1e9;
    for (let t = 0; t < 40; t++) {
      const a = toC + (R() - 0.5) * 1.2, d = 120 + R() * 110, x = spawnX + Math.cos(a) * d, z = spawnZ + Math.sin(a) * d;
      if (heightAt(x, z) < minLand + 1) continue;
      const f = flatness(x, z, 10);
      if (f < bestF) { bestF = f; best = { x, z, f }; }
    }
    if (best) padSites.push(best);
    const nPads = 7 + (R() < 0.5 ? 1 : 0);
    const more = pickSpread(cands.filter(c => !padSites.some(p => dist2(c.x, c.z, p.x, p.z) < 170 * 170)), nPads - padSites.length, 190, 100, 9, genSites, 70, R);
    for (const c of more) padSites.push({ x: c.x, z: c.z, f: c.f });
  }
  // flatten generator platforms and pads
  for (const s of genSites) { const t = (heightAt(s.x, s.z) * 2 + heightAt(s.x + 12, s.z) + heightAt(s.x - 12, s.z) + heightAt(s.x, s.z + 12) + heightAt(s.x, s.z - 12)) / 6; s.y = Math.max(t, minLand + 0.5); flatten(s.x, s.z, 20, 14, s.y); }
  for (const s of padSites) { s.y = Math.max(heightAt(s.x, s.z), minLand + 0.5); flatten(s.x, s.z, 11, 8, s.y); }

  const tSites = nowMs();
  // ============ craters from the battle ============
  const scorch = new Float32Array(N * N);
  const craters = [];
  const nCr = 14 + Math.floor(R() * 9);
  for (let t = 0; t < nCr * 4 && craters.length < nCr; t++) {
    const a = R() * TAU, d = Math.sqrt(R()) * 790, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (heightAt(x, z) < minLand + 1.5) continue;
    if (genSites.some(s => dist2(x, z, s.x, s.z) < 55 * 55) || padSites.some(s => dist2(x, z, s.x, s.z) < 40 * 40)) continue;
    const cr = 10 + R() * 18;
    craters.push({ x, z, r: cr });
    const depth = cr * 0.34, rim = cr * 0.1, ext = cr * 1.9;
    const i0 = Math.max(0, Math.floor((x - ext + HALF) * INV)), i1 = Math.min(N - 1, Math.ceil((x + ext + HALF) * INV));
    const j0 = Math.max(0, Math.floor((z - ext + HALF) * INV)), j1 = Math.min(N - 1, Math.ceil((z + ext + HALF) * INV));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const dd = Math.hypot(-HALF + i * CELL - x, -HALF + j * CELL - z) / cr;
      if (dd > 1.9) continue;
      const k = j * N + i;
      const e = (dd - 1) / 0.4;
      H[k] += dd < 1 ? -depth * (1 - dd * dd) + rim * dd * dd * dd * dd : rim * Math.exp(-e * e);
      scorch[k] = Math.max(scorch[k], 1 - sstep(0.5, 1.6, dd));
    }
  }
  let maxH = -1e9;
  for (let k = 0; k < N * N; k++) if (H[k] > maxH) maxH = H[k];
  const tTerrain = nowMs();

  // ============ terrain mesh (non-indexed, per-face colour) ============
  const P = env.palette;
  const ramp = makeRamp(P.height), LUT = new Float32Array(1024 * 3);
  for (let i = 0; i < 1024; i++) { rampInto(_col, ramp, -64 + i * 0.5); LUT[i * 3] = _col[0]; LUT[i * 3 + 1] = _col[1]; LUT[i * 3 + 2] = _col[2]; }
  const slopeC = lin(P.slope), slope2C = lin(P.slope2 || P.slope), craterC = lin(P.crater);
  const lakeC = P.lake ? lin(P.lake) : null, shoreC = P.shore ? lin(P.shore) : null;
  const glowC = P.glow ? lin(P.glow) : null, glow2C = P.glow2 ? lin(P.glow2) : glowC;
  const isLava = env.terrain.style === 'volcanic', isCrystal = env.terrain.style === 'plateaus', isIce = env.terrain.style === 'glacier';
  const FACES = (N - 1) * (N - 1) * 2, VERTS = FACES * 3;
  const pos = new Float32Array(VERTS * 3), nor = new Float32Array(VERTS * 3), col = new Float32Array(VERTS * 3);
  const glw = glowC ? new Float32Array(VERTS) : null;
  let w = 0;
  const jit = P.jitter || 0.06, cnoise = P.noise || 6, strata = P.strata || 0;
  const CN = new Float32Array(N * N), SN = strata ? new Float32Array(N * N) : null;
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const x = -HALF + i * CELL, z = -HALF + j * CELL;
    CN[k] = nz.n2(x / 37, z / 37) - 0.5;
    if (SN) SN[k] = nz.n2(x / 50, z / 50) * 4;
  }
  function emit(ax, ay, az, bx, by, bz, cx, cy, cz, sc, fh, cn, sn) {
    let nx = (by - ay) * (cz - az) - (bz - az) * (cy - ay);
    let ny = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
    let nzz = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    const nl = Math.sqrt(nx * nx + ny * ny + nzz * nzz) || 1; nx /= nl; ny /= nl; nzz /= nl;
    const xc = (ax + bx + cx) / 3, yc = (ay + by + cy) / 3, zc = (az + bz + cz) / 3;
    let li = ((yc + cn * cnoise + 64) * 2) | 0;
    li = li < 0 ? 0 : li > 1023 ? 3069 : li * 3;
    _col[0] = LUT[li]; _col[1] = LUT[li + 1]; _col[2] = LUT[li + 2];
    const steep = sstep(P.slopeLo, P.slopeHi, 1 - ny);
    if (isIce && lakeC && Math.abs(yc - 2) < 0.35 && ny > 0.995) mixInto(_col, lakeC, 0.85);
    if (steep > 0) {
      let k2 = 0;
      if (strata) k2 = strata * (0.5 + 0.5 * Math.sin(yc * 0.62 + sn));
      const sr = slopeC[0] + (slope2C[0] - slopeC[0]) * k2, sg = slopeC[1] + (slope2C[1] - slopeC[1]) * k2, sb = slopeC[2] + (slope2C[2] - slopeC[2]) * k2;
      _col[0] += (sr - _col[0]) * steep; _col[1] += (sg - _col[1]) * steep; _col[2] += (sb - _col[2]) * steep;
    }
    if (shoreC && hazardLevel !== null && yc < hazardLevel + 2.5) mixInto(_col, shoreC, sstep(hazardLevel + 2.5, hazardLevel + 0.3, yc) * 0.8);
    if (sc > 0.02) mixInto(_col, craterC, sc * 0.85);
    let g = 0;
    if (glowC) {
      if (isLava) {
        g = sstep(1.8, -0.4, yc) * 0.85;
        if (style.glow && yc > 40) { const cg = style.glow(xc, zc); if (cg > g) g = cg; }
        if (g < 0.3 && steep > 0.5 && nz.n2(xc / 9, zc / 9) > 0.82) g = 0.55;     // glowing cracks
      } else if (isCrystal && steep > 0.35) {
        const v = nz.ridged(xc / 40 + 3, zc / 40 - 1, 1);
        if (v > 0.82) g = (v - 0.82) / 0.18 * 0.9;
      }
      if (g > 0) mixInto(_col, (isCrystal && nz.n2(xc / 70, zc / 70) > 0.5) ? glow2C : glowC, Math.min(1, g * 1.1));
    }
    const shade = 1 + (fh - 0.5) * 2 * jit;
    const r = _col[0] * shade, gg = _col[1] * shade, b = _col[2] * shade;
    for (let t = 0; t < 3; t++) {
      const o = w * 3;
      nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nzz;
      col[o] = r; col[o + 1] = gg; col[o + 2] = b;
      if (glw) glw[w] = g;
      w++;
    }
    const o = (w - 3) * 3;
    pos[o] = ax; pos[o + 1] = ay; pos[o + 2] = az; pos[o + 3] = bx; pos[o + 4] = by; pos[o + 5] = bz; pos[o + 6] = cx; pos[o + 7] = cy; pos[o + 8] = cz;
  }
  let fh = seed;
  for (let j = 0; j < N - 1; j++) {
    const z0 = -HALF + j * CELL, z1 = z0 + CELL;
    for (let i = 0; i < N - 1; i++) {
      const k = j * N + i, x0 = -HALF + i * CELL, x1 = x0 + CELL;
      const h00 = H[k], h10 = H[k + 1], h01 = H[k + N], h11 = H[k + N + 1];
      const s0 = (scorch[k] + scorch[k + 1] + scorch[k + N]) / 3, s1 = (scorch[k + 1] + scorch[k + N] + scorch[k + N + 1]) / 3;
      fh = (Math.imul(fh ^ (fh >>> 15), 2246822507) + 0x9e3779b9) >>> 0;
      const c0 = (CN[k] + CN[k + 1] + CN[k + N]) / 3, c1 = (CN[k + 1] + CN[k + N] + CN[k + N + 1]) / 3;
      const t0s = SN ? (SN[k] + SN[k + 1] + SN[k + N]) / 3 : 0, t1s = SN ? (SN[k + 1] + SN[k + N] + SN[k + N + 1]) / 3 : 0;
      emit(x0, h00, z0, x0, h01, z1, x1, h10, z0, s0, (fh & 1023) / 1023, c0, t0s);
      fh = (Math.imul(fh ^ (fh >>> 13), 3266489909) + 0x7f4a7c15) >>> 0;
      emit(x1, h10, z0, x0, h01, z1, x1, h11, z1, s1, (fh & 1023) / 1023, c1, t1s);
    }
  }
  const tgeo = new THREE.BufferGeometry();
  tgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  tgeo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  tgeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (glw) tgeo.setAttribute('glow', new THREE.BufferAttribute(glw, 1));
  tgeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 60, 0), 1500);
  tgeo.boundingBox = new THREE.Box3(new THREE.Vector3(-HALF, -60, -HALF), new THREE.Vector3(HALF, maxH + 1, HALF));
  const tmat = new THREE.MeshStandardNodeMaterial({ vertexColors: true, flatShading: true, roughness: isIce ? 0.6 : 0.93, metalness: 0 });
  if (glw) tmat.emissiveNode = attribute('color', 'vec3').mul(attribute('glow', 'float'));
  const terrain = new THREE.Mesh(tgeo, tmat);
  terrain.name = 'terrain';
  group.add(terrain); geos.push(tgeo); mats.push(tmat);
  const tMesh = nowMs();

  // ============ sun, lights, sky, fog ============
  const el = env.sunElevation, az = env.sunAzimuth || 0;
  const sunDir = new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)).normalize();
  const sun = new THREE.DirectionalLight(env.sunColor, env.sunIntensity || 2.8);
  sun.position.copy(sunDir).multiplyScalar(800);
  sun.target.position.set(0, 0, 0);
  const hemi = new THREE.HemisphereLight(env.ambientSky || 0xffffff, env.ambientGround || 0x444444, env.ambientIntensity || 1);
  group.add(sun, sun.target, hemi);

  const skyGroup = new THREE.Group(); skyGroup.name = 'sky';
  group.add(skyGroup);
  {
    const geo = new THREE.SphereGeometry(1, 40, 20);
    const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
    const top = uniform(new THREE.Color(env.skyTop)), hor = uniform(new THREE.Color(env.skyHorizon)), fogc = uniform(new THREE.Color(env.fogColor));
    const sunc = uniform(new THREE.Color(env.sunColor)), sd = uniform(sunDir.clone());
    const d = positionLocal.normalize(), y = d.y;
    let c = mix(hor, top, y.max(0).pow(0.55));
    c = mix(c, fogc, float(1).sub(smoothstep(-0.06, 0.1, y)));
    if (env.skyBody) {
      const b = env.skyBody, bd = new THREE.Vector3(b.dir[0], b.dir[1], b.dir[2]).normalize(), sinR = Math.sin(b.size), cosR = Math.cos(b.size);
      const bdN = vec3(bd.x, bd.y, bd.z), dd = dot(d, bdN);
      const disc = smoothstep(cosR, cosR + 0.0012, dd);
      const o = d.sub(bdN.mul(dd)).div(sinR);
      const zz = float(1).sub(dot(o, o)).max(0).sqrt();
      const lit = dot(o.sub(bdN.mul(zz)), sd).max(0).mul(0.9).add(0.07);
      const bc = new THREE.Color(b.color);
      c = mix(c, vec3(bc.r, bc.g, bc.b).mul(lit).add(c.mul(0.3)), disc);
    }
    const s = dot(d, sd).max(0), ss = env.sunSize || 1;
    const disc = smoothstep(Math.cos(0.024 * ss), Math.cos(0.017 * ss), s);
    c = c.add(sunc.mul(disc.mul(7).add(s.pow(48).mul(0.55)).add(s.pow(7).mul(0.16))));
    m.colorNode = c;
    const sky = new THREE.Mesh(geo, m);
    sky.scale.setScalar(5000);
    sky.renderOrder = 20;
    sky.frustumCulled = false;
    skyGroup.add(sky); geos.push(geo); mats.push(m);
  }
  const fogNear0 = env.fogNear, fogFar0 = env.fogFar;
  const fog = new THREE.Fog(env.fogColor, fogNear0, fogFar0);
  if (ctx && ctx.scene) ctx.scene.fog = fog;
  const storms = env.weather && (env.weather.kind === 'dust' || env.weather.kind === 'snow');
  const stormPh = R() * TAU;

  // ============ hazard plane (lava / toxic swamp / water) ============
  let hazardMesh = null;
  const hazardInfo = env.hazard ? { type: env.hazard.type, damagePerSec: env.hazard.damagePerSec, slow: env.hazard.slow || 0 } : null;
  if (env.hazard) {
    const tex = bakeTile(128, 8, 4); texs.push(tex);
    const geo = new THREE.PlaneGeometry(2800, 2800, 1, 1); geo.rotateX(-Math.PI / 2);
    const wuv = positionWorld.xz.div(110);
    const a = texture(tex, wuv.add(vec2(time.mul(0.010), time.mul(0.004)))).r;
    const b = texture(tex, wuv.mul(1.9).add(vec2(time.mul(-0.007), time.mul(0.011)))).g;
    const n = a.mul(0.6).add(b.mul(0.4));
    const pulse = sin(time.mul(1.3).add(n.mul(9))).mul(0.12).add(0.88);
    let m;
    if (env.hazard.type === 'lava') {
      m = new THREE.MeshBasicNodeMaterial();
      const veins = float(1).sub(smoothstep(0.0, 0.05, abs(n.sub(0.5))));
      m.colorNode = mix(vec3(0.15, 0.028, 0.01), vec3(0.95, 0.3, 0.05), smoothstep(0.45, 0.78, n)).mul(pulse).add(vec3(2.2, 0.72, 0.15).mul(veins));
    } else if (env.hazard.type === 'toxic') {
      m = new THREE.MeshBasicNodeMaterial();
      const bub = smoothstep(0.72, 0.8, b);
      m.colorNode = mix(vec3(0.04, 0.09, 0.015), vec3(0.2, 0.46, 0.06), n).add(vec3(0.5, 1.25, 0.22).mul(bub).mul(pulse));
    } else {
      m = new THREE.MeshStandardNodeMaterial({ transparent: true, roughness: 0.16, metalness: 0 });
      m.colorNode = mix(vec3(0.015, 0.09, 0.16), vec3(0.06, 0.28, 0.38), n);
      m.opacityNode = float(0.8);
      m.emissiveNode = vec3(0.45, 0.55, 0.6).mul(smoothstep(0.8, 0.88, b));
    }
    hazardMesh = new THREE.Mesh(geo, m);
    hazardMesh.position.y = hazardLevel;
    hazardMesh.name = 'hazard';
    hazardMesh.frustumCulled = false;
    group.add(hazardMesh); geos.push(geo); mats.push(m);
  }

  const tHaz = nowMs();
  // ============ cloud layer (just below the exit altitude) ============
  if (env.clouds) {
    const cl = env.clouds;
    const tex = bakeTile(128, 4, 5); texs.push(tex);
    const geo = new THREE.PlaneGeometry(5200, 5200, 1, 1); geo.rotateX(-Math.PI / 2);
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide });
    const cuv = positionWorld.xz.div(cl.scale || 1400).add(vec2(time.mul(0.004), time.mul(0.0025)));
    const a = texture(tex, cuv).r, b = texture(tex, cuv.mul(2.3).add(vec2(0.37, 0.61))).g;
    const dens = a.mul(0.72).add(b.mul(0.28));
    const cc = new THREE.Color(cl.color), uc = new THREE.Color(cl.under || cl.color).multiplyScalar(cl.under ? 0.5 : 0.62);
    m.colorNode = mix(vec3(uc.r, uc.g, uc.b), vec3(cc.r, cc.g, cc.b), smoothstep(0.35, 0.8, dens));
    m.opacityNode = smoothstep(cl.cover, cl.cover + 0.2, dens).mul(cl.opacity);
    const clouds = new THREE.Mesh(geo, m);
    clouds.position.y = cl.height || 340;
    clouds.renderOrder = 6;
    clouds.frustumCulled = false;
    clouds.name = 'clouds';
    group.add(clouds); geos.push(geo); mats.push(m);
  }

  // ============ boundary energy wall ============
  const wallNear = uniform(0);
  let wall;
  {
    const geo = new THREE.CylinderGeometry(WALL_R, WALL_R, 700, 128, 1, true); geo.translate(0, 250, 0);
    const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    const u = uv().x.mul(240), v = uv().y;
    const lines = float(1).sub(abs(sin(u.mul(Math.PI)))).pow(24);
    const hl = float(1).sub(abs(sin(v.mul(70 * Math.PI)))).pow(24);
    const scan = smoothstep(0.93, 1.0, fract(v.mul(3).sub(time.mul(0.08))));
    const fadeY = smoothstep(0.0, 0.08, v).mul(float(1).sub(smoothstep(0.4, 1.0, v)));
    const wc = new THREE.Color(env.wall || 0x60e0ff);
    m.colorNode = vec3(wc.r, wc.g, wc.b).mul(lines.add(hl).mul(0.55).add(scan.mul(0.7)).add(0.05)).mul(fadeY).mul(wallNear);
    wall = new THREE.Mesh(geo, m);
    wall.visible = false;
    wall.renderOrder = 7;
    wall.frustumCulled = false;
    wall.name = 'boundary';
    group.add(wall); geos.push(geo); mats.push(m);
  }

  // ============ weather motes ============
  let weather = null;
  const W = env.weather;
  if (W) {
    weather = createMotes({ count: Math.round(W.count * (isPhone ? 0.75 : 1)), box: W.box || 130, size: W.size, color: W.color, opacity: W.opacity,
      additive: !!W.additive, flutter: W.flutter || 0, twinkle: W.twinkle || 0, embers: W.kind === 'ash' ? 0.2 : 0, rng: R });
    group.add(weather.object); mats.push(weather.object.material);
  }

  const tSky = nowMs();
  // ============ props ============
  const cols = createColliderSet(32);
  const propMat = makePropMaterial({ roughness: 0.8, metalness: 0.12 }); mats.push(propMat);
  const pc = env.propColors || {};
  const models = new Map();          // poolKey -> { geometry, colliders }
  const recsByKey = new Map();       // poolKey -> [rec]
  const allRecs = [], explosive = [];
  const reserved = [[spawnX, spawnZ, 45]];
  for (const s of padSites) reserved.push([s.x, s.z, 13]);
  for (const s of genSites) reserved.push([s.x, s.z, 10]);
  function getModel(key, type) {
    let m = models.get(key);
    if (!m) { m = PROP_DEFS[type].build(mulberry32(seed ^ hashString(key)), pc); models.set(key, m); }
    return m;
  }
  function freeAt(x, z, clear) {
    for (let i = 0; i < reserved.length; i++) { const r = reserved[i], rr = r[2] + clear; if (dist2(x, z, r[0], r[1]) < rr * rr) return false; }
    return true;
  }
  const _pp = new THREE.Vector3();
  function addProp(type, x, z, yaw, scale, opt) {
    const def = PROP_DEFS[type];
    if (!def) return null;
    const rr = x * x + z * z;
    if (rr > (def.battle ? 870 * 870 : 975 * 975)) return null;
    const h = heightAt(x, z);
    const minH = def.place ? def.place.minH : 0.6;               // relative to the hazard / sea level (or y = 0)
    if ((hazardLevel !== null || def.place) && h < (hazardLevel ?? 0) + minH) return null;
    if (def.place && def.place.maxH !== undefined && h > def.place.maxH) return null;
    groundNormalAt(x, z, _n);
    const maxSlope = def.place ? def.place.maxSlope : 0.45;
    if (1 - _n.y > maxSlope) return null;
    const clear = def.spacing * scale;
    if (!(opt && opt.force) && !freeAt(x, z, clear)) return null;
    if (cols.overlaps(x, h + clear * 0.5, z, clear)) return null;
    const key = type === 'rock' ? 'rock#' + (allRecs.length % 2) : type;
    const model = getModel(key, type);
    _q.setFromUnitVectors(_UP, _n);
    _q2.copy(_IDQ).slerp(_q, def.align);
    _q.setFromAxisAngle(_UP, yaw);
    _q2.multiply(_q);
    if (opt && opt.tilt) { _q.setFromAxisAngle(_v.set(Math.cos(yaw), 0, -Math.sin(yaw)), opt.tilt); _q2.premultiply(_q); }
    const rec = { type, key, position: new THREE.Vector3(x, h - def.sink * scale, z), quaternion: _q2.clone(), scale,
      center: new THREE.Vector3(), size: 0, colliders: [], pool: null, idx: -1, alive: true,
      destructible: !!def.hp, hp: def.hp ? def.hp * scale : 0, kind: def.kind || type, explosive: !!def.explosive, chainT: 0 };
    _m4.compose(rec.position, rec.quaternion, _v.set(scale, scale, scale));
    instantiateColliders(model.colliders, _m4, scale, rec, rec.colliders);
    for (let i = 0; i < rec.colliders.length; i++) cols.add(rec.colliders[i]);
    if (rec.colliders.length) { rec.center.copy(rec.colliders[0].position); rec.size = rec.colliders[0].radius; } else { rec.center.copy(rec.position); rec.size = scale; }
    allRecs.push(rec);
    let arr = recsByKey.get(key); if (!arr) { arr = []; recsByKey.set(key, arr); } arr.push(rec);
    if (rec.explosive) explosive.push(rec);
    return rec;
  }
  const rs = (def) => def.scale[0] + R() * (def.scale[1] - def.scale[0]);
  const scaleOf = type => rs(PROP_DEFS[type]);

  // fortified generator sites: sandbag arc, bunker facing out, fuel tanks, tank traps
  for (const s of genSites) {
    const a0 = R() * TAU, nb = 3 + Math.floor(R() * 2);
    for (let k = 0; k < nb; k++) {
      const a = a0 + k * (TAU / nb) + (R() - 0.5) * 0.3, rad = 15 + R() * 2.5;
      const x = s.x + Math.cos(a) * rad, z = s.z + Math.sin(a) * rad;
      addProp('sandbags', x, z, Math.atan2(-Math.cos(a), -Math.sin(a)), scaleOf('sandbags'), { force: true });
    }
    const ab = a0 + TAU / nb / 2, rb = 30 + R() * 8, bx = s.x + Math.cos(ab) * rb, bz = s.z + Math.sin(ab) * rb;
    if (addProp('bunker', bx, bz, Math.atan2(Math.cos(ab), Math.sin(ab)), scaleOf('bunker'))) {
      const nt = 2 + Math.floor(R() * 2);
      for (let k = 0; k < nt; k++) {
        const a = ab + Math.PI / 2 + (R() - 0.5) * 0.8, d = 9 + R() * 4;
        addProp('fuelTank', bx + Math.cos(a) * d + (R() - 0.5) * 4, bz + Math.sin(a) * d + (R() - 0.5) * 4, R() * TAU, scaleOf('fuelTank'));
      }
    }
    const ah = a0 + Math.PI + (R() - 0.5), nh = 3 + Math.floor(R() * 3);
    for (let k = 0; k < nh; k++) {
      const a = ah + (k - nh / 2) * 0.22, rad = 26 + R() * 4;
      addProp('barricade', s.x + Math.cos(a) * rad, s.z + Math.sin(a) * rad, R() * TAU, scaleOf('barricade'));
    }
  }
  // high ground (turret sites, comm towers)
  const highs = [];
  for (let gz = -800; gz <= 800; gz += 30) for (let gx = -800; gx <= 800; gx += 30) {
    const x = gx + (R() - 0.5) * 20, z = gz + (R() - 0.5) * 20;
    if (x * x + z * z > 800 * 800) continue;
    const h = heightAt(x, z);
    if (h < minLand + 3) continue;
    let ok = true, sum = 0;
    for (let a = 0; a < 8 && ok; a++) { const hn = heightAt(x + Math.cos(a * TAU / 8) * 34, z + Math.sin(a * TAU / 8) * 34); if (hn > h + 0.5) ok = false; sum += hn; }
    if (ok && 1 - groundNormalAt(x, z, _n).y < 0.3) highs.push({ x, z, h, f: 0, score: h + (h - sum / 8) * 3 });
  }
  highs.sort((a, b) => b.score - a.score);
  // comm towers on the best high ground
  {
    let placed = 0;
    for (let i = 0; i < highs.length && placed < (isPhone ? 2 : 3); i++) {
      const s = highs[i];
      if (genSites.some(g => dist2(s.x, s.z, g.x, g.z) < 60 * 60)) continue;
      if (addProp('commTower', s.x + 6, s.z + 4, R() * TAU, scaleOf('commTower'))) placed++;
    }
  }
  // outposts away from the generator sites
  const outposts = pickSpread(cands, isPhone ? 2 : 3, 220, 200, 9, genSites, 150, R);
  for (const s of outposts) {
    const yaw = R() * TAU;
    addProp('bunker', s.x, s.z, yaw, scaleOf('bunker'));
    for (let k = 0; k < 3; k++) { const a = yaw + k * 2.1, d = 16 + R() * 5; addProp('sandbags', s.x + Math.sin(a) * d, s.z + Math.cos(a) * d, a + Math.PI, scaleOf('sandbags')); }
    for (let k = 0; k < 2; k++) { const a = yaw + 1 + k * 0.5; addProp('fuelTank', s.x + Math.sin(a) * 11, s.z + Math.cos(a) * 11, R() * TAU, scaleOf('fuelTank')); }
    addProp('commTower', s.x + 14 * Math.cos(yaw), s.z - 14 * Math.sin(yaw), R() * TAU, scaleOf('commTower'));
  }
  // crashed starship hull(s)
  {
    const want = isPhone ? 1 : 2;
    let placed = 0;
    for (let t = 0; t < 60 && placed < want; t++) {
      const c = cands[Math.floor(R() * cands.length)];
      if (!c || c.f > 10 || genSites.some(g => dist2(c.x, c.z, g.x, g.z) < 120 * 120) || dist2(c.x, c.z, spawnX, spawnZ) < 160 * 160) continue;
      if (addProp('crashedHull', c.x, c.z, R() * TAU, scaleOf('crashedHull'), { tilt: 0.12 + R() * 0.18 })) {
        placed++;
        for (let k = 0; k < 5; k++) addProp('tankWreck', c.x + (R() - 0.5) * 70, c.z + (R() - 0.5) * 70, R() * TAU, scaleOf('tankWreck') * 0.8);
      }
    }
  }
  // tank wrecks at crater rims, tank-trap lines
  for (const c of craters) if (R() < 0.6) { const a = R() * TAU; addProp('tankWreck', c.x + Math.cos(a) * c.r * 1.05, c.z + Math.sin(a) * c.r * 1.05, R() * TAU, scaleOf('tankWreck')); }
  for (let l = 0; l < 3; l++) {
    const c = cands[Math.floor(R() * cands.length)]; if (!c) break;
    const a = R() * TAU, n = 4 + Math.floor(R() * 4);
    for (let k = 0; k < n; k++) addProp('barricade', c.x + Math.cos(a) * k * 5.5, c.z + Math.sin(a) * k * 5.5, R() * TAU, scaleOf('barricade'));
  }
  // weighted fill: battlefield then nature
  const battleTarget = isPhone ? 62 : 80, natureTarget = isPhone ? 150 : 210;
  const weights = env.props || {};
  const battleW = [], natureW = [];
  for (const k in weights) { const d = PROP_DEFS[k]; if (!d || !(weights[k] > 0)) continue; (d.battle ? battleW : natureW).push([k, weights[k]]); }
  const pickW = list => { let tot = 0; for (const e of list) tot += e[1]; let r = R() * tot; for (const e of list) { r -= e[1]; if (r <= 0) return e[0]; } return list[list.length - 1][0]; };
  let battleCount = allRecs.length;
  for (let t = 0; t < battleTarget * 6 && battleCount < battleTarget && battleW.length; t++) {
    const type = pickW(battleW);
    if (type === 'crashedHull') continue;
    const a = R() * TAU, d = Math.sqrt(R()) * 820;
    if (addProp(type, Math.cos(a) * d, Math.sin(a) * d, R() * TAU, scaleOf(type))) battleCount++;
  }
  let natureCount = 0;
  if (natureW.length) {
    const clusters = [];
    for (let i = 0; i < 26; i++) { const a = R() * TAU, d = Math.sqrt(R()) * 900; clusters.push([Math.cos(a) * d, Math.sin(a) * d, 25 + R() * 60]); }
    for (let t = 0; t < natureTarget * 8 && natureCount < natureTarget; t++) {
      const type = pickW(natureW);
      let x, z;
      if (R() < 0.7) { const c = clusters[Math.floor(R() * clusters.length)], a = R() * TAU, d = R() * c[2]; x = c[0] + Math.cos(a) * d; z = c[1] + Math.sin(a) * d; }
      else { const a = R() * TAU, d = Math.sqrt(R()) * 960; x = Math.cos(a) * d; z = Math.sin(a) * d; }
      if (addProp(type, x, z, R() * TAU, scaleOf(type))) natureCount++;
    }
  }
  // instanced pools (one draw per prop model)
  let propTris = 0;
  for (const [key, recs] of recsByKey) {
    const model = models.get(key);
    const pool = new InstancedPool(model.geometry, propMat, recs.length, { colors: true, parent: group, name: 'props:' + key });
    pools.push(pool); geos.push(model.geometry);
    propTris += model.geometry.attributes.position.count / 3 * recs.length;
    for (const rec of recs) {
      rec.pool = pool; rec.idx = pool.alloc();
      pool.setTransform(rec.idx, rec.position, rec.quaternion, rec.scale);
      const k = 0.86 + R() * 0.26;
      pool.setColor(rec.idx, _tint.setRGB(k, k * (0.97 + R() * 0.06), k * (0.97 + R() * 0.06)));
    }
    pool.commit();
  }
  for (const [key, m] of models) if (!recsByKey.has(key)) m.geometry.dispose();

  const tProps = nowMs();
  // ============ jump pads ============
  const pads = [];
  let padBeams = null;
  {
    const base = buildPadBase(mulberry32(seed ^ 0x9ad)); geos.push(base.geometry);
    const basePool = new InstancedPool(base.geometry, propMat, Math.max(1, padSites.length), { colors: true, parent: group, name: 'pads' });
    const beamGeo = new THREE.CylinderGeometry(6.2, 6.2, 18, 24, 1, true); beamGeo.translate(0, 9 + 1.3, 0); geos.push(beamGeo);
    const bm = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const v = uv().y;
    const stripes = sin(v.mul(26).sub(time.mul(9))).mul(0.5).add(0.5).pow(3);
    bm.colorNode = vec3(0.22, 1.25, 1.1).mul(float(1).sub(v).pow(1.7)).mul(stripes.mul(0.75).add(0.25));
    mats.push(bm);
    const beamPool = new InstancedPool(beamGeo, bm, Math.max(1, padSites.length), { colors: true, parent: group, name: 'padBeams' });
    pools.push(basePool, beamPool);
    for (const s of padSites) {
      const y = heightAt(s.x, s.z);
      let fx = -s.x, fz = -s.z; const fl = Math.hypot(fx, fz) || 1; fx /= fl; fz /= fl;
      const pd = { x: s.x, y, z: s.z, fx, fz, cd: 0, flash: 0, bi: basePool.alloc(), mi: beamPool.alloc(),
        top: new THREE.Vector3(s.x, y + 1.3, s.z), dir: new THREE.Vector3(0, 1, 0), strength: 76 + R() * 30, payload: null };
      pd.payload = { position: pd.top, strength: pd.strength, dir: pd.dir };
      _v.set(s.x, y, s.z);
      basePool.setTransform(pd.bi, _v, null, 1);
      beamPool.setTransform(pd.mi, _v, null, 1);
      pads.push(pd);
    }
    basePool.commit(); beamPool.commit();
    padBeams = beamPool;
  }

  // ============ precomputed spawn candidates ============
  const flatSpots = [];
  for (let gz = -790; gz <= 790; gz += 34) for (let gx = -790; gx <= 790; gx += 34) {
    const x = gx + (R() - 0.5) * 26, z = gz + (R() - 0.5) * 26;
    if (x * x + z * z > 800 * 800) continue;
    const h = heightAt(x, z);
    if (h < minLand + 0.5) continue;
    if (1 - groundNormalAt(x, z, _n).y > 0.08) continue;
    if (cols.overlaps(x, h + 3, z, 7)) continue;
    if (pads.some(p => dist2(x, z, p.x, p.z) < 18 * 18)) continue;
    flatSpots.push({ x, z, h, f: 0 });
  }
  const spawnY = Math.max(180, heightAt(spawnX, spawnZ) + 110);
  const spawn = {
    position: new THREE.Vector3(spawnX, spawnY, spawnZ),
    forward: new THREE.Vector3(-spawnX, -0.1 * Math.hypot(spawnX, spawnZ), -spawnZ).normalize()
  };
  const tEnd = nowMs();
  const triCount = FACES + propTris;
  console.log('[frontier/world] surface ' + env.id + ': terrain ' + (tTerrain - t0).toFixed(1) + ' ms, mesh ' + (tMesh - tTerrain).toFixed(1) +
    ' ms, total ' + (tEnd - t0).toFixed(1) + ' ms; ' + allRecs.length + ' props, ' + pads.length + ' pads, ' + genSites.length + ' sites, ~' + Math.round(triCount / 1000) + 'k tris');

  // ============ runtime state ============
  let exitArmed = true, stormT = 0, alive = true;
  const evExit = {};
  const flashCol = new THREE.Color();

  function emitEv(type, payload) { if (ctx && ctx.events && ctx.events.emit) ctx.events.emit(type, payload); }

  function destroyRec(rec, chain) {
    if (!rec.alive) return;
    rec.alive = false; rec.hp = 0;
    for (let i = 0; i < rec.colliders.length; i++) rec.colliders[i].active = false;
    if (rec.pool) rec.pool.free(rec.idx);
    const fx = ctx && ctx.fx;
    const big = rec.explosive;
    if (fx) {
      if (fx.explosion) fx.explosion(rec.center, big ? 2.6 : 0.9, big ? 0xff8a30 : undefined);
      if (fx.debris) fx.debris(rec.center, big ? 14 : 8, big ? 0x8a8a84 : 0x5e4a3e);
      if (big && fx.shockwave) fx.shockwave(rec.center, 2.2, 0xffa050);
      if (big && fx.smoke) fx.smoke(rec.center, 2);
    }
    if (big) {
      const p = ctx && ctx.player, en = ctx && ctx.enemies;
      if (en && en.list && en.damage) {
        for (let i = en.list.length - 1; i >= 0; i--) {
          const e = en.list[i]; if (!e || e.alive === false) continue;
          const d = e.position.distanceTo(rec.center) - (e.radius || 0);
          if (d < 24) en.damage(e, 90 * (1 - Math.max(0, d) / 24) + 10, rec.center, 'player');
        }
      }
      if (p && p.position && p.damage && p.alive !== false) {
        const d = p.position.distanceTo(rec.center) - (p.radius || 2.6);
        if (d < 16) p.damage(26 * (1 - Math.max(0, d) / 16) + 4, rec.center, 'explosion');
        if (d < 60 && fx && fx.shake) fx.shake(0.35 * (1 - d / 60));
      }
      for (let i = 0; i < explosive.length; i++) {
        const o = explosive[i];
        if (o.alive && o.chainT <= 0 && o.center.distanceToSquared(rec.center) < 16 * 16) o.chainT = 0.14 + R() * 0.14;
      }
    }
    emitEv('obstacleDestroyed', { position: rec.center.clone(), size: rec.size, kind: rec.kind });
  }

  // ============ World API ============
  const world = {
    kind: 'surface', group, sunDir, envId: env.id, name: env.name, env, traction: env.traction ?? 1,
    planetName: plan.planetName || '',
    bounds: { center: new THREE.Vector3(0, 0, 0), radius: PLAY_R },
    spawn, hazardLevel, exitAltitude: EXIT_ALT, gravity: env.gravity,
    jumpPads: pads,

    update(dt, c) {
      const cx = c || ctx;
      if (cx && cx.scene && cx.scene.fog !== fog) cx.scene.fog = fog;
      const cam = cx && cx.camera;
      if (cam) skyGroup.position.copy(cam.position);
      // dust storms / blizzards breathe the fog in and out
      let storm = 0;
      if (storms) {
        stormT += dt;
        storm = sstep(0.5, 0.92, 0.5 + 0.5 * Math.sin(stormT * TAU / 75 + stormPh));
        fog.near = fogNear0 * (1 - storm * 0.6);
        fog.far = fogFar0 - (fogFar0 - Math.max(fogNear0 + 150, fogFar0 * 0.45)) * storm;
      }
      if (weather) {
        const wk = 1 + storm * 1.6, ww = env.weather.wind;
        weather.update(dt, ww[0] * wk, ww[1] * (storm > 0 && ww[1] < 0 ? wk : 1), ww[2] * wk);
        weather.uOpacity.value = (env.weather.opacity ?? 1) * (1 + storm * 1.8);
      }
      const p = cx && cx.player;
      const pp = p && p.position;
      // jump pads
      let flashDirty = false;
      for (let i = 0; i < pads.length; i++) {
        const pd = pads[i];
        if (pd.cd > 0) pd.cd -= dt;
        if (pd.flash > 0) {
          pd.flash = Math.max(0, pd.flash - dt * 2.2);
          const k = 1 + pd.flash * 2.5;
          padBeams.setColor(pd.mi, flashCol.setRGB(k, k, k)); flashDirty = true;
        }
        if (!pp || p.alive === false || pd.cd > 0) continue;
        const dx = pp.x - pd.x, dz = pp.z - pd.z;
        if (dx * dx + dz * dz < 81) {
          const hy = pp.y - pd.y;
          if (hy > -3 && hy < 14) {
            const vel = p.velocity;
            let fx = vel ? vel.x : 0, fz = vel ? vel.z : 0;
            const fl = Math.hypot(fx, fz);
            if (fl > 4) { fx /= fl; fz /= fl; } else { fx = pd.fx; fz = pd.fz; }
            pd.dir.set(fx * 0.32, 1, fz * 0.32).normalize();
            pd.cd = 1.4; pd.flash = 1;
            emitEv('jumpPad', pd.payload);
          }
        }
      }
      if (flashDirty) padBeams.commit();
      // exit altitude (re-armed once back below)
      if (pp && p.alive !== false) {
        if (exitArmed && pp.y > EXIT_ALT) { exitArmed = false; emitEv('exitAtmosphere', evExit); }
        else if (!exitArmed && pp.y < EXIT_ALT - 25) exitArmed = true;
        // boundary wall fades in near the edge
        const r = Math.sqrt(pp.x * pp.x + pp.z * pp.z), k = sstep(680, 880, r);
        wallNear.value = k; wall.visible = k > 0.001;
      }
      // chained fuel-tank explosions
      for (let i = 0; i < explosive.length; i++) {
        const o = explosive[i];
        if (o.chainT > 0) { o.chainT -= dt; if (o.chainT <= 0 && o.alive) destroyRec(o, true); }
      }
      for (let i = 0; i < pools.length; i++) pools[i].commit();
    },

    gravityAt(p, out) { return out.set(0, -env.gravity, 0); },
    heightAt,
    groundNormalAt,
    hazardAt(p) {
      if (!hazardInfo || !p) return null;
      if (p.y > hazardLevel + 0.8) return null;
      return heightAt(p.x, p.z) < hazardLevel ? hazardInfo : null;
    },

    collideSphere(p, radius, outNormal) {
      let best = 0;
      const h = heightAt(p.x, p.z), dy = p.y - h;
      if (dy < radius + 2) {
        groundNormalAt(p.x, p.z, _n2);
        const depth = radius - dy * _n2.y;
        if (depth > 0) { best = depth; outNormal.copy(_n2); }
      }
      if (p.y - radius < maxH + 60) {
        const d = cols.collide(p.x, p.y, p.z, radius, _n);
        if (d > best) { best = d; outNormal.copy(_n); }
      }
      return best;
    },

    raycast(o, d, maxDist, out) {
      if (!(maxDist > 0)) return false;
      let best = Infinity, ref = null;
      // props
      if (Math.min(o.y, o.y + d.y * maxDist) < maxH + 70 && cols.raycast(o.x, o.y, o.z, d.x, d.y, d.z, maxDist)) {
        best = cols.hit.t; ref = cols.hit.collider.ref; _n2.copy(cols.hit.normal);
      }
      // terrain: adaptive march (<= 6 units, never more than half the clearance) + bisection refine
      const lim = Math.min(maxDist, best);
      if (Math.min(o.y, o.y + d.y * lim) <= maxH) {
        let t0 = 0, f0 = o.y - heightAt(o.x, o.z);
        if (f0 < 0) { best = 0; ref = null; groundNormalAt(o.x, o.z, _n2); }
        else {
          while (t0 < lim) {
            const t = Math.min(lim, t0 + Math.min(6, Math.max(0.75, f0 * 0.5)));
            const y = o.y + d.y * t;
            const f = y - heightAt(o.x + d.x * t, o.z + d.z * t);
            if (f < 0) {
              let a = t0, b = t, fa = f0, fb = f;
              for (let k = 0; k < 6; k++) {
                const m = (a + b) * 0.5, fm = o.y + d.y * m - heightAt(o.x + d.x * m, o.z + d.z * m);
                if (fm < 0) { b = m; fb = fm; } else { a = m; fa = fm; }
              }
              const th = a + (b - a) * (fa / ((fa - fb) || 1));
              if (th < best) { best = th; ref = null; groundNormalAt(o.x + d.x * th, o.z + d.z * th, _n2); }
              break;
            }
            if (y > maxH && d.y >= 0) break;
            t0 = t; f0 = f;
          }
        }
      }
      // hazard surface
      if (hazardLevel !== null && d.y < -1e-4 && o.y > hazardLevel) {
        const th = (hazardLevel - o.y) / d.y;
        if (th >= 0 && th < best && th <= maxDist && heightAt(o.x + d.x * th, o.z + d.z * th) < hazardLevel) { best = th; ref = null; _n2.set(0, 1, 0); }
      }
      if (best === Infinity || best > maxDist) return false;
      if (out) {
        out.dist = best;
        if (out.point) out.point.set(o.x + d.x * best, o.y + d.y * best, o.z + d.z * best);
        if (out.normal) out.normal.copy(_n2);
        out.ref = ref;
      }
      return true;
    },

    obstaclesNear(p, radius, out) {
      const n = cols.near(p, radius, out, 0);
      if (out.length > n) out.length = n;
      return n;
    },

    hitObstacle(ref, damage, point) {
      if (!ref || !ref.destructible || !ref.alive || !(damage > 0)) return;
      ref.hp -= damage;
      if (ref.hp <= 0) destroyRec(ref, false);
    },

    spawnPoints(kind, count, out) {
      out = out || [];
      count = Math.max(0, count | 0);
      const rr = mulberry32((seed ^ hashString(kind || 'air') ^ Math.imul(++spawnCalls, 0x9e3779b1)) >>> 0);
      const put = (i, x, y, z) => { if (!out[i] || !out[i].isVector3) out[i] = new THREE.Vector3(); out[i].set(x, y, z); };
      let pts;
      if (kind === 'generator') {
        pts = genSites.slice(0, count);
        if (pts.length < count) pts = pts.concat(pickSpread(flatSpots, count - pts.length, 220, 260, 1, pts, 200, rr));
        for (let i = 0; i < pts.length; i++) put(i, pts[i].x, heightAt(pts[i].x, pts[i].z), pts[i].z);
      } else if (kind === 'turret') {
        pts = [];
        const nearGen = Math.ceil(count / 2);
        for (let g = 0; g < genSites.length && pts.length < nearGen; g++) {
          const s = genSites[(g + spawnCalls) % genSites.length];
          let bestS = null;
          for (let i = 0; i < highs.length; i++) {
            const hs = highs[i], d2 = dist2(hs.x, hs.z, s.x, s.z);
            if (d2 < 40 * 40 || d2 > 150 * 150 || pts.some(q => dist2(q.x, q.z, hs.x, hs.z) < 70 * 70)) continue;
            if (!bestS || hs.score > bestS.score) bestS = hs;
          }
          if (bestS) pts.push(bestS);
        }
        pts = pts.concat(pickSpread(highs.slice(0, 160), count - pts.length, 120, 220, 1, pts, 90, rr));
        if (pts.length < count) pts = pts.concat(pickSpread(flatSpots, count - pts.length, 100, 220, 1, pts, 80, rr));
        for (let i = 0; i < pts.length; i++) put(i, pts[i].x, heightAt(pts[i].x, pts[i].z), pts[i].z);
      } else if (kind === 'ground') {
        pts = pickSpread(flatSpots, count, 95, 220, 1, genSites, 30, rr);
        for (let i = 0; i < pts.length; i++) put(i, pts[i].x, heightAt(pts[i].x, pts[i].z), pts[i].z);
      } else if (kind === 'crate' || kind === 'core') {
        pts = pickSpread(flatSpots, count, kind === 'core' ? 110 : 85, 120, 1, padSites, 15, rr);
        for (let i = 0; i < pts.length; i++) put(i, pts[i].x, heightAt(pts[i].x, pts[i].z) + 2.5, pts[i].z);
      } else {                                   // 'air' and anything else
        pts = [];
        for (let t = 0; t < count * 40 && pts.length < count; t++) {
          const a = rr() * TAU, d = 120 + Math.sqrt(rr()) * 660, x = Math.cos(a) * d, z = Math.sin(a) * d;
          if (dist2(x, z, spawnX, spawnZ) < 250 * 250) continue;
          const sp = pts.length < count * 0.6 ? 150 : 90;
          if (pts.some(q => dist2(q.x, q.z, x, z) < sp * sp)) continue;
          pts.push({ x, z });
        }
        for (let i = 0; i < pts.length; i++) {
          const g = Math.max(heightAt(pts[i].x, pts[i].z), hazardLevel === null ? -1e9 : hazardLevel);
          put(i, pts[i].x, g + 60 + rr() * 90, pts[i].z);
        }
      }
      // never return fewer points than asked: pad with random reachable spots
      let n = pts.length;
      for (let t = 0; n < count && t < count * 60; t++) {
        const a = rr() * TAU, d = 100 + Math.sqrt(rr()) * 680, x = Math.cos(a) * d, z = Math.sin(a) * d;
        const h = heightAt(x, z);
        if (kind !== 'air' && h < minLand) continue;
        const y = kind === 'air' ? Math.max(h, hazardLevel ?? -1e9) + 60 + rr() * 90 : h + (kind === 'crate' || kind === 'core' ? 2.5 : 0);
        put(n++, x, y, z);
      }
      out.length = n;
      return out;
    },

    dispose() {
      if (!alive) return;
      alive = false;
      if (group.parent) group.parent.remove(group);
      if (ctx && ctx.scene && ctx.scene.fog === fog) ctx.scene.fog = null;
      for (const p of pools) p.dispose();
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
      for (const t of texs) t.dispose();
      cols.clear();
      allRecs.length = 0;
    },

    _debug: { H, N, CELL, maxH, genSites, padSites, craters, highs, flatSpots, cols, allRecs, recsByKey, timings: { heights: tHeights - t0, sites: tSites - tHeights, terrain: tTerrain - t0, mesh: tMesh - tTerrain, hazard: tHaz - tMesh, clouds: tSky - tHaz, props: tProps - tSky, rest: tEnd - tProps, total: tEnd - t0 }, triCount }
  };
  let spawnCalls = 0;
  return world;
}
