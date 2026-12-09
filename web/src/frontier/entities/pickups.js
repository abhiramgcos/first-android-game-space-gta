// Frontier pickups: repair / shield / missiles / energy / credits / data cores / upgrade crates.
//   spawn(kind, position, opts?) -> pickup | null    opts { life (s, default: forever), velocity }
//   drop(position)               -> pickup | null    weighted random kill drop (credits common, upgrade rare), expires after 30 s
//   update(dt, ctx)  bob/spin, magnet toward the player within player.stats.magnetRadius, collect radius 5
//   list (active pickups { kind, position, ... }), clear()
// Collecting calls ctx.player.applyPickup(kind) (an 'upgrade' crate makes the player install a random upgrade),
// plays 'pickup' / 'upgrade' and emits 'pickupCollected' { kind, position, label, color, credits, score }.
// Rendering: one InstancedPool per kind (7) + one shared additive light-beacon pool for crates and cores = 8 draw calls;
// each pool's mesh.count is trimmed to its highest live slot so idle capacity costs no GPU vertex work.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { pickWeighted, clamp } from '../core/util.js';
import { UPGRADE_BY_ID, upgradeLabel } from '../game/upgrades.js';
import { POWERUP_BY_ID, pickPowerup } from '../game/powerups.js';

export const PICKUP_KINDS = ['repair', 'shield', 'missiles', 'energy', 'credits', 'core', 'upgrade', 'power', 'loot'];
const INFO = {
  loot:     { color: '#ffffff', glow: [2.5, 2.5, 2.5],   cap: 40, size: 1.9, beacon: true },    // campaign gear / materials, tinted by rarity
  repair:   { color: '#5dff7a', glow: [0.45, 2.6, 0.7],  cap: 24, size: 1.3 },
  shield:   { color: '#4fa8ff', glow: [0.5, 1.4, 3.4],   cap: 24, size: 1.3 },
  missiles: { color: '#ff9a3c', glow: [3.0, 1.3, 0.3],   cap: 24, size: 1.3 },
  energy:   { color: '#5fe3ff', glow: [0.4, 2.4, 3.2],   cap: 24, size: 1.3 },
  credits:  { color: '#ffe14f', glow: [2.8, 2.2, 0.4],   cap: 64, size: 1.15 },
  core:     { color: '#ff4fd8', glow: [3.2, 0.6, 2.7],   cap: 16, size: 1.6, beacon: true },
  upgrade:  { color: '#ffc83c', glow: [3.0, 2.0, 0.35],  cap: 16, size: 1.6, beacon: true },
  power:    { color: '#ffffff', glow: [2.5, 2.5, 2.5],   cap: 24, size: 2.1, beacon: true }   // tinted per power-up (game/powerups.js)
};
const MAX_PICKUPS = 160;
const COLLECT_R = 5;
const DROP_LIFE = 30, BLINK_TIME = 4;
const FLOAT_H = 2.2;               // resting height above ground / liquid on planets
const BEACON_CAP = 32;

// ---------- geometry (build time only) ----------
function prep(geo, r, g, b) {
  const out = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(out.attributes)) if (k !== 'position' && k !== 'normal') out.deleteAttribute(k);
  if (!out.attributes.normal) out.computeVertexNormals();
  const n = out.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}
const T = (geo, x, y, z) => { geo.translate(x, y, z); return geo; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function shapeOf(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) s.lineTo(pts[i], pts[i + 1]);
  s.closePath();
  return s;
}
function extrude(shape, depth, bevel) {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  return g;
}

function repairGeo() {      // green cross in a ring
  return mergeGeometries([
    prep(box(1.7, 0.52, 0.5), 0.45, 2.6, 0.7),
    prep(box(0.52, 1.7, 0.5), 0.45, 2.6, 0.7),
    prep(new THREE.TorusGeometry(1.18, 0.075, 5, 20), 0.8, 1.6, 0.9)
  ]);
}
function shieldGeo() {      // blue crest with a bright inner emblem
  const outer = new THREE.Shape();
  outer.moveTo(0, 1.05);
  outer.quadraticCurveTo(0.55, 0.98, 0.88, 0.78); outer.lineTo(0.8, 0.0);
  outer.quadraticCurveTo(0.62, -0.68, 0, -1.08); outer.quadraticCurveTo(-0.62, -0.68, -0.8, 0.0);
  outer.lineTo(-0.88, 0.78); outer.quadraticCurveTo(-0.55, 0.98, 0, 1.05);
  const inner = new THREE.Shape();
  inner.moveTo(0, 0.68); inner.lineTo(0.48, 0.5); inner.lineTo(0.43, -0.02);
  inner.quadraticCurveTo(0.33, -0.42, 0, -0.68); inner.quadraticCurveTo(-0.33, -0.42, -0.43, -0.02);
  inner.lineTo(-0.48, 0.5); inner.lineTo(0, 0.68);
  return mergeGeometries([prep(extrude(outer, 0.28, 0.06), 0.3, 0.8, 2.4), prep(extrude(inner, 0.5, 0.03), 0.9, 1.9, 3.8)]);
}
function missilesGeo() {    // three-missile bundle with a glowing band
  const parts = [];
  for (let k = 0; k < 3; k++) {
    const a = k * Math.PI * 2 / 3, x = Math.cos(a) * 0.34, z = Math.sin(a) * 0.34;
    parts.push(prep(T(new THREE.CylinderGeometry(0.18, 0.18, 1.3, 8), x, -0.1, z), 1.0, 0.95, 0.9));
    parts.push(prep(T(new THREE.ConeGeometry(0.18, 0.42, 8), x, 0.76, z), 3.0, 1.25, 0.28));
    parts.push(prep(T(box(0.5, 0.26, 0.04), x, -0.68, z), 0.5, 0.45, 0.4));
  }
  const band = new THREE.TorusGeometry(0.6, 0.075, 5, 16); band.rotateX(Math.PI / 2); band.translate(0, 0.1, 0);
  parts.push(prep(band, 2.6, 1.1, 0.22));
  return mergeGeometries(parts);
}
function energyGeo() {      // lightning bolt in a faint ring
  const bolt = shapeOf([-0.1, 1.15, 0.45, 1.15, 0.1, 0.2, 0.5, 0.2, -0.35, -1.2, -0.05, -0.15, -0.45, -0.15]);
  return mergeGeometries([
    prep(extrude(bolt, 0.3, 0.05), 0.5, 2.4, 3.2),
    prep(new THREE.TorusGeometry(1.2, 0.06, 4, 20), 0.25, 0.9, 1.2)
  ]);
}
function creditsGeo() {     // gold coin with a raised diamond on both faces
  const coin = new THREE.CylinderGeometry(0.85, 0.85, 0.2, 14); coin.rotateX(Math.PI / 2);
  const gem = new THREE.OctahedronGeometry(0.4, 0); gem.scale(1, 1, 0.5);
  return mergeGeometries([
    prep(coin, 1.9, 1.45, 0.25),
    prep(new THREE.TorusGeometry(0.85, 0.075, 4, 18), 3.0, 2.4, 0.5),
    prep(gem, 3.2, 2.6, 0.8)
  ]);
}
function coreGeo() {        // magenta data core: crystal inside two rings
  const gem = new THREE.OctahedronGeometry(0.8, 0); gem.scale(1, 1.45, 1);
  const ringA = new THREE.TorusGeometry(1.2, 0.06, 4, 22); ringA.rotateX(Math.PI / 2);
  const ringB = new THREE.TorusGeometry(1.05, 0.05, 4, 20); ringB.rotateX(Math.PI / 2 + 0.9); ringB.rotateY(0.6);
  return mergeGeometries([prep(gem, 3.2, 0.6, 2.8), prep(ringA, 2.2, 0.8, 2.2), prep(ringB, 1.6, 0.5, 1.8)]);
}
function upgradeGeo() {     // gold crate: dark panels, glowing edges, glowing "+" on four faces
  const parts = [prep(box(1.42, 1.42, 1.42), 0.32, 0.22, 0.06)];
  const h = 0.76, t = 0.17, L = 1.68;
  for (const a of [-h, h]) for (const b of [-h, h]) {
    parts.push(prep(T(box(L, t, t), 0, a, b), 2.8, 1.9, 0.35));
    parts.push(prep(T(box(t, L, t), a, 0, b), 2.8, 1.9, 0.35));
    parts.push(prep(T(box(t, t, L), a, b, 0), 2.8, 1.9, 0.35));
  }
  for (const s of [-1, 1]) {
    parts.push(prep(T(box(0.7, 0.18, 0.06), 0, 0, s * 0.73), 3.2, 2.6, 1.0), prep(T(box(0.18, 0.7, 0.06), 0, 0, s * 0.73), 3.2, 2.6, 1.0));
    parts.push(prep(T(box(0.06, 0.18, 0.7), s * 0.73, 0, 0), 3.2, 2.6, 1.0), prep(T(box(0.06, 0.7, 0.18), s * 0.73, 0, 0), 3.2, 2.6, 1.0));
  }
  return mergeGeometries(parts);
}
function beaconGeo() {      // unit-height open column (base at y = 0) fading toward the top; additive
  const shade = (g, k) => {
    const p = g.attributes.position, c = g.attributes.color;
    for (let i = 0; i < p.count; i++) { const f = k * Math.pow(1 - clamp(p.getY(i), 0, 1), 1.6); c.setXYZ(i, f, f, f); }
    return g;
  };
  const outer = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); outer.translate(0, 0.5, 0);
  const inner = new THREE.CylinderGeometry(0.32, 0.32, 1, 6, 1, true); inner.translate(0, 0.5, 0);
  return mergeGeometries([shade(prep(outer, 1, 1, 1), 0.55), shade(prep(inner, 1, 1, 1), 1.4)]);
}
function powerGeo() {        // power-up orb: faceted core inside two tilted rings with four fins (white: tinted per instance)
  const core = new THREE.IcosahedronGeometry(0.62, 0);
  const shell = new THREE.IcosahedronGeometry(0.9, 0);
  const ringA = new THREE.TorusGeometry(1.25, 0.07, 4, 24); ringA.rotateX(Math.PI / 2);
  const ringB = new THREE.TorusGeometry(1.08, 0.06, 4, 22); ringB.rotateX(Math.PI / 2 + 1.0);
  const parts = [prep(core, 1.6, 1.6, 1.6), prep(ringA, 1.25, 1.25, 1.25), prep(ringB, 0.95, 0.95, 0.95)];
  const sh = prep(shell, 0.22, 0.22, 0.22); parts.push(sh);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2, f = new THREE.OctahedronGeometry(0.2, 0); f.scale(1, 2.2, 1);
    f.translate(Math.cos(a) * 1.25, 0, Math.sin(a) * 1.25); parts.push(prep(f, 1.4, 1.4, 1.4));
  }
  return mergeGeometries(parts);
}
function lootGeo() {         // campaign loot: a bright gem inside a wire cube with corner studs (white: tinted per rarity)
  const gem = new THREE.OctahedronGeometry(0.62, 0); gem.scale(1, 1.35, 1);
  const parts = [prep(gem, 1.7, 1.7, 1.7)];
  const h = 0.82, t = 0.07, L = 1.64;
  for (const a of [-h, h]) for (const b of [-h, h]) {
    parts.push(prep(T(box(L, t, t), 0, a, b), 0.9, 0.9, 0.9));
    parts.push(prep(T(box(t, L, t), a, 0, b), 0.9, 0.9, 0.9));
    parts.push(prep(T(box(t, t, L), a, b, 0), 0.9, 0.9, 0.9));
    for (const c of [-h, h]) parts.push(prep(T(box(0.2, 0.2, 0.2), a, b, c), 1.3, 1.3, 1.3));
  }
  return mergeGeometries(parts);
}
const BUILDERS = { repair: repairGeo, shield: shieldGeo, missiles: missilesGeo, energy: energyGeo, credits: creditsGeo, core: coreGeo, upgrade: upgradeGeo, power: powerGeo, loot: lootGeo };

export function createPickups(ctx) {
  const scene = ctx.scene;
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const pools = {};
  for (const k of PICKUP_KINDS) pools[k] = new InstancedPool(BUILDERS[k](), mat, INFO[k].cap, { colors: true, parent: scene, name: 'pickup_' + k });
  const beaconMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const beacons = new InstancedPool(beaconGeo(), beaconMat, BEACON_CAP, { colors: true, parent: scene, name: 'pickupBeacons' });
  const glow = {}, beaconCol = {};
  for (const k of PICKUP_KINDS) {
    const g = INFO[k].glow;
    glow[k] = new THREE.Color(g[0], g[1], g[2]);
    beaconCol[k] = new THREE.Color(g[0] * 0.2, g[1] * 0.2, g[2] * 0.2);
  }

  // preallocated pickup objects
  const list = [], free = [];
  for (let i = 0; i < MAX_PICKUPS; i++) {
    free.push({ kind: '', position: new THREE.Vector3(), velocity: new THREE.Vector3(), life: Infinity, age: 0, phase: 0,
      slot: -1, beacon: -1, pull: 0, attracted: false, settled: false, ground: -Infinity,
      power: '', netId: 0, claimT: 0, tint: new THREE.Color(1, 1, 1),
      item: '', mat: '', n: 0, label: '' });          // 'loot': a gear item id or a material id × n (campaign)
  }

  const _p = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
  const UP = new THREE.Vector3(0, 1, 0), ZERO_S = new THREE.Vector3(0, 0, 0);
  const DROP = [['credits', 46], ['energy', 12], ['missiles', 11], ['shield', 11], ['repair', 9], ['upgrade', 3], ['power', 6]];
  const payloads = [];
  for (let i = 0; i < 4; i++) payloads.push({ kind: '', position: new THREE.Vector3(), label: '', color: '', credits: 0, score: 0 });
  let payIdx = 0, t = 0;

  const rand = () => (typeof ctx.rng === 'function' ? ctx.rng() : Math.random());

  // ground / liquid surface under (x, z) on planets; -Infinity in space
  function groundAt(world, x, z) {
    if (!world || world.kind !== 'surface' || !world.heightAt) return -Infinity;
    let g = world.heightAt(x, z);
    if (!Number.isFinite(g)) return -Infinity;
    const hl = world.hazardLevel;
    if (hl != null && Number.isFinite(hl) && g < hl) g = hl;
    return g;
  }

  function release(i) {
    const p = list[i];
    pools[p.kind].free(p.slot);
    if (p.beacon >= 0) beacons.free(p.beacon);
    p.slot = -1; p.beacon = -1; p.kind = '';
    const last = list.length - 1;
    if (i !== last) list[i] = list[last];
    list.length = last;
    free.push(p);
  }
  // index of the pickup to sacrifice when full (oldest expiring one, preferring `kind`)
  function victim(kind) {
    let best = -1, bestScore = Infinity;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (kind && p.kind !== kind) continue;
      const score = (p.life === Infinity ? 1e6 : p.life) + (p.kind === 'core' ? 1e7 : 0);
      if (score < bestScore) { bestScore = score; best = i; }
    }
    return best;
  }

  function spawn(kind, position, opts) {
    const pool = pools[kind];
    if (!pool || !position) return null;
    let slot = pool.alloc();
    if (slot < 0) { const v = victim(kind); if (v < 0) return null; release(v); slot = pool.alloc(); if (slot < 0) return null; }
    if (!free.length) { const v = victim(null); if (v >= 0) release(v); }
    const p = free.pop();
    if (!p) { pool.free(slot); return null; }
    p.kind = kind; p.slot = slot;
    p.position.set(position.x, position.y, position.z);
    if (opts && opts.velocity) p.velocity.copy(opts.velocity); else p.velocity.set(0, 0, 0);
    p.life = opts && opts.life > 0 ? opts.life : Infinity;
    p.age = 0; p.phase = rand() * Math.PI * 2; p.pull = 0; p.attracted = false; p.settled = false;
    if (opts && opts.attract) { p.attracted = true; p.pull = 12; }         // flies straight to the player (salvage loot)
    p.netId = opts && opts.netId ? opts.netId : 0; p.claimT = 0; p.power = '';
    p.item = ''; p.mat = ''; p.n = 0; p.label = '';
    if (kind === 'power') {
      const w = ctx.world;
      p.power = opts && POWERUP_BY_ID[opts.power] ? opts.power : pickPowerup(rand, w && w.envId, w && w.kind === 'surface' ? 'surface' : 'space');
      const g = POWERUP_BY_ID[p.power].glow; p.tint.setRGB(g[0] * 0.55, g[1] * 0.55, g[2] * 0.55);
    } else if (kind === 'loot') {
      p.item = (opts && opts.item) || ''; p.mat = (opts && opts.mat) || ''; p.n = (opts && opts.n) || 1; p.label = (opts && opts.label) || '';
      _c.set((opts && opts.color) || '#ffffff');
      p.tint.setRGB(0.25 + _c.r * 1.6, 0.25 + _c.g * 1.6, 0.25 + _c.b * 1.6);
    } else p.tint.setRGB(1, 1, 1);
    p.beacon = INFO[kind].beacon ? beacons.alloc() : -1;
    if (p.beacon >= 0) {
      beacons.setColor(p.beacon, kind === 'power' || kind === 'loot' ? _c.copy(p.tint).multiplyScalar(0.36) : beaconCol[kind]);
      if (p.beacon >= beacons.mesh.count) beacons.mesh.count = p.beacon + 1;
    }
    if (slot >= pool.mesh.count) pool.mesh.count = slot + 1;
    // on planets: never inside the ground (pickups float over water / lava too)
    const g = groundAt(ctx.world, p.position.x, p.position.z);
    p.ground = g;
    if (Number.isFinite(g) && p.position.y < g + FLOAT_H) p.position.y = g + FLOAT_H;
    list.push(p);
    render(p, ctx.player);
    return p;
  }

  function drop(position) {
    if (!position) return null;
    // weights adapt a little to what the player needs
    const pl = ctx.player;
    let hullF = 1, shieldF = 1, misF = 1, energy = 1;
    if (pl) {
      hullF = pl.maxHull ? pl.hull / pl.maxHull : 1;
      shieldF = pl.maxShield ? pl.shield / pl.maxShield : 1;
      misF = pl.maxMissiles ? pl.missiles / pl.maxMissiles : 1;
      energy = pl.energy != null ? pl.energy : 1;
    }
    DROP[0][1] = 46;
    DROP[1][1] = 12 * (energy < 0.4 ? 1.6 : 1);
    DROP[2][1] = 11 * (misF < 0.35 ? 2 : 1);
    DROP[3][1] = 11 * (shieldF < 0.4 ? 1.6 : 1);
    DROP[4][1] = 9 * (1 + 2 * (1 - clamp(hullF, 0, 1)));
    DROP[5][1] = 3;
    const kind = pickWeighted(rand, DROP);
    const p = spawn(kind, position, null);
    if (!p) return null;
    p.life = DROP_LIFE;
    // small scatter so several drops don't stack; on planets they pop up and fall to the ground
    const a = rand() * Math.PI * 2, s = 3 + rand() * 6;
    p.velocity.set(Math.cos(a) * s, Number.isFinite(p.ground) ? 9 + rand() * 5 : (rand() - 0.5) * s, Math.sin(a) * s);
    return p;
  }

  function render(p, pl) {
    const info = INFO[p.kind];
    let sc = info.size;
    if (p.age < 0.35) { const k = p.age / 0.35; sc *= 0.2 + 0.8 * (1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2); }   // pop-in (ease-out-back)
    if (p.life < BLINK_TIME && Math.sin(p.life * 16) < -0.2) sc = 0.0001;                                          // about to expire
    if (p.claimT > 0) sc = 0.0001;                                                                                  // Arena: claimed, waiting for the server
    const spin = t * (p.kind === 'credits' ? 2.8 : p.kind === 'core' ? 0.9 : 1.5) + p.phase;
    const tilt = p.kind === 'credits' ? 0 : 0.22 * Math.sin(t * 1.3 + p.phase);
    _e.set(tilt, spin, 0);
    _q.setFromEuler(_e);
    _p.copy(p.position);
    if (!p.attracted) _p.y += Math.sin(t * 2.4 + p.phase) * 0.35;
    pools[p.kind].setTransform(p.slot, _p, _q, sc);
    const pulse = (0.82 + 0.25 * Math.sin(t * 4 + p.phase)) * (p.attracted ? 1.4 : 1);
    pools[p.kind].setColor(p.slot, _c.copy(p.tint).multiplyScalar(pulse));
    if (p.beacon >= 0) {
      // a tall faint light column; thins out when the player is close so it never fogs the view
      let width = 2.2;
      if (pl && pl.position) {
        const dx = pl.position.x - p.position.x, dz = pl.position.z - p.position.z;
        width = 0.35 + 1.85 * clamp((Math.sqrt(dx * dx + dz * dz) - 15) / 60, 0, 1);
      }
      const base = Number.isFinite(p.ground) ? p.ground : p.position.y - 40;
      _p.set(p.position.x, base, p.position.z);
      _s.set(width, Number.isFinite(p.ground) ? 220 : 120, width);
      beacons.setTransform(p.beacon, _p, null, sc > 0.001 ? _s : ZERO_S);
    }
  }

  function collect(p, c) {
    const pl = c.player;
    if (p.kind === 'loot' || (p.kind === 'upgrade' && c.campaign)) {   // campaign: gear and materials go to the cargo hold
      const r = c.campaign ? c.campaign.collectLoot(p) : null;
      if (c.audio) c.audio.play('upgrade');
      if (c.fx && c.fx.sparks) c.fx.sparks(p.position, UP, _c.copy(p.tint), 16);
      if (c.fx && c.fx.shockwave) c.fx.shockwave(p.position, 0.7, _c.copy(p.tint));
      const e = payloads[payIdx = (payIdx + 1) & 3];
      e.kind = p.kind; e.position.copy(p.position); e.label = r ? r.label : ''; e.color = r ? r.color : '#ffffff';
      e.credits = 0; e.score = 60;
      if (c.events) c.events.emit('pickupCollected', e);
      return;
    }
    if (p.kind === 'power') {
      const P = POWERUP_BY_ID[p.power];
      if (p.netId) { if (c.onClaimItem) c.onClaimItem(p.netId); return; }     // Arena: the server decides who got it
      if (c.powers) c.powers.activate(p.power);
      const e = payloads[payIdx = (payIdx + 1) & 3];
      e.kind = 'power'; e.position.copy(p.position); e.label = P ? P.name + (P.desc ? ' · ' + P.desc.toUpperCase() : '') : 'POWER-UP';
      e.color = P ? P.color : '#fff'; e.credits = 0; e.score = 40;
      if (c.fx && c.fx.sparks) c.fx.sparks(p.position, UP, glow.power, 18);
      if (c.events) c.events.emit('pickupCollected', e);
      return;
    }
    const res = pl && pl.applyPickup ? pl.applyPickup(p.kind) : null;
    let label = '', color = INFO[p.kind].color, credits = 0;
    switch (p.kind) {
      case 'repair': label = res > 0 ? '+' + Math.round(res) + ' HULL' : 'HULL REPAIRED'; break;
      case 'shield': label = 'SHIELDS RECHARGED'; break;
      case 'missiles': label = res > 0 ? '+' + Math.round(res) + ' MISSILES' : 'MISSILES FULL'; break;
      case 'energy': label = 'ENERGY RESTORED'; break;
      case 'credits': credits = Math.round((20 + 8 * (c.difficulty || 0)) / 5) * 5; label = '+' + credits + ' CREDITS'; break;
      case 'core': label = 'DATA CORE SECURED'; break;
      case 'upgrade': {
        const u = typeof res === 'string' ? UPGRADE_BY_ID[res] : null;
        if (u) { label = upgradeLabel(u.id, (pl.upgrades && pl.upgrades[u.id]) || 1).toUpperCase(); color = u.color; }
        else label = 'SYSTEMS RESTORED';
        break;
      }
    }
    if (c.audio) c.audio.play(p.kind === 'upgrade' || p.kind === 'core' ? 'upgrade' : 'pickup');
    const fx = c.fx;
    if (fx) {
      if (fx.sparks) fx.sparks(p.position, UP, glow[p.kind], p.kind === 'credits' ? 8 : 14);
      if ((p.kind === 'upgrade' || p.kind === 'core') && fx.shockwave) fx.shockwave(p.position, 0.8, glow[p.kind]);
    }
    const e = payloads[payIdx = (payIdx + 1) & 3];
    e.kind = p.kind; e.position.copy(p.position); e.label = label; e.color = color;
    e.credits = credits; e.score = p.kind === 'core' ? 100 : p.kind === 'upgrade' ? 50 : 20;
    if (c.events) c.events.emit('pickupCollected', e);
  }

  // true when the pickup is consumed now; Arena items are only hidden until the server's answer (removeNet)
  function claimOrCollect(p, c) {
    collect(p, c);
    if (p.netId) { p.claimT = 1.5; p.attracted = false; p.velocity.set(0, 0, 0); return false; }
    return true;
  }
  function removeNet(netId) {
    for (let i = list.length - 1; i >= 0; i--) if (list[i].netId === netId) { release(i); return true; }
    return false;
  }
  function update(dt, c) {
    c = c || ctx;
    if (!(dt > 0)) return;
    t += dt;
    const pl = c.player, world = c.world;
    const alive = !!(pl && pl.alive !== false && pl.position);
    const magR = alive ? ((pl.stats && pl.stats.magnetRadius) || 30) : 0;
    const magR2 = magR * magR, col2 = COLLECT_R * COLLECT_R;
    const drag = Math.exp(-1.6 * dt);
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.age += dt;
      if (p.life !== Infinity) { p.life -= dt; if (p.life <= 0) { release(i); continue; } }
      if (p.claimT > 0) { p.claimT -= dt; render(p, null); continue; }
      let dx = 0, dy = 0, dz = 0, d2 = Infinity;
      if (alive) {
        dx = pl.position.x - p.position.x; dy = pl.position.y - p.position.y; dz = pl.position.z - p.position.z;
        d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < col2) { if (claimOrCollect(p, c)) release(i); continue; }
        if (!p.attracted && d2 < magR2) { p.attracted = true; p.pull = 25; }
      }
      if (p.attracted && alive) {
        // magnet: accelerate toward the player, always faster than the ship
        const d = Math.sqrt(d2);
        p.pull = Math.min(p.pull + 170 * dt, (pl.speed || 0) + 95);
        const stepLen = Math.min(d, p.pull * dt);
        p.position.x += dx / d * stepLen; p.position.y += dy / d * stepLen; p.position.z += dz / d * stepLen;
        const ex = pl.position.x - p.position.x, ey = pl.position.y - p.position.y, ez = pl.position.z - p.position.z;
        if (ex * ex + ey * ey + ez * ez < col2) { if (claimOrCollect(p, c)) release(i); continue; }
      } else if (!p.settled) {
        p.position.addScaledVector(p.velocity, dt);
        p.velocity.multiplyScalar(drag);
        const g = groundAt(world, p.position.x, p.position.z);
        p.ground = g;
        if (Number.isFinite(g)) {
          const rest = g + FLOAT_H;
          if (p.position.y > rest + 0.02) p.velocity.y -= 28 * dt;
          else { p.position.y = rest; if (p.velocity.y < 0) p.velocity.y = 0; if (p.velocity.lengthSq() < 0.05) p.settled = true; }
        } else if (p.velocity.lengthSq() < 0.0004) p.settled = true;
      }
      render(p, alive ? pl : null);
    }
    trimCounts();
    for (let k = 0; k < PICKUP_KINDS.length; k++) pools[PICKUP_KINDS[k]].commit();
    beacons.commit();
  }
  // draw only up to the highest live slot of each pool (pools reuse the lowest free slots first)
  const maxSlot = {};
  function trimCounts() {
    let mb = -1;
    for (let k = 0; k < PICKUP_KINDS.length; k++) maxSlot[PICKUP_KINDS[k]] = -1;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      if (p.slot > maxSlot[p.kind]) maxSlot[p.kind] = p.slot;
      if (p.beacon > mb) mb = p.beacon;
    }
    for (let k = 0; k < PICKUP_KINDS.length; k++) pools[PICKUP_KINDS[k]].mesh.count = maxSlot[PICKUP_KINDS[k]] + 1;
    beacons.mesh.count = mb + 1;
  }

  function clear() {
    while (list.length) release(list.length - 1);
    for (const k of PICKUP_KINDS) { pools[k].clear(); pools[k].commit(); }
    beacons.clear(); beacons.commit();
    trimCounts();
  }
  trimCounts();

  return {
    spawn, drop, update, clear, list, removeNet,
    meshes: PICKUP_KINDS.map(k => pools[k].mesh).concat([beacons.mesh]),
    dispose() { for (const k of PICKUP_KINDS) pools[k].dispose(); beacons.dispose(); }
  };
}
