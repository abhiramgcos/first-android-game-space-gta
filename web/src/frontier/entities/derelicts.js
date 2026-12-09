// Frontier campaign: abandoned ships to salvage (escape pods, shuttles, fighters, freighters).
//   createDerelicts(ctx) -> { spawn(kind, position, opts) -> derelict, update(dt), hud(S, project, W, H), clear(), list }
// Salvaging: fly within reach and slow down (under 65 u/s): a ring fills; leaving reach drains it. When it completes,
// ctx.campaign.onSalvaged(derelict) hands out the loot (and may spring a trap). Derelicts are solid to the player.
// Rendering: one trimmed InstancedPool per hull kind + one additive beacon pool (≤ 5 draw calls, 0 when none are around).
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { clamp } from '../core/util.js';

export const DERELICT_KINDS = {
  pod:       { radius: 3.2, time: 1.6, name: 'ESCAPE POD', beaconY: 2.2 },
  shuttle:   { radius: 7, time: 2.3, name: 'DERELICT SHUTTLE', beaconY: 3.4 },
  fighter:   { radius: 6, time: 2.6, name: 'DERELICT FIGHTER', beaconY: 2.6 },
  freighter: { radius: 15, time: 3.4, name: 'DERELICT FREIGHTER', beaconY: 7.5 },
  cache: { radius: 2.6, time: 1.5, name: 'SUPPLY CACHE', beaconY: 2.4 }
};
const KINDS = Object.keys(DERELICT_KINDS);
const REACH = 32, SLOW = 65, CAP = { pod: 12, shuttle: 10, fighter: 10, freighter: 6, cache: 14 };
const COL = { normal: new THREE.Color(0.35, 2.6, 1.7), vault: new THREE.Color(3.2, 2.4, 0.5), story: new THREE.Color(3.2, 0.6, 2.7) };
const HUDCOL = { normal: '#7dffb0', vault: '#ffc53d', story: '#ff4fd8' };

// ---------- geometry ----------
const HULL = [0.21, 0.22, 0.24], DARK = [0.07, 0.07, 0.08], RUST = [0.3, 0.15, 0.07], PANEL = [0.3, 0.31, 0.33], PAINT = [0.33, 0.24, 0.08], GLASS = [0.05, 0.12, 0.16];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
function part(L, geo, col, o) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  o = o || {};
  _q.setFromEuler(_e.set(...(o.r || [0, 0, 0])));
  _p.set(...(o.p || [0, 0, 0]));
  const s = o.s; if (typeof s === 'number') _s.set(s, s, s); else if (s) _s.set(s[0], s[1], s[2]); else _s.set(1, 1, 1);
  g.applyMatrix4(_m.compose(_p, _q, _s));
  const n = g.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {                       // a little per-vertex grime so flat hulls don't look new
    const k = 0.82 + 0.18 * Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1);
    c[i * 3] = col[0] * k; c[i * 3 + 1] = col[1] * k; c[i * 3 + 2] = col[2] * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  L.push(g);
}
const H = Math.PI / 2;
function podGeo() {
  const L = [];
  part(L, new THREE.CylinderGeometry(1.3, 1.5, 3.6, 8), HULL, { r: [H, 0, 0] });
  part(L, new THREE.ConeGeometry(1.3, 1.6, 8), PANEL, { p: [0, 0, -2.6], r: [-H, 0, 0] });
  part(L, new THREE.CylinderGeometry(1.55, 1.55, 0.3, 8), RUST, { p: [0, 0, 0.6], r: [H, 0, 0] });
  part(L, new THREE.BoxGeometry(0.9, 0.5, 0.1), GLASS, { p: [0, 0.6, -1.95] });
  for (let i = 0; i < 3; i++) { const a = i * 2.1; part(L, new THREE.BoxGeometry(0.1, 1.1, 0.9), DARK, { p: [Math.cos(a) * 1.4, Math.sin(a) * 1.4, 1.6], r: [0, 0, a] }); }
  return mergeGeometries(L);
}
function shuttleGeo() {
  const L = [];
  part(L, new THREE.BoxGeometry(3.6, 2.6, 8.5), HULL);
  part(L, new THREE.BoxGeometry(3.0, 1.6, 3.0), PANEL, { p: [0, 0.6, -5.2], r: [-0.25, 0, 0] });
  part(L, new THREE.BoxGeometry(2.6, 0.7, 1.2), GLASS, { p: [0, 1.05, -5.6], r: [-0.4, 0, 0] });
  part(L, new THREE.BoxGeometry(4.2, 0.4, 3.0), PAINT, { p: [0, 1.5, 1.4] });
  part(L, new THREE.BoxGeometry(5.0, 0.25, 2.6), HULL, { p: [-4.0, -0.6, 1.2], r: [0, 0, -0.08] });          // left wing
  part(L, new THREE.BoxGeometry(2.4, 0.25, 2.2), RUST, { p: [3.1, -0.9, 1.6], r: [0.3, 0.4, 0.5] });          // broken right wing stub
  for (let s = -1; s <= 1; s += 2) part(L, new THREE.CylinderGeometry(0.7, 0.8, 1.8, 8), DARK, { p: [s * 1.1, -0.3, 4.9], r: [H, 0, 0] });
  part(L, new THREE.BoxGeometry(1.6, 0.12, 4), RUST, { p: [0.4, -1.32, -0.5] });
  return mergeGeometries(L);
}
function fighterGeo() {
  const L = [];
  part(L, new THREE.CylinderGeometry(0.75, 0.55, 6.2, 7), HULL, { r: [H, 0, 0] });
  part(L, new THREE.ConeGeometry(0.55, 2.0, 7), PANEL, { p: [0, 0, -4.1], r: [-H, 0, 0] });
  part(L, new THREE.SphereGeometry(0.55, 6, 4), GLASS, { p: [0, 0.5, -1.6], s: [1, 0.7, 2] });
  part(L, new THREE.BoxGeometry(4.6, 0.14, 1.6), HULL, { p: [-2.6, -0.05, 0.9], r: [0, -0.35, 0] });          // one wing left
  part(L, new THREE.BoxGeometry(1.4, 0.14, 1.2), RUST, { p: [1.4, -0.05, 0.9], r: [0.4, 0.2, 0.3] });          // the other snapped off
  part(L, new THREE.BoxGeometry(1.2, 0.18, 0.5), PAINT, { p: [-3.8, 0, 1.5], r: [0, -0.35, 0] });
  part(L, new THREE.BoxGeometry(0.1, 1.4, 1.2), HULL, { p: [0, 0.8, 2.6], r: [-0.3, 0, 0] });
  part(L, new THREE.CylinderGeometry(0.6, 0.5, 0.6, 8), DARK, { p: [0, 0, 3.3], r: [H, 0, 0] });
  return mergeGeometries(L);
}
function freighterGeo() {
  const L = [];
  part(L, new THREE.BoxGeometry(6, 5, 24), HULL);
  part(L, new THREE.BoxGeometry(5.4, 3.6, 5), PANEL, { p: [0, 0.6, -14], r: [-0.12, 0, 0] });
  part(L, new THREE.BoxGeometry(4.6, 1.0, 1.4), GLASS, { p: [0, 2.0, -16.2], r: [-0.3, 0, 0] });
  part(L, new THREE.BoxGeometry(3.4, 4.0, 4.5), PANEL, { p: [0, 4.2, 8.5] });                                // bridge tower
  for (let i = 0; i < 4; i++) {                                                                                 // cargo containers (one missing)
    if (i === 2) continue;
    const z = -8 + i * 5;
    part(L, new THREE.BoxGeometry(3.2, 3.0, 4.2), i & 1 ? PAINT : RUST, { p: [-4.7, 0.4, z] });
    part(L, new THREE.BoxGeometry(3.2, 3.0, 4.2), i & 1 ? RUST : PAINT, { p: [4.7, 0.4, z], r: [0, 0, i === 3 ? 0.35 : 0] });
  }
  for (let s = -1; s <= 1; s += 2) for (let t = -1; t <= 1; t += 2) part(L, new THREE.CylinderGeometry(1.2, 1.4, 2.4, 8), DARK, { p: [s * 1.6, t * 1.2, 13], r: [H, 0, 0] });
  part(L, new THREE.BoxGeometry(6.4, 0.4, 3), RUST, { p: [0, -2.6, 2], r: [0.1, 0, 0.05] });
  return mergeGeometries(L);
}
function cacheGeo() {        // a tarp-covered stack of supply crates with a pole (planet loot spot)
  const L = [];
  part(L, new THREE.BoxGeometry(1.6, 1.0, 1.2), PAINT, { p: [0, -0.6, 0] });
  part(L, new THREE.BoxGeometry(1.2, 0.9, 1.0), RUST, { p: [0.9, -0.65, 0.5], r: [0, 0.4, 0] });
  part(L, new THREE.BoxGeometry(1.0, 0.8, 0.9), HULL, { p: [-0.1, 0.25, 0.1], r: [0, -0.3, 0] });
  part(L, new THREE.CylinderGeometry(0.06, 0.06, 3, 5), DARK, { p: [-1.1, 0.4, -0.5] });
  part(L, new THREE.BoxGeometry(0.7, 0.5, 0.03), PANEL, { p: [-0.75, 1.7, -0.5] });
  return mergeGeometries(L);
}
const BUILD = { pod: podGeo, shuttle: shuttleGeo, fighter: fighterGeo, freighter: freighterGeo, cache: cacheGeo };

export function createDerelicts(ctx) {
  const scene = ctx.scene;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.82, metalness: 0.35 });
  const pools = {};
  for (const k of KINDS) pools[k] = new InstancedPool(BUILD[k](), mat, CAP[k], { colors: true, parent: scene, name: 'derelict-' + k, trim: true });
  const bGeo = new THREE.IcosahedronGeometry(0.7, 1);
  const beacons = new InstancedPool(bGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    48, { colors: true, parent: scene, name: 'derelict-beacons', trim: true });
  const list = [];
  const _v = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Color(), DIM = new THREE.Color(0.42, 0.42, 0.45), WHITE = new THREE.Color(1, 1, 1);
  let t = 0;

  function spawn(kind, position, opts) {
    const K = DERELICT_KINDS[kind] ? kind : 'shuttle';
    const info = DERELICT_KINDS[K];
    const slot = pools[K].alloc();
    if (slot < 0) return null;
    opts = opts || {};
    const d = {
      kind: K, position: new THREE.Vector3().copy(position), quaternion: new THREE.Quaternion(), radius: info.radius * (opts.scale || 1),
      scale: opts.scale || 1, slot, beacon: beacons.alloc(), progress: 0, done: false, salvaging: false,
      story: opts.story || null, name: opts.name || info.name, vault: !!opts.vault, trap: opts.trap | 0, time: info.time * (opts.story ? 1.4 : 1),
      axis: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize(), rate: (opts.still ? 0 : 0.04 + Math.random() * 0.08),
      phase: Math.random() * 6, beaconY: info.beaconY, surface: !!opts.surface, loot: opts.loot || null,
      boardable: !!opts.boardable,      // campaign: dock and walk inside (no fly-by salvage)
      foot: !!opts.foot                 // campaign: on a planet, land and search it on foot
    };
    if (opts.quaternion) d.quaternion.copy(opts.quaternion);
    else d.quaternion.setFromEuler(_e.set((Math.random() - 0.5) * 1.2, Math.random() * 6.28, (Math.random() - 0.5) * (d.surface ? 0.5 : 2)));
    pools[K].setTransform(slot, d.position, d.quaternion, d.scale);
    pools[K].setColor(slot, WHITE);
    list.push(d);
    return d;
  }
  const _e = new THREE.Euler(), _q2 = new THREE.Quaternion();

  function finish(d) {
    d.done = true; d.salvaging = false; d.progress = 1;
    pools[d.kind].setColor(d.slot, DIM);
    if (d.beacon >= 0) { beacons.free(d.beacon); d.beacon = -1; }
    const fx = ctx.fx;
    if (fx) { if (fx.explosion) fx.explosion(d.position, 0.6 + d.radius * 0.04, new THREE.Color(2.4, 1.6, 0.6)); if (fx.debris) fx.debris(d.position, 8, new THREE.Color(0.3, 0.3, 0.32)); }
    if (ctx.campaign && ctx.campaign.onSalvaged) ctx.campaign.onSalvaged(d);
  }

  function update(dt) {
    t += dt;
    const p = ctx.player, alive = !!(p && p.alive !== false);
    const bonus = ctx.gear && ctx.gear.K ? ctx.gear.K.salvage || 0 : 0;
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      if (d.rate > 0) {                                 // slow tumble in space
        _q2.setFromAxisAngle(d.axis, d.rate * dt);
        d.quaternion.premultiply(_q2);
        pools[d.kind].setTransform(d.slot, d.position, d.quaternion, d.scale);
      }
      if (!alive) { d.salvaging = false; continue; }
      _v.subVectors(p.position, d.position);
      const dist = _v.length(), pr = p.radius || 2.6;
      // solid hull (a sphere is close enough for wrecks)
      const R = d.radius * 0.85 + pr;
      if (dist < R && dist > 1e-3) {
        _n.copy(_v).multiplyScalar(1 / dist);
        p.position.addScaledVector(_n, R - dist);
        const vn = p.velocity.dot(_n);
        if (vn < 0) p.velocity.addScaledVector(_n, -vn * 1.2);
      }
      if (d.done) continue;
      d.salvaging = !d.boardable && !d.foot && dist < d.radius + REACH && (p.speed || 0) < SLOW;
      if (d.salvaging) {
        d.progress += dt / d.time * (1 + bonus);
        if (d.progress >= 1) finish(d);
      } else if (d.progress > 0) d.progress = Math.max(0, d.progress - dt * 0.35);
      // beacon: double blink, faster while salvaging
      if (d.beacon >= 0) {
        const ph = (t * (d.salvaging ? 3 : 1) + d.phase) % 1.6;
        const on = ph < 0.12 || (ph > 0.28 && ph < 0.4);
        _v.set(0, d.beaconY * d.scale, 0).applyQuaternion(d.quaternion).add(d.position);
        beacons.setTransform(d.beacon, _v, null, (on ? 1.25 : 0.55) * (d.story ? 1.8 : d.vault ? 1.4 : 1));
        beacons.setColor(d.beacon, _c.copy(d.story ? COL.story : d.vault ? COL.vault : COL.normal).multiplyScalar(on ? 1 : 0.35));
      }
    }
    for (const k of KINDS) pools[k].commit();
    beacons.commit();
  }

  // HUD markers: { x, y, label, color, dist, progress, salvaging } for derelicts in view (+ off-screen story derelicts)
  const out = [], poolM = [];
  const scr = { x: 0, y: 0, behind: false };
  function hud(S, project, W, H) {
    out.length = 0;
    const p = ctx.player;
    if (p) {
      const range = 1500 * (1 + (ctx.gear && ctx.gear.K ? ctx.gear.K.radar || 0 : 0));
      for (let i = 0; i < list.length && out.length < 14; i++) {
        const d = list[i];
        if (d.done) continue;
        const dist = d.position.distanceTo(p.position);
        if (dist > range && !d.story) continue;
        project(d.position, scr);
        const onScreen = !scr.behind && scr.x > 0 && scr.x < W && scr.y > 0 && scr.y < H;
        if (!onScreen && !d.story && !d.salvaging) continue;
        let o = poolM[out.length]; if (!o) { o = { x: 0, y: 0, label: '', color: '', dist: 0, progress: 0, salvaging: false, onScreen: true, story: false }; poolM.push(o); }
        o.x = clamp(scr.x, 24, W - 24); o.y = clamp(scr.y, 70, H - 90); o.onScreen = onScreen;
        o.label = d.name; o.color = d.story ? HUDCOL.story : d.vault ? HUDCOL.vault : HUDCOL.normal;
        o.dist = dist; o.progress = d.progress; o.salvaging = d.salvaging; o.story = !!d.story;
        out.push(o);
      }
    }
    S.markers = out;
  }

  function clear() {
    list.length = 0;
    for (const k of KINDS) { pools[k].clear(); pools[k].commit(); }
    beacons.clear(); beacons.commit();
  }

  // finish a derelict that was boarded / searched on foot (no auto-loot: the caller handed it out)
  function complete(d) {
    if (d.done) return;
    d.done = true; d.salvaging = false; d.progress = 1;
    pools[d.kind].setColor(d.slot, DIM);
    if (d.beacon >= 0) { beacons.free(d.beacon); d.beacon = -1; }
    pools[d.kind].commit(); beacons.commit();
  }

  return { spawn, update, hud, clear, complete, list, kinds: DERELICT_KINDS };
}
