// Frontier campaign: the inside of a boarded derelict, built procedurally (one deck on a 5 m grid).
//   createInterior(ctx, { seed, size: 1 | 2 | 3, story: { name } | null, onLoot(container), onStory(), onExit() }) -> Interior
//   Open Reach fixed layouts: { layout: 'berth' | 'cabin', fixtures: [{ label, verb, use(), at: 'counter'|'board'|'door'|'locker'|'terminal'|'shelf', i }], exitLabel, exitVerb }
//     berth: a short corridor from the airlock into a lounge (counter, job board, observation window, a door to your ship); pressurised
//     cabin: the Kestrel's own small room (locker, shelf, terminal); pressurised
// Interior = { kind: 'interior', group, spawn: { position, yaw }, floorAt, ceilingAt, collide, interactables, gravity, o2Drain, update(dt), dispose() }
// Layout: a corridor wanders forward from the airlock (with side branches); rooms (2×2 / 3×2 cells) open onto it through doorways.
// Rooms hold lockers and crates (interactables → onLoot), the corridor has debris; a story derelict has a bridge with the mission item.
// Built far above the sector (y = OY) so nothing outside can be seen; main.js swaps the space world out while you're inside.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { mulberry32 } from '../core/util.js';

export const OY = 40000;
const CELL = 5, H = 3.3, WT = 0.24, G = 13, DOOR = 2.0;

function tint(geo, r, g, b, jit, rng) {
  const g2 = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g2.attributes)) if (k !== 'position' && k !== 'normal') g2.deleteAttribute(k);
  const n = g2.attributes.position.count, c = new Float32Array(n * 3), j = 1 - jit + rng() * jit * 2;
  for (let i = 0; i < n; i++) { c[i * 3] = r * j; c[i * 3 + 1] = g * j; c[i * 3 + 2] = b * j; }
  g2.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return g2;
}

export function createInterior(ctx, opts) {
  const R = mulberry32((opts.seed >>> 0) || 1);
  const size = opts.size || 2;
  const group = new THREE.Group(); group.name = 'interior';
  const grid = new Int16Array(G * G).fill(-1);
  const at = (x, z) => (x < 0 || z < 0 || x >= G || z >= G ? -2 : grid[z * G + x]);
  const set = (x, z, v) => { grid[z * G + x] = v; };
  const cellPos = (x, z, out) => out.set((x - 6) * CELL, OY, -z * CELL - CELL / 2);

  // ---------------- layout ----------------
  const corr = [];
  let cx = 6, cz = 0, dx = 0, dz = 1;
  set(cx, cz, 0); corr.push([cx, cz]);
  const fixed = opts.layout || null;
  const len = fixed ? (fixed === 'berth' ? 2 : 0) : [0, 4, 7, 10][size];
  for (let i = 0; i < len; i++) {
    if (i > 1 && R() < 0.28) { if (dz) { dx = R() < 0.5 ? -1 : 1; dz = 0; } else { dx = 0; dz = 1; } }
    let nx = cx + dx, nz = cz + dz;
    if (nx < 1 || nx > G - 2 || nz > G - 2) { dx = 0; dz = 1; nx = cx; nz = cz + 1; }
    if (nz > G - 2) break;
    cx = nx; cz = nz;
    if (at(cx, cz) === -1) { set(cx, cz, 0); corr.push([cx, cz]); }
  }
  for (let b = 0; b < (fixed ? 0 : size - 1); b++) {            // side branches
    const s = corr[1 + Math.floor(R() * (corr.length - 1))];
    let bx = s[0], bz = s[1];
    const sd = R() < 0.5 ? -1 : 1;
    for (let i = 0; i < 2 + Math.floor(R() * 2); i++) {
      bx += sd;
      if (bx < 1 || bx > G - 2 || at(bx, bz) !== -1) break;
      set(bx, bz, 0); corr.push([bx, bz]);
    }
  }
  const rooms = [], doors = [];
  if (fixed) {                                     // one room straight ahead of the corridor
    const c = corr[corr.length - 1], rw = fixed === 'berth' ? 3 : 2, rh = fixed === 'berth' ? 3 : 2;
    const x0 = c[0] - Math.floor(rw / 2), z0 = c[1] + 1;
    for (let z = z0; z < z0 + rh; z++) for (let x = x0; x < x0 + rw; x++) set(x, z, 1);
    rooms.push({ id: 1, x0, z0, w: rw, h: rh, bridge: false, fixed: true });
    doors.push([c[0], c[1], c[0], c[1] + 1]);
  }
  const wantRooms = fixed ? 0 : [0, 2, 4, 6][size] + (opts.story ? 1 : 0);
  for (let t = 0; t < 300 && rooms.length < wantRooms; t++) {
    const c = corr[1 + Math.floor(R() * (corr.length - 1))];
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const [sx, sz] = sides[Math.floor(R() * 4)];
    const big = opts.story && rooms.length === wantRooms - 1;
    const w = big ? 3 : 2 + (R() < 0.35 ? 1 : 0), h = big ? 3 : 2;
    // room rectangle adjacent to cell c on side (sx, sz)
    let x0, z0, rw = sx ? h : w, rh = sx ? w : h;
    if (sx === 1) { x0 = c[0] + 1; z0 = c[1] - Math.floor(R() * rh); }
    else if (sx === -1) { x0 = c[0] - rw; z0 = c[1] - Math.floor(R() * rh); }
    else if (sz === 1) { z0 = c[1] + 1; x0 = c[0] - Math.floor(R() * rw); }
    else { z0 = c[1] - rh; x0 = c[0] - Math.floor(R() * rw); }
    let ok = z0 >= 1 && x0 >= 0 && x0 + rw <= G && z0 + rh <= G;
    for (let z = z0; ok && z < z0 + rh; z++) for (let x = x0; x < x0 + rw; x++) if (at(x, z) !== -1) { ok = false; break; }
    if (!ok) continue;
    const id = rooms.length + 1;
    for (let z = z0; z < z0 + rh; z++) for (let x = x0; x < x0 + rw; x++) set(x, z, id);
    rooms.push({ id, x0, z0, w: rw, h: rh, bridge: big });
    doors.push([c[0], c[1], c[0] + sx, c[1] + sz]);
  }
  // a story ship always needs its bridge: if the big room didn't fit, the largest room (or the corridor's end) takes the item
  if (opts.story && !rooms.some(r => r.bridge)) {
    if (rooms.length) rooms.reduce((a, b) => (b.w * b.h > a.w * a.h ? b : a)).bridge = true;
    else rooms.storyCell = corr[corr.length - 1];
  }
  const isDoor = (ax, az, bx, bz) => doors.some(d => (d[0] === ax && d[1] === az && d[2] === bx && d[3] === bz) || (d[0] === bx && d[1] === bz && d[2] === ax && d[3] === az));

  // ---------------- geometry + colliders ----------------
  const boxes = [];                                // [minx, maxx, minz, maxz] solid in XZ, full height
  const wallG = [], floorG = [], lightG = [], propG = [];
  const _v = new THREE.Vector3();
  const WALL = [0.2, 0.22, 0.26], WALL2 = [0.15, 0.16, 0.19], FLOOR = [0.09, 0.095, 0.1], CEIL = [0.12, 0.13, 0.15], RUST = [0.28, 0.14, 0.07];
  function wallBox(x0, x1, z0, z1, y0, y1, col) {
    const w = Math.max(0.02, x1 - x0), d = Math.max(0.02, z1 - z0), hh = y1 - y0;
    const g = new THREE.BoxGeometry(w, hh, d); g.translate((x0 + x1) / 2, OY + (y0 + y1) / 2, (z0 + z1) / 2);
    wallG.push(tint(g, col[0], col[1], col[2], 0.12, R));
    if (y0 < 1.8) boxes.push([x0, x1, z0, z1]);
  }
  // one side of a cell: full wall, or a doorway with a lintel
  function side(px, pz, horiz, door) {     // horiz: wall runs along x at z = pz; else along z at x = px
    const half = CELL / 2, col = R() < 0.15 ? WALL2 : WALL;
    if (!door) {
      if (horiz) wallBox(px - half, px + half, pz - WT / 2, pz + WT / 2, 0, H, col);
      else wallBox(px - WT / 2, px + WT / 2, pz - half, pz + half, 0, H, col);
      return;
    }
    const g = DOOR / 2;
    if (horiz) {
      wallBox(px - half, px - g, pz - WT / 2, pz + WT / 2, 0, H, col); wallBox(px + g, px + half, pz - WT / 2, pz + WT / 2, 0, H, col);
      wallBox(px - g, px + g, pz - WT / 2, pz + WT / 2, 2.4, H, WALL2);
      lightG.push(tint(new THREE.BoxGeometry(DOOR, 0.05, 0.3).translate(px, OY + 2.36, pz), 0.3, 1.6, 2.2, 0, R));
    } else {
      wallBox(px - WT / 2, px + WT / 2, pz - half, pz - g, 0, H, col); wallBox(px - WT / 2, px + WT / 2, pz + g, pz + half, 0, H, col);
      wallBox(px - WT / 2, px + WT / 2, pz - g, pz + g, 2.4, H, WALL2);
      lightG.push(tint(new THREE.BoxGeometry(0.3, 0.05, DOOR).translate(px, OY + 2.36, pz), 0.3, 1.6, 2.2, 0, R));
    }
  }
  for (let z = 0; z < G; z++) for (let x = 0; x < G; x++) {
    const id = at(x, z);
    if (id < 0) continue;
    cellPos(x, z, _v);
    const fl = new THREE.PlaneGeometry(CELL, CELL); fl.rotateX(-Math.PI / 2); fl.translate(_v.x, OY, _v.z);
    floorG.push(tint(fl, FLOOR[0], FLOOR[1], FLOOR[2], 0.25, R));
    const ce = new THREE.PlaneGeometry(CELL, CELL); ce.rotateX(Math.PI / 2); ce.translate(_v.x, OY + H, _v.z);
    floorG.push(tint(ce, CEIL[0], CEIL[1], CEIL[2], 0.2, R));
    // ceiling light strip (some dead)
    if (R() < 0.75) lightG.push(tint(new THREE.BoxGeometry(id === 0 ? 0.25 : 1.4, 0.06, id === 0 ? 3.4 : 0.25).translate(_v.x, OY + H - 0.04, _v.z), ...(R() < 0.15 ? [2.4, 0.5, 0.3] : [1.5, 1.7, 1.9]), 0.2, R));
    // sides: +x, -x, +z (deeper, i.e. −z world), −z
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [sx, sz] of nb) {
      const n = at(x + sx, z + sz);
      const px = _v.x + sx * CELL / 2, pz = _v.z - sz * CELL / 2;
      if (n === -1 || n === -2) { if (!(x === 6 && z === 0 && sz === -1)) side(px, pz, sz !== 0, false); }
      else if (n !== id && id < n) side(px, pz, sz !== 0, isDoor(x, z, x + sx, z + sz));
    }
  }
  // airlock door behind the spawn
  cellPos(6, 0, _v);
  wallBox(_v.x - CELL / 2, _v.x + CELL / 2, _v.z + CELL / 2 - WT / 2, _v.z + CELL / 2 + WT / 2, 0, H, WALL2);
  lightG.push(tint(new THREE.BoxGeometry(1.6, 2.2, 0.06).translate(_v.x, OY + 1.1, _v.z + CELL / 2 - 0.15), 0.25, 1.4, 0.6, 0, R));
  const exitPos = new THREE.Vector3(_v.x, OY + 1.2, _v.z + CELL / 2 - 0.6);

  // ---------------- props: debris, lockers, crates ----------------
  const interactables = [];
  const lampPool = new InstancedPool(new THREE.BoxGeometry(0.22, 0.12, 0.05), new THREE.MeshBasicMaterial({ color: 0xffffff }), 48,
    { colors: true, parent: group, name: 'interior-lamps', trim: true });
  const GREEN = new THREE.Color(0.4, 2.8, 0.9), DIM = new THREE.Color(0.25, 0.05, 0.05), MAG = new THREE.Color(3, 0.6, 2.6);
  const _q = new THREE.Quaternion();
  function container(x, z, kind, rot) {
    const big = kind === 'crate';
    const w = big ? 1.1 : 0.9, hh = big ? 1.0 : 1.9, d = big ? 1.1 : 0.55;
    const g = new THREE.BoxGeometry(w, hh, d); g.rotateY(rot); g.translate(x, OY + hh / 2, z);
    propG.push(tint(g, ...(big ? [0.3, 0.24, 0.1] : [0.22, 0.26, 0.3]), 0.15, R));
    const ex = Math.abs(Math.cos(rot)) * w / 2 + Math.abs(Math.sin(rot)) * d / 2, ez = Math.abs(Math.sin(rot)) * w / 2 + Math.abs(Math.cos(rot)) * d / 2;
    boxes.push([x - ex, x + ex, z - ez, z + ez]);
    const lamp = lampPool.alloc();
    const fx = -Math.sin(rot), fz = -Math.cos(rot);
    _v.set(x + fx * (d / 2 + 0.03), OY + (big ? 0.8 : 1.4), z + fz * (d / 2 + 0.03));
    _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rot);
    lampPool.setTransform(lamp, _v, _q, 1); lampPool.setColor(lamp, GREEN);
    const it = { position: new THREE.Vector3(x, OY + 1, z), radius: 0.7, label: big ? 'SUPPLY CRATE' : 'CREW LOCKER', verb: big ? 'OPEN' : 'SEARCH', done: false, size: big ? 1.2 : 0.8, lamp,
      use() { if (it.done) return; it.done = true; lampPool.setColor(lamp, DIM); lampPool.commit(); if (opts.onLoot) opts.onLoot(it); } };
    interactables.push(it);
    return it;
  }
  function fixture(px, pz, f, rot, col, w, hh, d) {
    const g = new THREE.BoxGeometry(w, hh, d); g.rotateY(rot); g.translate(px, OY + hh / 2, pz);
    propG.push(tint(g, col[0], col[1], col[2], 0.08, R));
    const ex = Math.abs(Math.cos(rot)) * w / 2 + Math.abs(Math.sin(rot)) * d / 2, ez = Math.abs(Math.sin(rot)) * w / 2 + Math.abs(Math.cos(rot)) * d / 2;
    boxes.push([px - ex, px + ex, pz - ez, pz + ez]);
    const lamp = lampPool.alloc();
    _v.set(px - Math.sin(rot) * (d / 2 + 0.03), OY + Math.min(1.5, hh * 0.75), pz - Math.cos(rot) * (d / 2 + 0.03));
    _q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rot);
    lampPool.setTransform(lamp, _v, _q, 1.4); lampPool.setColor(lamp, f.color === 'gold' ? new THREE.Color(2.6, 1.9, 0.5) : new THREE.Color(0.4, 1.8, 2.6));
    const it = { position: new THREE.Vector3(px, OY + 1, pz), radius: Math.max(0.9, w / 2), label: f.label, verb: f.verb || 'USE', done: false, fixture: true, lamp,
      use() { if (f.use) f.use(it); } };
    interactables.push(it);
  }
  if (fixed) {
    const rm = rooms[0];
    const xs = (rm.x0 - 6) * CELL - CELL / 2, xe = xs + rm.w * CELL, zs = -rm.z0 * CELL, ze = zs - rm.h * CELL, mx = (xs + xe) / 2;
    const fx = opts.fixtures || [];
    const slot = {
      counter: () => [mx, ze + 1.2, Math.PI, [0.3, 0.32, 0.38], 4.2, 1.1, 1.0],
      board: () => [xs + 0.5, (zs + ze) / 2, -Math.PI / 2, [0.18, 0.22, 0.3], 2.6, 2.2, 0.2],
      door: () => [xe - 0.5, (zs + ze) / 2 + 2.2, Math.PI / 2, [0.35, 0.3, 0.12], 2.0, 2.6, 0.25],
      locker: () => [xs + 0.6, ze + 0.6, Math.PI * 0.75, [0.22, 0.26, 0.32], 1.0, 2.0, 0.6],
      terminal: () => [xe - 0.8, ze + 0.6, -Math.PI * 0.75, [0.12, 0.14, 0.2], 1.4, 1.2, 0.7],
      shelf: i => [xs + 1.4 + (i % 4) * 0.8, ze + 0.35, Math.PI, [0.3, 0.22, 0.14], 0.7, 1.3 + Math.floor(i / 4) * 0.5, 0.4]
    };
    for (const f of fx) { const a = (slot[f.at] || slot.counter)(f.i | 0); fixture(a[0], a[1], f, a[2], a[3], a[4], a[5], a[6]); }
    if (fixed === 'cabin') {
      lightG.push(tint(new THREE.BoxGeometry(3.4, 0.05, 0.08).translate(xs + 2.6, OY + 1.95, ze + 0.15), 1.8, 1.2, 0.5, 0, R));
      lightG.push(tint(new THREE.BoxGeometry(1.2, 0.7, 0.05).translate(xe - 0.8, OY + 1.6, ze + 0.25), 0.3, 1.3, 1.8, 0, R));
      lightG.push(tint(new THREE.BoxGeometry(0.06, 1.1, 1.8).translate(xs + 0.14, OY + 1.7, (zs + ze) / 2), 0.03, 0.05, 0.12, 0, R));
      for (let k2 = 0; k2 < 10; k2++) lightG.push(tint(new THREE.BoxGeometry(0.05, 0.05, 0.05).translate(xs + 0.1, OY + 1.25 + R() * 0.9, (zs + ze) / 2 - 0.8 + R() * 1.6), 2.4, 2.4, 2.6, 0, R));
    }
    const L2 = (w, h, d, x2, y2, z2, r, g, b) => lightG.push(tint(new THREE.BoxGeometry(w, h, d).translate(x2, OY + y2, z2), r, g, b, 0, R));
    const P2 = (w, h, d, x2, y2, z2, r, g, b) => propG.push(tint(new THREE.BoxGeometry(w, h, d).translate(x2, OY + y2, z2), r, g, b, 0.05, R));
    if (fixed === 'berth') {
      const zm = (zs + ze) / 2;
      // the counter: a lit top edge and a sign above it
      L2(4.3, 0.06, 0.08, mx, 1.12, ze + 1.72, 0.4, 1.8, 2.4);
      L2(3.6, 0.55, 0.06, mx, 2.75, ze + 0.2, 1.6, 1.15, 0.35);
      L2(3.8, 0.05, 0.05, mx, 2.45, ze + 0.2, 0.4, 1.8, 2.4);
      // job board: a glowing panel with listing lines
      L2(0.05, 1.5, 2.3, xs + 0.4, 1.55, zm, 0.12, 0.3, 0.45);
      for (let k2 = 0; k2 < 6; k2++) L2(0.06, 0.07, 1.4 + (k2 % 3) * 0.25, xs + 0.38, 1.0 + k2 * 0.22, zm - 0.2, 1.4, 1.2, 0.4);
      // observation window: deep glass, stars, and the planet's curve
      const wz = zm - 0.6, wl = rm.h * CELL - 1.4;
      L2(0.06, 2.2, wl, xe - 0.14, 1.65, wz, 0.03, 0.05, 0.12);
      for (let k2 = 0; k2 < 26; k2++) L2(0.05, 0.05, 0.05, xe - 0.1, 0.75 + R() * 1.8, wz - wl / 2 + 0.2 + R() * (wl - 0.4), 2.4, 2.4, 2.6);
      for (let k2 = 0; k2 < 14; k2++) { const a2 = -0.9 + k2 * 0.13; L2(0.05, 0.14, 0.5, xe - 0.1, 0.55 + Math.cos(a2) * 0.6, wz + Math.sin(a2) * 3.2, 1.6, 0.6, 0.25); }
      P2(0.3, 0.25, wl + 0.3, xe - 0.2, 0.62, wz, 0.25, 0.28, 0.34);
      P2(0.3, 0.25, wl + 0.3, xe - 0.2, 2.82, wz, 0.25, 0.28, 0.34);
      // floor guide stripes from the airlock to the counter, and the door to your ship framed in gold
      for (let k2 = 0; k2 < 9; k2++) L2(0.12, 0.02, 0.8, mx - 0.8, 0.02, zs + 8 - k2 * 1.5, 0.3, 1.4, 0.8);
      L2(0.08, 2.7, 0.08, xe - 0.4, 1.35, zm + 1.2, 1.8, 1.3, 0.4); L2(0.08, 2.7, 0.08, xe - 0.4, 1.35, zm + 3.2, 1.8, 1.3, 0.4); L2(0.08, 0.08, 2.0, xe - 0.4, 2.7, zm + 2.2, 1.8, 1.3, 0.4);
      // benches
      for (let k2 = 0; k2 < 2; k2++) { const g = new THREE.BoxGeometry(2.2, 0.5, 0.7); g.translate(mx - 2 + k2 * 4, OY + 0.25, (zs + ze) / 2 + 0.6); propG.push(tint(g, 0.35, 0.22, 0.12, 0.05, R)); boxes.push([mx - 3.1 + k2 * 4, mx - 0.9 + k2 * 4, (zs + ze) / 2 + 0.25, (zs + ze) / 2 + 0.95]); }
    }
  }
  for (const rm of rooms) {
    if (rm.fixed) continue;
    // lockers along the far wall, a crate or two in the middle
    const nL = rm.bridge ? 1 : 1 + Math.floor(R() * 2), nC = rm.bridge ? 0 : Math.floor(R() * 2) + (R() < 0.4 ? 1 : 0);
    const xs = (rm.x0 - 6) * CELL - CELL / 2, xe = xs + rm.w * CELL, zs = -rm.z0 * CELL, ze = zs - rm.h * CELL;   // ze < zs (deeper)
    for (let i = 0; i < nL; i++) {
      const t = (i + 1) / (nL + 1);
      container(xs + (xe - xs) * t, ze + 0.6, 'locker', Math.PI);           // against the deep wall, facing +z (back toward you)
    }
    for (let i = 0; i < nC; i++) container(xs + 1.6 + R() * (xe - xs - 3.2), zs - 1.6 - R() * (zs - ze - 3.2), 'crate', R() * 6.28);
    if (rm.bridge && opts.story) {             // the mission item on a glowing pedestal in the middle of the bridge
      const cx2 = (xs + xe) / 2, cz2 = (zs + ze) / 2;
      const ped = new THREE.CylinderGeometry(0.5, 0.7, 1.0, 8); ped.translate(cx2, OY + 0.5, cz2);
      propG.push(tint(ped, 0.2, 0.2, 0.25, 0.1, R));
      boxes.push([cx2 - 0.6, cx2 + 0.6, cz2 - 0.6, cz2 + 0.6]);
      const core = lampPool.alloc();
      lampPool.setTransform(core, _v.set(cx2, OY + 1.35, cz2), null, 2.4); lampPool.setColor(core, MAG);
      const st = { position: new THREE.Vector3(cx2, OY + 1.2, cz2), radius: 0.9, label: opts.story.name, verb: opts.story.verb || 'TAKE', done: false, story: true, lamp: core,
        use() { if (st.done) return; st.done = true; lampPool.setColor(core, DIM); lampPool.commit(); if (opts.onStory) opts.onStory(st); } };
      interactables.push(st);
      // a terminal bank around the walls
      for (let k = 0; k < 3; k++) { const tg = new THREE.BoxGeometry(1.2, 1.1, 0.6); tg.translate(xs + 1 + k * 1.6, OY + 0.55, zs - 0.45); propG.push(tint(tg, 0.12, 0.14, 0.18, 0.1, R)); }
    }
  }
  if (opts.story && rooms.storyCell) {          // no rooms at all: the item waits at the end of the corridor
    cellPos(rooms.storyCell[0], rooms.storyCell[1], _v);
    const core = lampPool.alloc(), p = _v.clone();
    lampPool.setTransform(core, _v.set(p.x, OY + 1.2, p.z), null, 2.4); lampPool.setColor(core, MAG);
    const st = { position: new THREE.Vector3(p.x, OY + 1.2, p.z), radius: 0.9, label: opts.story.name, verb: opts.story.verb || 'TAKE', done: false, story: true, lamp: core,
      use() { if (st.done) return; st.done = true; lampPool.setColor(core, DIM); lampPool.commit(); if (opts.onStory) opts.onStory(st); } };
    interactables.push(st);
  }
  // corridor debris (obstacles) and the odd supply crate
  for (let i = 2; i < corr.length; i++) {
    if (fixed || R() > 0.35) continue;
    cellPos(corr[i][0], corr[i][1], _v);
    const off = (R() < 0.5 ? -1 : 1) * (CELL / 2 - 0.9);
    if (R() < 0.4) container(_v.x + off, _v.z + (R() - 0.5) * 2, 'crate', R() * 6.28);
    else {
      const g = new THREE.BoxGeometry(0.8 + R(), 0.4 + R() * 0.8, 0.8 + R()); g.rotateY(R() * 3); g.rotateZ((R() - 0.5) * 0.5);
      g.translate(_v.x + off, OY + 0.4, _v.z + (R() - 0.5) * 2);
      propG.push(tint(g, ...RUST, 0.2, R));
      boxes.push([_v.x + off - 0.6, _v.x + off + 0.6, _v.z - 0.6, _v.z + 0.6]);
    }
  }
  // exit
  const exitIt = { position: exitPos, radius: 0.8, label: opts.exitLabel || 'AIRLOCK', verb: opts.exitVerb || 'BACK TO SHIP', done: false, exit: true, use() { if (opts.onExit) opts.onExit(); } };
  interactables.push(exitIt);
  lampPool.commit();

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.45, flatShading: true });
  const lit = new THREE.MeshBasicMaterial({ vertexColors: true });
  const meshes = [];
  const addMesh = (list, m) => { if (!list.length) return; const g = mergeGeometries(list); const me = new THREE.Mesh(g, m); me.frustumCulled = false; group.add(me); meshes.push(me); };
  addMesh(wallG, mat); addMesh(floorG, mat); addMesh(propG, mat); addMesh(lightG, lit);
  // lights: dim ambient + a few flickering room lamps
  const hemi = new THREE.HemisphereLight(0x8aa0c8, 0x0c0c12, opts.layout ? 1.1 : 0.55);
  group.add(hemi);
  const flick = [];
  const lightSpots = rooms.slice(0, 3).map(rm => { cellPos(rm.x0, rm.z0, _v); return _v.clone(); });
  if (!lightSpots.length) { cellPos(6, Math.min(2, corr.length - 1), _v); lightSpots.push(_v.clone()); }
  lightSpots.forEach((p, i) => {
    const warm = i === 1;
    const L = new THREE.PointLight(warm ? 0xff7a40 : 0x9fd8ff, warm ? 60 : 45, 22, 1.6);
    L.position.set(p.x, OY + H - 0.5, p.z);
    if (fixed) L.intensity *= 1.6;
    group.add(L); flick.push({ L, base: L.intensity, ph: R() * 10, bad: !fixed && R() < 0.5 });
  });

  cellPos(6, 0, _v);
  const spawn = { position: new THREE.Vector3(_v.x, OY, _v.z + 0.8), yaw: 0 };
  let t = 0, sparkT = 1;
  const _p = new THREE.Vector3();

  const interior = {
    kind: 'interior', group, spawn, interactables, gravity: fixed ? 9.6 : 8.5, o2Drain: fixed ? 0 : 1, rooms: rooms.length, fixed,
    floorAt() { return OY; },
    ceilingAt() { return OY + H; },
    collide(p, r) {
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i];
        const qx = Math.max(b[0], Math.min(p.x, b[1])), qz = Math.max(b[2], Math.min(p.z, b[3]));
        const dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.z += dz * k; }
        else {                                   // inside the box: out through the nearest face
          const l = p.x - b[0], rr = b[1] - p.x, n = p.z - b[2], f = b[3] - p.z, m = Math.min(l, rr, n, f);
          if (m === l) p.x = b[0] - r; else if (m === rr) p.x = b[1] + r; else if (m === n) p.z = b[2] - r; else p.z = b[3] + r;
        }
      }
    },
    update(dt) {
      t += dt;
      for (const f of flick) f.L.intensity = f.bad ? f.base * (Math.sin(t * 23 + f.ph) > 0.85 || Math.sin(t * 3.1 + f.ph) > 0.7 ? 0.15 : 1) : f.base;
      sparkT -= dt;
      if (!fixed && sparkT <= 0 && ctx.fx && ctx.fx.sparks && lightSpots.length) {
        sparkT = 1.5 + Math.random() * 3;
        const p = lightSpots[Math.floor(Math.random() * lightSpots.length)];
        _p.set(p.x + (Math.random() - 0.5) * 3, OY + H - 0.2, p.z + (Math.random() - 0.5) * 3);
        ctx.fx.sparks(_p, null, new THREE.Color(2.6, 1.8, 0.8), 6);
      }
    },
    dispose() {
      if (group.parent) group.parent.remove(group);
      for (const m of meshes) m.geometry.dispose();
      mat.dispose(); lit.dispose(); lampPool.dispose();
    }
  };
  return interior;
}
