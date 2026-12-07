// Frontier world props: procedural low-poly models built from merged primitives (per-face vertex colours plus a
// per-vertex 'glow' attribute that drives HDR emissive accents, negative glow = blinking light), shared node materials,
// GPU-side particle motes, and the sphere / capsule / torus collision primitives used by space.js and surface.js.
import * as THREE from 'three/webgpu';
import { attribute, time, positionWorld, positionLocal, sin, cos, step, cross, dot, float, uv, smoothstep, fract,
  uniform, instancedBufferAttribute, cameraPosition, vec3 } from 'three/tsl';
import { mulberry32, createSpatialHash } from '../core/util.js';

const TAU = Math.PI * 2;

// =====================================================================================================
// Model builder: merges transformed primitives into one non-indexed geometry (position, normal, color, glow)
// =====================================================================================================
const _m = new THREE.Matrix4(), _base = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _v = new THREE.Vector3(), _c = new THREE.Color();

export class Model {
  constructor(rng) { this.pos = []; this.col = []; this.glow = []; this.rng = rng || Math.random; this.hasBase = false; }
  // Parent transform applied to every following add() (until clearBase()).
  setBase(p, r, s) { _base.compose(_p.set(p[0], p[1], p[2]), _q.setFromEuler(_e.set(r[0], r[1], r[2])), _s.setScalar(s || 1)); this.hasBase = true; return this; }
  clearBase() { this.hasBase = false; return this; }
  baseMatrix(out) { return this.hasBase ? out.copy(_base) : out.identity(); }
  // o: { p:[x,y,z], r:[rx,ry,rz] (XYZ euler), q: Quaternion, s: n | [sx,sy,sz], c: hex|Color, g: glow (neg = blink), j: per-face shade jitter }
  add(geo, o = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const s = o.s === undefined ? 1 : o.s;
    if (typeof s === 'number') _s.set(s, s, s); else _s.set(s[0], s[1], s[2]);
    if (o.q) _q.copy(o.q); else if (o.r) _q.setFromEuler(_e.set(o.r[0], o.r[1], o.r[2])); else _q.identity();
    if (o.p) _p.set(o.p[0], o.p[1], o.p[2]); else _p.set(0, 0, 0);
    _m.compose(_p, _q, _s);
    if (this.hasBase) _m.premultiply(_base);
    if (o.c && o.c.isColor) _c.copy(o.c); else _c.set(o.c === undefined ? 0x888888 : o.c);
    const pa = g.attributes.position, n = pa.count - (pa.count % 3);
    const j = o.j === undefined ? 0.07 : o.j, gl = o.g || 0;
    for (let i = 0; i < n; i += 3) {
      const k = 1 + (this.rng() - 0.5) * 2 * j;
      for (let t = 0; t < 3; t++) {
        _v.fromBufferAttribute(pa, i + t).applyMatrix4(_m);
        this.pos.push(_v.x, _v.y, _v.z);
        this.col.push(_c.r * k, _c.g * k, _c.b * k);
        this.glow.push(gl);
      }
    }
    if (g !== geo) g.dispose();
    geo.dispose();
    return this;
  }
  get triangles() { return this.pos.length / 9; }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('glow', new THREE.Float32BufferAttribute(this.glow, 1));
    g.computeVertexNormals();
    g.computeBoundingSphere();
    this.pos = this.col = this.glow = null;
    return g;
  }
}

// primitives
export const BOX = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const CYL = (rt, rb, h, seg = 8, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const SPH = (r, ws = 10, hs = 7) => new THREE.SphereGeometry(r, ws, hs);
export const ICO = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);
export const TOR = (R, r, rs = 6, ts = 24, arc = TAU) => new THREE.TorusGeometry(R, r, rs, ts, arc);
export const CONE = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg);

// Lumpy faceted rock, max radius 1 (non-indexed so shared corners stay welded when displaced by position).
export function rockGeometry(seed, detail = 1, o = {}) {
  const R = mulberry32(((seed * 9973) ^ 0x5bd1e995) >>> 0);
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.attributes.position;
  const a0 = R() * TAU, a1 = R() * TAU, a2 = R() * TAU, a3 = R() * TAU;
  const sx = o.sx || 0.85 + R() * 0.4, sy = o.sy || 0.68 + R() * 0.36, sz = o.sz || 0.85 + R() * 0.4;
  const amp = o.amp === undefined ? 0.2 : o.amp;
  const cuts = [], nc = o.cuts === undefined ? 3 : o.cuts;
  for (let i = 0; i < nc; i++) {
    const u = R() * 2 - 1, th = R() * TAU, s = Math.sqrt(1 - u * u);
    cuts.push(s * Math.cos(th), u, s * Math.sin(th), 0.55 + R() * 0.3);
  }
  let maxR = 0;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + amp * Math.sin(x * 3.1 + a0) * Math.sin(y * 2.7 + a1) * Math.sin(z * 3.3 + a2) + amp * 0.4 * Math.sin(x * 7.3 + y * 5.1 + z * 6.2 + a3);
    x *= k; y *= k; z *= k;
    for (let c = 0; c < cuts.length; c += 4) {
      const ex = x * cuts[c] + y * cuts[c + 1] + z * cuts[c + 2] - cuts[c + 3];
      if (ex > 0) { x -= cuts[c] * ex * 0.9; y -= cuts[c + 1] * ex * 0.9; z -= cuts[c + 2] * ex * 0.9; }
    }
    x *= sx; y *= sy; z *= sz;
    p.setXYZ(i, x, y, z);
    const r = Math.sqrt(x * x + y * y + z * z); if (r > maxR) maxR = r;
  }
  g.scale(1 / maxR, 1 / maxR, 1 / maxR);
  return g;
}

// =====================================================================================================
// Materials
// =====================================================================================================
// Lit flat-shaded material for every Model geometry: diffuse = vertex colour (x instance colour), emissive = colour x glow.
export function makePropMaterial(o = {}) {
  const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, flatShading: true, roughness: o.roughness ?? 0.78, metalness: o.metalness ?? 0.15 });
  const g = attribute('glow', 'float');
  const ph = positionWorld.x.mul(0.23).add(positionWorld.z.mul(0.17)).add(positionWorld.y.mul(0.11));
  const blink = step(0.6, sin(time.mul(o.blinkRate ?? 3.2).add(ph)));
  const k = g.max(0).add(g.negate().max(0).mul(blink));
  m.emissiveNode = attribute('color', 'vec3').mul(k);
  return m;
}

// Asteroid material: per-instance tumbling done on the GPU (instanced attributes 'ctr' = centre, 'spin' = axis.xyz + rate).
export function makeRockMaterial(o = {}) {
  const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, flatShading: true, roughness: o.roughness ?? 0.94, metalness: o.metalness ?? 0.05 });
  if (o.spin) {
    const sp = attribute('spin', 'vec4'), ctr = attribute('ctr', 'vec3');
    const ang = time.mul(sp.w), c = cos(ang), s = sin(ang);
    const p = positionLocal.sub(ctr), k = sp.xyz;
    m.positionNode = ctr.add(p.mul(c)).add(cross(k, p).mul(s)).add(k.mul(dot(k, p)).mul(c.oneMinus()));
  }
  return m;
}

// Camera-centred particle motes (weather, space dust) as one instanced Sprite: positions wrap in a box around the
// camera entirely on the GPU, so the CPU only bumps one drift uniform per frame.
export function createMotes(o) {
  const count = o.count, box = o.box, R = o.rng || Math.random;
  const data = new Float32Array(count * 4);
  for (let i = 0; i < count * 4; i++) data[i] = R();
  const off = instancedBufferAttribute(new THREE.InstancedBufferAttribute(data, 4));
  const uDrift = uniform(new THREE.Vector3());
  const uColor = uniform(new THREE.Color(o.color));
  const uOpacity = uniform(o.opacity ?? 1);
  const fl = o.flutter || 0;
  const ph = off.w.mul(TAU);
  const rel = fract(off.xyz.add(uDrift.div(box)).sub(cameraPosition.div(box))).sub(0.5).mul(box);
  const wob = vec3(sin(time.mul(1.3).add(ph)), sin(time.mul(0.9).add(ph.mul(1.7))).mul(0.5), cos(time.mul(1.1).add(ph.mul(2.3)))).mul(fl);
  const mat = new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false, blending: o.additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  mat.positionNode = cameraPosition.add(rel).add(wob);
  mat.scaleNode = float(o.size).mul(off.w.mul(0.8).add(0.6));
  const fade = float(1).sub(smoothstep(0.62, 0.98, rel.length().div(box * 0.5)));
  const r = uv().sub(0.5).length().mul(2);
  const dotA = float(1).sub(smoothstep(0.15, 1.0, r));
  let col = uColor;
  if (o.twinkle) col = uColor.mul(sin(time.mul(2.6).add(off.w.mul(57))).mul(0.5).add(0.5).pow(5).mul(o.twinkle).add(0.3));
  if (o.embers) col = uColor.mul(step(1 - o.embers, off.y).mul(3.2).add(0.35));
  mat.colorNode = col;
  mat.opacityNode = dotA.mul(fade).mul(uOpacity);
  mat.fog = !!o.fog;
  const sprite = new THREE.Sprite(mat);
  sprite.count = count;
  sprite.frustumCulled = false;
  sprite.renderOrder = 5;
  return {
    object: sprite, uDrift, uColor, uOpacity,
    update(dt, wx, wy, wz) { uDrift.value.x += wx * dt; uDrift.value.y += wy * dt; uDrift.value.z += wz * dt; },
    dispose() { mat.dispose(); }
  };
}

// =====================================================================================================
// Collision primitives (all colliders share one object shape; position/radius = bounding sphere for the hash)
// =====================================================================================================
export const COL_SPHERE = 0, COL_CAPSULE = 1, COL_TORUS = 2;
export function makeCollider(type, ax, ay, az, bx, by, bz, r, nx, ny, nz, R, ref) {
  const c = { position: new THREE.Vector3(), radius: 0, type, r, ax, ay, az, bx, by, bz, nx, ny, nz, R: R || 0, ref: ref || null, active: true, _hs: 0 };
  if (type === COL_CAPSULE) {
    c.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
    c.radius = Math.hypot(bx - ax, by - ay, bz - az) / 2 + r;
  } else {
    c.position.set(ax, ay, az);
    c.radius = type === COL_TORUS ? R + r : r;
  }
  return c;
}
export const sphereCollider = (x, y, z, r, ref) => makeCollider(COL_SPHERE, x, y, z, x, y, z, r, 0, 1, 0, 0, ref);
export const capsuleCollider = (ax, ay, az, bx, by, bz, r, ref) => makeCollider(COL_CAPSULE, ax, ay, az, bx, by, bz, r, 0, 1, 0, 0, ref);
export const torusCollider = (x, y, z, nx, ny, nz, R, r, ref) => makeCollider(COL_TORUS, x, y, z, x, y, z, r, nx, ny, nz, R, ref);

// closest core point (centre / segment point / circle point) to p, written to _cp
const _cp = { x: 0, y: 0, z: 0 };
function corePoint(c, px, py, pz) {
  if (c.type === COL_SPHERE) { _cp.x = c.ax; _cp.y = c.ay; _cp.z = c.az; return; }
  if (c.type === COL_CAPSULE) {
    const vx = c.bx - c.ax, vy = c.by - c.ay, vz = c.bz - c.az;
    const vv = vx * vx + vy * vy + vz * vz;
    let t = vv > 0 ? ((px - c.ax) * vx + (py - c.ay) * vy + (pz - c.az) * vz) / vv : 0;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    _cp.x = c.ax + vx * t; _cp.y = c.ay + vy * t; _cp.z = c.az + vz * t; return;
  }
  const qx = px - c.ax, qy = py - c.ay, qz = pz - c.az;
  const h = qx * c.nx + qy * c.ny + qz * c.nz;
  let wx = qx - c.nx * h, wy = qy - c.ny * h, wz = qz - c.nz * h;
  let wl = Math.sqrt(wx * wx + wy * wy + wz * wz);
  if (wl < 1e-6) { // on the axis: any perpendicular
    if (Math.abs(c.nx) < 0.9) { wx = 0; wy = -c.nz; wz = c.ny; } else { wx = c.nz; wy = 0; wz = -c.nx; }
    wl = Math.sqrt(wx * wx + wy * wy + wz * wz);
  }
  _cp.x = c.ax + wx / wl * c.R; _cp.y = c.ay + wy / wl * c.R; _cp.z = c.az + wz / wl * c.R;
}

// Penetration depth of sphere (p, rad) into collider c (> 0 when overlapping); out = push-out normal.
export function sphereVsCollider(c, px, py, pz, rad, out) {
  corePoint(c, px, py, pz);
  const dx = px - _cp.x, dy = py - _cp.y, dz = pz - _cp.z;
  const d2 = dx * dx + dy * dy + dz * dz, rr = c.r + rad;
  if (d2 >= rr * rr) return 0;
  const d = Math.sqrt(d2);
  if (d > 1e-6) out.set(dx / d, dy / d, dz / d); else out.set(0, 1, 0);
  return rr - d;
}

// Ray (o + d*t, d normalised) vs collider; returns hit t in [0, maxT] or -1; out = surface normal.
export function rayVsCollider(c, ox, oy, oz, dx, dy, dz, maxT, out) {
  let t = -1;
  if (c.type === COL_SPHERE) {
    t = raySphere(ox, oy, oz, dx, dy, dz, c.ax, c.ay, c.az, c.r);
  } else if (c.type === COL_CAPSULE) {
    t = rayCapsule(ox, oy, oz, dx, dy, dz, c);
  } else {
    // sphere-trace the torus SDF from the bounding-sphere entry point
    let t0 = raySphere(ox, oy, oz, dx, dy, dz, c.ax, c.ay, c.az, c.R + c.r);
    if (t0 < 0 || t0 > maxT) return -1;
    for (let i = 0; i < 48 && t0 <= maxT; i++) {
      const px = ox + dx * t0, py = oy + dy * t0, pz = oz + dz * t0;
      corePoint(c, px, py, pz);
      const sd = Math.hypot(px - _cp.x, py - _cp.y, pz - _cp.z) - c.r;
      if (sd < 0.03) { t = t0; break; }
      t0 += sd;
    }
  }
  if (t < 0 || t > maxT) return -1;
  const hx = ox + dx * t, hy = oy + dy * t, hz = oz + dz * t;
  corePoint(c, hx, hy, hz);
  const nx = hx - _cp.x, ny = hy - _cp.y, nz = hz - _cp.z, nl = Math.sqrt(nx * nx + ny * ny + nz * nz);
  if (nl > 1e-6) out.set(nx / nl, ny / nl, nz / nl); else out.set(-dx, -dy, -dz);
  return t;
}
function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const ocx = ox - cx, ocy = oy - cy, ocz = oz - cz;
  const b = ocx * dx + ocy * dy + ocz * dz, c = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
  if (c <= 0) return 0;                       // starts inside
  const h = b * b - c;
  if (h < 0 || b > 0) return -1;
  return -b - Math.sqrt(h);
}
function rayCapsule(ox, oy, oz, dx, dy, dz, k) {
  const bax = k.bx - k.ax, bay = k.by - k.ay, baz = k.bz - k.az;
  const oax = ox - k.ax, oay = oy - k.ay, oaz = oz - k.az;
  const baba = bax * bax + bay * bay + baz * baz, bard = bax * dx + bay * dy + baz * dz, baoa = bax * oax + bay * oay + baz * oaz;
  const rdoa = dx * oax + dy * oay + dz * oaz, oaoa = oax * oax + oay * oay + oaz * oaz, r = k.r;
  // inside?
  corePoint(k, ox, oy, oz);
  if ((ox - _cp.x) ** 2 + (oy - _cp.y) ** 2 + (oz - _cp.z) ** 2 <= r * r) return 0;
  const a = baba - bard * bard;
  if (a > 1e-9) {
    const b = baba * rdoa - baoa * bard, c = baba * oaoa - baoa * baoa - r * r * baba, h = b * b - a * c;
    if (h < 0) return -1;
    const t = (-b - Math.sqrt(h)) / a, y = baoa + t * bard;
    if (y > 0 && y < baba) return t >= 0 ? t : -1;
    const cx = y <= 0 ? k.ax : k.bx, cy = y <= 0 ? k.ay : k.by, cz = y <= 0 ? k.az : k.bz;
    return raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r);
  }
  const t1 = raySphere(ox, oy, oz, dx, dy, dz, k.ax, k.ay, k.az, r), t2 = raySphere(ox, oy, oz, dx, dy, dz, k.bx, k.by, k.bz, r);
  if (t1 < 0) return t2; if (t2 < 0) return t1; return Math.min(t1, t2);
}

// A set of static colliders in a spatial hash, with allocation-free collide / raycast / near queries.
export function createColliderSet(cellSize) {
  const hash = createSpatialHash(cellSize);
  const list = [], tmp = [], qp = new THREE.Vector3(), nTmp = new THREE.Vector3();
  const hit = { t: -1, collider: null, normal: new THREE.Vector3() };
  return {
    list, hit,
    add(c) { list.push(c); hash.insert(c); return c; },
    // deepest penetration of sphere into any active collider; outN = push-out normal
    collide(px, py, pz, rad, outN, skip) {
      qp.set(px, py, pz);
      hash.query(qp, rad, tmp);
      let best = 0;
      for (let i = 0; i < tmp.length; i++) {
        const c = tmp[i];
        if (!c.active || c === skip) continue;
        const d = sphereVsCollider(c, px, py, pz, rad, nTmp);
        if (d > best) { best = d; outN.copy(nTmp); hit.collider = c; }
      }
      return best;
    },
    // nearest hit along the segment; result in `hit` (t = -1 when none). Walks the segment in cell-sized chunks.
    raycast(ox, oy, oz, dx, dy, dz, maxT) {
      hit.t = -1; hit.collider = null;
      let best = Infinity;
      const chunk = cellSize;
      for (let s0 = 0; s0 < maxT; s0 += chunk) {
        const s1 = Math.min(maxT, s0 + chunk), mid = (s0 + s1) * 0.5;
        qp.set(ox + dx * mid, oy + dy * mid, oz + dz * mid);
        hash.query(qp, (s1 - s0) * 0.5 + 0.01, tmp);
        for (let i = 0; i < tmp.length; i++) {
          const c = tmp[i];
          if (!c.active) continue;
          const t = rayVsCollider(c, ox, oy, oz, dx, dy, dz, maxT, nTmp);
          if (t >= 0 && t < best) { best = t; hit.t = t; hit.collider = c; hit.normal.copy(nTmp); }
        }
        if (best <= s1) break;
      }
      return hit.t >= 0;
    },
    // active colliders whose bounding sphere overlaps (pos, radius): appended to out from index `start`; returns new count
    near(pos, radius, out, start) {
      hash.query(pos, radius, tmp);
      let n = start;
      for (let i = 0; i < tmp.length; i++) {
        const c = tmp[i];
        if (!c.active) continue;
        const rr = radius + c.radius;
        if (c.position.distanceToSquared(pos) < rr * rr) out[n++] = c;
      }
      return n;
    },
    // any active collider overlapping the sphere (bounding-sphere test) — used for placement spacing
    overlaps(x, y, z, r) {
      qp.set(x, y, z);
      hash.query(qp, r, tmp);
      for (let i = 0; i < tmp.length; i++) {
        const c = tmp[i];
        if (!c.active) continue;
        if (sphereVsCollider(c, x, y, z, r, nTmp) > 0) return true;
      }
      return false;
    },
    clear() { hash.clear(); list.length = 0; }
  };
}

// Collider templates (local space): { t, a:[x,y,z], b:[x,y,z], r, n:[x,y,z], R } -> world colliders via instantiate().
const TS = (x, y, z, r) => ({ t: COL_SPHERE, a: [x, y, z], r });
const TC = (ax, ay, az, bx, by, bz, r) => ({ t: COL_CAPSULE, a: [ax, ay, az], b: [bx, by, bz], r });
const TT = (x, y, z, nx, ny, nz, R, r) => ({ t: COL_TORUS, a: [x, y, z], n: [nx, ny, nz], R, r });
const _ta = new THREE.Vector3(), _tb = new THREE.Vector3(), _tn = new THREE.Vector3(), _tm = new THREE.Matrix4();
export function instantiateColliders(templates, matrix, scale, ref, out) {
  for (let i = 0; i < templates.length; i++) {
    const t = templates[i];
    _ta.set(t.a[0], t.a[1], t.a[2]).applyMatrix4(matrix);
    let c;
    if (t.t === COL_SPHERE) c = sphereCollider(_ta.x, _ta.y, _ta.z, t.r * scale, ref);
    else if (t.t === COL_CAPSULE) { _tb.set(t.b[0], t.b[1], t.b[2]).applyMatrix4(matrix); c = capsuleCollider(_ta.x, _ta.y, _ta.z, _tb.x, _tb.y, _tb.z, t.r * scale, ref); }
    else { _tn.set(t.n[0], t.n[1], t.n[2]).transformDirection(matrix); c = torusCollider(_ta.x, _ta.y, _ta.z, _tn.x, _tn.y, _tn.z, t.R * scale, t.r * scale, ref); }
    out.push(c);
  }
  return out;
}
export function composeMatrix(p, q, s, out) { return (out || _tm).compose(p, q, _s.set(s, s, s)); }

// =====================================================================================================
// SPACE models
// =====================================================================================================
const HULL_W = 0xb4bcc8, HULL_G = 0x8a929e, HULL_D = 0x4a525c, PANEL = 0x1c2c5a;
const WARM = 0xffd49a, CYAN = 0x7fe6ff, RED = 0xff3428, GREEN = 0x40ff70, FIRE = 0xff7a26;

// Orbital station (~190 across). hull = static, ring = habitat ring rotating about local +Y.
export function buildStation(rng) {
  const hull = new Model(rng), ring = new Model(rng);
  hull.add(CYL(7, 7, 124, 10), { c: HULL_G });
  for (const y of [-30, -18, 18, 30]) hull.add(CYL(9, 9, 4, 10), { p: [0, y, 0], c: HULL_D });
  hull.add(SPH(18, 16, 10), { c: HULL_W });
  hull.add(TOR(18.05, 0.75, 4, 40), { r: [Math.PI / 2, 0, 0], c: WARM, g: 2.4, j: 0 });
  for (const y of [-8.5, 8.5]) hull.add(TOR(16, 0.6, 4, 36), { p: [0, y, 0], r: [Math.PI / 2, 0, 0], c: WARM, g: 2.0, j: 0 });
  // top command module + antenna
  hull.add(CYL(13, 13, 16, 12), { p: [0, 46, 0], c: HULL_W });
  hull.add(TOR(13.1, 0.5, 4, 30), { p: [0, 49, 0], r: [Math.PI / 2, 0, 0], c: WARM, g: 2.2, j: 0 });
  hull.add(TOR(13.1, 0.5, 4, 30), { p: [0, 44, 0], r: [Math.PI / 2, 0, 0], c: CYAN, g: 1.8, j: 0 });
  hull.add(CONE(13, 9, 12), { p: [0, 58.5, 0], c: HULL_G });
  hull.add(CYL(0.6, 0.6, 30, 5), { p: [0, 76, 0], c: HULL_D });
  hull.add(CONE(6, 2.6, 12), { p: [6, 70, 0], r: [0, 0, 2.2], c: HULL_W });
  hull.add(SPH(1.2, 6, 4), { p: [0, 91.5, 0], c: RED, g: -5, j: 0 });
  // bottom module + docking arms with port / starboard lights
  hull.add(CYL(10, 11, 20, 10), { p: [0, -48, 0], c: HULL_W });
  hull.add(CONE(11, 8, 10), { p: [0, -62, 0], r: [Math.PI, 0, 0], c: HULL_G });
  hull.add(TOR(10.6, 0.45, 4, 26), { p: [0, -44, 0], r: [Math.PI / 2, 0, 0], c: WARM, g: 2.0, j: 0 });
  for (const sx of [-1, 1]) {
    hull.add(BOX(44, 4, 4), { p: [sx * 32, -40, 0], c: HULL_G });
    hull.add(BOX(7, 9, 9), { p: [sx * 56, -40, 0], c: HULL_W });
    hull.add(BOX(0.6, 5, 5), { p: [sx * 59.8, -40, 0], c: CYAN, g: 1.6, j: 0 });
    hull.add(SPH(0.9, 6, 4), { p: [sx * 56, -34.6, 0], c: sx > 0 ? GREEN : RED, g: -4, j: 0 });
  }
  // solar wings
  for (const sz of [-1, 1]) {
    hull.add(BOX(2.4, 2.4, 74), { p: [0, 32, sz * 44], c: HULL_D });
    for (let k = 0; k < 3; k++) {
      const z = sz * (21 + k * 22);
      hull.add(BOX(32, 0.5, 19), { p: [0, 32, z], c: PANEL, j: 0.15 });
      hull.add(BOX(32.6, 0.7, 0.7), { p: [0, 32, z - 9.6], c: HULL_G });
      hull.add(BOX(32.6, 0.7, 0.7), { p: [0, 32, z + 9.6], c: HULL_G });
    }
    hull.add(SPH(0.8, 6, 4), { p: [0, 33.5, sz * 81], c: WARM, g: -3.5, j: 0 });
  }
  for (let k = 0; k < 9; k++) hull.add(BOX(0.8, 0.8, 0.8), { p: [7.3, -27 + k * 6.6, 0], c: k % 2 ? CYAN : WARM, g: -2.6, j: 0 });
  // habitat ring
  ring.add(TOR(62, 5.6, 8, 72), { r: [Math.PI / 2, 0, 0], c: HULL_W });
  ring.add(TOR(67.4, 0.65, 4, 72), { r: [Math.PI / 2, 0, 0], c: WARM, g: 2.3, j: 0 });
  ring.add(TOR(62, 0.55, 4, 72), { p: [0, 5.5, 0], r: [Math.PI / 2, 0, 0], c: CYAN, g: 1.5, j: 0 });
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    ring.add(CYL(1.9, 1.9, 40, 6), { p: [Math.cos(a) * 37, 0, Math.sin(a) * 37], r: [0, -a, Math.PI / 2], c: HULL_G });
  }
  for (let k = 0; k < 12; k++) {
    const a = k * TAU / 12 + 0.26;
    ring.add(BOX(9, 8, 11), { p: [Math.cos(a) * 62, 0, Math.sin(a) * 62], r: [0, -a, 0], c: k % 3 ? HULL_G : HULL_D });
    ring.add(SPH(0.7, 6, 4), { p: [Math.cos(a) * 67, 4.5, Math.sin(a) * 67], c: k % 2 ? RED : CYAN, g: -3, j: 0 });
  }
  const colliders = [
    TC(0, -66, 0, 0, 62, 0, 10), TS(0, 0, 0, 19), TS(0, 47, 0, 14), TS(0, -50, 0, 12),
    TC(-60, -40, 0, 60, -40, 0, 5), TC(0, 32, -78, 0, 32, -12, 10), TC(0, 32, 12, 0, 32, 78, 10),
    TT(0, 0, 0, 0, 1, 0, 62, 7.5)
  ];
  return { hull: hull.build(), ring: ring.build(), colliders, radius: 100 };
}

// Derelict battle-cruiser broken in two (~270 long). Bow at -Z.
export function buildWreck(rng) {
  const m = new Model(rng);
  const H1 = 0x5a5f68, H2 = 0x454a52, H3 = 0x2e3238, STRIPE = 0x8a2a24, RIB = 0x3a3634;
  const hullSeg = (z0, z1, r0, r1, flat, col) => m.add(CYL(r1, r0, z1 - z0, 6), { p: [0, 0, (z0 + z1) / 2], r: [Math.PI / 2, 0, 0], s: [1, 1, flat], c: col });
  // ---- bow section ----
  hullSeg(-150, -95, 5, 15, 0.55, H1);
  hullSeg(-95, -16, 15, 24, 0.58, H1);
  m.add(BOX(6, 6, 120), { p: [0, 12, -80], c: H2 });                       // dorsal spine
  m.add(BOX(46, 2, 40), { p: [0, -2, -45], c: H2 });                        // wing deck
  m.add(BOX(48, 0.8, 4), { p: [0, -0.6, -64], c: STRIPE });
  for (const z of [-118, -70, -38]) {                                       // turrets
    m.add(BOX(8, 3, 8), { p: [0, 16, z], c: H3 });
    m.add(CYL(3.6, 4, 3, 8), { p: [0, 19, z], c: H2 });
    for (const sx of [-1, 1]) m.add(CYL(0.6, 0.6, 12, 5), { p: [sx * 1.4, 19.6, z - 6], r: [Math.PI / 2 + (z === -70 ? 0.25 : 0), 0, 0], c: H3 });
  }
  for (let k = 0; k < 10; k++) {                                            // fires in breaches + dead lights
    const z = -140 + rng() * 120, side = rng() < 0.5 ? -1 : 1;
    m.add(BOX(2 + rng() * 3, 1.5 + rng() * 2, 2 + rng() * 4), { p: [side * (6 + (z + 150) * 0.12), (rng() - 0.3) * 8, z], c: FIRE, g: 2.6 + rng() * 1.5, j: 0 });
  }
  // exposed ribs at the break
  for (let k = 0; k < 5; k++) m.add(TOR(19 - k * 1.2, 0.7, 4, 10, Math.PI * (0.9 + rng() * 0.4)), { p: [0, 0, -14 + k * 2.2], r: [0, 0, rng() * 2], s: [1, 0.62, 1], c: RIB });
  m.add(BOX(10, 6, 6), { p: [3, -2, -13], c: FIRE, g: 3.4, j: 0 });
  m.add(SPH(1.1, 6, 4), { p: [0, 8, -150], c: RED, g: -5, j: 0 });
  // ---- stern section (drifting, rotated) ----
  m.setBase([10, -8, 36], [0.12, 0.32, 0.55], 1);
  hullSeg(0, 108, 24, 26, 0.6, H1);
  m.add(BOX(54, 2.2, 46), { p: [0, -3, 50], c: H2 });
  m.add(BOX(56, 0.9, 4), { p: [0, -1.6, 30], c: STRIPE });
  m.add(BOX(13, 22, 18), { p: [0, 22, 66], c: H2 });                        // bridge tower
  m.add(BOX(20, 5, 11), { p: [0, 34, 64], c: H1 });
  m.add(BOX(18, 1.1, 0.4), { p: [0, 34.6, 58.4], c: WARM, g: 1.1, j: 0 });  // flickering bridge windows
  m.add(CYL(0.5, 0.5, 14, 5), { p: [4, 43, 66], c: H3 });
  m.add(SPH(0.9, 6, 4), { p: [4, 50.5, 66], c: RED, g: -4.5, j: 0 });
  for (const [x, y, lit] of [[-12, 0, 1], [12, 0, 0], [0, 10, 1]]) {        // engines
    m.add(CYL(8, 7, 14, 10), { p: [x, y, 113], r: [Math.PI / 2, 0, 0], c: H3 });
    m.add(CYL(5.6, 5.6, 0.6, 10), { p: [x, y, 120.2], r: [Math.PI / 2, 0, 0], c: lit ? 0x5ab0ff : 0x1a1c20, g: lit ? 1.4 : 0, j: 0 });
  }
  for (let k = 0; k < 6; k++) m.add(BOX(2.5, 2, 3), { p: [(rng() - 0.5) * 40, 6 + rng() * 8, 10 + rng() * 90], c: FIRE, g: 2.4 + rng(), j: 0 });
  for (let k = 0; k < 4; k++) m.add(TOR(21 - k * 1.4, 0.8, 4, 10, Math.PI * (0.8 + rng() * 0.5)), { p: [0, 0, 1 + k * 2], r: [0, 0, 1 + rng() * 2], s: [1, 0.6, 1], c: RIB });
  const stern = m.baseMatrix(new THREE.Matrix4());
  m.clearBase();
  const colliders = [TC(0, 0, -146, 0, 0, -95, 9), TC(0, 0, -95, 0, 0, -18, 17), TS(0, 14, -80, 8)];
  const sternT = [TC(0, 0, 4, 0, 0, 106, 19), TS(0, 24, 66, 13), TS(0, 2, 114, 15)];
  instantiateTemplates(sternT, stern, colliders);
  return { hull: m.build(), colliders, radius: 160 };
}
function instantiateTemplates(templates, matrix, out) {
  for (const t of templates) {
    _ta.set(t.a[0], t.a[1], t.a[2]).applyMatrix4(matrix);
    if (t.t === COL_SPHERE) out.push(TS(_ta.x, _ta.y, _ta.z, t.r));
    else { _tb.set(t.b[0], t.b[1], t.b[2]).applyMatrix4(matrix); out.push(TC(_ta.x, _ta.y, _ta.z, _tb.x, _tb.y, _tb.z, t.r)); }
  }
}

// One piece of wreck debris into model m at (x,y,z) with size s; returns its collision radius.
export function addDebrisPiece(m, rng, x, y, z, s) {
  const kind = Math.floor(rng() * 6);
  m.setBase([x, y, z], [rng() * TAU, rng() * TAU, rng() * TAU], s);
  const col = [HULL_G, HULL_D, 0x5a5f68, 0x6a4a3a][Math.floor(rng() * 4)];
  let r;
  switch (kind) {
    case 0: m.add(BOX(14, 0.9, 8), { c: col }); m.add(BOX(14.2, 1.2, 0.8), { p: [0, 0.2, 3.6], c: 0x8a2a24 }); r = 7.5; break;   // hull plate
    case 1: m.add(BOX(1.4, 1.4, 24), { c: HULL_D }); m.add(BOX(1.4, 1.4, 24), { p: [4, 0, 0], c: HULL_D });
      for (let k = -2; k <= 2; k++) m.add(BOX(4, 0.6, 0.6), { p: [2, 0, k * 5], r: [0, 0.6, 0], c: HULL_D }); r = 12; break;   // girder
    case 2: m.add(BOX(6, 6, 13), { c: [0xc86a2a, 0x2a6ac8, 0xd8d8d0][Math.floor(rng() * 3)] }); m.add(BOX(6.2, 1, 13.2), { p: [0, 1.5, 0], c: 0x30343a }); r = 7.5; break; // container
    case 3: m.add(rockGeometry(Math.floor(rng() * 1e6), 0, { amp: 0.35 }), { s: 5, c: 0x4e5258, j: 0.2 }); r = 4.5; break;  // twisted chunk
    case 4: m.add(CYL(2.2, 2.2, 12, 8), { c: col }); m.add(CYL(2.5, 2.5, 1, 8), { p: [0, 4, 0], c: HULL_D }); r = 6.5; break;   // fuel cell
    default: m.add(BOX(8, 5, 8), { c: col }); m.add(BOX(3, 2, 3), { p: [1, 2.8, 1], c: FIRE, g: 2.6, j: 0 }); r = 6; break;  // burning block
  }
  m.clearBase();
  return r * s;
}

// Jump gate (ring in the local XY plane, normal +Z). frame = static, inner = counter-rotating ring.
export function buildGate(rng, R = 45) {
  const frame = new Model(rng), inner = new Model(rng);
  const M = 0x8c98aa, D = 0x3a4250, CY = 0x6fe8ff;
  frame.add(TOR(R, 3.0, 10, 80), { c: M });
  frame.add(TOR(R + 3.3, 1.0, 6, 80), { c: D });
  frame.add(TOR(R - 2.7, 0.5, 4, 80), { c: CY, g: 2.6, j: 0 });
  for (let k = 0; k < 12; k++) {
    const a = k * TAU / 12, ca = Math.cos(a), sa = Math.sin(a);
    frame.add(BOX(7, 9, 10), { p: [ca * R, sa * R, 0], r: [0, 0, a], c: k % 3 === 0 ? 0xc4ccd8 : M });
    frame.add(BOX(0.6, 7.6, 10.5), { p: [ca * (R + 3.6), sa * (R + 3.6), 0], r: [0, 0, a], c: CY, g: 2.3, j: 0 });
  }
  for (let k = 0; k < 4; k++) {
    const a = k * TAU / 4 + TAU / 8, ca = Math.cos(a), sa = Math.sin(a);
    frame.add(BOX(16, 4, 4), { p: [ca * (R + 10), sa * (R + 10), 0], r: [0, 0, a], c: D });
    frame.add(CONE(3.2, 7, 6), { p: [ca * (R + 17), sa * (R + 17), 0], r: [0, 0, a - Math.PI / 2], c: M });
    frame.add(SPH(1.6, 8, 6), { p: [ca * (R + 21), sa * (R + 21), 0], c: CY, g: 4, j: 0 });
  }
  inner.add(TOR(R - 5.5, 0.6, 4, 72), { c: CY, g: 3.0, j: 0 });
  for (let k = 0; k < 24; k++) {
    const a = k * TAU / 24, ca = Math.cos(a), sa = Math.sin(a);
    inner.add(BOX(2.2, 0.8, 0.8), { p: [ca * (R - 5.5), sa * (R - 5.5), 0], r: [0, 0, a], c: k % 2 ? 0xffffff : CY, g: 2.5, j: 0 });
  }
  return { frame: frame.build(), inner: inner.build(), R, innerR: R - 3 };
}

// =====================================================================================================
// SURFACE models (all return { geometry, colliders: templates }; +Y up, base at y = 0)
// =====================================================================================================
export function buildPadBase(rng) {
  const m = new Model(rng);
  const CY = 0x5ff0e0;
  m.add(CYL(7.6, 8.6, 1.4, 6), { p: [0, 0.4, 0], c: 0x3a4450 });
  m.add(CYL(6.6, 6.6, 0.3, 6), { p: [0, 1.2, 0], c: 0x232a32 });
  m.add(TOR(6.9, 0.32, 4, 6), { p: [0, 1.25, 0], r: [Math.PI / 2, 0, Math.PI / 6], c: CY, g: 2.6, j: 0 });
  m.add(TOR(3.2, 0.25, 4, 6), { p: [0, 1.3, 0], r: [Math.PI / 2, 0, Math.PI / 6], c: CY, g: 2.2, j: 0 });
  for (let k = 0; k < 6; k++) {
    const a = k * TAU / 6 + TAU / 12, ca = Math.cos(a), sa = Math.sin(a);
    m.add(BOX(0.6, 0.6, 0.6), { p: [ca * 7.9, 1.25, sa * 7.9], c: CY, g: -3, j: 0 });
    m.add(BOX(1.6, 0.2, 0.5), { p: [ca * 5, 1.32, sa * 5], r: [0, -a, 0], c: CY, g: 1.8, j: 0 });
  }
  return { geometry: m.build(), colliders: [] };
}

function buildBunker(rng, pc) {
  const m = new Model(rng), C = pc.concrete;
  m.add(BOX(12, 3.8, 9), { p: [0, 1.6, 0], c: C });
  m.add(BOX(13, 0.9, 10), { p: [0, 3.9, 0], c: 0x55524a });
  m.add(BOX(12.4, 2.6, 2.4), { p: [0, 0.9, 5.0], r: [-0.55, 0, 0], c: C });
  m.add(BOX(7.5, 0.55, 0.3), { p: [0, 2.7, 4.62], c: 0xffc860, g: 1.3, j: 0 });
  m.add(BOX(2.3, 2.8, 0.4), { p: [4, 1.4, -4.62], c: 0x3a3a36 });
  m.add(CYL(0.9, 1.1, 1.3, 6), { p: [-3.5, 4.9, -1.5], c: 0x55524a });
  m.add(BOX(0.3, 0.3, 0.3), { p: [-3.5, 5.7, -1.5], c: RED, g: -3, j: 0 });
  m.add(CYL(0.12, 0.12, 4, 4), { p: [4.5, 6, 2], c: 0x30302c });
  for (let k = 0; k < 4; k++) m.add(BOX(1.6, 0.7, 1.0), { p: [-6.6 + k * 1.5 * (k % 2 ? 1 : 0.6), 0.35, 5.6 + (k % 2) * 0.3], r: [0, rng() * 0.4, 0], c: pc.sandbags, j: 0.12 });
  return { geometry: m.build(), colliders: [TS(-3, 1.6, 0, 5.3), TS(3, 1.6, 0, 5.3)] };
}
function buildHedgehog(rng) {
  const m = new Model(rng), RUST = 0x5e4a3e;
  m.add(BOX(0.45, 0.45, 4.6), { p: [0, 1.25, 0], r: [0.6, 0, 0], c: RUST });
  m.add(BOX(0.45, 0.45, 4.6), { p: [0, 1.25, 0], r: [-0.6, 0, 0.0], c: RUST });
  m.add(BOX(4.6, 0.45, 0.45), { p: [0, 1.25, 0], r: [0, 0, 0.6], c: 0x4e3e34 });
  return { geometry: m.build(), colliders: [TS(0, 1.2, 0, 2.0)] };
}
function buildSandbags(rng, pc) {
  const m = new Model(rng);
  for (let row = 0; row < 2; row++) for (let k = 0; k < 5 - row; k++) {
    const x = -3.4 + k * 1.7 + row * 0.85, z = Math.abs(x) * Math.abs(x) * 0.06;
    m.add(BOX(1.65, 0.72, 0.95), { p: [x, 0.36 + row * 0.7, z], r: [0, -x * 0.12 + (rng() - 0.5) * 0.15, (rng() - 0.5) * 0.08], c: pc.sandbags, j: 0.12 });
  }
  return { geometry: m.build(), colliders: [TS(-2.6, 0.7, 0.4, 1.3), TS(0, 0.7, 0, 1.3), TS(2.6, 0.7, 0.4, 1.3)] };
}
function buildTankWreck(rng) {
  const m = new Model(rng), B1 = 0x3e3a34, B2 = 0x2a2724, B3 = 0x5a4a3a;
  m.add(BOX(4.2, 1.6, 7), { p: [0, 1.4, 0], c: B1 });
  m.add(BOX(3.8, 1.1, 2), { p: [0, 1.25, -4.2], r: [0.5, 0, 0], c: B1 });
  for (const sx of [-1, 1]) {
    m.add(BOX(1.1, 1.3, 7.6), { p: [sx * 2.5, 0.7, 0], c: B2 });
    for (let k = 0; k < 4; k++) m.add(CYL(0.55, 0.55, 0.3, 8), { p: [sx * 3.1, 0.65, -2.7 + k * 1.8], r: [0, 0, Math.PI / 2], c: 0x1e1c1a });
  }
  m.add(CYL(1.5, 1.8, 1.1, 8), { p: [0.4, 2.7, 0.6], r: [0.15, 0, 0.22], c: B3 });
  m.add(CYL(0.22, 0.25, 4.6, 6), { p: [0.6, 2.4, -2.4], r: [Math.PI / 2 + 0.35, 0.3, 0], c: B2 });
  m.add(BOX(0.8, 0.5, 0.8), { p: [-1, 2.2, 2.4], c: FIRE, g: 1.6, j: 0 });
  m.add(BOX(0.5, 0.4, 0.6), { p: [1.4, 2.1, -1.5], c: FIRE, g: 1.2, j: 0 });
  return { geometry: m.build(), colliders: [TS(0, 1.6, -1.8, 2.8), TS(0, 1.6, 1.8, 2.8)] };
}
function buildCrashedHull(rng) {
  const m = new Model(rng), H1 = 0x6a6e76, H2 = 0x4a4e56, STRIPE = 0x2a8ac8;
  m.add(CYL(8.5, 4, 46, 6), { p: [0, 0, 0], r: [Math.PI / 2, 0, 0], s: [1, 1, 0.62], c: H1 });     // main fuselage (nose at -Z)
  m.add(CONE(4, 12, 6), { p: [0, 0, -29], r: [-Math.PI / 2, 0, 0], s: [1, 1, 0.62], c: H2 });
  m.add(BOX(30, 1.4, 12), { p: [-4, -1.5, 8], r: [0, 0, 0.18], c: H2 });                          // wing (one broken)
  m.add(BOX(12, 1.2, 9), { p: [11, -3, 12], r: [0.3, 0.4, -0.5], c: H2 });
  m.add(BOX(1.4, 10, 8), { p: [0, 7, 18], r: [-0.3, 0, 0], c: H1 });                              // fin
  m.add(BOX(17, 0.6, 1.2), { p: [0, 2.8, -6], c: STRIPE });
  m.add(BOX(4.5, 1.2, 3), { p: [0, 3.6, -16], c: 0x7fd8ff, g: 0.9, j: 0 });                       // cockpit glass
  for (let k = 0; k < 4; k++) m.add(TOR(7.4 - k * 0.5, 0.45, 4, 8, Math.PI * 1.1), { p: [0, 0, 23 + k * 1.6], r: [0, 0, 0.4 + rng()], s: [1, 0.64, 1], c: 0x3a3634 });
  m.add(BOX(3, 2, 2.4), { p: [2.5, 2.4, 4], c: FIRE, g: 2.6, j: 0 });
  m.add(BOX(2, 1.4, 2), { p: [-3.5, 1, 20], c: FIRE, g: 3.0, j: 0 });
  m.add(SPH(0.6, 6, 4), { p: [0, 12, 21], c: RED, g: -4, j: 0 });
  return { geometry: m.build(), colliders: [TC(0, 0.5, -30, 0, 0.5, -6, 5.6), TC(0, 0.5, -6, 0, 0.5, 23, 7.5), TC(-18, -1.2, 8, 8, -1.2, 8, 3.2)] };
}
function buildCommTower(rng) {
  const m = new Model(rng), S1 = 0x6e7278, S2 = 0x4a4e54, H = 34;
  for (let k = 0; k < 4; k++) {
    const a = k * TAU / 4 + TAU / 8, ca = Math.cos(a), sa = Math.sin(a);
    m.add(CYL(0.22, 0.3, H, 4), { p: [ca * 1.2, H / 2, sa * 1.2], r: [sa * 0.06, 0, -ca * 0.06], c: S1 });
  }
  for (let y = 3; y < H - 2; y += 4.5) {
    const w = 2.6 - y * 0.035;
    m.add(BOX(w * 1.9, 0.18, 0.18), { p: [0, y, w * 0.95 * 0.72], c: S2 }); m.add(BOX(w * 1.9, 0.18, 0.18), { p: [0, y, -w * 0.95 * 0.72], c: S2 });
    m.add(BOX(0.18, 0.18, w * 1.9), { p: [w * 0.95 * 0.72, y, 0], c: S2 }); m.add(BOX(0.18, 0.18, w * 1.9), { p: [-w * 0.95 * 0.72, y, 0], c: S2 });
  }
  m.add(CONE(2.6, 1.1, 10), { p: [1.8, H * 0.72, 0], r: [0, 0, -1.9], c: 0xd0d4d8 });
  m.add(CONE(1.8, 0.8, 10), { p: [-1.5, H * 0.55, 0.6], r: [0.3, 0, 1.8], c: 0xd0d4d8 });
  m.add(BOX(2.2, 1.6, 2.2), { p: [0, 1.0, 0], c: S2 });
  m.add(CYL(0.12, 0.12, 6, 4), { p: [0, H + 3, 0], c: S1 });
  m.add(SPH(0.55, 6, 4), { p: [0, H + 6.2, 0], c: RED, g: -5, j: 0 });
  m.add(SPH(0.35, 6, 4), { p: [1.1, H * 0.5, 1.1], c: RED, g: -3.5, j: 0 });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, H + 5, 0, 1.9)] };
}
function buildFuelTank(rng) {
  const m = new Model(rng), Y = 0xe0b020, K = 0x1e1e1e;
  m.add(CYL(2.2, 2.2, 5, 12), { p: [0, 3, 0], c: 0xc8c6bc });
  m.add(SPH(2.2, 12, 5), { p: [0, 5.5, 0], s: [1, 0.45, 1], c: 0xc8c6bc });
  m.add(CYL(2.26, 2.26, 0.6, 12, true), { p: [0, 2.0, 0], c: Y });
  m.add(CYL(2.26, 2.26, 0.6, 12, true), { p: [0, 2.6, 0], c: K });
  m.add(CYL(2.26, 2.26, 0.6, 12, true), { p: [0, 3.2, 0], c: Y });
  m.add(CYL(0.35, 0.35, 1, 6), { p: [0.9, 6.2, 0], c: 0x5a5a5a });
  m.add(SPH(0.3, 6, 4), { p: [0.9, 6.8, 0], c: 0xff8a20, g: -4, j: 0 });
  for (let k = 0; k < 4; k++) { const a = k * TAU / 4 + 0.4; m.add(BOX(0.3, 1.2, 0.3), { p: [Math.cos(a) * 1.8, 0.6, Math.sin(a) * 1.8], c: 0x5a5a5a }); }
  return { geometry: m.build(), colliders: [TC(0, 1.9, 0, 0, 4.6, 0, 2.4)] };
}

// ---- nature ----
function buildRock(rng, pc) {
  const m = new Model(rng);
  m.add(rockGeometry(Math.floor(rng() * 1e6), 1), { p: [0, 0.35, 0], c: pc.rock, j: 0.1 });
  return { geometry: m.build(), colliders: [TS(0, 0.35, 0, 0.82)] };
}
function buildHoodoo(rng, pc) {
  const m = new Model(rng);
  let y = 0;
  const cols = [0xa6582f, 0xc0703c, 0x8a4426, 0xb8683a];
  for (let k = 0; k < 4; k++) {
    const r = 2.6 - k * 0.45, h = 3.4 + rng() * 1.4;
    m.add(rockGeometry(Math.floor(rng() * 1e6), 0, { sy: 1 }), { p: [0, y + h / 2, 0], s: [r, h * 0.62, r], c: cols[k], j: 0.08 });
    y += h * 0.92;
  }
  m.add(rockGeometry(Math.floor(rng() * 1e6), 0), { p: [0.3, y + 0.8, 0], s: [3.4, 1.3, 3.0], c: 0x7a3a20, j: 0.08 });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, y, 0, 2.2), TS(0.3, y + 0.8, 0, 3)] };
}
function buildCactus(rng, pc) {
  const m = new Model(rng), G = 0x5a7a3a, G2 = 0x4a6a32;
  m.add(CYL(0.55, 0.7, 6.5, 7), { p: [0, 3.25, 0], c: G });
  m.add(SPH(0.55, 7, 4), { p: [0, 6.5, 0], c: G });
  for (const [sx, y, h] of [[1, 2.6, 2.4], [-1, 3.6, 1.8]]) {
    m.add(CYL(0.36, 0.36, 1.4, 6), { p: [sx * 0.9, y, 0], r: [0, 0, Math.PI / 2], c: G2 });
    m.add(CYL(0.36, 0.4, h, 6), { p: [sx * 1.55, y + h / 2, 0], c: G2 });
    m.add(SPH(0.28, 6, 4), { p: [sx * 1.55, y + h + 0.1, 0], c: pc.accent, g: 1.6, j: 0 });
  }
  m.add(SPH(0.35, 6, 4), { p: [0, 7.0, 0], c: pc.accent, g: 1.8, j: 0 });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, 6.5, 0, 0.9)] };
}
function buildIceSpike(rng) {
  const m = new Model(rng);
  const n = 4 + Math.floor(rng() * 3);
  for (let k = 0; k < n; k++) {
    const a = k * TAU / n + rng(), lean = k === 0 ? 0 : 0.25 + rng() * 0.35, h = k === 0 ? 11 : 5 + rng() * 5, r = k === 0 ? 1.6 : 0.8 + rng() * 0.6;
    m.add(CONE(r, h, 5), { p: [Math.cos(a) * (k ? 1.4 : 0), h / 2 - 0.3, Math.sin(a) * (k ? 1.4 : 0)], r: [Math.sin(a) * lean, rng() * TAU, -Math.cos(a) * lean],
      c: rng() < 0.5 ? 0xbfe8fa : 0x8ad0f0, g: 0.12, j: 0.12 });
  }
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, 9, 0, 1.6)] };
}
function buildPine(rng) {
  const m = new Model(rng);
  m.add(CYL(0.35, 0.5, 4, 6), { p: [0, 2, 0], c: 0x4a3a2e });
  for (let k = 0; k < 4; k++) {
    const r = 3.4 - k * 0.7, y = 3 + k * 2.4;
    m.add(CONE(r, 3.6, 7), { p: [0, y + 1.8, 0], r: [0, rng(), 0], c: 0x24584a });
    m.add(CONE(r * 0.82, 1.3, 7), { p: [0, y + 3.0, 0], r: [0, rng(), 0], c: 0xeef4f8 });
  }
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, 12, 0, 1.4)] };
}
function buildBasalt(rng) {
  const m = new Model(rng);
  const n = 5 + Math.floor(rng() * 4);
  let maxH = 0;
  for (let k = 0; k < n; k++) {
    const a = rng() * TAU, d = k === 0 ? 0 : 1.2 + rng() * 1.6, h = 3 + rng() * 7;
    maxH = Math.max(maxH, h);
    m.add(CYL(0.85, 0.9, h, 6), { p: [Math.cos(a) * d, h / 2, Math.sin(a) * d], c: rng() < 0.5 ? 0x24201e : 0x302a28, j: 0.1 });
  }
  m.add(BOX(3.2, 0.25, 0.3), { p: [0.4, 0.15, 1.6], r: [0, rng() * 3, 0], c: 0xff5a14, g: 2.2, j: 0 });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, maxH, 0, 2.4)] };
}
function buildVent(rng) {
  const m = new Model(rng);
  m.add(CYL(1.6, 4.2, 3.2, 8), { p: [0, 1.6, 0], c: 0x2a2422, j: 0.12 });
  m.add(CYL(1.5, 1.5, 0.3, 8), { p: [0, 3.15, 0], c: 0xff6a1a, g: 2.8, j: 0 });
  for (let k = 0; k < 5; k++) { const a = rng() * TAU; m.add(BOX(0.25, 0.2, 2.4), { p: [Math.cos(a) * 2.4, 1.5, Math.sin(a) * 2.4], r: [0.6, -a, 0], c: 0xff5a14, g: 1.8, j: 0 }); }
  return { geometry: m.build(), colliders: [TS(0, 1.2, 0, 3.2)] };
}
function buildAlienTree(rng, pc) {
  const m = new Model(rng), TR = 0x5a4636, F1 = pc.foliage, F2 = 0x3ea060, POD = pc.accent;
  const H = 26;
  m.add(CYL(1.3, 2.4, H, 7, true), { p: [0, H / 2, 0], c: TR });
  for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + rng(); m.add(CONE(1.1, 6, 5), { p: [Math.cos(a) * 2.2, 1.6, Math.sin(a) * 2.2], r: [Math.sin(a) * 1.0, 0, -Math.cos(a) * 1.0], c: TR }); }
  for (let k = 0; k < 3; k++) {
    const a = k * TAU / 3 + rng(), ca = Math.cos(a), sa = Math.sin(a), y = H - 6 + k * 2.5;
    m.add(CYL(0.4, 0.6, 7, 5, true), { p: [ca * 3, y, sa * 3], r: [sa * 0.9, 0, -ca * 0.9], c: TR });
    m.add(SPH(5.5 - k * 0.6, 8, 4), { p: [ca * 5.6, y + 3, sa * 5.6], s: [1, 0.36, 1], c: k % 2 ? F2 : F1, j: 0.1 });
    for (let q = 0; q < 2; q++) m.add(ICO(0.5, 0), { p: [ca * 5.6 + (rng() - 0.5) * 6, y + 1.2, sa * 5.6 + (rng() - 0.5) * 6], c: POD, g: 2.2, j: 0 });
  }
  m.add(SPH(8, 9, 4), { p: [0, H + 2, 0], s: [1, 0.34, 1], c: F1, j: 0.1 });
  m.add(SPH(5, 8, 4), { p: [0.8, H + 4.2, -0.5], s: [1, 0.4, 1], c: F2, j: 0.1 });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, H, 0, 2.6), TS(0, H + 2.5, 0, 8.5)] };
}
function buildFern(rng) {
  const m = new Model(rng);
  const n = 7 + Math.floor(rng() * 3);
  for (let k = 0; k < n; k++) {
    const a = k * TAU / n + rng() * 0.4, ca = Math.cos(a), sa = Math.sin(a), l = 2.2 + rng() * 1.2;
    m.add(BOX(0.7, 0.08, l), { p: [ca * l * 0.45, 0.6 + rng() * 0.3, sa * l * 0.45], r: [0.5, -a + Math.PI / 2, 0], c: rng() < 0.5 ? 0x3a8a30 : 0x2a7034 });
  }
  return { geometry: m.build(), colliders: [] };
}
function buildMushroom(rng, pc) {
  const m = new Model(rng), H = 7;
  m.add(CYL(0.7, 1.1, H, 7), { p: [0, H / 2, 0], c: 0xd8d0c0 });
  m.add(SPH(4.6, 12, 5, 0), { p: [0, H, 0], s: [1, 0.42, 1], c: 0xb04aa0, j: 0.1 });
  m.add(CYL(4.1, 4.1, 0.25, 12), { p: [0, H - 0.25, 0], c: pc.accent, g: 1.4, j: 0 });
  for (let k = 0; k < 6; k++) { const a = rng() * TAU, d = rng() * 3; m.add(SPH(0.35, 5, 3), { p: [Math.cos(a) * d, H + 1.75, Math.sin(a) * d], c: 0xf0e0f0 }); }
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, H, 0, 1.2), TS(0, H + 0.5, 0, 4.4)] };
}
function buildPalm(rng) {
  const m = new Model(rng), TR = 0x8a6a46;
  let x = 0, y = 0, lean = 0.12 + rng() * 0.18;
  const segs = 6, sl = 2.4;
  for (let k = 0; k < segs; k++) {
    const ang = lean * (1 + k * 0.35);
    m.add(CYL(0.36 - k * 0.025, 0.42 - k * 0.025, sl, 6, true), { p: [x + Math.sin(ang) * sl / 2, y + Math.cos(ang) * sl / 2, 0], r: [0, 0, -ang], c: k % 2 ? TR : 0x7a5c3c });
    x += Math.sin(ang) * sl; y += Math.cos(ang) * sl;
  }
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8 + rng() * 0.3;
    m.add(BOX(5.6, 0.1, 1.1), { p: [x + Math.cos(a) * 2.6, y - 0.6, Math.sin(a) * 2.6], r: [0, -a, -0.42], c: k % 2 ? 0x3e9a32 : 0x2e7e2a });
  }
  for (let k = 0; k < 3; k++) m.add(ICO(0.34, 0), { p: [x + (rng() - 0.5) * 0.8, y - 0.5, (rng() - 0.5) * 0.8], c: 0x5a4a2a });
  return { geometry: m.build(), colliders: [TC(0, 0, 0, x, y, 0, 0.9)] };
}
function buildCrystal(rng, pc) {
  const m = new Model(rng);
  const n = 4 + Math.floor(rng() * 4), cols = [0xb070ff, 0x70e8ff, 0xe070d0, 0x9a80ff];
  let maxH = 0;
  for (let k = 0; k < n; k++) {
    const a = k * TAU / n + rng(), lean = k === 0 ? 0.05 : 0.3 + rng() * 0.4, h = k === 0 ? 7 + rng() * 3 : 2.5 + rng() * 4, r = k === 0 ? 1.1 : 0.5 + rng() * 0.4;
    const ca = Math.cos(a), sa = Math.sin(a), col = cols[Math.floor(rng() * cols.length)];
    const rx = sa * lean, rz = -ca * lean;
    _q.setFromEuler(_e.set(rx, 0, rz));
    _v.set(0, 1, 0).applyQuaternion(_q);
    const bx = ca * (k ? 0.9 : 0), bz = sa * (k ? 0.9 : 0);
    m.add(CYL(r, r * 1.05, h, 6), { p: [bx + _v.x * h / 2, _v.y * h / 2 - 0.2, bz + _v.z * h / 2], r: [rx, 0, rz], c: col, g: 0.35, j: 0.12 });
    m.add(CONE(r, r * 2.2, 6), { p: [bx + _v.x * (h + r * 1.1), _v.y * (h + r * 1.1) - 0.2, bz + _v.z * (h + r * 1.1)], r: [rx, 0, rz], c: col, g: 1.6, j: 0 });
    maxH = Math.max(maxH, h);
  }
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, maxH * 0.8, 0, 1.6)] };
}
function buildSpire(rng) {
  const m = new Model(rng), H = 40;
  m.add(CYL(3.2, 3.8, H, 6), { p: [0, H / 2, 0], c: 0x8a5ad8, g: 0.22, j: 0.1 });
  m.add(CONE(3.2, 8, 6), { p: [0, H + 4, 0], c: 0xc8a0ff, g: 1.8, j: 0 });
  for (let k = 0; k < 3; k++) {
    const a = k * TAU / 3 + rng(), ca = Math.cos(a), sa = Math.sin(a), h = 10 + rng() * 10;
    m.add(CYL(1.3, 1.5, h, 6), { p: [ca * 3.4, h / 2 - 0.5, sa * 3.4], r: [sa * 0.25, 0, -ca * 0.25], c: 0x5ad0f0, g: 0.3, j: 0.1 });
  }
  return { geometry: m.build(), colliders: [TC(0, 0, 0, 0, H + 6, 0, 3.8)] };
}

// Surface prop catalogue. scale = [min,max] instance scale; spacing = clearance radius at scale 1;
// align = how much the model tilts to the ground normal; sink = how deep the base is embedded (x scale);
// hp/kind for destructibles; place = placement rule for nature props.
export const PROP_DEFS = {
  bunker: { build: buildBunker, battle: true, scale: [0.95, 1.15], spacing: 9, align: 0.25, sink: 0.3, colors: false },
  barricade: { build: buildHedgehog, battle: true, scale: [0.9, 1.25], spacing: 2.6, align: 0.6, sink: 0.15, hp: 45, kind: 'barricade' },
  sandbags: { build: buildSandbags, battle: true, scale: [0.95, 1.2], spacing: 4.2, align: 0.7, sink: 0.12 },
  tankWreck: { build: buildTankWreck, battle: true, scale: [0.95, 1.2], spacing: 5, align: 0.8, sink: 0.25 },
  crashedHull: { build: buildCrashedHull, battle: true, scale: [1, 1.25], spacing: 26, align: 0.6, sink: 2.2 },
  commTower: { build: buildCommTower, battle: true, scale: [0.9, 1.2], spacing: 4, align: 0, sink: 0.2 },
  fuelTank: { build: buildFuelTank, battle: true, scale: [0.9, 1.1], spacing: 3, align: 0, sink: 0.1, hp: 25, kind: 'fuelTank', explosive: true },
  rock: { build: buildRock, scale: [1.6, 7.5], spacing: 0.9, align: 0.7, sink: 0.3, place: { minH: -1, maxSlope: 0.9 } },
  hoodoo: { build: buildHoodoo, scale: [0.9, 1.6], spacing: 3, align: 0.1, sink: 0.2, place: { minH: 0, maxSlope: 0.35 } },
  cactus: { build: buildCactus, scale: [0.8, 1.3], spacing: 1.5, align: 0, sink: 0.1, place: { minH: 0, maxSlope: 0.3 } },
  iceSpike: { build: buildIceSpike, scale: [0.8, 1.8], spacing: 2.4, align: 0.4, sink: 0.3, place: { minH: 4, maxSlope: 0.8 } },
  pine: { build: buildPine, scale: [0.8, 1.4], spacing: 3, align: 0, sink: 0.2, place: { minH: 6, maxSlope: 0.4 } },
  basalt: { build: buildBasalt, scale: [0.8, 1.6], spacing: 3, align: 0.2, sink: 0.4, place: { minH: 2, maxSlope: 0.6 } },
  vent: { build: buildVent, scale: [0.9, 1.6], spacing: 4, align: 0.6, sink: 0.4, place: { minH: 2, maxSlope: 0.35 } },
  alienTree: { build: buildAlienTree, scale: [0.8, 1.5], spacing: 7, align: 0, sink: 0.4, place: { minH: 2, maxSlope: 0.4 } },
  fern: { build: buildFern, scale: [0.8, 1.6], spacing: 1.5, align: 0.6, sink: 0.1, place: { minH: 0.5, maxSlope: 0.6 } },
  mushroom: { build: buildMushroom, scale: [0.7, 1.5], spacing: 4.5, align: 0.2, sink: 0.2, place: { minH: 0.5, maxSlope: 0.45 } },
  palm: { build: buildPalm, scale: [0.85, 1.35], spacing: 2.5, align: 0.1, sink: 0.3, place: { minH: 0.8, maxH: 30, maxSlope: 0.4 } },
  crystal: { build: buildCrystal, scale: [0.7, 1.8], spacing: 2.4, align: 0.5, sink: 0.2, place: { minH: -5, maxSlope: 0.9 } },
  spire: { build: buildSpire, scale: [0.6, 1.3], spacing: 5, align: 0.1, sink: 0.6, place: { minH: 0, maxSlope: 0.5 } }
};
