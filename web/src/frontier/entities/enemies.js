// Frontier — enemies: types, models, AI, firing, deaths.                                   [Enemies]
// Contract: docs/ARCHITECTURE.md §8.  All models face −Z, origin = centre of the collision sphere.
// Rendering: one shared node material (vertex-colour albedo + per-vertex HDR 'glow' emissive + instance-colour hit flash)
// and one InstancedPool per mesh kind → 10 draw calls in total (drone, fighter, gunship, tank hull, tank turret,
// turret base, turret head (also the carrier's hardpoints), generator, generator shield, carrier).
import * as THREE from 'three/webgpu';
import { attribute, instanceColor, instanceIndex, vec3, float, time, normalView, positionViewDirection, positionLocal, abs, dot, sin } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { InstancedPool } from '../core/pool.js';
import { mulberry32, leadTarget, swapRemove, clamp, damp, wrapAngle, TAU } from '../core/util.js';

// ---------------------------------------------------------------- constants
const EMPTY = Object.freeze({});
const V_ORIGIN = new THREE.Vector3();          // never mutated
const V_ZERO = new THREE.Vector3();            // never mutated
const UP = new THREE.Vector3(0, 1, 0);
const AXIS_Z = new THREE.Vector3(0, 0, 1);
const WHITE = new THREE.Color(1, 1, 1);

const BOLT_RED = new THREE.Color(5.0, 0.42, 0.5);
const BOLT_ORANGE = new THREE.Color(5.0, 1.65, 0.3);
const BOLT_HOMING = new THREE.Color(5.0, 0.9, 0.25);
const BOLT_FIRE = new THREE.Color(5.0, 1.6, 0.25);
const BOLT_GOLD = new THREE.Color(5.0, 3.4, 0.6);
const BOLT_ACID = new THREE.Color(1.1, 4.6, 0.55);
const BOLT_PRISM = new THREE.Color(1.6, 2.6, 5.0);
const FX_MAGENTA = new THREE.Color(1.0, 0.31, 0.85);
const FX_CREATURE = { drake: new THREE.Color(3.2, 1.2, 0.3), goldDrake: new THREE.Color(3.6, 2.6, 0.6), leviathan: new THREE.Color(1.0, 1.4, 3.6),
  swarmer: new THREE.Color(1.2, 3.2, 0.5), stalker: new THREE.Color(2.4, 1.6, 0.6), sentinel: new THREE.Color(1.4, 2.4, 4.0) };
const FX_DEBRIS = new THREE.Color(0.32, 0.27, 0.24);
const FX_RAM = new THREE.Color(3.4, 2.6, 0.8);
const FX_SPARK = new THREE.Color(1.0, 0.6, 0.3);

// AI states
const PURSUE = 0, BREAK = 1, EXTEND = 2, EVADE = 3, PATROL = 4;

// Base stats at difficulty 0 (scaled in applyDifficulty / spawn).
const DEF = {
  drone: {
    radius: 1.6, hp: 14, score: 50, credits: 4, drop: 0.06, fx: 0.7, debris: 4, big: false, kind: 'air',
    cruise: 56, dash: 92, turn: 2.7, accel: 1.6, sep: 9, minAlt: 15, bankK: 0, spin: 2.4, contact: 16
  },
  fighter: {
    radius: 2.8, hp: 32, score: 100, credits: 10, drop: 0.14, fx: 1.0, debris: 6, big: false, kind: 'air',
    cruise: 74, dash: 108, turn: 1.75, accel: 1.1, sep: 24, minAlt: 15, bankK: 0.55, spin: 0, contact: 8,
    gun: { speed: 290, damage: 5, life: 1.9, size: 1.0, color: BOLT_RED, cooldown: 2.1, burst: 3, gap: 0.11, range: 440, inacc: 0.055, cone: 0.3 }
  },
  gunship: {
    radius: 7, hp: 160, score: 260, credits: 26, drop: 0.45, fx: 2.2, debris: 12, big: true, kind: 'air',
    cruise: 30, dash: 46, turn: 0.7, accel: 0.7, sep: 40, minAlt: 22, bankK: 0.25, spin: 0, contact: 14,
    gun: { speed: 260, damage: 6, life: 2.4, size: 1.4, color: BOLT_ORANGE, cooldown: 2.9, spread: 5, fan: 0.11, range: 540, inacc: 0.035, cone: 0.45 }
  },
  tank: {
    radius: 3.5, hp: 95, score: 160, credits: 16, drop: 0.35, fx: 1.6, debris: 8, big: true, kind: 'ground',
    cruise: 13, dash: 18, turn: 0.9, hover: 1.75, contact: 10,
    gun: { speed: 270, damage: 11, life: 2.1, size: 1.7, color: BOLT_ORANGE, cooldown: 2.7, range: 480, inacc: 0.03, aimTurn: 1.3 }
  },
  turret: {
    radius: 3.5, hp: 75, score: 120, credits: 12, drop: 0.25, fx: 1.4, debris: 6, big: false, kind: 'static', ground: 2.5, contact: 0,
    gun: { speed: 300, damage: 6, life: 2.2, size: 1.1, color: BOLT_RED, cooldown: 1.8, burst: 2, gap: 0.17, range: 640, inacc: 0.045, aimTurn: 1.6 }
  },
  generator: {
    radius: 5, hp: 260, score: 500, credits: 50, drop: 1, fx: 2.6, debris: 10, big: true, kind: 'static', ground: 5, contact: 0, objective: true
  },
  carrier: {
    radius: 30, hp: 2000, score: 3000, credits: 250, drop: 1, fx: 6, debris: 26, big: true, kind: 'air',
    cruise: 15, dash: 22, turn: 0.12, accel: 0.25, sep: 0, minAlt: 60, bankK: 0, spin: 0, contact: 20,
    gun: { speed: 300, damage: 7, life: 3.2, size: 1.4, color: BOLT_RED, cooldown: 1.5, range: 950, inacc: 0.06, aimTurn: 1.1 }
  },
  // ---- monsters (campaign). bite: contact damage on a cooldown instead of a ram bump ----
  drake: {          // Ember Drake: fighter-style attack runs, fire breath at close range
    radius: 5, hp: 150, score: 320, credits: 30, drop: 0.3, fx: 2.0, debris: 8, big: false, kind: 'air', creature: true, bite: true,
    cruise: 70, dash: 116, turn: 1.55, accel: 1.0, sep: 30, minAlt: 24, bankK: 0.7, spin: 0, contact: 16,
    gun: { speed: 175, damage: 4.5, life: 0.8, size: 2.1, color: BOLT_FIRE, cooldown: 3.0, burst: 9, gap: 0.065, range: 240, inacc: 0.11, cone: 0.5 }
  },
  goldDrake: {      // Golden Drake / Aurelion: circles at range, sweeping breath, solar orbs, calls drakes
    radius: 11, hp: 2600, score: 4000, credits: 400, drop: 1, fx: 5, debris: 22, big: true, kind: 'air', creature: true, bite: true,
    cruise: 58, dash: 100, turn: 0.85, accel: 0.6, sep: 0, minAlt: 45, bankK: 0.5, spin: 0, contact: 28,
    gun: { speed: 190, damage: 6, life: 1.15, size: 3.0, color: BOLT_GOLD, cooldown: 2.6, burst: 14, gap: 0.05, range: 440, inacc: 0.1, cone: 0.7 }
  },
  leviathan: {      // Void Leviathan: circles, lunges to bite, spits homing acid. Only the head can be hit
    radius: 7, hp: 700, score: 900, credits: 80, drop: 0.6, fx: 3, debris: 14, big: true, kind: 'air', creature: true, bite: true,
    cruise: 44, dash: 128, turn: 1.15, accel: 0.9, sep: 60, minAlt: 4, bankK: 0, spin: 0, contact: 30,
    gun: { speed: 150, damage: 12, life: 4.5, size: 2.6, color: BOLT_ACID, cooldown: 3.4, range: 650, inacc: 0.05, cone: 0.9 }
  },
  swarmer: {        // Hive Swarmer: weaving packs that bite and dart away
    radius: 1.5, hp: 12, score: 40, credits: 3, drop: 0.04, fx: 0.6, debris: 3, big: false, kind: 'air', creature: true, bite: true,
    cruise: 66, dash: 112, turn: 3.2, accel: 2.0, sep: 7, minAlt: 6, bankK: 0, spin: 0, contact: 6
  },
  stalker: {        // Stalker: ground predator, spits acid, pounces
    radius: 3.2, hp: 110, score: 180, credits: 16, drop: 0.3, fx: 1.4, debris: 7, big: false, kind: 'ground', creature: true, bite: true,
    cruise: 24, dash: 34, turn: 2.4, hover: 1.6, contact: 18,
    gun: { speed: 200, damage: 7, life: 2.5, size: 1.6, color: BOLT_ACID, cooldown: 2.6, range: 420, inacc: 0.05, aimTurn: 3 }
  },
  sentinel: {       // Choir Sentinel: hovering crystal, prism bursts, blinks away when hurt
    radius: 4, hp: 230, score: 300, credits: 28, drop: 0.35, fx: 2, debris: 10, big: false, kind: 'air', creature: true,
    cruise: 12, dash: 18, turn: 1.0, accel: 1, sep: 40, minAlt: 14, bankK: 0, spin: 0, contact: 10,
    gun: { speed: 420, damage: 6, life: 2.0, size: 1.3, color: BOLT_PRISM, cooldown: 2.2, burst: 3, gap: 0.09, range: 650, inacc: 0.03, cone: 1.2 }
  }
};
const LEV_SEGS = 14, LEV_GAP = 6.2;
for (const k in DEF) {
  const g = DEF[k].gun;
  if (g) { g.cosCone = Math.cos(g.cone || 0.3); g.cosWide = Math.cos((g.cone || 0.3) * 1.7); }
}

// Carrier hardpoints (turret heads from the shared head pool): local pivot + mount side (+1 top, −1 belly).
const CARRIER_HPS = [[5.2, 5.5, -12, 1], [-5.2, 5.5, -12, 1], [5.2, 5.5, 17, 1], [-5.2, 5.5, 17, 1], [3.0, -6.2, -6, -1], [-3.0, -6.2, -6, -1]];
const CARRIER_HEAD_SCALE = 1.3;
const SHIELD_R = 6.2;
const TANK_PIVOT = [0, 0.65, 0.4];
const TURRET_PIVOT_Y = 0.2;
const PROBE = [0, 0.7, -0.7, 1.4, -1.4, 2.2, -2.2];

// ---------------------------------------------------------------- palette (linear RGB)
const HULL = [0.085, 0.088, 0.1];
const HULL2 = [0.14, 0.135, 0.14];
const DARK = [0.035, 0.035, 0.04];
const REDP = [0.32, 0.04, 0.05];
const NOG = [0, 0, 0];
const G_RED = [4.2, 0.32, 0.42];
const G_ORA = [4.2, 1.35, 0.2];
const G_MAG = [4.0, 0.32, 2.9];
const A_RED = [0.6, 0.08, 0.1];
const A_ORA = [0.6, 0.25, 0.05];
const A_MAG = [0.6, 0.08, 0.45];
const sc = (c, k) => [c[0] * k, c[1] * k, c[2] * k];

// ---------------------------------------------------------------- geometry builders (construction time only)
const _bm = new THREE.Matrix4(), _bq = new THREE.Quaternion(), _be = new THREE.Euler(), _bp = new THREE.Vector3(), _bs = new THREE.Vector3(), _bd = new THREE.Vector3();
function add(L, geo, albedo, glow, o = EMPTY) {
  const g = geo.index !== null ? geo.toNonIndexed() : geo;
  if (g !== geo) geo.dispose();
  const names = Object.keys(g.attributes);
  for (let i = 0; i < names.length; i++) if (names[i] !== 'position' && names[i] !== 'normal') g.deleteAttribute(names[i]);
  if (o.dir) _bq.setFromUnitVectors(UP, _bd.set(o.dir[0], o.dir[1], o.dir[2]).normalize());
  else if (o.r) _bq.setFromEuler(_be.set(o.r[0], o.r[1], o.r[2]));
  else _bq.identity();
  const p = o.p || [0, 0, 0];
  _bp.set(p[0], p[1], p[2]);
  const s = o.s;
  if (typeof s === 'number') _bs.set(s, s, s); else if (s) _bs.set(s[0], s[1], s[2]); else _bs.set(1, 1, 1);
  g.applyMatrix4(_bm.compose(_bp, _bq, _bs));
  const n = g.attributes.position.count, col = new Float32Array(n * 3), glw = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i += 3) {
    col[i] = albedo[0]; col[i + 1] = albedo[1]; col[i + 2] = albedo[2];
    glw[i] = glow[0]; glw[i + 1] = glow[1]; glw[i + 2] = glow[2];
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('glow', new THREE.BufferAttribute(glw, 3));
  L.push(g);
}
function merge(L) {
  const g = mergeGeometries(L, false);
  for (let i = 0; i < L.length; i++) L[i].dispose();
  g.computeBoundingSphere();
  return g;
}
const PI = Math.PI, H = Math.PI / 2;

function buildDrone() {          // spiky orb, red eye, orange equator ring — length ≈ 2.5
  const L = [];
  add(L, new THREE.IcosahedronGeometry(0.8, 0), HULL, NOG);
  const d = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1], [0, 1, 0], [0, -1, 0]];
  for (let i = 0; i < d.length; i++) {
    const n = new THREE.Vector3(d[i][0], d[i][1], d[i][2]).normalize();
    add(L, new THREE.ConeGeometry(0.17, 0.95, 4), REDP, [0.45, 0.04, 0.05], { p: [n.x * 1.15, n.y * 1.15, n.z * 1.15], dir: [n.x, n.y, n.z] });
  }
  add(L, new THREE.OctahedronGeometry(0.34, 0), A_RED, G_RED, { p: [0, 0, -0.8] });
  add(L, new THREE.TorusGeometry(1.02, 0.06, 3, 16), HULL2, sc(G_ORA, 0.55), { r: [H, 0, 0] });
  return merge(L);
}
function buildFighter() {        // forward-swept wings, red wingtips, orange engine — length ≈ 5.3
  const L = [];
  add(L, new THREE.CylinderGeometry(0.5, 0.34, 3.4, 6), HULL, NOG, { p: [0, 0, 0.3], r: [H, 0, 0] });
  add(L, new THREE.ConeGeometry(0.34, 1.6, 6), HULL2, NOG, { p: [0, 0, -2.2], r: [-H, 0, 0] });
  add(L, new THREE.SphereGeometry(0.3, 6, 4), DARK, [0.5, 0.06, 0.08], { p: [0, 0.3, -0.9], s: [1, 0.75, 2.3] });
  for (let s = -1; s <= 1; s += 2) {
    add(L, new THREE.BoxGeometry(2.7, 0.08, 0.95), HULL, NOG, { p: [s * 1.55, -0.05, 0.6], r: [0, s * 0.42, -s * 0.05] });
    add(L, new THREE.BoxGeometry(1.0, 0.1, 0.35), REDP, NOG, { p: [s * 1.25, -0.03, 0.62], r: [0, s * 0.42, -s * 0.05] });
    add(L, new THREE.BoxGeometry(0.16, 0.14, 0.8), A_RED, G_RED, { p: [s * 2.76, -0.12, 0.05], r: [0, s * 0.42, 0] });
    add(L, new THREE.BoxGeometry(0.07, 0.85, 0.75), HULL2, NOG, { p: [s * 0.32, 0.5, 1.55], r: [0, 0, -s * 0.38] });
    add(L, new THREE.BoxGeometry(0.26, 0.32, 0.9), DARK, NOG, { p: [s * 0.47, -0.05, -0.2] });
  }
  add(L, new THREE.CylinderGeometry(0.42, 0.36, 0.4, 8), DARK, NOG, { p: [0, 0, 2.15], r: [H, 0, 0] });
  add(L, new THREE.CylinderGeometry(0.3, 0.3, 0.06, 8), A_ORA, G_ORA, { p: [0, 0, 2.36], r: [H, 0, 0] });
  return merge(L);
}
function buildGunship() {        // bulky brick with sponson cannons — length ≈ 15
  const L = [];
  add(L, new THREE.BoxGeometry(5.2, 3.0, 9.0), HULL, NOG, { p: [0, 0, 1.0] });
  add(L, new THREE.BoxGeometry(4.6, 1.9, 3.4), HULL2, NOG, { p: [0, -0.55, -5.0] });
  add(L, new THREE.BoxGeometry(4.2, 0.8, 3.8), HULL, NOG, { p: [0, 0.75, -4.6], r: [-0.32, 0, 0] });
  add(L, new THREE.ConeGeometry(1.0, 1.8, 6), DARK, NOG, { p: [0, -0.5, -7.6], r: [-H, 0, 0] });
  add(L, new THREE.OctahedronGeometry(0.3, 0), A_RED, G_RED, { p: [0, -0.5, -8.5] });
  for (let s = -1; s <= 1; s += 2) {
    add(L, new THREE.BoxGeometry(1.5, 1.7, 7.0), HULL2, NOG, { p: [s * 3.35, -0.5, -0.5] });
    add(L, new THREE.CylinderGeometry(0.22, 0.26, 3.0, 6), DARK, NOG, { p: [s * 3.35, -0.6, -5.4], r: [-H, 0, 0] });
    add(L, new THREE.CylinderGeometry(0.3, 0.3, 0.3, 6), A_ORA, G_ORA, { p: [s * 3.35, -0.6, -7.0], r: [-H, 0, 0] });
    add(L, new THREE.BoxGeometry(0.08, 0.22, 6.0), A_RED, G_RED, { p: [s * 2.64, 0.7, 1.0] });
    add(L, new THREE.CylinderGeometry(0.8, 0.95, 1.4, 8), DARK, NOG, { p: [s * 1.6, -0.1, 6.1], r: [H, 0, 0] });
    add(L, new THREE.CylinderGeometry(0.62, 0.62, 0.08, 8), A_ORA, G_ORA, { p: [s * 1.6, -0.1, 6.82], r: [H, 0, 0] });
  }
  add(L, new THREE.BoxGeometry(2.2, 1.2, 3.0), HULL2, NOG, { p: [0, 2.1, 2.6] });
  add(L, new THREE.BoxGeometry(1.9, 0.26, 0.1), A_RED, G_RED, { p: [0, 2.2, 1.06] });
  add(L, new THREE.BoxGeometry(4.0, 0.3, 4.6), REDP, NOG, { p: [0, 1.62, -0.6] });
  add(L, new THREE.BoxGeometry(3.0, 0.9, 2.0), HULL, NOG, { p: [0, -1.9, 1.5] });
  return merge(L);
}
function buildTankHull() {       // hover tank hull (ground ≈ −1.75) with orange under-glow
  const L = [];
  add(L, new THREE.BoxGeometry(4.0, 1.3, 6.2), HULL, NOG, { p: [0, 0.05, 0.1] });
  add(L, new THREE.BoxGeometry(3.9, 0.9, 1.5), HULL2, NOG, { p: [0, -0.1, -3.35], r: [0.55, 0, 0] });
  add(L, new THREE.BoxGeometry(4.5, 0.55, 6.0), DARK, NOG, { p: [0, -0.8, 0.1] });
  add(L, new THREE.BoxGeometry(3.9, 0.06, 5.4), A_ORA, sc(G_ORA, 0.8), { p: [0, -1.1, 0.1] });
  for (let s = -1; s <= 1; s += 2) add(L, new THREE.BoxGeometry(0.06, 0.16, 2.4), A_RED, G_RED, { p: [s * 2.27, -0.78, -0.8] });
  add(L, new THREE.BoxGeometry(3.0, 0.8, 0.6), DARK, NOG, { p: [0, 0.2, 3.45] });
  add(L, new THREE.BoxGeometry(2.4, 0.28, 0.06), A_ORA, G_ORA, { p: [0, 0.2, 3.78] });
  add(L, new THREE.BoxGeometry(1.1, 0.35, 1.0), HULL2, NOG, { p: [-1.2, 0.85, 2.2] });
  return merge(L);
}
function buildTankTurret() {     // origin = turret pivot
  const L = [];
  add(L, new THREE.CylinderGeometry(1.15, 1.45, 0.85, 8), HULL2, NOG, { p: [0, 0.42, 0.25] });
  add(L, new THREE.BoxGeometry(0.95, 0.6, 0.7), HULL, NOG, { p: [0, 0.45, -1.15] });
  add(L, new THREE.CylinderGeometry(0.14, 0.17, 3.4, 8), DARK, NOG, { p: [0, 0.45, -2.95], r: [-H, 0, 0] });
  add(L, new THREE.CylinderGeometry(0.24, 0.24, 0.36, 8), A_ORA, sc(G_ORA, 0.6), { p: [0, 0.45, -4.7], r: [-H, 0, 0] });
  add(L, new THREE.BoxGeometry(0.34, 0.22, 0.34), A_RED, G_RED, { p: [0.62, 0.95, 0.45] });
  add(L, new THREE.BoxGeometry(1.6, 0.12, 0.5), REDP, NOG, { p: [0, 0.86, 0.6] });
  return merge(L);
}
function buildTurretBase() {     // origin = collision centre (ground at −2.5)
  const L = [];
  add(L, new THREE.CylinderGeometry(2.4, 3.0, 1.0, 8), HULL2, NOG, { p: [0, -2.0, 0] });
  add(L, new THREE.CylinderGeometry(1.0, 1.35, 1.9, 8), HULL, NOG, { p: [0, -0.75, 0] });
  add(L, new THREE.TorusGeometry(2.5, 0.09, 3, 16), A_ORA, sc(G_ORA, 0.55), { p: [0, -1.48, 0], r: [H, 0, 0] });
  for (let k = 0; k < 4; k++) {
    const a = k * H + PI / 4;
    add(L, new THREE.BoxGeometry(0.5, 1.1, 0.5), HULL, NOG, { p: [Math.cos(a) * 1.75, -1.25, Math.sin(a) * 1.75], r: [0, -a, 0] });
  }
  return merge(L);
}
function buildTurretHead() {     // origin = pivot; twin barrels with red tips
  const L = [];
  add(L, new THREE.BoxGeometry(2.4, 1.4, 2.5), HULL, NOG, { p: [0, 0.55, 0.25] });
  add(L, new THREE.BoxGeometry(1.7, 0.45, 1.8), HULL2, NOG, { p: [0, 1.45, 0.35] });
  for (let s = -1; s <= 1; s += 2) {
    add(L, new THREE.CylinderGeometry(0.14, 0.17, 3.0, 6), DARK, NOG, { p: [s * 0.55, 0.5, -2.45], r: [-H, 0, 0] });
    add(L, new THREE.CylinderGeometry(0.21, 0.21, 0.3, 6), A_RED, G_RED, { p: [s * 0.55, 0.5, -4.05], r: [-H, 0, 0] });
  }
  add(L, new THREE.BoxGeometry(0.8, 0.22, 0.08), A_RED, G_RED, { p: [0, 0.9, -1.02] });
  add(L, new THREE.BoxGeometry(2.45, 0.2, 0.6), REDP, NOG, { p: [0, 0.2, 0.9] });
  return merge(L);
}
function buildGenerator() {      // magenta objective pylon; origin = core (ground at −5)
  const L = [];
  add(L, new THREE.CylinderGeometry(3.3, 4.0, 1.4, 8), HULL, NOG, { p: [0, -4.3, 0] });
  add(L, new THREE.TorusGeometry(3.45, 0.1, 3, 20), A_MAG, sc(G_MAG, 0.5), { p: [0, -3.55, 0], r: [H, 0, 0] });
  for (let k = 0; k < 4; k++) {
    const a = PI / 4 + k * H;
    add(L, new THREE.BoxGeometry(0.55, 8.2, 0.55), HULL2, NOG, { p: [Math.cos(a) * 1.95, 0.45, Math.sin(a) * 1.95], r: [0, -a, 0] });
  }
  add(L, new THREE.IcosahedronGeometry(1.45, 1), A_MAG, G_MAG);
  add(L, new THREE.TorusGeometry(2.2, 0.08, 3, 20), A_MAG, sc(G_MAG, 0.55), { r: [H, 0, 0] });
  add(L, new THREE.TorusGeometry(2.2, 0.08, 3, 20), A_MAG, sc(G_MAG, 0.35));
  add(L, new THREE.CylinderGeometry(1.6, 2.6, 0.9, 8), HULL, NOG, { p: [0, 4.75, 0] });
  add(L, new THREE.CylinderGeometry(0.12, 0.12, 2.0, 4), DARK, NOG, { p: [0, 6.2, 0] });
  add(L, new THREE.OctahedronGeometry(0.38, 0), A_MAG, G_MAG, { p: [0, 7.3, 0] });
  return merge(L);
}
function buildCarrier() {        // boss, length ≈ 60
  const L = [];
  add(L, new THREE.BoxGeometry(13, 7, 42), HULL, NOG, { p: [0, 0, 3] });
  add(L, new THREE.BoxGeometry(11, 5.0, 9), HULL2, NOG, { p: [0, -0.6, -22.0] });
  add(L, new THREE.BoxGeometry(9.5, 3.0, 8.0), HULL, NOG, { p: [0, 2.0, -21.0], r: [-0.25, 0, 0] });
  add(L, new THREE.ConeGeometry(3.2, 5.5, 6), DARK, NOG, { p: [0, -0.8, -29.0], r: [-H, 0, 0] });
  add(L, new THREE.OctahedronGeometry(0.7, 0), A_RED, G_RED, { p: [0, -0.8, -31.6] });
  add(L, new THREE.BoxGeometry(10, 1.0, 34), HULL2, NOG, { p: [0, 4.0, 1] });
  for (let s = -1; s <= 1; s += 2) {
    add(L, new THREE.BoxGeometry(3.2, 5.5, 26), HULL2, NOG, { p: [s * 8.0, -0.5, 2] });
    add(L, new THREE.BoxGeometry(0.2, 2.4, 7), A_ORA, sc(G_ORA, 0.8), { p: [s * 9.65, -1.2, -2] });
    add(L, new THREE.BoxGeometry(0.15, 0.3, 30), A_RED, sc(G_RED, 0.7), { p: [s * 6.58, 2.6, 3] });
    add(L, new THREE.BoxGeometry(0.15, 0.3, 20), A_RED, sc(G_RED, 0.6), { p: [s * 9.66, 1.6, 6] });
    for (let t = -1; t <= 1; t += 2) {
      add(L, new THREE.CylinderGeometry(2.0, 2.4, 3.5, 10), DARK, NOG, { p: [s * 3.6, t * 1.9, 25.6], r: [H, 0, 0] });
      add(L, new THREE.CylinderGeometry(1.7, 1.7, 0.15, 10), A_ORA, G_ORA, { p: [s * 3.6, t * 1.9, 27.4], r: [H, 0, 0] });
    }
  }
  add(L, new THREE.BoxGeometry(4.5, 6, 7), HULL, NOG, { p: [0, 7.5, 13] });
  add(L, new THREE.BoxGeometry(4.6, 0.5, 0.12), A_RED, G_RED, { p: [0, 9.4, 9.44] });
  add(L, new THREE.CylinderGeometry(0.2, 0.2, 5, 4), DARK, NOG, { p: [1.2, 13, 14] });
  add(L, new THREE.OctahedronGeometry(0.45, 0), A_RED, G_RED, { p: [1.2, 15.6, 14] });
  add(L, new THREE.BoxGeometry(8, 2, 30), HULL2, NOG, { p: [0, -4.4, 1] });
  add(L, new THREE.BoxGeometry(13.1, 7.1, 2.0), REDP, NOG, { p: [0, 0, -10] });
  add(L, new THREE.BoxGeometry(13.1, 7.1, 2.0), REDP, NOG, { p: [0, 0, 10] });
  for (let i = 0; i < CARRIER_HPS.length; i++) {
    const h = CARRIER_HPS[i];
    add(L, new THREE.CylinderGeometry(1.4, 1.8, 1.0, 8), HULL, NOG, { p: [h[0], h[1] - h[3] * 0.55, h[2]], r: h[3] < 0 ? [PI, 0, 0] : undefined });
  }
  return merge(L);
}

// ---------------------------------------------------------------- monster geometry (campaign)
// Same vertex layout as the machines plus a per-vertex 'flap' weight: the creature material bobs those vertices up and
// down (wing beats, walking legs). flap: k × (|x| − root) for wings; flapC: a constant (legs alternate by sign).
function addF(L, geo, albedo, glow, o = EMPTY) {
  const n0 = L.length;
  add(L, geo, albedo, glow, o);
  const g = L[n0], pos = g.attributes.position, n = pos.count, fl = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    if (o.flap) fl[i] = o.flap * Math.max(0, Math.abs(pos.getX(i)) - (o.root || 0));
    else if (o.flapC) fl[i] = o.flapC;
  }
  g.setAttribute('flap', new THREE.BufferAttribute(fl, 1));
}
function wingMembrane(s, pts) {   // flat polygon in the x/z plane (pts: [x, z] pairs, x mirrored by s)
  const sh = new THREE.Shape();
  sh.moveTo(s * pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) sh.lineTo(s * pts[i], pts[i + 1]);
  sh.closePath();
  const g = new THREE.ShapeGeometry(sh);
  g.rotateX(H);                   // shape (x, y) → (x, 0, y)
  return g;
}
function buildDrake(gold) {      // length ≈ 16, wingspan ≈ 23 (gold: built 2.1× larger)
  const L = [], k = gold ? 2.1 : 1;
  const SC = gold ? [0.6, 0.4, 0.07] : [0.3, 0.06, 0.035], SC2 = gold ? [0.82, 0.6, 0.14] : [0.42, 0.1, 0.05];
  const BEL = gold ? [0.9, 0.7, 0.24] : [0.55, 0.22, 0.08], MEM = gold ? [0.5, 0.33, 0.08] : [0.24, 0.045, 0.035];
  const GL = gold ? [3.6, 2.6, 0.5] : [3.4, 1.0, 0.15], EYE = gold ? [4.6, 4.3, 2.4] : [4.4, 3.2, 0.3];
  const P3 = (x, y, z) => [x * k, y * k, z * k];
  addF(L, new THREE.SphereGeometry(1.6 * k, 9, 7), SC, NOG, { s: [1.05, 0.9, 2.6] });
  addF(L, new THREE.BoxGeometry(0.5 * k, 0.1 * k, 5.5 * k), BEL, sc(GL, 0.35), { p: P3(0, -1.35, 0.2) });
  addF(L, new THREE.CylinderGeometry(0.62 * k, 0.85 * k, 3.2 * k, 7), SC2, NOG, { p: P3(0, 0.55, -4.6), r: [-H + 0.35, 0, 0] });
  addF(L, new THREE.ConeGeometry(0.85 * k, 2.8 * k, 6), SC, NOG, { p: P3(0, 1.25, -7.4), r: [-H + 0.08, 0, 0] });
  addF(L, new THREE.BoxGeometry(1.2 * k, 0.7 * k, 1.4 * k), SC2, NOG, { p: P3(0, 1.25, -6.4) });
  addF(L, new THREE.BoxGeometry(0.9 * k, 0.22 * k, 2.0 * k), BEL, sc(GL, 0.55), { p: P3(0, 0.85, -7.3), r: [0.12, 0, 0] });
  for (let s = -1; s <= 1; s += 2) {
    addF(L, new THREE.OctahedronGeometry(0.2 * k, 0), [0.6, 0.5, 0.1], EYE, { p: P3(s * 0.45, 1.55, -6.9) });
    addF(L, new THREE.ConeGeometry(0.16 * k, 1.8 * k, 5), SC2, NOG, { p: P3(s * 0.45, 1.95, -5.7), r: [0.95, 0, s * 0.25] });
    addF(L, new THREE.BoxGeometry(0.35 * k, 1.4 * k, 0.5 * k), SC2, NOG, { p: P3(s * 0.9, -1.4, 1.6), r: [0.6, 0, 0], flapC: s * 0.12 * k });
  }
  for (let i = 0; i < 6; i++) addF(L, new THREE.ConeGeometry(0.22 * k, (0.9 - i * 0.08) * k, 4), SC2, sc(GL, gold ? 0.2 : 0), { p: P3(0, 1.35 - i * 0.05, -2.6 + i * 1.1), r: [0.5, 0, 0] });
  for (let i = 0; i < 5; i++) {
    const r0 = 0.85 - i * 0.15;
    addF(L, new THREE.CylinderGeometry(r0 * 0.75 * k, r0 * k, 1.8 * k, 6), SC, NOG, { p: P3(0, 0.1 + i * 0.12, 3.4 + i * 1.6), r: [H + 0.06, 0, 0], flapC: (i - 1) * 0.06 * k });
  }
  addF(L, new THREE.ConeGeometry(0.5 * k, 1.4 * k, 4), SC2, sc(GL, 0.4), { p: P3(0, 0.75, 11.6), r: [H, 0, 0], s: [1.6, 0.3, 1], flapC: 0.3 * k });
  for (let s = -1; s <= 1; s += 2) {
    const root = 1.1 * k, fk = 0.42;
    addF(L, new THREE.CylinderGeometry(0.14 * k, 0.24 * k, 10.5 * k, 5), SC2, NOG, { p: P3(s * 6.2, 1.05, -0.9), r: [0, 0.1 * s, s * (H + 0.08)], flap: fk, root });
    addF(L, wingMembrane(s, [1.1 * k, -1.6 * k, 11.2 * k, -1.2 * k, 9.4 * k, 1.2 * k, 6.4 * k, 2.6 * k, 3.4 * k, 2.1 * k, 1.1 * k, 2.6 * k]), MEM, sc(GL, 0.1), { p: P3(0, 1.0, 0), flap: fk, root });
    for (let f = 0; f < 3; f++) {   // glowing finger bones across the membrane
      const tx = (6.4 + f * 1.6) * k, tz = (1.9 - f * 0.9) * k, mx = (1.1 * k + tx) / 2, mz = (-1.2 * k + tz) / 2, len = Math.hypot(tx - 1.1 * k, tz + 1.2 * k);
      addF(L, new THREE.BoxGeometry(len, 0.07 * k, 0.12 * k), SC2, sc(GL, 0.3), { p: [s * mx, 1.04 * k, mz], r: [0, -s * Math.atan2(tz + 1.2 * k, tx - 1.1 * k), 0], flap: fk, root });
    }
  }
  return merge(L);
}
function buildLevHead() {        // leviathan head (origin = collision centre, radius ≈ 7)
  const L = [];
  const HIDE = [0.06, 0.07, 0.14], HIDE2 = [0.1, 0.12, 0.22], GL = [0.7, 1.6, 3.6], FANG = [0.75, 0.75, 0.68];
  addF(L, new THREE.SphereGeometry(4.2, 10, 8), HIDE, NOG, { s: [1, 0.78, 1.55] });
  addF(L, new THREE.ConeGeometry(2.6, 5.5, 8), HIDE2, NOG, { p: [0, 0.8, -7.2], r: [-H, 0, 0], s: [1, 0.55, 1] });
  addF(L, new THREE.ConeGeometry(2.2, 4.6, 8), HIDE, NOG, { p: [0, -1.4, -6.6], r: [-H - 0.22, 0, 0], s: [1, 0.45, 1], flapC: -0.35 });   // working jaw
  for (let s = -1; s <= 1; s += 2) {
    addF(L, new THREE.OctahedronGeometry(0.5, 0), [0.2, 0.3, 0.5], [1.2, 3.6, 4.0], { p: [s * 2.1, 1.2, -4.6] });
    for (let i = 0; i < 3; i++) addF(L, new THREE.ConeGeometry(0.22, 1.2, 4), FANG, NOG, { p: [s * (0.7 + i * 0.5), -0.5, -8.0 + i * 0.9], r: [PI, 0, 0] });
    addF(L, new THREE.ConeGeometry(0.9, 4.2, 4), HIDE2, sc(GL, 0.15), { p: [s * 3.4, 1.6, 2.2], r: [1.25, 0, -s * 0.9] });   // frills
  }
  addF(L, new THREE.BoxGeometry(0.4, 0.15, 6), HIDE2, sc(GL, 0.4), { p: [0, 3.15, -0.5] });
  return merge(L);
}
function buildLevSeg() {         // one body segment (unit scale ≈ head size); dorsal fin + glowing side spots
  const L = [];
  const HIDE = [0.06, 0.07, 0.14], HIDE2 = [0.11, 0.12, 0.24], GL = [0.7, 1.6, 3.6];
  addF(L, new THREE.SphereGeometry(3.6, 9, 7), HIDE, NOG, { s: [1, 0.85, 1.35] });
  addF(L, new THREE.ConeGeometry(0.7, 3.2, 4), HIDE2, NOG, { p: [0, 3.8, 0.6], r: [0.5, 0, 0], s: [0.4, 1, 1] });
  for (let s = -1; s <= 1; s += 2) {
    addF(L, new THREE.OctahedronGeometry(0.45, 0), [0.2, 0.3, 0.5], GL, { p: [s * 3.3, 0.6, 0] });
    addF(L, new THREE.ConeGeometry(0.6, 2.6, 4), HIDE2, NOG, { p: [s * 3.4, -1.2, 1.2], r: [1.3, 0, -s * 1.1], s: [0.5, 1, 1] });
  }
  return merge(L);
}
function buildSwarmer() {        // bug, length ≈ 2.8: carapace, glowing abdomen, two buzzing wing pairs
  const L = [];
  const SH = [0.1, 0.24, 0.06], SH2 = [0.16, 0.34, 0.08], GL = [1.2, 3.4, 0.4], WING = [0.35, 0.5, 0.42];
  addF(L, new THREE.SphereGeometry(0.62, 7, 5), SH, NOG, { s: [1, 0.85, 1.4] });
  addF(L, new THREE.SphereGeometry(0.55, 7, 5), SH2, sc(GL, 0.8), { p: [0, -0.05, 1.15], s: [1, 0.9, 1.5] });
  addF(L, new THREE.SphereGeometry(0.38, 6, 4), SH2, NOG, { p: [0, 0.05, -0.95] });
  for (let s = -1; s <= 1; s += 2) {
    addF(L, new THREE.OctahedronGeometry(0.11, 0), [0.4, 0.1, 0.1], [4.0, 0.6, 0.4], { p: [s * 0.2, 0.18, -1.25] });
    addF(L, new THREE.ConeGeometry(0.06, 0.6, 3), SH2, NOG, { p: [s * 0.14, -0.15, -1.45], r: [-H - 0.4, 0, s * 0.3] });
    addF(L, wingMembrane(s, [0.3, -0.5, 2.1, -0.75, 2.2, -0.2, 0.3, 0.1]), WING, [0.15, 0.4, 0.2], { p: [0, 0.4, 0], flap: 0.7, root: 0.3 });
    addF(L, wingMembrane(s, [0.3, 0.15, 1.7, 0.2, 1.6, 0.65, 0.3, 0.5]), WING, [0.15, 0.4, 0.2], { p: [0, 0.38, 0], flap: -0.7, root: 0.3 });
  }
  return merge(L);
}
function buildStalker() {        // six-legged ground predator, length ≈ 7 (ground at y ≈ −1.6)
  const L = [];
  const HIDE = [0.3, 0.22, 0.13], HIDE2 = [0.2, 0.15, 0.09], CLAW = [0.85, 0.82, 0.7], EYE = [4.2, 1.4, 0.2];
  addF(L, new THREE.SphereGeometry(1.5, 8, 6), HIDE, NOG, { s: [1.15, 0.75, 2.0], p: [0, 0.3, 0.6] });
  addF(L, new THREE.SphereGeometry(1.0, 7, 5), HIDE2, NOG, { s: [1, 0.8, 1.2], p: [0, 0.5, -2.4] });
  for (let i = 0; i < 5; i++) addF(L, new THREE.ConeGeometry(0.22, 0.9, 4), HIDE2, NOG, { p: [0, 1.3, -1 + i * 0.75], r: [0.4, 0, 0] });
  for (let s = -1; s <= 1; s += 2) {
    addF(L, new THREE.OctahedronGeometry(0.14, 0), [0.5, 0.2, 0.1], EYE, { p: [s * 0.4, 0.8, -3.2] });
    addF(L, new THREE.ConeGeometry(0.16, 1.4, 4), CLAW, NOG, { p: [s * 0.5, 0.1, -3.6], r: [-H - 0.2, 0, -s * 0.5] });   // mandibles
    for (let j = 0; j < 3; j++) {
      const z = -1.2 + j * 1.5, sg = ((j & 1) ? 1 : -1) * s;
      addF(L, new THREE.BoxGeometry(2.0, 0.22, 0.24), HIDE2, NOG, { p: [s * 1.9, 0.3, z], r: [0, 0, -s * 0.45], flapC: sg * 0.35 });
      addF(L, new THREE.BoxGeometry(0.2, 1.8, 0.2), CLAW, NOG, { p: [s * 2.8, -0.6, z], r: [0, 0, s * 0.18], flapC: sg * 0.35 });
    }
  }
  return merge(L);
}
function buildSentinel() {       // crystal sentinel: tall prism core, six orbiting shards, glowing heart
  const L = [];
  const CR = [0.34, 0.3, 0.55], CR2 = [0.5, 0.45, 0.75], GL = [1.6, 2.4, 4.0];
  addF(L, new THREE.OctahedronGeometry(1.6, 0), CR, sc(GL, 0.12), { s: [1, 2.4, 1] });
  addF(L, new THREE.OctahedronGeometry(0.75, 0), [0.6, 0.7, 1], GL);
  for (let i = 0; i < 6; i++) {
    const a = i * PI / 3, r = 3.0;
    addF(L, new THREE.OctahedronGeometry(0.55, 0), CR2, sc(GL, 0.25), { p: [Math.cos(a) * r, (i & 1 ? 0.8 : -0.8), Math.sin(a) * r], s: [0.6, 1.6, 0.6], flapC: (i & 1 ? 0.25 : -0.25) });
  }
  addF(L, new THREE.TorusGeometry(3.0, 0.06, 3, 24), CR2, sc(GL, 0.5), { r: [H, 0, 0] });
  return merge(L);
}

function makeCreatureMaterial() {
  const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, flatShading: true, roughness: 0.62, metalness: 0.12, side: THREE.DoubleSide });
  m.emissiveNode = attribute('glow', 'vec3').add(instanceColor.sub(vec3(1, 1, 1)).max(vec3(0, 0, 0)).mul(0.3));
  // wing beats / walking legs: world-space bob by the per-vertex 'flap' weight (each instance on its own phase)
  m.positionNode = positionLocal.add(vec3(0, sin(time.mul(7.5).add(float(instanceIndex).mul(1.9))).mul(attribute('flap', 'float')), 0));
  return m;
}

function makeHullMaterial() {
  const m = new THREE.MeshStandardNodeMaterial({ vertexColors: true, flatShading: true, roughness: 0.55, metalness: 0.3 });
  // HDR accents from the per-vertex 'glow' attribute; instance colours > 1 (hit flash) add a white-hot glow.
  m.emissiveNode = attribute('glow', 'vec3').add(instanceColor.sub(vec3(1, 1, 1)).max(vec3(0, 0, 0)).mul(0.3));
  return m;
}
function makeShieldMaterial() {
  const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const rim = float(1).sub(abs(dot(normalView, positionViewDirection)));
  const bands = sin(positionLocal.y.mul(7).add(time.mul(4))).mul(0.25).add(0.75);
  m.colorNode = vec3(1.6, 0.12, 1.15).mul(rim.mul(rim).mul(1.3).add(0.05)).mul(bands);   // × instance colour (intensity)
  return m;
}

// ---------------------------------------------------------------- scratch (module level, no per-frame allocation)
const _des = new THREE.Vector3(), _sep = new THREE.Vector3(), _old = new THREE.Vector3(), _up = new THREE.Vector3();
const _to = new THREE.Vector3(), _toN = new THREE.Vector3(), _face = new THREE.Vector3(), _aim = new THREE.Vector3();
const _dir = new THREE.Vector3(), _dir2 = new THREE.Vector3(), _lv = new THREE.Vector3(), _mz = new THREE.Vector3();
const _r = new THREE.Vector3(), _t = new THREE.Vector3(), _c = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
const _n = new THREE.Vector3(), _axis = new THREE.Vector3(), _right = new THREE.Vector3(), _ro = new THREE.Vector3(), _rd = new THREE.Vector3();
const _m = new THREE.Matrix4(), _qb = new THREE.Quaternion(), _col = new THREE.Color();
const _ray = { dist: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), ref: null };
const _obs = [];
const _sfxOpts = { volume: 1 };
const _launchOpts = { forward: null, tag: 'escort', aggro: true };

// Rotate unit vector v toward unit vector target by at most maxAngle (radians). Returns the remaining angle.
function rotateToward(v, target, maxAngle) {
  const d = clamp(v.dot(target), -1, 1);
  const ang = Math.acos(d);
  if (ang <= maxAngle || ang < 1e-5) { v.copy(target); return 0; }
  _axis.crossVectors(v, target);
  let l = _axis.length();
  if (l < 1e-6) { _axis.set(0, 1, 0).cross(v); l = _axis.length(); if (l < 1e-6) { _axis.set(1, 0, 0); l = 1; } }
  _axis.multiplyScalar(1 / l);
  v.applyAxisAngle(_axis, maxAngle).normalize();
  return ang - maxAngle;
}
// Quaternion whose −Z axis points along dir (+Y as close to up as possible).
function lookQuat(q, dir, up) {
  if (Math.abs(dir.dot(up)) > 0.995) { _up.set(0, 0, 1); if (Math.abs(dir.z) > 0.9) _up.set(1, 0, 0); _m.lookAt(V_ORIGIN, dir, _up); }
  else _m.lookAt(V_ORIGIN, dir, up);
  q.setFromRotationMatrix(_m);
}

// ================================================================= factory
export function createEnemies(ctx) {
  let rnd = mulberry32(0x5eed1e5);
  const list = [];
  let nextId = 1, frame = 0, sfxT = 0;

  // live per-step context
  let world = null, surface = false, pl = null, PP = V_ORIGIN, PV = V_ZERO, plR = 2.6, plOK = false, plAlt = 10;

  // difficulty scaling (recomputed when ctx.difficulty changes)
  let dCur = -1, hpMul = 1, spdMul = 1, fireMul = 1, accMul = 1, leadFrac = 0.6, dmgMul = 1, scoreMul = 1;
  const specs = {};
  for (const k in DEF) {
    const g = DEF[k].gun;
    if (g) specs[k] = { speed: g.speed, damage: g.damage, life: g.life, color: g.color, size: g.size, homing: 0, target: null };
  }
  const homingSpec = { speed: 150, damage: 10, life: 5.5, color: BOLT_HOMING, size: 2.2, homing: 0.55, target: null };
  const orbSpec = { speed: 135, damage: 12, life: 6, color: BOLT_GOLD, size: 3.2, homing: 0.5, target: null };       // Golden Drake solar orbs
  const acidSpec = { speed: 150, damage: 12, life: 4.5, color: BOLT_ACID, size: 2.6, homing: 0.45, target: null };   // leviathan acid
  const missileSpec = { speed: 70, maxSpeed: 175, accel: 120, turnRate: 1.5, damage: 14, splash: 8, life: 7, color: BOLT_HOMING };
  function applyDifficulty(d) {
    d = d > 0 ? d : 0;
    if (d === dCur) return;
    dCur = d;
    hpMul = 1 + 0.18 * d;
    spdMul = Math.min(1.35, 1 + 0.045 * d);
    fireMul = Math.min(2.2, 1 + 0.15 * d);
    accMul = 1 / (1 + 0.3 * d);
    leadFrac = Math.min(1, 0.6 + 0.1 * d);
    dmgMul = Math.min(1.6, 1 + 0.05 * d);
    scoreMul = 1 + 0.15 * d;
    for (const k in specs) {
      const g = DEF[k].gun, s = specs[k];
      s.speed = Math.min(320, g.speed * (1 + 0.02 * d));
      s.damage = g.damage * dmgMul;
    }
    homingSpec.damage = 10 * dmgMul;
    orbSpec.damage = 12 * dmgMul; acidSpec.damage = 12 * dmgMul;
    missileSpec.damage = 14 * dmgMul;
    missileSpec.maxSpeed = Math.min(220, 175 + 8 * d);
  }

  // ---------- rendering ----------
  const group = new THREE.Group();
  group.name = 'enemies';
  if (ctx.scene) ctx.scene.add(group);
  const hullMat = makeHullMaterial(), shieldMat = makeShieldMaterial();
  // pools trim their draw count to the live instances: types that are not around cost nothing on the GPU
  const mk = (geo, mat, cap, name) => new InstancedPool(geo, mat, cap, { colors: true, parent: group, name, trim: true });
  const P = {
    drone: mk(buildDrone(), hullMat, 48, 'enemy-drone'),
    fighter: mk(buildFighter(), hullMat, 32, 'enemy-fighter'),
    gunship: mk(buildGunship(), hullMat, 10, 'enemy-gunship'),
    tank: mk(buildTankHull(), hullMat, 16, 'enemy-tank'),
    tankTurret: mk(buildTankTurret(), hullMat, 16, 'enemy-tank-turret'),
    turret: mk(buildTurretBase(), hullMat, 24, 'enemy-turret-base'),
    turretHead: mk(buildTurretHead(), hullMat, 36, 'enemy-turret-head'),
    generator: mk(buildGenerator(), hullMat, 10, 'enemy-generator'),
    shield: mk(new THREE.SphereGeometry(1, 20, 14), shieldMat, 10, 'enemy-shield'),
    carrier: mk(buildCarrier(), hullMat, 2, 'enemy-carrier')
  };
  // monsters: one shared creature material (wing beats via the 'flap' attribute)
  let creatureMat = null;
  const mkC = (build, cap, name) => { if (!creatureMat) creatureMat = makeCreatureMaterial(); return mk(build(), creatureMat, cap, name); };
  P.drake = mkC(() => buildDrake(false), 12, 'monster-drake');
  P.goldDrake = mkC(() => buildDrake(true), 2, 'monster-gold-drake');
  P.leviathan = mkC(buildLevHead, 4, 'monster-leviathan');
  P.levSeg = mkC(buildLevSeg, 4 * LEV_SEGS, 'monster-leviathan-body');
  P.swarmer = mkC(buildSwarmer, 36, 'monster-swarmer');
  P.stalker = mkC(buildStalker, 12, 'monster-stalker');
  P.sentinel = mkC(buildSentinel, 12, 'monster-sentinel');
  const pools = [P.drone, P.fighter, P.gunship, P.tank, P.tankTurret, P.turret, P.turretHead, P.generator, P.shield, P.carrier,
    P.drake, P.goldDrake, P.leviathan, P.levSeg, P.swarmer, P.stalker, P.sentinel];
  const SECOND = { tank: P.tankTurret, turret: P.turretHead, generator: P.shield };

  // ---------- world helpers ----------
  function heightAt(x, z) {
    if (!world || !world.heightAt) return -Infinity;
    const h = world.heightAt(x, z);
    return h > -1e9 ? h : -Infinity;
  }
  function groundAt(x, z) {        // terrain or hazard plane, whichever is higher
    let h = heightAt(x, z);
    const hz = world ? world.hazardLevel : null;
    if (hz != null && hz > h) h = hz;
    return h;
  }
  function hasLOS(from) {
    if (!world || !world.raycast) return true;
    _ro.copy(from); _ro.y += 0.6;
    _rd.subVectors(PP, _ro);
    const d = _rd.length();
    if (d < 1) return true;
    _rd.multiplyScalar(1 / d);
    return !world.raycast(_ro, _rd, Math.max(0, d - plR - 1.5), _ray);
  }
  function randomUnit(out) {
    out.set(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1);
    if (out.lengthSq() < 1e-6) out.set(0, 1, 0);
    return out.normalize();
  }
  function jitter(v, a) {
    v.x += (rnd() * 2 - 1) * a; v.y += (rnd() * 2 - 1) * a; v.z += (rnd() * 2 - 1) * a;
    return v.normalize();
  }
  function localToWorld(e, x, y, z, out) { return out.set(x, y, z).applyQuaternion(e.quaternion).add(e.position); }

  // ---------- firing ----------
  function emitBolt(e, pos, dir, spec, sound) {
    const w = ctx.weapons;
    if (w && w.fireBolt) w.fireBolt(e, pos, dir, spec);
    api.shots++;
    const d2 = pos.distanceToSquared(PP);
    const fx = ctx.fx;
    if (fx && fx.muzzle && d2 < 490000) fx.muzzle(pos, dir, spec.color);
    if (sound && sfxT <= 0 && d2 < 270400) {
      const au = ctx.audio;
      if (au && au.play) { _sfxOpts.volume = 1 - Math.sqrt(d2) / 520 * 0.7; au.play('enemyLaser', _sfxOpts); }
      sfxT = 0.075;
    }
  }
  // Aim from muzzle at the (partially) led player; refuse if outside the cone around coneDir.
  function fireAt(e, muzzle, spec, inacc, coneDir, coneCos) {
    _lv.copy(PV).multiplyScalar(leadFrac);
    leadTarget(muzzle, PP, _lv, spec.speed, _aim);
    _dir.subVectors(_aim, muzzle);
    const l = _dir.length();
    if (l < 1e-3) return false;
    _dir.multiplyScalar(1 / l);
    if (coneDir && _dir.dot(coneDir) < coneCos) return false;
    jitter(_dir, inacc * accMul);
    emitBolt(e, muzzle, _dir, spec, true);
    return true;
  }

  // ---------- enemy objects ----------
  function makeEnemy(type, def) {
    return {
      type, def, id: nextId++,
      position: new THREE.Vector3(), velocity: new THREE.Vector3(), quaternion: new THREE.Quaternion(),
      radius: def.radius, hp: def.hp, maxHp: def.hp, alive: true, isObjective: !!def.objective,
      static: def.kind === 'static', score: def.score, credits: def.credits, tag: null,
      slot: -1, slot2: -1,
      fwd: new THREE.Vector3(0, 0, -1), up: new THREE.Vector3(0, 1, 0), speed: 0, spT: 0, bank: 0, yaw: 0,
      aim: new THREE.Vector3(0, 0, -1), headQ: new THREE.Quaternion(), pivot: new THREE.Vector3(), headDirty: true,
      state: PURSUE, stateT: 0, dir2: new THREE.Vector3(0, 1, 0), extendDist: 300, aggro: false,
      fireT: 1 + Math.random(), burstLeft: 0, burstT: 0, barrel: 1, volley: 0, missileT: 4,
      flash: 0, smokeT: 0, aiAcc: 0, losT: 0, los: false, obsT: 0, nearObs: false, avoid: new THREE.Vector3(), minAlt: def.minAlt || 0,
      anchor: new THREE.Vector3(), hasAnchor: false, patrolR: 110, leash: 0, wanderA: 0, wp: new THREE.Vector3(), idleA: 0,
      strafeSign: 1, weave: 0, bob: 0, spin: 0, bumpT: 0, distP: 0, netT: 0,
      hps: null, launchT: 6, children: 0, launchSide: 1, parent: null, cause: null,
      // campaign: visual scale (bosses), status effects (entities/gear.js), monster state
      scale: 1, burnT: 0, burnDps: 0, slowT: 0, slowK: 0, segs: null, air: false, leapT: 3, blinkT: 0, orbT: 5, summonT: 18, boss: false, bossName: ''
    };
  }

  function spawn(type, position, opts) {
    const def = DEF[type];
    if (!def || !position) return null;
    opts = opts || EMPTY;
    world = ctx.world || world;
    surface = !!(world && world.kind === 'surface');
    applyDifficulty(ctx.difficulty);
    const pool = P[type], pool2 = SECOND[type] || null;
    const slot = pool.alloc();
    if (slot < 0) return null;
    let slot2 = -1;
    if (pool2) { slot2 = pool2.alloc(); if (slot2 < 0) { pool.free(slot); return null; } }
    let hps = null;
    if (type === 'carrier') {
      hps = [];
      for (let i = 0; i < CARRIER_HPS.length; i++) {
        const s = P.turretHead.alloc();
        if (s < 0) break;
        const h = CARRIER_HPS[i];
        hps.push({ local: new THREE.Vector3(h[0], h[1], h[2]), upSign: h[3], slot: s, aim: new THREE.Vector3(0, h[3] > 0 ? 0 : -0.3, -1).normalize(),
          q: new THREE.Quaternion(), pivot: new THREE.Vector3(), up: new THREE.Vector3(0, h[3], 0), fireT: 1 + i * 0.37, barrel: 1 });
      }
    }
    const e = makeEnemy(type, def);
    e.slot = slot; e.slot2 = slot2; e.hps = hps;
    if (opts.scale > 0) { e.scale = opts.scale; e.radius = def.radius * opts.scale; }
    if (opts.boss) { e.boss = true; e.bossName = opts.bossName || ''; }
    if (type === 'leviathan') {                    // body segments trail behind the head (visual only: hit the head)
      e.segs = [];
      for (let i = 0; i < LEV_SEGS; i++) {
        const s = P.levSeg.alloc();
        if (s < 0) break;
        P.levSeg.setColor(s, WHITE);
        e.segs.push({ slot: s, pos: new THREE.Vector3(), q: new THREE.Quaternion(), k: (1 - i / LEV_SEGS * 0.62) });
      }
    }
    pool.setColor(slot, WHITE);
    if (pool2) pool2.setColor(slot2, WHITE);
    if (hps) for (let i = 0; i < hps.length; i++) P.turretHead.setColor(hps[i].slot, WHITE);
    e.position.copy(position);
    e.weave = rnd() * TAU; e.bob = rnd() * TAU; e.wanderA = rnd() * TAU; e.idleA = rnd() * TAU;
    e.strafeSign = rnd() < 0.5 ? -1 : 1; e.launchSide = e.strafeSign;
    e.fireT = (def.gun ? def.gun.cooldown : 2) * (0.4 + rnd() * 0.8);
    e.obsT = rnd() * 0.2; e.losT = rnd() * 0.3;
    e.tag = opts.tag != null ? opts.tag : null;
    e.maxHp = e.hp = Math.max(1, Math.round(def.hp * hpMul * (opts.hpScale || 1)));
    e.score = Math.round(def.score * scoreMul);
    e.credits = Math.round(def.credits * scoreMul);
    e.aggro = !!opts.aggro;
    e.calm = !!opts.calm;              // Open Reach: wildlife that ignores you until shot or crowded (survey missions)
    e.target = opts.target || null;    // Open Reach: attack this instead of the player ({ position, velocity, radius, alive })
    e.role = opts.role || null;        // Open Reach: 'interceptor' | 'jammer' | 'tender' (behaviour overlays in game/orbehave.js)
    e.dashT = 0; e.dashV = 0;

    // ground snapping on surfaces
    if (surface && opts.ground !== false) {
      const h = heightAt(e.position.x, e.position.z);
      if (h > -Infinity) {
        if (def.kind === 'ground') e.position.y = h + def.hover;
        else if (def.kind === 'static') e.position.y = h + def.ground;
        else {
          const g = groundAt(e.position.x, e.position.z);
          if (e.position.y < g + def.minAlt + 5) e.position.y = g + def.minAlt + 5 + (opts.altitude || 0);
        }
      }
    }
    // initial heading: opts.forward, else toward the player, else −Z
    const pp = ctx.player && ctx.player.position;
    if (opts.forward) e.fwd.copy(opts.forward);
    else if (pp) e.fwd.subVectors(pp, e.position);
    if (def.kind !== 'air') e.fwd.y = 0;
    if (e.fwd.lengthSq() < 1e-6) e.fwd.set(0, 0, -1);
    e.fwd.normalize();
    // anchors (patrol / guard)
    const anc = opts.anchor || (opts.guard && (opts.guard.position || opts.guard));
    if (anc && anc.x !== undefined) { e.anchor.copy(anc); e.hasAnchor = true; }
    else if (def.kind === 'ground') { e.anchor.copy(e.position); e.hasAnchor = true; }
    if (opts.patrolRadius) e.patrolR = opts.patrolRadius;
    if (opts.leash) e.leash = opts.leash;
    if ((type === 'fighter' || type === 'drake' || type === 'swarmer') && e.hasAnchor && !e.aggro) e.state = PATROL;
    if (type === 'tank' || type === 'stalker') { e.yaw = Math.atan2(-e.fwd.x, -e.fwd.z); e.stateT = 0; }
    if (type === 'sentinel' && !e.hasAnchor) { e.anchor.copy(e.position); e.hasAnchor = true; }
    if (type === 'turret' || type === 'tank') { e.aim.copy(e.fwd); }
    // speed / velocity
    if (def.kind === 'air') {
      e.speed = def.cruise * spdMul;
      if (opts.velocity) e.velocity.copy(opts.velocity); else e.velocity.copy(e.fwd).multiplyScalar(e.speed);
      e.spT = e.speed;
      orientAir(e);
    } else if (def.kind === 'ground') {
      e.up.set(0, 1, 0);
      lookQuat(e.quaternion, e.fwd, e.up);
    } else {
      e.quaternion.identity();
      if (type === 'turret') {
        e.pivot.copy(e.position); e.pivot.y += TURRET_PIVOT_Y;
        lookQuat(e.headQ, e.aim, UP);
        P.turret.setTransform(e.slot, e.position, null, 1);
      }
    }
    if (type === 'carrier') e.launchT = 5 + rnd() * 2;
    if (type === 'generator') updateShield(e);
    if (e.segs) {                                  // lay the body out behind the head
      for (let i = 0; i < e.segs.length; i++) e.segs[i].pos.copy(e.position).addScaledVector(e.fwd, -(i + 1) * LEV_GAP * e.scale);
    }
    list.push(e);
    writeVisual(e);
    commit();
    return e;
  }

  // ---------- visuals ----------
  function writeVisual(e) {
    switch (e.type) {
      case 'drone': case 'fighter': case 'gunship':
        P[e.type].setTransform(e.slot, e.position, e.quaternion, 1);
        break;
      case 'tank':
        P.tank.setTransform(e.slot, e.position, e.quaternion, 1);
        e.pivot.set(TANK_PIVOT[0], TANK_PIVOT[1], TANK_PIVOT[2]).applyQuaternion(e.quaternion).add(e.position);
        P.tankTurret.setTransform(e.slot2, e.pivot, e.headQ, 1);
        break;
      case 'turret':
        if (e.headDirty) { P.turretHead.setTransform(e.slot2, e.pivot, e.headQ, 1); e.headDirty = false; }
        break;
      case 'generator':
        P.generator.setTransform(e.slot, e.position, e.quaternion, 1);
        P.shield.setTransform(e.slot2, e.position, null, SHIELD_R * (1 + 0.012 * Math.sin(e.spin * 5)));
        break;
      case 'drake': case 'goldDrake': case 'swarmer': case 'stalker':
        P[e.type].setTransform(e.slot, e.position, e.quaternion, e.scale);
        break;
      case 'sentinel':
        _qb.setFromAxisAngle(UP, e.spin);
        P.sentinel.setTransform(e.slot, e.position, _qb, e.scale);
        break;
      case 'leviathan': {
        P.leviathan.setTransform(e.slot, e.position, e.quaternion, e.scale);
        const sg = e.segs;
        if (sg) for (let i = 0; i < sg.length; i++) P.levSeg.setTransform(sg[i].slot, sg[i].pos, sg[i].q, e.scale * sg[i].k);
        break;
      }
      case 'carrier': {
        P.carrier.setTransform(e.slot, e.position, e.quaternion, e.scale);
        const hps = e.hps;
        for (let i = 0; i < hps.length; i++) {
          const h = hps[i];
          h.pivot.copy(h.local).multiplyScalar(e.scale).applyQuaternion(e.quaternion).add(e.position);
          h.up.set(0, h.upSign, 0).applyQuaternion(e.quaternion);
          lookQuat(h.q, h.aim, h.up);
          P.turretHead.setTransform(h.slot, h.pivot, h.q, CARRIER_HEAD_SCALE * e.scale);
        }
        break;
      }
    }
  }
  function updateShield(e) {
    const f = e.flash, v = (0.35 + 0.65 * clamp(e.hp / e.maxHp, 0, 1)) * (1 + 1.6 * f);
    _col.setRGB(v, v, v);
    P.shield.setColor(e.slot2, _col);
  }
  function writeFlash(e) {
    const f = e.flash;
    _col.setRGB(1 + 5 * f, 1 + 4.2 * f, 1 + 3.2 * f);
    P[e.type].setColor(e.slot, _col);
    if (e.type === 'generator') updateShield(e);
    else if (e.slot2 >= 0) SECOND[e.type].setColor(e.slot2, _col);
    if (e.hps) for (let i = 0; i < e.hps.length; i++) P.turretHead.setColor(e.hps[i].slot, _col);
    if (e.segs) for (let i = 0; i < e.segs.length; i++) P.levSeg.setColor(e.segs[i].slot, _col);
  }
  function releaseVisuals(e) {
    if (e.slot >= 0) { P[e.type].free(e.slot); e.slot = -1; }
    if (e.slot2 >= 0) { SECOND[e.type].free(e.slot2); e.slot2 = -1; }
    if (e.hps) { for (let i = 0; i < e.hps.length; i++) P.turretHead.free(e.hps[i].slot); e.hps.length = 0; }
    if (e.segs) { for (let i = 0; i < e.segs.length; i++) P.levSeg.free(e.segs[i].slot); e.segs.length = 0; }
  }
  function commit() { for (let i = 0; i < pools.length; i++) pools[i].commit(); }

  // ---------- steering (air) ----------
  function orientAir(e) {
    if (Math.abs(e.fwd.y) > 0.95) _up.set(0, 1, 0).applyQuaternion(e.quaternion);   // keep the current up near vertical
    else _up.copy(UP);
    _m.lookAt(V_ORIGIN, e.fwd, _up);
    e.quaternion.setFromRotationMatrix(_m);
    if (e.bank !== 0) { _qb.setFromAxisAngle(AXIS_Z, -e.bank); e.quaternion.multiply(_qb); }   // bank > 0: right wing down
  }
  function separation(e, out) {
    out.set(0, 0, 0);
    const R0 = e.def.sep;
    for (let j = 0; j < list.length; j++) {
      const o = list[j];
      if (o === e || o.def.kind !== 'air') continue;
      const dx = e.position.x - o.position.x, dy = e.position.y - o.position.y, dz = e.position.z - o.position.z;
      const d2 = dx * dx + dy * dy + dz * dz, R = R0 + o.radius;
      if (d2 >= R * R || d2 < 1e-6) continue;
      const d = Math.sqrt(d2), s = (1 - d / R) / d;
      out.x += dx * s; out.y += dy * s; out.z += dz * s;
    }
    return out;
  }
  function computeAvoid(e) {
    const av = e.avoid;
    av.set(0, 0, 0);
    e.nearObs = false;
    if (!world) return;
    const la = 25 + e.speed * 1.1 + e.radius;
    if (!world.obstaclesNear) e.nearObs = !!world.collideSphere;
    else {
      _c.copy(e.position).addScaledVector(e.fwd, la * 0.5);
      const n = world.obstaclesNear(_c, la * 0.5 + e.radius + 30, _obs) | 0;
      e.nearObs = n > 0;
      for (let i = 0; i < n; i++) {
        const o = _obs[i];
        if (!o || !o.position) continue;
        _t.subVectors(o.position, e.position);
        const along = _t.dot(e.fwd), R = (o.radius || 0) + e.radius + 5;
        if (along < -R || along > la + R) continue;
        _t.addScaledVector(e.fwd, -along);                   // perpendicular offset obstacle ← ship
        let pd = _t.length();
        if (pd >= R) continue;
        if (pd < 1e-3) { _t.set(0, 1, 0).applyQuaternion(e.quaternion); pd = 1; }
        const urgency = (1 - pd / R) * (1 - clamp(along / (la + R), 0, 1) * 0.6) * 2.2;
        av.addScaledVector(_t, -urgency / pd);
      }
    }
    const pn = world.planet;
    if (pn && pn.position && pn.radius) {                     // keep well clear of the planet in space
      _t.subVectors(e.position, pn.position);
      const d = _t.length(), R = pn.radius * 1.12 + e.radius + la;
      if (d < R && d > 1) av.addScaledVector(_t, clamp((R - d) / la, 0, 2) * 2 / d);
    }
  }
  function altitudeSteer(e) {
    const p = e.position;
    const g0 = groundAt(p.x, p.z);
    if (g0 === -Infinity) { e.minAlt = 0; return; }
    const la = 20 + e.speed * 0.9;
    const g1 = groundAt(p.x + e.fwd.x * la, p.z + e.fwd.z * la);
    const g2 = groundAt(p.x + e.fwd.x * la * 0.5, p.z + e.fwd.z * la * 0.5);
    let minAlt = e.def.minAlt, margin = 10;
    if (e.type === 'drone' && e.distP < 70 && plOK) { minAlt = clamp(plAlt - 1.2, 2.5, minAlt); margin = 2; }   // final dive
    e.minAlt = minAlt;
    const floor = Math.max(g0, g1, g2) + minAlt;
    if (p.y < floor + margin) _des.y += clamp((floor + margin - p.y) / margin, 0, 2) * 1.2;
    const ceil = (world.exitAltitude || 420) - 50;
    if (p.y > ceil) _des.y -= clamp((p.y - ceil) / 25, 0, 2);
  }
  // _des = desired movement direction (any length), e.spT = desired speed. face: optional nose direction (gunship).
  function steerAir(e, dt, face) {
    const def = e.def;
    if (def.sep > 0) { separation(e, _sep); _des.addScaledVector(_sep, 2.0); }
    e.obsT -= dt;
    if (e.obsT <= 0) { e.obsT = 0.18 + rnd() * 0.1; computeAvoid(e); }
    _des.add(e.avoid);
    const b = world && world.bounds;
    if (b && b.radius > 0) {
      const dx = e.position.x - b.center.x, dy = surface ? 0 : e.position.y - b.center.y, dz = e.position.z - b.center.z;
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz), soft = b.radius - 150;
      if (d > soft && d > 1) { const k = clamp((d - soft) / 150, 0, 2) * 1.5 / d; _des.x -= dx * k; _des.y -= dy * k; _des.z -= dz * k; }
    }
    if (surface) altitudeSteer(e);
    const l = _des.length();
    if (l < 1e-5) _des.copy(e.fwd); else _des.multiplyScalar(1 / l);
    _old.copy(e.fwd);
    rotateToward(e.fwd, face || _des, def.turn * (0.85 + 0.15 * spdMul) * dt);
    e.speed = damp(e.speed, e.spT, def.accel * 2, dt);
    const v = e.velocity;
    if (face) {
      v.x = damp(v.x, _des.x * e.speed, 1.4, dt); v.y = damp(v.y, _des.y * e.speed, 1.4, dt); v.z = damp(v.z, _des.z * e.speed, 1.4, dt);
    } else {
      v.x = damp(v.x, e.fwd.x * e.speed, 6, dt); v.y = damp(v.y, e.fwd.y * e.speed, 6, dt); v.z = damp(v.z, e.fwd.z * e.speed, 6, dt);
    }
    if (def.spin) e.bank = (e.bank + def.spin * dt) % TAU;
    else if (def.bankK) {
      const yawRate = (_old.z * e.fwd.x - _old.x * e.fwd.z) / Math.max(dt, 1e-4);   // cross(old, new).y; < 0 = right turn
      e.bank = damp(e.bank, clamp(-yawRate * def.bankK, -1.15, 1.15), 4, dt);
    }
    orientAir(e);
  }
  // safety net vs asteroids / props / terrain, run after integration for units the avoidance query found near obstacles
  function pushOut(e) {
    const depth = world.collideSphere(e.position, e.radius, _n);
    if (depth > 0) {
      e.position.addScaledVector(_n, depth);
      const vn = e.velocity.dot(_n);
      if (vn < 0) e.velocity.addScaledVector(_n, -vn * 1.2);
    }
  }
  function patrolSteer(e, dt, spd) {
    if (!e.hasAnchor) { e.anchor.copy(e.position); e.hasAnchor = true; }
    e.wanderA += dt * spd / Math.max(40, e.patrolR);
    const a = e.wanderA + 0.6;
    _des.set(e.anchor.x + Math.cos(a) * e.patrolR - e.position.x,
      e.anchor.y + Math.sin(e.wanderA * 0.7) * 10 - e.position.y,
      e.anchor.z + Math.sin(a) * e.patrolR - e.position.z);
    const l = _des.length();
    if (l > 1e-3) _des.multiplyScalar(1 / l);
    e.spT = spd;
  }
  function startBreak(e) {
    _toN.subVectors(PP, e.position).normalize();
    randomUnit(_r);
    _r.addScaledVector(_toN, -_r.dot(_toN));
    if (_r.lengthSq() < 1e-4) _r.set(0, 1, 0);
    _r.normalize();
    e.dir2.copy(_r).addScaledVector(_toN, -0.35).normalize();
    if (surface && e.dir2.y < 0.1) { e.dir2.y = 0.1 + rnd() * 0.3; e.dir2.normalize(); }
    e.state = BREAK; e.stateT = 1.1 + rnd() * 0.8; e.burstLeft = 0;
    e.extendDist = 230 + rnd() * 160;
  }
  function startEvade(e, point) {
    randomUnit(_r);
    _r.addScaledVector(e.fwd, -_r.dot(e.fwd));
    if (point && point.x !== undefined) {
      _t.subVectors(point, e.position);
      _t.addScaledVector(e.fwd, -_t.dot(e.fwd));
      if (_t.dot(_r) > 0) _r.negate();                          // jink away from the side that was hit
    }
    if (_r.lengthSq() < 1e-4) _r.set(0, 1, 0);
    _r.normalize();
    if (surface && _r.y < 0) { _r.y *= -0.3; _r.normalize(); }
    e.dir2.copy(_r);
    e.state = EVADE; e.stateT = 0.6 + rnd() * 0.5;
  }

  // ---------- per-type AI ----------
  function thinkDrone(e, dt, dist) {
    const def = e.def;
    const cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    if (!plOK) { _des.copy(e.fwd); e.spT = cruise * 0.6; steerAir(e, dt, null); return; }
    const tl = clamp(dist / (e.speed + 40), 0, 1.5) * 0.8;
    _des.copy(PP).addScaledVector(PV, tl).sub(e.position);
    const l = _des.length();
    if (l > 1e-3) _des.multiplyScalar(1 / l);
    const w = clamp((dist - 40) / 200, 0, 1) * 0.45;                // weave, fading out on the final approach
    if (w > 0) {
      e.weave += dt * 3.2;
      _right.crossVectors(e.fwd, UP);
      if (_right.lengthSq() < 1e-4) _right.set(1, 0, 0);
      _right.normalize();
      _des.addScaledVector(_right, Math.sin(e.weave) * w);
      _des.y += Math.cos(e.weave * 0.7) * w * 0.6;
    }
    e.spT = dist < 160 ? dash : cruise;
    steerAir(e, dt, null);
  }

  function fighterGuns(e, dt, dist, canFire) {
    const gun = e.def.gun;
    e.fireT -= dt;
    if (e.burstLeft > 0) {
      e.burstT -= dt;
      if (e.burstT <= 0) {
        e.burstT += gun.gap; e.burstLeft--;
        e.barrel = -e.barrel;
        localToWorld(e, e.barrel * 0.95, -0.1, -2.2, _mz);
        if (!plOK || !fireAt(e, _mz, specs.fighter, gun.inacc, e.fwd, gun.cosWide)) e.burstLeft = 0;
      }
    } else if (canFire && plOK && e.fireT <= 0 && dist < gun.range) {
      _t.subVectors(PP, e.position).normalize();
      if (_t.dot(e.fwd) > gun.cosCone) { e.burstLeft = gun.burst; e.burstT = 0; e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4); }
    }
  }
  function thinkFighter(e, dt, dist) {
    const def = e.def;
    const cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    let canFire = false;
    if (!plOK && e.state !== PATROL) { e.state = PATROL; e.aggro = false; if (!e.hasAnchor) { e.anchor.copy(e.position); e.hasAnchor = true; } }
    const inv = dist > 1e-3 ? 1 / dist : 0;
    _toN.subVectors(PP, e.position).multiplyScalar(inv);
    switch (e.state) {
      case PATROL:
        if (plOK && (e.aggro || dist < 480 || (e.hasAnchor && PP.distanceToSquared(e.anchor) < 270400))) { e.state = PURSUE; e.aggro = true; }
        else { patrolSteer(e, dt, cruise * 0.75); break; }
      // falls through
      case PURSUE: {
        if (e.leash > 0 && e.hasAnchor && PP.distanceToSquared(e.anchor) > e.leash * e.leash) { e.state = PATROL; e.aggro = false; patrolSteer(e, dt, cruise * 0.75); break; }
        const tl = clamp(dist / (e.speed + 80), 0, 2);
        _des.copy(PP).addScaledVector(PV, tl).sub(e.position);
        const l = _des.length();
        if (l > 1e-3) _des.multiplyScalar(1 / l);
        // attack run: always out-run the target's escape speed so the pass closes to break-off range
        e.spT = dist > 220 ? dash : clamp(PV.dot(_toN) + 18 + (dist - 60) * 0.25, cruise * 0.8, dash);
        if (dist < 60 + e.radius) startBreak(e);                  // too close: break off
        else canFire = true;
        break;
      }
      case BREAK:
        _des.copy(e.dir2); e.spT = dash;
        if (e.stateT <= 0) { e.state = EXTEND; e.stateT = 2.2 + rnd() * 1.8; }
        break;
      case EXTEND:
        _des.copy(e.dir2).addScaledVector(_toN, -0.9); e.spT = dash * 0.95;
        if (e.stateT <= 0 || (dist > e.extendDist && e.stateT < 1.5)) e.state = PURSUE;   // turn in for the next attack run
        break;
      case EVADE:
        _des.copy(e.dir2).addScaledVector(e.fwd, 0.4); e.spT = dash;
        if (e.stateT <= 0) e.state = PURSUE;
        break;
    }
    steerAir(e, dt, null);
    fighterGuns(e, dt, dist, canFire);
  }

  function gunshipVolley(e) {
    const gun = e.def.gun, spec = specs.gunship;
    e.volley++;
    localToWorld(e, 0, -0.5, -8.6, _mz);
    _lv.copy(PV).multiplyScalar(leadFrac);
    leadTarget(_mz, PP, _lv, spec.speed, _aim);
    _dir2.subVectors(_aim, _mz).normalize();
    _right.set(1, 0, 0).applyQuaternion(e.quaternion);
    const n = gun.spread, ia = gun.inacc * accMul;
    for (let k = 0; k < n; k++) {
      localToWorld(e, (k & 1 ? 1 : -1) * 3.35, -0.6, -7.3, _mz);
      _dir.copy(_dir2).addScaledVector(_right, (k - (n - 1) / 2) * gun.fan);
      jitter(_dir, ia);
      emitBolt(e, _mz, _dir, spec, k === 0);
    }
    if (dCur >= 1.2 && e.volley % 3 === 0) {                      // slow homing orb from the nose
      localToWorld(e, 0, -0.5, -8.9, _mz);
      homingSpec.target = pl;
      emitBolt(e, _mz, _dir2, homingSpec, false);
    }
  }
  function thinkGunship(e, dt, dist) {
    const def = e.def, gun = def.gun;
    const cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (e.stateT <= 0) { e.strafeSign = -e.strafeSign; e.stateT = 5 + rnd() * 4; }
    if (!plOK) { _des.copy(e.fwd); e.spT = cruise * 0.5; steerAir(e, dt, null); return; }
    _toN.subVectors(PP, e.position).multiplyScalar(1 / Math.max(dist, 1e-3));
    const standoff = 270;
    if (dist > standoff + 90) {
      _des.copy(PP).addScaledVector(PV, clamp(dist / 120, 0, 2)).sub(e.position).normalize();
      e.spT = dash;
    } else if (dist < 160) {
      _des.copy(_toN).negate(); e.spT = dash;
    } else {                                                       // strafe around the player at stand-off range
      _des.crossVectors(_toN, UP);
      if (_des.lengthSq() < 1e-3) _des.set(1, 0, 0);
      _des.normalize().multiplyScalar(e.strafeSign).addScaledVector(_toN, (dist - standoff) / standoff);
      e.spT = cruise;
    }
    _face.copy(PP).addScaledVector(PV, clamp(dist / gun.speed, 0, 2) * leadFrac).sub(e.position).normalize();
    steerAir(e, dt, _face);
    e.fireT -= dt;
    if (e.fireT <= 0 && dist < gun.range && _face.dot(e.fwd) > gun.cosCone) {
      e.fireT = gun.cooldown / fireMul * (0.85 + rnd() * 0.3);
      gunshipVolley(e);
    }
  }

  function launchFrom(c) {
    const fighters = dCur >= 0.6 && rnd() < 0.35 + 0.05 * dCur;
    const n = fighters ? 1 + (rnd() < 0.45 ? 1 : 0) : 2 + (rnd() < 0.5 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      c.launchSide = -c.launchSide;
      localToWorld(c, c.launchSide * 11.5, -1.2, -2 + (i - (n - 1) / 2) * 3, _a);
      _b.set(c.launchSide, 0, 0).applyQuaternion(c.quaternion);
      _launchOpts.forward = _b;
      const ch = spawn(fighters ? 'fighter' : 'drone', _a, _launchOpts);
      _launchOpts.forward = null;
      if (ch) { ch.parent = c; c.children++; ch.speed = 45; ch.velocity.copy(_b).multiplyScalar(45).add(c.velocity); }
    }
    if (!c.announced) {
      c.announced = true;
      if (ctx.events) ctx.events.emit('notice', { text: fighters ? 'Carrier launching fighters' : 'Carrier launching drones', color: '#ff9a3c' });
    }
  }
  function thinkCarrier(e, dt, dist) {
    const def = e.def, gun = def.gun, spec = specs.carrier;
    const cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (e.stateT <= 0) { e.strafeSign = -e.strafeSign; e.stateT = 18 + rnd() * 10; }
    _toN.subVectors(PP, e.position).multiplyScalar(1 / Math.max(dist, 1e-3));
    const standoff = 560;
    if (!plOK) { _des.copy(e.fwd); e.spT = cruise * 0.5; }
    else if (dist > standoff + 220) { _des.copy(_toN); e.spT = dash; }
    else if (dist < standoff - 220) { _des.copy(_toN).negate(); e.spT = dash; }
    else {
      _des.crossVectors(_toN, UP);
      if (_des.lengthSq() < 1e-3) _des.set(1, 0, 0);
      _des.normalize().multiplyScalar(e.strafeSign).addScaledVector(_toN, (dist - standoff) / standoff);
      e.spT = cruise;
    }
    steerAir(e, dt, null);
    // hardpoints track independently (cannot aim into their own hull)
    const hps = e.hps;
    for (let k = 0; k < hps.length; k++) {
      const h = hps[k];
      h.fireT -= dt;
      if (!plOK || dist > gun.range + 300) continue;
      _lv.copy(PV).multiplyScalar(leadFrac);
      leadTarget(h.pivot, PP, _lv, spec.speed, _aim);
      _dir.subVectors(_aim, h.pivot).normalize();
      const elev = _dir.dot(h.up);
      if (elev < -0.1) _dir.addScaledVector(h.up, -0.1 - elev).normalize();
      rotateToward(h.aim, _dir, gun.aimTurn * dt);
      if (elev > -0.1 && h.fireT <= 0 && dist < gun.range && h.aim.dot(_dir) > 0.996) {
        h.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
        h.barrel = -h.barrel;
        _mz.set(h.barrel * 0.55, 0.5, -4.25).multiplyScalar(CARRIER_HEAD_SCALE).applyQuaternion(h.q).add(h.pivot);
        _dir2.copy(h.aim);
        jitter(_dir2, gun.inacc * accMul);
        emitBolt(e, _mz, _dir2, spec, true);
      }
    }
    // homing missile pair from the prow (weapons.fireMissile → HUD 'incoming' warning); homing-bolt fallback
    e.missileT -= dt;
    if (e.missileT <= 0) {
      e.missileT = 7 / fireMul * (0.85 + rnd() * 0.3);
      if (plOK && dist < 1100) {
        const w = ctx.weapons;
        for (let s = -1; s <= 1; s += 2) {
          localToWorld(e, s * 2.5, -0.8, -32, _mz);
          _dir2.subVectors(PP, _mz).normalize();
          if (w && w.fireMissile) { w.fireMissile(e, _mz, _dir2, pl, missileSpec); api.shots++; }
          else { homingSpec.target = pl; emitBolt(e, _mz, _dir2, homingSpec, true); }
        }
      }
    }
    // launch drones / fighters
    e.launchT -= dt;
    if (e.launchT <= 0) {
      e.launchT = 8.5 / fireMul * (0.8 + rnd() * 0.4);
      if (plOK && e.children < 6 + Math.floor(dCur)) launchFrom(e);
    }
  }

  // Head (turret / tank turret) aiming. Returns cos of the remaining aim error.
  function aimHead(e, dt, spec, turnRate) {
    _lv.copy(PV).multiplyScalar(leadFrac);
    leadTarget(e.pivot, PP, _lv, spec.speed, _aim);
    _dir.subVectors(_aim, e.pivot).normalize();
    if (surface && _dir.y < -0.35) { _dir.y = -0.35; _dir.normalize(); }
    rotateToward(e.aim, _dir, turnRate * dt);
    lookQuat(e.headQ, e.aim, UP);
    e.headDirty = true;
    return e.aim.dot(_dir);
  }
  function idleHead(e, dt) {
    e.idleA += dt * 0.35;
    _dir.set(Math.sin(e.idleA), 0.12, Math.cos(e.idleA)).normalize();
    rotateToward(e.aim, _dir, 0.6 * dt);
    lookQuat(e.headQ, e.aim, UP);
    e.headDirty = true;
  }
  function thinkTurret(e, dt, dist) {
    const gun = e.def.gun;
    e.fireT -= dt;
    if (!(plOK && dist < gun.range + 250)) {
      e.burstLeft = 0;
      if (dist < 1500) idleHead(e, dt);
      return;
    }
    const c = aimHead(e, dt, specs.turret, gun.aimTurn * (1 + 0.08 * dCur));
    e.losT -= dt;
    if (e.losT <= 0) { e.losT = 0.28 + rnd() * 0.12; e.los = dist < gun.range + 60 && hasLOS(e.pivot); }
    if (e.burstLeft > 0) {
      e.burstT -= dt;
      if (e.burstT <= 0) {
        e.burstT += gun.gap; e.burstLeft--;
        e.barrel = -e.barrel;
        _mz.set(e.barrel * 0.55, 0.5, -4.25).applyQuaternion(e.headQ).add(e.pivot);
        _dir2.copy(e.aim);
        jitter(_dir2, gun.inacc * accMul);
        emitBolt(e, _mz, _dir2, specs.turret, true);
      }
    } else if (e.fireT <= 0 && e.los && dist < gun.range && c > 0.997) {
      e.burstLeft = gun.burst; e.burstT = 0;
      e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
    }
  }

  // Is the ground along (qx, qz) over the next L metres drivable? (3 samples: steep up / down, hazard liquid, level edge)
  function tankBlocked(p, qx, qz, L) {
    let hp = heightAt(p.x, p.z), prev = 0;
    if (hp === -Infinity) return false;
    const hz = world.hazardLevel;
    for (let k = 1; k <= 3; k++) {
      const s = L * k / 3, h = heightAt(p.x + qx * s, p.z + qz * s);
      if (h === -Infinity) return false;
      const slope = (h - hp) / (s - prev);
      if (slope > 0.55 || slope < -0.9) return true;            // too steep up / down
      if (hz != null && h < hz + 0.3) return true;              // water / lava / swamp
      hp = h; prev = s;
    }
    const b = world.bounds;
    if (b && b.radius > 0) {
      const dx = p.x + qx * L - b.center.x, dz = p.z + qz * L - b.center.z;
      if (dx * dx + dz * dz > (b.radius - 30) * (b.radius - 30)) return true;
    }
    return false;
  }
  function thinkTank(e, dt, dist) {
    const def = e.def, gun = def.gun, p = e.position, spec = specs[e.type];
    if (e.type === 'stalker') { e.pivot.copy(p); e.pivot.y += 0.6; }      // no turret: it spits from the head
    e.stateT -= dt;
    let dx, dz, spT = def.cruise * spdMul;
    const pdx = PP.x - p.x, pdz = PP.z - p.z, d2 = Math.sqrt(pdx * pdx + pdz * pdz);
    if (plOK && surface && (d2 < 560 || e.aggro) && d2 < 1100) {
      e.aggro = true;
      const far = e.type === 'stalker' ? 60 : 240, near = e.type === 'stalker' ? 22 : 110;   // stalkers close in to pounce
      if (d2 > far) { dx = pdx; dz = pdz; if (e.type === 'stalker') spT = def.dash * spdMul; }
      else if (d2 < near) { dx = -pdx; dz = -pdz; }
      else { dx = -pdz * e.strafeSign + pdx * 0.15; dz = pdx * e.strafeSign + pdz * 0.15; spT *= 0.7; }
      if (e.stateT <= 0) { e.strafeSign = -e.strafeSign; e.stateT = 5 + rnd() * 5; }
    } else {
      e.aggro = false;
      const wx = e.wp.x - p.x, wz = e.wp.z - p.z;
      if (e.stateT <= 0 || wx * wx + wz * wz < 64) {
        const a = rnd() * TAU, r = 40 + rnd() * 100;
        e.wp.set(e.anchor.x + Math.cos(a) * r, 0, e.anchor.z + Math.sin(a) * r);
        e.stateT = 8 + rnd() * 6;
      }
      dx = e.wp.x - p.x; dz = e.wp.z - p.z; spT *= 0.6;
    }
    let l = Math.sqrt(dx * dx + dz * dz);
    if (l < 1e-3) { dx = e.fwd.x; dz = e.fwd.z; l = Math.sqrt(dx * dx + dz * dz) || 1; }
    dx /= l; dz /= l;
    // avoid steep slopes, hazards and the level edge: probe the wish direction, then ±40°, ±80°, ±125°
    let found = !world;
    if (world) {
      const L = 12 + e.speed * 1.5;
      for (let k = 0; k < PROBE.length; k++) {
        const a = PROBE[k] * e.strafeSign, c = Math.cos(a), s = Math.sin(a);
        const qx = dx * c - dz * s, qz = dx * s + dz * c;
        if (!tankBlocked(p, qx, qz, L)) { dx = qx; dz = qz; found = true; break; }
      }
      if (!found) { dx = -dx; dz = -dz; spT = 0; }                // boxed in: turn around on the spot
    }
    const tgtYaw = Math.atan2(-dx, -dz);
    const dy = wrapAngle(tgtYaw - e.yaw), mt = def.turn * dt;
    e.yaw += clamp(dy, -mt, mt);
    if (Math.abs(dy) > 1.1) spT *= 0.3;
    e.speed = damp(e.speed, spT, 1.5, dt);
    const fx = -Math.sin(e.yaw), fz = -Math.cos(e.yaw);
    if (world && tankBlocked(p, fx, fz, 3 + e.speed * 0.6)) e.speed = 0;   // never roll onto blocked ground while turning
    e.velocity.set(fx * e.speed, 0, fz * e.speed);
    // orientation: follow the ground normal
    if (world && world.groundNormalAt) {
      world.groundNormalAt(p.x, p.z, _n);
      if (_n.lengthSq() > 0.01) { _n.normalize(); e.up.lerp(_n, 1 - Math.exp(-6 * dt)).normalize(); }
    }
    e.fwd.set(fx, 0, fz).addScaledVector(e.up, -(fx * e.up.x + fz * e.up.z)).normalize();
    lookQuat(e.quaternion, e.fwd, e.up);
    // props: push out
    if (world && world.collideSphere && e.distP < 900) {
      const depth = world.collideSphere(p, e.radius * 0.8, _n);
      if (depth > 0) { p.x += _n.x * depth; p.z += _n.z * depth; }
    }
    // turret
    e.fireT -= dt;
    if (plOK && dist < gun.range + 200) {
      const c = aimHead(e, dt, spec, gun.aimTurn);
      e.losT -= dt;
      if (e.losT <= 0) { e.losT = 0.3 + rnd() * 0.15; e.los = dist < gun.range + 60 && hasLOS(e.pivot); }
      if (e.fireT <= 0 && e.los && dist < gun.range && c > 0.996) {
        e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
        _mz.set(0, 0.45, e.type === 'stalker' ? -3.4 : -4.95).applyQuaternion(e.headQ).add(e.pivot);
        _dir2.copy(e.aim);
        jitter(_dir2, gun.inacc * accMul);
        emitBolt(e, _mz, _dir2, spec, true);
      }
    } else {
      _dir.copy(e.fwd);
      rotateToward(e.aim, _dir, 0.8 * dt);
      lookQuat(e.headQ, e.aim, UP);
    }
  }

  // ---------- monsters ----------
  // fire breath: a short burst of slow, fat fire bolts that fan out from the jaw
  function breath(e, dt, dist, canFire, jawZ, fan) {
    const gun = e.def.gun, spec = specs[e.type];
    e.fireT -= dt;
    if (e.burstLeft > 0) {
      e.burstT -= dt;
      if (e.burstT <= 0) {
        e.burstT += gun.gap; e.burstLeft--;
        const kk = e.scale * (e.type === 'goldDrake' ? 2.1 : 1);
        localToWorld(e, 0, 1.0 * kk, jawZ * kk, _mz);
        _dir.subVectors(PP, _mz).normalize();
        if (_dir.dot(e.fwd) < 0.3) _dir.copy(e.fwd);
        _right.crossVectors(e.fwd, UP);
        if (_right.lengthSq() < 1e-4) _right.set(1, 0, 0);
        _right.normalize();
        _dir.addScaledVector(_right, Math.sin(e.burstLeft * 1.7) * fan);
        jitter(_dir, gun.inacc * accMul);
        emitBolt(e, _mz, _dir, spec, e.burstLeft % 3 === 0);
      }
    } else if (canFire && plOK && e.fireT <= 0 && dist < gun.range) {
      _t.subVectors(PP, e.position).normalize();
      if (_t.dot(e.fwd) > gun.cosCone) {
        e.burstLeft = gun.burst; e.burstT = 0; e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
        if (ctx.audio && ctx.audio.play && dist < 600) ctx.audio.play('missile', { pitch: 0.55, volume: 0.8 });
      }
    }
  }
  function thinkDrake(e, dt, dist) {
    thinkFighterMove(e, dt, dist);
    breath(e, dt, dist, e.state === PURSUE && dist < e.def.gun.range, -7.6, 0.06);
  }
  // fighter-style attack runs without the guns (shared by drakes)
  function thinkFighterMove(e, dt, dist) {
    const def = e.def;
    const cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (!plOK && e.state !== PATROL) { e.state = PATROL; e.aggro = false; if (!e.hasAnchor) { e.anchor.copy(e.position); e.hasAnchor = true; } }
    const inv = dist > 1e-3 ? 1 / dist : 0;
    _toN.subVectors(PP, e.position).multiplyScalar(inv);
    switch (e.state) {
      case PATROL:
        if (plOK && (e.aggro || dist < 520 || (e.hasAnchor && PP.distanceToSquared(e.anchor) < 270400))) { e.state = PURSUE; e.aggro = true; }
        else { patrolSteer(e, dt, cruise * 0.7); break; }
      // falls through
      case PURSUE: {
        if (e.leash > 0 && e.hasAnchor && PP.distanceToSquared(e.anchor) > e.leash * e.leash) { e.state = PATROL; e.aggro = false; patrolSteer(e, dt, cruise * 0.7); break; }
        const tl = clamp(dist / (e.speed + 80), 0, 2);
        _des.copy(PP).addScaledVector(PV, tl).sub(e.position);
        const l = _des.length();
        if (l > 1e-3) _des.multiplyScalar(1 / l);
        e.spT = dist > 220 ? dash : clamp(PV.dot(_toN) + 16 + (dist - 50) * 0.25, cruise * 0.75, dash);
        if (dist < 42 + e.radius) startBreak(e);
        break;
      }
      case BREAK:
        _des.copy(e.dir2); e.spT = dash;
        if (e.stateT <= 0) { e.state = EXTEND; e.stateT = 1.8 + rnd() * 1.6; }
        break;
      case EXTEND:
        _des.copy(e.dir2).addScaledVector(_toN, -0.8); e.spT = dash * 0.9;
        if (e.stateT <= 0 || (dist > e.extendDist && e.stateT < 1.2)) e.state = PURSUE;
        break;
      case EVADE:
        _des.copy(e.dir2).addScaledVector(e.fwd, 0.4); e.spT = dash;
        if (e.stateT <= 0) e.state = PURSUE;
        break;
    }
    steerAir(e, dt, null);
  }
  // Golden Drake: circles at stand-off range, sweeping breath, homing solar orbs, calls Ember Drakes to its side
  function thinkGoldDrake(e, dt, dist) {
    const def = e.def, cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (e.stateT <= 0) { e.strafeSign = -e.strafeSign; e.stateT = 6 + rnd() * 5; }
    _toN.subVectors(PP, e.position).multiplyScalar(1 / Math.max(dist, 1e-3));
    const standoff = 230;
    if (!plOK) { _des.copy(e.fwd); e.spT = cruise * 0.6; }
    else if (dist > standoff + 160) { _des.copy(PP).addScaledVector(PV, clamp(dist / 150, 0, 2)).sub(e.position).normalize(); e.spT = dash; }
    else if (dist < 90) { _des.copy(_toN).negate().addScaledVector(UP, 0.4); e.spT = dash; }
    else {
      _des.crossVectors(_toN, UP);
      if (_des.lengthSq() < 1e-3) _des.set(1, 0, 0);
      _des.normalize().multiplyScalar(e.strafeSign).addScaledVector(_toN, (dist - standoff) / standoff * 1.4);
      e.spT = cruise * 1.1;
    }
    _face.copy(PP).sub(e.position).normalize();
    steerAir(e, dt, dist < standoff + 200 ? _face : null);
    breath(e, dt, dist, true, -7.6, 0.16);
    // solar orbs
    e.orbT -= dt;
    if (e.orbT <= 0 && plOK && dist < 800) {
      e.orbT = 5.5 / fireMul * (0.85 + rnd() * 0.3);
      homingSpec.target = pl;
      for (let k = -1; k <= 1; k++) {
        localToWorld(e, k * 6, 4, -6, _mz);
        _dir.subVectors(PP, _mz).normalize();
        emitBolt(e, _mz, _dir, orbSpec, k === 0);
      }
    }
    // call the brood
    e.summonT -= dt;
    if (e.summonT <= 0 && plOK) {
      e.summonT = 24 + rnd() * 8;
      let n = 0;
      for (let i = 0; i < list.length; i++) if (list[i].type === 'drake' && list[i].parent === e) n++;
      for (let i = n; i < 3; i++) {
        _a.set((rnd() - 0.5) * 200, 40 + rnd() * 50, (rnd() - 0.5) * 200).add(e.position);
        const ch = spawn('drake', _a, _launchOpts);
        if (ch) { ch.parent = e; e.children++; }
      }
      if (n < 3 && ctx.events) ctx.events.emit('notice', { text: 'The Matriarch calls her brood', color: '#ffd24a' });
    }
  }
  // Void Leviathan: wide circles around the target, sudden lunges to bite, homing acid. Aquatic on ocean worlds.
  function thinkLeviathan(e, dt, dist) {
    const def = e.def, cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (!plOK || (!e.aggro && dist > 650)) { patrolSteer(e, dt, cruise * 0.7); steerAir(e, dt, null); return; }   // roams until you come close
    e.aggro = true;
    _toN.subVectors(PP, e.position).multiplyScalar(1 / Math.max(dist, 1e-3));
    if (e.state === PURSUE) {                              // lunge
      _des.copy(PP).addScaledVector(PV, clamp(dist / dash, 0, 1.2)).sub(e.position).normalize();
      e.spT = dash;
      if (e.stateT <= 0 || dist < e.radius + 6) { e.state = EXTEND; e.stateT = 4 + rnd() * 3; e.strafeSign = rnd() < 0.5 ? -1 : 1; }
    } else {                                               // circle at ~260 with a slow weave
      e.weave += dt * 1.4;
      _des.crossVectors(_toN, UP);
      if (_des.lengthSq() < 1e-3) _des.set(1, 0, 0);
      _des.normalize().multiplyScalar(e.strafeSign).addScaledVector(_toN, (dist - 260) / 160);
      _des.y += Math.sin(e.weave) * 0.5;
      e.spT = cruise;
      if (e.stateT <= 0 && dist < 520) { e.state = PURSUE; e.stateT = 2.4; }
      // acid
      e.fireT -= dt;
      if (e.fireT <= 0 && dist < def.gun.range) {
        e.fireT = def.gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
        acidSpec.target = pl;
        const n = 1 + (dCur > 1.5 ? 1 : 0) + (e.boss ? 2 : 0);
        for (let k = 0; k < n; k++) {
          localToWorld(e, (k - (n - 1) / 2) * 2, 0, -8 * e.scale, _mz);
          _dir.subVectors(PP, _mz).normalize();
          jitter(_dir, 0.08);
          emitBolt(e, _mz, _dir, acidSpec, k === 0);
        }
      }
    }
    steerAir(e, dt, null);
  }
  // body: each segment hangs a fixed gap behind the one before it (a chain), oriented along the chain
  function updateSegments(e) {
    const sg = e.segs;
    if (!sg) return;
    let prev = e.position;
    const gap = LEV_GAP * e.scale;
    for (let i = 0; i < sg.length; i++) {
      const s = sg[i];
      _t.subVectors(s.pos, prev);
      let l = _t.length();
      if (l < 1e-4) { _t.copy(e.fwd).negate(); l = 1; }
      const g = gap * (0.75 + 0.25 * s.k);
      s.pos.copy(prev).addScaledVector(_t, g / l);
      _dir.copy(_t).multiplyScalar(-1 / l);
      lookQuat(s.q, _dir, UP);
      prev = s.pos;
    }
  }
  // Hive Swarmer: weaving dive, bite, dart away (survives the bite, unlike a drone)
  function thinkSwarmer(e, dt, dist) {
    const def = e.def, cruise = def.cruise * spdMul, dash = def.dash * spdMul;
    e.stateT -= dt;
    if (e.state === PATROL) {
      if (plOK && (e.aggro || dist < 380)) { e.state = PURSUE; e.aggro = true; }
      else { patrolSteer(e, dt, cruise * 0.6); steerAir(e, dt, null); return; }
    }
    if (e.state === BREAK) {
      _des.copy(e.dir2); e.spT = dash;
      if (e.stateT <= 0) e.state = PURSUE;
    } else if (!plOK) { _des.copy(e.fwd); e.spT = cruise * 0.6; }
    else {
      const tl = clamp(dist / (e.speed + 40), 0, 1.2) * 0.7;
      _des.copy(PP).addScaledVector(PV, tl).sub(e.position);
      const l = _des.length();
      if (l > 1e-3) _des.multiplyScalar(1 / l);
      const w = clamp((dist - 25) / 160, 0, 1) * 0.6;
      if (w > 0) {
        e.weave += dt * 4.5;
        _right.crossVectors(e.fwd, UP);
        if (_right.lengthSq() < 1e-4) _right.set(1, 0, 0);
        _right.normalize();
        _des.addScaledVector(_right, Math.sin(e.weave) * w);
        _des.y += Math.cos(e.weave * 0.8) * w * 0.7;
      }
      e.spT = dist < 140 ? dash : cruise;
    }
    steerAir(e, dt, null);
  }
  // Stalker: prowls, closes in, spits acid at range, pounces from close up
  function thinkStalker(e, dt, dist) {
    const def = e.def, gun = def.gun, p = e.position;
    if (e.air) { _t.copy(e.velocity); _t.y = 0; if (_t.lengthSq() > 1) { e.fwd.copy(_t).normalize(); e.yaw = Math.atan2(-e.fwd.x, -e.fwd.z); lookQuat(e.quaternion, e.fwd, UP); } return; }
    e.leapT -= dt;
    const pdx = PP.x - p.x, pdz = PP.z - p.z, d2 = Math.sqrt(pdx * pdx + pdz * pdz);
    if (plOK && surface && d2 < 140 && d2 > 20 && e.leapT <= 0 && plAlt < 40) {     // pounce: a ballistic arc onto where you will be
      e.leapT = 3.5 + rnd() * 2;
      const T = clamp(d2 / 45, 0.6, 1.4);
      const tx = PP.x + PV.x * T - p.x, tz = PP.z + PV.z * T - p.z, ty = PP.y - p.y;
      e.velocity.set(tx / T, 17 * T + ty / T, tz / T);          // gravity in integrate() is 34 u/s²
      e.air = true; e.aggro = true;
      if (ctx.audio && ctx.audio.play && dist < 500) ctx.audio.play('jump', { pitch: 0.6 });
      return;
    }
    thinkTank(e, dt, dist);                       // terrain-aware movement + acid "turret" (aimHead / LOS)
  }
  // Choir Sentinel: hovers around its anchor, spins, prism bursts with line of sight, blinks away when hurt
  function thinkSentinel(e, dt, dist) {
    const def = e.def, gun = def.gun;
    e.spin += dt * 0.8;
    e.bob += dt * 1.3;
    if (e.blinkT > 0) e.blinkT -= dt;
    _des.set(e.anchor.x - e.position.x + Math.cos(e.bob * 0.5) * 18, e.anchor.y - e.position.y + Math.sin(e.bob) * 6, e.anchor.z - e.position.z + Math.sin(e.bob * 0.5) * 18);
    if (plOK && dist > 260 && dist < 900) _des.addScaledVector(_toN.subVectors(PP, e.position).normalize(), 12);
    e.spT = def.cruise * spdMul;
    e.velocity.lerp(_des.clampLength(0, e.spT), 1 - Math.exp(-2 * dt));
    _face.subVectors(PP, e.position);
    if (_face.lengthSq() > 1) { e.fwd.copy(_face).normalize(); }
    lookQuat(e.quaternion, e.fwd, UP);
    if (!plOK) return;
    e.losT -= dt;
    if (e.losT <= 0) { e.losT = 0.3 + rnd() * 0.15; e.los = dist < gun.range + 60 && hasLOS(e.position); }
    e.fireT -= dt;
    if (e.burstLeft > 0) {
      e.burstT -= dt;
      if (e.burstT <= 0) {
        e.burstT += gun.gap; e.burstLeft--;
        _mz.copy(e.position).addScaledVector(e.fwd, 2.4 * e.scale);
        if (!fireAt(e, _mz, specs.sentinel, gun.inacc, null, 0)) e.burstLeft = 0;
      }
    } else if (e.fireT <= 0 && e.los && dist < gun.range) {
      e.burstLeft = gun.burst; e.burstT = 0; e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
    }
  }
  function blink(e) {
    const fx = ctx.fx;
    if (fx && fx.sparks) fx.sparks(e.position, null, FX_CREATURE.sentinel, 14);
    randomUnit(_r); _r.y *= 0.4;
    e.position.addScaledVector(_r.normalize(), 45 + rnd() * 40);
    if (surface) { const g = groundAt(e.position.x, e.position.z); if (e.position.y < g + e.minAlt + 4) e.position.y = g + e.minAlt + 4; }
    if (fx && fx.sparks) fx.sparks(e.position, null, FX_CREATURE.sentinel, 14);
    e.blinkT = 3 + rnd() * 2;
  }

  function think(e, dt, dist) {
    switch (e.type) {
      case 'drone': thinkDrone(e, dt, dist); break;
      case 'fighter': thinkFighter(e, dt, dist); break;
      case 'drake': thinkDrake(e, dt, dist); break;
      case 'goldDrake': thinkGoldDrake(e, dt, dist); break;
      case 'leviathan': thinkLeviathan(e, dt, dist); break;
      case 'swarmer': thinkSwarmer(e, dt, dist); break;
      case 'stalker': thinkStalker(e, dt, dist); break;
      case 'sentinel': thinkSentinel(e, dt, dist); break;
      case 'gunship': thinkGunship(e, dt, dist); break;
      case 'carrier': thinkCarrier(e, dt, dist); break;
      case 'tank': thinkTank(e, dt, dist); break;
      case 'turret': thinkTurret(e, dt, dist); break;
      case 'generator':
        e.spin += dt * 0.6;
        e.quaternion.setFromAxisAngle(UP, e.spin);
        break;
    }
  }

  function integrate(e, dt) {
    const p = e.position, v = e.velocity;
    const sk = e.slowT > 0 ? 1 - e.slowK : 1;                  // frozen by cryo shots (campaign gear)
    if (e.air) v.y -= 34 * dt;                                 // stalker pounce arc
    p.x += v.x * dt * sk; p.y += v.y * dt * sk; p.z += v.z * dt * sk;
    if (e.def.kind === 'ground') {
      if (surface) {
        const h = heightAt(p.x, p.z);
        if (e.air) {
          if (h > -Infinity && p.y <= h + e.def.hover && v.y <= 0) { p.y = h + e.def.hover; v.set(0, 0, 0); e.air = false; e.speed = 0; }
        } else if (h > -Infinity) { e.bob += dt * 2.6; p.y = h + e.def.hover + Math.sin(e.bob) * 0.07; }
      }
    } else if (surface) {
      const g = groundAt(p.x, p.z), m = g + e.minAlt;
      if (p.y < m) { p.y = m; if (v.y < 0) v.y = 0; }
      const top = e.type === 'leviathan' ? g + 55 : (world.exitAltitude || 420) - 30;   // sea serpents stay near the waves
      if (p.y > top && top > m) { p.y = top; if (v.y > 0) v.y = 0; }
    }
    const b = world && world.bounds;
    if (b && b.radius > 0) {
      const dx = p.x - b.center.x, dy = surface ? 0 : p.y - b.center.y, dz = p.z - b.center.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > b.radius * b.radius) {
        const k = b.radius / Math.sqrt(d2);
        p.x = b.center.x + dx * k; p.z = b.center.z + dz * k;
        if (!surface) p.y = b.center.y + dy * k;
      }
    }
  }

  // ---------- body contact with the player ----------
  function contact(e) {
    const def = e.def;
    let cx = e.position.x, cy = e.position.y, cz = e.position.z, R = e.radius + plR;
    if (e.type === 'carrier') {                                   // capsule along the hull
      localToWorld(e, 0, 0, -24 * e.scale, _a); localToWorld(e, 0, 0, 22 * e.scale, _b);
      _t.subVectors(_b, _a);
      const tt = clamp(_c.subVectors(PP, _a).dot(_t) / _t.lengthSq(), 0, 1);
      cx = _a.x + _t.x * tt; cy = _a.y + _t.y * tt; cz = _a.z + _t.z * tt;
      R = 9 * e.scale + plR;
    } else if (e.type === 'drone') R += 1.5;                     // proximity fuse
    const dx = PP.x - cx, dy = PP.y - cy, dz = PP.z - cz, d2 = dx * dx + dy * dy + dz * dz;
    if (d2 >= R * R) return;
    // campaign gear: boosting into an enemy rams it (Ram Spike, Hyper Booster…) and takes the sting out of the hit
    const ram = ctx.gear && pl.boosting && !e.static ? ctx.gear.ramDamage() : 0;
    let rammed = false;
    if (ram > 0 && e.bumpT <= 0) {
      e.bumpT = 0.45; rammed = true;
      damage(e, ram * (e.boss || e.type === 'carrier' ? 0.5 : 1), e.position, 'player');
      if (ctx.fx) { if (ctx.fx.sparks) ctx.fx.sparks(e.position, null, FX_RAM, 18); if (ctx.fx.shake) ctx.fx.shake(0.25); }
      if (!e.alive) return;
    }
    if (e.type === 'drone') {
      if (!rammed && pl.damage) pl.damage(def.contact * dmgMul, e.position, e);
      kill(e, rammed, 'contact');
      return;
    }
    if (def.bite && e.bumpT <= 0 && !rammed) {                 // monsters bite (or claw) on a cooldown
      e.bumpT = e.type === 'swarmer' ? 0.9 : 1.2;
      if (pl.damage) pl.damage(def.contact * dmgMul * (e.boss ? 1.4 : 1), e.position, e);
      if (ctx.fx && ctx.fx.sparks) ctx.fx.sparks(PP, null, FX_CREATURE[e.type] || FX_SPARK, 10);
      if ((e.type === 'swarmer' || e.type === 'drake') && e.alive) startBreak(e);
    }
    const d = Math.sqrt(d2);
    if (d > 1e-4) _n.set(dx / d, dy / d, dz / d); else _n.set(0, 1, 0);
    const overlap = R - d;
    const pv = pl.velocity || V_ZERO;
    const vr = (pv.x - e.velocity.x) * _n.x + (pv.y - e.velocity.y) * _n.y + (pv.z - e.velocity.z) * _n.z;   // < 0: closing
    const solid = e.static || e.type === 'carrier' || e.type === 'goldDrake' || e.type === 'leviathan';
    if (solid) PP.addScaledVector(_n, overlap);
    else { e.position.addScaledVector(_n, -overlap * 0.75); PP.addScaledVector(_n, overlap * 0.25); }
    if (vr < 0) {
      if (pl.velocity) pl.velocity.addScaledVector(_n, -vr * (solid ? 1.4 : 0.7));
      if (!solid) e.velocity.addScaledVector(_n, vr * 0.8);
    }
    if (!def.bite && !rammed && e.bumpT <= 0 && -vr > 18) {
      e.bumpT = 0.6;
      _c.set(cx, cy, cz).addScaledVector(_n, R - plR);
      if (ctx.fx && ctx.fx.sparks) ctx.fx.sparks(_c, _n, FX_SPARK, 12);
      if (ctx.audio && ctx.audio.play) ctx.audio.play('hit');
      if (pl.damage) pl.damage(Math.min(30, -vr * 0.2), _c, e);
      if (!solid && e.alive) damage(e, -vr * 0.25, _c, 'contact');
    }
    if (e.alive && e.type === 'fighter' && e.state === PURSUE) startBreak(e);
  }

  // ---------- damage / death ----------
  function damage(e, amount, point, source) {
    if (!e || !e.alive || !(amount > 0)) return;
    e.hp -= amount;
    const dot = source === 'dot';                       // burning / auras: a softer flash, no evasive reaction
    e.flash = dot ? Math.max(e.flash, 0.3) : 1;
    if (e.hp <= 0) { kill(e, true, source === 'contact' ? 'contact' : null); return; }
    writeFlash(e);
    e.aggro = true;
    if (e.target && source === 'player' && Math.random() < 0.35) e.target = null;   // shot by you: it may turn on you
    if (dot) return;
    if (e.type === 'fighter' && e.state !== EVADE && e.state !== BREAK && rnd() < 0.5) startEvade(e, point);
    if (e.type === 'turret' || e.type === 'tank' || e.type === 'stalker') e.losT = 0;
    if (e.type === 'sentinel' && e.blinkT <= 0 && e.hp < e.maxHp * 0.85 && rnd() < 0.35) blink(e);
  }
  function kill(e, scored, cause) {
    if (!e || !e.alive) return;
    e.alive = false; e.hp = 0; e.cause = cause || null;
    const idx = list.indexOf(e);
    if (idx >= 0) swapRemove(list, idx);
    if (e.segs && ctx.fx && ctx.fx.explosion) {      // the whole serpent goes up, head to tail
      for (let i = 1; i < e.segs.length; i += 3) ctx.fx.explosion(e.segs[i].pos, 2.2 * e.scale * e.segs[i].k, FX_CREATURE.leviathan);
    }
    releaseVisuals(e);
    commit();
    if (e.parent) { e.parent.children--; e.parent = null; }
    if (e.type === 'carrier') for (let i = 0; i < list.length; i++) if (list[i].parent === e) list[i].parent = null;
    const def = e.def, fx = ctx.fx, pos = e.position;
    const d = pos.distanceTo(PP);
    if (fx) {
      const col = e.type === 'generator' ? FX_MAGENTA : FX_CREATURE[e.type];
      if (fx.explosion) fx.explosion(pos, def.fx * e.scale, col);
      if (fx.debris) fx.debris(pos, def.debris, def.creature ? col : FX_DEBRIS);
      if (def.big && fx.shockwave) fx.shockwave(pos, def.fx * e.scale, col);
      if (e.type === 'carrier' && fx.explosion) {
        for (let k = -2; k <= 2; k++) { if (k !== 0) fx.explosion(localToWorld(e, (k & 1 ? 5 : -5) * e.scale, 2, k * 11 * e.scale, _c), 3.2 * e.scale); }
      }
      if (fx.shake && d < 400) fx.shake(Math.min(1, def.fx * 0.18 * (1 - d / 400)));
    }
    if (ctx.audio && ctx.audio.play && d < 1400) ctx.audio.play(def.big ? 'explosionL' : 'explosionS');
    const sc = scored ? e.score : 0, cr = scored ? e.credits : 0;
    if (ctx.events) ctx.events.emit('enemyKilled', { enemy: e, type: e.type, position: pos, score: sc, credits: cr, isObjective: e.isObjective, cause: e.cause });
    const pk = ctx.pickups;
    if (scored && pk && pk.drop) {
      if (e.type === 'carrier') {
        for (let k = 0; k < 3; k++) pk.drop(localToWorld(e, (k - 1) * 8, 4, (k - 1) * 14, new THREE.Vector3()));
      } else if (rnd() < def.drop) pk.drop(pos.clone());
    }
  }

  // ---------- queries ----------
  function nearestInCone(origin, dir, cosAngle, maxDist) {
    let best = null, bestD = Infinity, gen = null, genD = Infinity;
    const ca = clamp(cosAngle, -1, 1);
    const tanA = ca > 1e-4 ? Math.sqrt(1 - ca * ca) / ca : 1e4;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if (!e.alive || (e.calm && !e.aggro)) continue;          // calm wildlife: never auto-aimed, locked or auto-fired at
      const dx = e.position.x - origin.x, dy = e.position.y - origin.y, dz = e.position.z - origin.z;
      const d2 = dx * dx + dy * dy + dz * dz, lim = maxDist + e.radius;
      if (d2 > lim * lim) continue;
      const along = dx * dir.x + dy * dir.y + dz * dir.z;
      if (along <= 0) continue;
      const perp2 = Math.max(0, d2 - along * along), allowed = along * tanA + e.radius;
      if (perp2 > allowed * allowed) continue;
      const d = Math.sqrt(d2);
      if (e.type === 'generator') { if (d < genD) { genD = d; gen = e; } }
      else if (d < bestD) { bestD = d; best = e; }
    }
    return best || gen;
  }

  // ---------- main update ----------
  function update(dt, c) {
    const cx = c || ctx;
    world = cx.world || null;
    surface = !!(world && world.kind === 'surface');
    applyDifficulty(cx.difficulty);
    frame++;
    if (sfxT > 0) sfxT -= dt;
    pl = cx.player || null;
    PP = pl && pl.position ? pl.position : V_ORIGIN;
    PV = pl && pl.velocity ? pl.velocity : V_ZERO;
    plR = pl && pl.radius ? pl.radius : 2.6;
    plOK = !!pl && pl.alive !== false && cx.phase !== 'transition' && !pl.parked;   // docked / landed / on foot: left alone
    if (surface && plOK) { const g = groundAt(PP.x, PP.z); plAlt = g > -Infinity ? PP.y - g : 50; }
    const fx = cx.fx;
    for (let i = list.length - 1; i >= 0; i--) {
      if (i >= list.length) continue;
      const e = list[i];
      let dx = e.position.x - PP.x, dy = e.position.y - PP.y, dz = e.position.z - PP.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      e.distP = dist;
      // AI throttling: full rate near the player, every 2nd..4th step further out
      const k = dist < 450 ? 1 : dist < 900 ? 2 : dist < 1600 ? 3 : 4;
      e.aiAcc += dt;
      if (e.netT > 0) {                       // caught in a NET / stunned by an EMP: no steering, no firing, drifting to a stop
        e.netT -= dt; e.aiAcc = 0;
        e.velocity.multiplyScalar(Math.exp(-3.5 * dt));
        if (e.netT <= 0) e.netT = 0;
      } else if (k === 1 || (frame + e.id) % k === 0) {
        const adt = Math.min(e.aiAcc, 0.1);
        e.aiAcc = 0;
        const seen = plOK;
        if (e.calm && !e.aggro) plOK = false;          // calm wildlife: roams as if nobody were here
        const tg = e.target;
        if (tg && tg.alive && tg.position) {           // Open Reach: pirates attacking a convoy ship see it as "the player"
          const sPP = PP, sPV = PV, sPl = pl, sR = plR;
          PP = tg.position; PV = tg.velocity || V_ZERO; pl = tg; plR = tg.radius || 6; plOK = true;
          think(e, adt, e.position.distanceTo(tg.position));
          PP = sPP; PV = sPV; pl = sPl; plR = sR;
        } else {
          if (tg) e.target = null;
          think(e, adt, dist);
        }
        plOK = seen;
        if (!e.alive) continue;
      }
      if (!e.static) {
        if (e.dashT > 0) { e.dashT -= dt; e.position.addScaledVector(e.fwd, e.dashV * dt); }   // interceptor dash
        integrate(e, dt);
        if (e.nearObs && world && world.collideSphere && e.def.kind === 'air') pushOut(e);
        if (e.segs) updateSegments(e);
      }
      if (plOK && !e.target && !(e.calm && !e.aggro) && dist < e.radius + plR + 45) { contact(e); if (!e.alive) continue; }
      if (e.bumpT > 0) e.bumpT -= dt;
      if (e.flash > 0) { e.flash = Math.max(0, e.flash - dt * 7); writeFlash(e); }
      if (e.hp < e.maxHp * 0.35) {
        e.smokeT -= dt;
        if (e.smokeT <= 0) { e.smokeT = 0.25 + rnd() * 0.2; if (dist < 900 && fx && fx.smoke) fx.smoke(e.position, e.def.fx * 0.7); }
      }
      writeVisual(e);
    }
    commit();
  }

  function clear() {
    for (let i = 0; i < list.length; i++) { list[i].alive = false; list[i].slot = -1; list[i].slot2 = -1; }
    list.length = 0;
    for (let i = 0; i < pools.length; i++) pools[i].clear();
    commit();
    if (ctx.rng) rnd = mulberry32((ctx.rng() * 4294967296) >>> 0);
  }

  function count(type, tag) {
    let n = 0;
    for (let i = 0; i < list.length; i++) {
      const e = list[i];
      if ((type == null || e.type === type) && (tag == null || e.tag === tag)) n++;
    }
    return n;
  }

  const api = {
    list, group, types: DEF,
    spawn, damage, update, nearestInCone, clear,
    kill(e) { kill(e, true, null); },
    count,                       // count(type?, tag?) — extra helper (director)
    shots: 0,                    // total bolts fired (debug / tests)
    drawCalls: pools.length
  };
  return api;
}
