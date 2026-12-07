// Frontier — enemies: types, models, AI, firing, deaths.                                   [Enemies]
// Contract: docs/ARCHITECTURE.md §8.  All models face −Z, origin = centre of the collision sphere.
// Rendering: one shared node material (vertex-colour albedo + per-vertex HDR 'glow' emissive + instance-colour hit flash)
// and one InstancedPool per mesh kind → 10 draw calls in total (drone, fighter, gunship, tank hull, tank turret,
// turret base, turret head (also the carrier's hardpoints), generator, generator shield, carrier).
import * as THREE from 'three/webgpu';
import { attribute, instanceColor, vec3, float, time, normalView, positionViewDirection, positionLocal, abs, dot, sin } from 'three/tsl';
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
const FX_MAGENTA = new THREE.Color(1.0, 0.31, 0.85);
const FX_DEBRIS = new THREE.Color(0.32, 0.27, 0.24);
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
  }
};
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
    missileSpec.damage = 14 * dmgMul;
    missileSpec.maxSpeed = Math.min(220, 175 + 8 * d);
  }

  // ---------- rendering ----------
  const group = new THREE.Group();
  group.name = 'enemies';
  if (ctx.scene) ctx.scene.add(group);
  const hullMat = makeHullMaterial(), shieldMat = makeShieldMaterial();
  const mk = (geo, mat, cap, name) => new InstancedPool(geo, mat, cap, { colors: true, parent: group, name });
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
  const pools = [P.drone, P.fighter, P.gunship, P.tank, P.tankTurret, P.turret, P.turretHead, P.generator, P.shield, P.carrier];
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
      hps: null, launchT: 6, children: 0, launchSide: 1, parent: null, cause: null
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
    if (type === 'fighter' && e.hasAnchor && !e.aggro) e.state = PATROL;
    if (type === 'tank') { e.yaw = Math.atan2(-e.fwd.x, -e.fwd.z); e.stateT = 0; }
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
      case 'carrier': {
        P.carrier.setTransform(e.slot, e.position, e.quaternion, 1);
        const hps = e.hps;
        for (let i = 0; i < hps.length; i++) {
          const h = hps[i];
          h.pivot.copy(h.local).applyQuaternion(e.quaternion).add(e.position);
          h.up.set(0, h.upSign, 0).applyQuaternion(e.quaternion);
          lookQuat(h.q, h.aim, h.up);
          P.turretHead.setTransform(h.slot, h.pivot, h.q, CARRIER_HEAD_SCALE);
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
  }
  function releaseVisuals(e) {
    if (e.slot >= 0) { P[e.type].free(e.slot); e.slot = -1; }
    if (e.slot2 >= 0) { SECOND[e.type].free(e.slot2); e.slot2 = -1; }
    if (e.hps) { for (let i = 0; i < e.hps.length; i++) P.turretHead.free(e.hps[i].slot); e.hps.length = 0; }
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
    const def = e.def, gun = def.gun, p = e.position;
    e.stateT -= dt;
    let dx, dz, spT = def.cruise * spdMul;
    const pdx = PP.x - p.x, pdz = PP.z - p.z, d2 = Math.sqrt(pdx * pdx + pdz * pdz);
    if (plOK && surface && (d2 < 560 || e.aggro) && d2 < 1100) {
      e.aggro = true;
      if (d2 > 240) { dx = pdx; dz = pdz; }
      else if (d2 < 110) { dx = -pdx; dz = -pdz; }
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
      const c = aimHead(e, dt, specs.tank, gun.aimTurn);
      e.losT -= dt;
      if (e.losT <= 0) { e.losT = 0.3 + rnd() * 0.15; e.los = dist < gun.range + 60 && hasLOS(e.pivot); }
      if (e.fireT <= 0 && e.los && dist < gun.range && c > 0.996) {
        e.fireT = gun.cooldown / fireMul * (0.8 + rnd() * 0.4);
        _mz.set(0, 0.45, -4.95).applyQuaternion(e.headQ).add(e.pivot);
        _dir2.copy(e.aim);
        jitter(_dir2, gun.inacc * accMul);
        emitBolt(e, _mz, _dir2, specs.tank, true);
      }
    } else {
      _dir.copy(e.fwd);
      rotateToward(e.aim, _dir, 0.8 * dt);
      lookQuat(e.headQ, e.aim, UP);
    }
  }

  function think(e, dt, dist) {
    switch (e.type) {
      case 'drone': thinkDrone(e, dt, dist); break;
      case 'fighter': thinkFighter(e, dt, dist); break;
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
    p.x += v.x * dt; p.y += v.y * dt; p.z += v.z * dt;
    if (e.def.kind === 'ground') {
      if (surface) {
        const h = heightAt(p.x, p.z);
        if (h > -Infinity) { e.bob += dt * 2.6; p.y = h + e.def.hover + Math.sin(e.bob) * 0.07; }
      }
    } else if (surface) {
      const g = groundAt(p.x, p.z), m = g + e.minAlt;
      if (p.y < m) { p.y = m; if (v.y < 0) v.y = 0; }
      const top = (world.exitAltitude || 420) - 30;            // never follow the player out to orbit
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
      localToWorld(e, 0, 0, -24, _a); localToWorld(e, 0, 0, 22, _b);
      _t.subVectors(_b, _a);
      const tt = clamp(_c.subVectors(PP, _a).dot(_t) / _t.lengthSq(), 0, 1);
      cx = _a.x + _t.x * tt; cy = _a.y + _t.y * tt; cz = _a.z + _t.z * tt;
      R = 9 + plR;
    } else if (e.type === 'drone') R += 1.5;                     // proximity fuse
    const dx = PP.x - cx, dy = PP.y - cy, dz = PP.z - cz, d2 = dx * dx + dy * dy + dz * dz;
    if (d2 >= R * R) return;
    if (e.type === 'drone') {
      if (pl.damage) pl.damage(def.contact * dmgMul, e.position, e);
      kill(e, false, 'contact');
      return;
    }
    const d = Math.sqrt(d2);
    if (d > 1e-4) _n.set(dx / d, dy / d, dz / d); else _n.set(0, 1, 0);
    const overlap = R - d;
    const pv = pl.velocity || V_ZERO;
    const vr = (pv.x - e.velocity.x) * _n.x + (pv.y - e.velocity.y) * _n.y + (pv.z - e.velocity.z) * _n.z;   // < 0: closing
    const solid = e.static || e.type === 'carrier';
    if (solid) PP.addScaledVector(_n, overlap);
    else { e.position.addScaledVector(_n, -overlap * 0.75); PP.addScaledVector(_n, overlap * 0.25); }
    if (vr < 0) {
      if (pl.velocity) pl.velocity.addScaledVector(_n, -vr * (solid ? 1.4 : 0.7));
      if (!solid) e.velocity.addScaledVector(_n, vr * 0.8);
    }
    if (e.bumpT <= 0 && -vr > 18) {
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
    e.flash = 1;
    if (e.hp <= 0) { kill(e, true, source === 'contact' ? 'contact' : null); return; }
    writeFlash(e);
    e.aggro = true;
    if (e.type === 'fighter' && e.state !== EVADE && e.state !== BREAK && rnd() < 0.5) startEvade(e, point);
    if (e.type === 'turret' || e.type === 'tank') e.losT = 0;
  }
  function kill(e, scored, cause) {
    if (!e || !e.alive) return;
    e.alive = false; e.hp = 0; e.cause = cause || null;
    const idx = list.indexOf(e);
    if (idx >= 0) swapRemove(list, idx);
    releaseVisuals(e);
    commit();
    if (e.parent) { e.parent.children--; e.parent = null; }
    if (e.type === 'carrier') for (let i = 0; i < list.length; i++) if (list[i].parent === e) list[i].parent = null;
    const def = e.def, fx = ctx.fx, pos = e.position;
    const d = pos.distanceTo(PP);
    if (fx) {
      const col = e.type === 'generator' ? FX_MAGENTA : undefined;
      if (fx.explosion) fx.explosion(pos, def.fx, col);
      if (fx.debris) fx.debris(pos, def.debris, FX_DEBRIS);
      if (def.big && fx.shockwave) fx.shockwave(pos, def.fx, col);
      if (e.type === 'carrier' && fx.explosion) {
        for (let k = -2; k <= 2; k++) { if (k !== 0) fx.explosion(localToWorld(e, (k & 1 ? 5 : -5), 2, k * 11, _c), 3.2); }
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
      if (!e.alive) continue;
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
    plOK = !!pl && pl.alive !== false && cx.phase !== 'transition';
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
        think(e, adt, dist);
        if (!e.alive) continue;
      }
      if (!e.static) {
        integrate(e, dt);
        if (e.nearObs && world && world.collideSphere && e.def.kind === 'air') pushOut(e);
      }
      if (plOK && dist < e.radius + plR + 45) { contact(e); if (!e.alive) continue; }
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
