// Frontier core utilities: seeded RNG, event bus, small math helpers. No three.js dependency.

// ---------- seeded random ----------
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const randRange = (rng, a, b) => a + rng() * (b - a);
export const randInt = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));   // inclusive
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];
export function pickWeighted(rng, entries) {        // entries: [[value, weight], ...]
  let tot = 0;
  for (let i = 0; i < entries.length; i++) tot += entries[i][1];
  let r = rng() * tot;
  for (let i = 0; i < entries.length; i++) { r -= entries[i][1]; if (r <= 0) return entries[i][0]; }
  return entries[entries.length - 1][0];
}
export function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// ---------- event bus ----------
// emit() iterates a snapshot-free array; handlers may unsubscribe during emit safely (removal is deferred).
export function createEvents() {
  const map = new Map();
  let depth = 0;
  const pendingOff = [];
  function off(type, fn) {
    if (depth > 0) { pendingOff.push(type, fn); return; }
    const l = map.get(type); if (!l) return;
    const i = l.indexOf(fn); if (i >= 0) l.splice(i, 1);
  }
  return {
    on(type, fn) {
      let l = map.get(type); if (!l) { l = []; map.set(type, l); }
      l.push(fn);
      return () => off(type, fn);
    },
    off,
    emit(type, payload) {
      const l = map.get(type); if (!l || l.length === 0) return;
      depth++;
      try { for (let i = 0; i < l.length; i++) l[i](payload); }
      finally {
        depth--;
        if (depth === 0 && pendingOff.length) {
          for (let i = 0; i < pendingOff.length; i += 2) off(pendingOff[i], pendingOff[i + 1]);
          pendingOff.length = 0;
        }
      }
    },
    clear() { map.clear(); }
  };
}

// ---------- math ----------
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));   // frame-rate independent smoothing
export const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
export const TAU = Math.PI * 2;
export function wrapAngle(a) { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; }

// Remove arr[i] in O(1) by moving the last element into its slot. Returns the removed element.
export function swapRemove(arr, i) {
  const last = arr.length - 1, v = arr[i];
  if (i !== last) arr[i] = arr[last];
  arr.length = last;
  return v;
}

// Predict where a target will be for a projectile of speed `projSpeed` fired from `from`.
// Writes the aim point into `out` (THREE.Vector3-like) and returns time-to-impact (or -1 if no solution; out = target position).
export function leadTarget(from, targetPos, targetVel, projSpeed, out) {
  const dx = targetPos.x - from.x, dy = targetPos.y - from.y, dz = targetPos.z - from.z;
  const a = targetVel.x * targetVel.x + targetVel.y * targetVel.y + targetVel.z * targetVel.z - projSpeed * projSpeed;
  const b = 2 * (dx * targetVel.x + dy * targetVel.y + dz * targetVel.z);
  const c = dx * dx + dy * dy + dz * dz;
  let t = -1;
  if (Math.abs(a) < 1e-6) { if (Math.abs(b) > 1e-6) t = -c / b; }
  else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const s = Math.sqrt(disc), t1 = (-b - s) / (2 * a), t2 = (-b + s) / (2 * a);
      t = Math.min(t1, t2); if (t < 0) t = Math.max(t1, t2);
    }
  }
  if (t < 0) { out.x = targetPos.x; out.y = targetPos.y; out.z = targetPos.z; return -1; }
  out.x = targetPos.x + targetVel.x * t; out.y = targetPos.y + targetVel.y * t; out.z = targetPos.z + targetVel.z * t;
  return t;
}

// Closest distance² between segment p0→p1 and point c (all {x,y,z}).
export function segPointDist2(p0, p1, c) {
  const vx = p1.x - p0.x, vy = p1.y - p0.y, vz = p1.z - p0.z;
  const wx = c.x - p0.x, wy = c.y - p0.y, wz = c.z - p0.z;
  const vv = vx * vx + vy * vy + vz * vz;
  let t = vv > 0 ? (wx * vx + wy * vy + wz * vz) / vv : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const dx = p0.x + vx * t - c.x, dy = p0.y + vy * t - c.y, dz = p0.z + vz * t - c.z;
  return dx * dx + dy * dy + dz * dz;
}

// ---------- simple spatial hash for static spheres ----------
// Insert items with {position:{x,y,z}, radius}; query(pos, radius, out) collects candidates (may include duplicates-free results).
export function createSpatialHash(cellSize) {
  const cells = new Map();
  const inv = 1 / cellSize;
  let stamp = 0;
  const key = (ix, iy, iz) => ((ix * 73856093) ^ (iy * 19349663) ^ (iz * 83492791)) | 0;
  return {
    insert(item) {
      const r = item.radius, p = item.position;
      const x0 = Math.floor((p.x - r) * inv), x1 = Math.floor((p.x + r) * inv);
      const y0 = Math.floor((p.y - r) * inv), y1 = Math.floor((p.y + r) * inv);
      const z0 = Math.floor((p.z - r) * inv), z1 = Math.floor((p.z + r) * inv);
      for (let ix = x0; ix <= x1; ix++) for (let iy = y0; iy <= y1; iy++) for (let iz = z0; iz <= z1; iz++) {
        const k = key(ix, iy, iz); let c = cells.get(k); if (!c) { c = []; cells.set(k, c); } c.push(item);
      }
      item._hs = 0;
    },
    // Fills `out` with unique items whose cells overlap the query sphere. Returns count. (Caller does the exact test.)
    query(pos, radius, out) {
      stamp++; out.length = 0;
      const x0 = Math.floor((pos.x - radius) * inv), x1 = Math.floor((pos.x + radius) * inv);
      const y0 = Math.floor((pos.y - radius) * inv), y1 = Math.floor((pos.y + radius) * inv);
      const z0 = Math.floor((pos.z - radius) * inv), z1 = Math.floor((pos.z + radius) * inv);
      for (let ix = x0; ix <= x1; ix++) for (let iy = y0; iy <= y1; iy++) for (let iz = z0; iz <= z1; iz++) {
        const c = cells.get(key(ix, iy, iz)); if (!c) continue;
        for (let i = 0; i < c.length; i++) { const it = c[i]; if (it._hs !== stamp) { it._hs = stamp; out.push(it); } }
      }
      return out.length;
    },
    remove(item) {
      for (const c of cells.values()) { const i = c.indexOf(item); if (i >= 0) c.splice(i, 1); }
    },
    clear() { cells.clear(); }
  };
}
