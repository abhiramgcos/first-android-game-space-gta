// Frontier player ship: model, flight (space 6DOF-lite / planet hover-jet), collisions, hazards,
// blaster + missiles with aim assist / auto-fire / lock-on, damage, pickups and upgrades.
// Contract: docs/ARCHITECTURE.md §8 (Player).
// - position / quaternion ARE object.position / object.quaternion (the physics pose, no visual bank).
// - The model sits on a child group that banks / leans; object.userData.bank is its roll (read by the cockpit camera).
// - lockTarget is the enemy being acquired or held; lockProgress 0..1; `locked` is true once it reaches 1.
// - Internal damage (collisions, hazards) goes through api.damage so wrappers installed by main (god mode) apply.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, damp, smoothstep, wrapAngle, leadTarget } from '../core/util.js';
import { UPGRADE_BY_ID, upgradeOffers } from '../game/upgrades.js';
import { ENVIRONMENTS } from '../world/environments.js';

const DEG = Math.PI / 180;
const BASE = {
  cruise: 70, boostSpeed: 150, brakeSpeed: 25, turnRate: 1.8, boostDrain: 0.24,
  fireRate: 7, damage: 10, boltSpeed: 450, boltLife: 1.7,
  maxHull: 100, maxShield: 100, shieldRegen: 14, shieldRegenDelay: 3,
  maxMissiles: 6, missileDamage: 60, magnetRadius: 30
};
const ENERGY_REGEN = 0.13, ENERGY_REGEN_DELAY = 0.6, BOOST_RELOCK = 0.3;
const SPACE_GRIP = 6;                        // velocity → forward easing (lower = more drift)
const ROLL_LEVEL = 2.4, ROLL_MAX = 1.9;      // roll auto-level toward world up
const HOVER_HEIGHT = 4, HOVER_HEIGHT_HARM = 1.7, HOVER_PITCH_MAX = 0.7;
const HOVER_K_UP = 40, HOVER_K_DOWN = 10, HOVER_C = 9, CLIMB_GAIN = 3, VERT_DRAG = 0.1, HOVER_GRIP = 3.2;
const GRAV_SCALE = 2;                        // game-feel multiplier on world gravity (snappier jump arcs)
const JUMP_SPEED = 24, JUMP_COOLDOWN = 1.1, PAD_BASE = 75;
const IMPACT_SPEED = 27, BOUNCE = 0.45;      // "about 25": brake-speed (25) touches never hurt
const IFRAME_SHIELD = 0.05, IFRAME_HULL = 0.2, SPAWN_PROTECT = 1.0, HAZARD_TICK = 0.4;
const AIM_RANGE = 900, AUTO_RANGE = 700, LOCK_RANGE = 900, LOCK_KEEP_RANGE = 1050, LOCK_TIME = 0.6;
const COS_AIM = Math.cos(4 * DEG), COS_AUTO = Math.cos(6 * DEG), COS_LOCK = Math.cos(18 * DEG), COS_KEEP = Math.cos(25 * DEG);
const COS_LEAD_OK = Math.cos(9 * DEG);
const CONVERGE = 320, SPREAD_ANGLE = 5 * DEG, MISSILE_COOLDOWN = 0.3;

// gun muzzles / missile pylons in model space (match buildShip)
const GUN_L = new THREE.Vector3(-2.0, -0.08, -1.95), GUN_R = new THREE.Vector3(2.0, -0.08, -1.95);
const GUN_NOSE = new THREE.Vector3(0, -0.42, -3.05);
const PYLON_L = new THREE.Vector3(-1.3, -0.55, -0.5), PYLON_R = new THREE.Vector3(1.3, -0.55, -0.5);

const BOLT_COLOR = new THREE.Color(0.35, 2.4, 3.2), PLASMA_COLOR = new THREE.Color(1.1, 1.7, 4.4);
const CYAN = new THREE.Color(0.37, 0.89, 1.0), HULL_SPARK = new THREE.Color(3.0, 1.5, 0.5), WATER_SPRAY = new THREE.Color(1.6, 2.2, 2.6);
const DEATH_COLOR = new THREE.Color(2.4, 2.6, 3.2), DEBRIS_COLOR = new THREE.Color(0.6, 0.65, 0.75);

// ================= model =================
function prep(geo, r, g, b) {
  const out = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(out.attributes)) if (k !== 'position' && k !== 'normal') out.deleteAttribute(k);
  if (!out.attributes.normal) out.computeVertexNormals();
  const n = out.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}
function fadeZ(geo, z0, z1, pow) {
  const p = geo.attributes.position, c = geo.attributes.color;
  for (let i = 0; i < p.count; i++) {
    const k = Math.pow(1 - clamp((p.getZ(i) - z0) / (z1 - z0), 0, 1), pow);
    c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k);
  }
  return geo;
}
const T = (g, x, y, z) => { g.translate(x, y, z); return g; };
const along = g => { g.rotateX(Math.PI / 2); return g; };          // Y-axis primitive → lies along Z
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
function shape(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) s.lineTo(pts[i], pts[i + 1]);
  s.closePath();
  return s;
}
// thin box stretched between two points (accent strips)
function strip(ax, ay, az, bx, by, bz, w, h) {
  const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz), d = new THREE.Vector3().subVectors(b, a);
  const g = box(w, h, d.length());
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.normalize()));
  return T(g, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
}

// Stylised fighter, ~6.6 long, faces −Z. 6 draw calls: hull, canopy, glow accents, nav lights, 2 engine flames.
function buildShip() {
  const hull = [], glow = [], nav = [];
  const H = (g, c) => hull.push(prep(g, c[0], c[1], c[2]));
  const G = (g, c) => glow.push(prep(g, c[0], c[1], c[2]));
  const WHITE = [0.8, 0.82, 0.88], LIGHT = [0.6, 0.63, 0.7], DARK = [0.2, 0.22, 0.26], GUNM = [0.14, 0.15, 0.18];
  const PAINT = [0.12, 0.52, 0.7], ORANGE = [0.95, 0.42, 0.12], MISSILE = [0.85, 0.86, 0.9];
  const ACCENT = [0.35, 2.0, 2.8], ACCENT2 = [0.3, 1.5, 2.1], TIP = [1.2, 2.6, 3.2];

  // fuselage: lathe around Y, turned so the nose points −Z, flattened vertically
  const prof = [[0, -2.95], [0.42, -2.9], [0.6, -2.55], [0.74, -1.6], [0.78, -0.5], [0.72, 0.6], [0.6, 1.5], [0.44, 2.3], [0.26, 2.85], [0.08, 3.2], [0, 3.28]];
  const fus = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 10);
  fus.rotateX(-Math.PI / 2); fus.scale(1, 0.72, 1);
  H(fus, WHITE);
  H(T(box(0.34, 0.26, 2.3), 0, 0.5, 1.15), LIGHT);                      // dorsal spine
  H(T(box(0.5, 0.16, 0.8), 0, -0.4, -1.1), DARK);                       // chin sensor
  H(T(along(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 6)), 0, -0.42, -2.6), GUNM);   // chin gun
  H(T(box(0.05, 0.4, 0.05), 0, 0.82, 1.7), DARK);                       // antenna

  for (const s of [-1, 1]) {
    // swept wing (shape in x/z, extruded down)
    const w = new THREE.ExtrudeGeometry(shape([s * 0.55, -0.5, s * 3.75, 1.25, s * 3.95, 1.95, s * 0.55, 2.35]),
      { depth: 0.12, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.05, bevelSegments: 1 });
    w.rotateX(Math.PI / 2); w.translate(0, -0.06, 0);
    H(w, LIGHT);
    H(T(box(0.9, 0.04, 0.42), s * 3.2, 0.0, 1.62), PAINT);              // painted wingtip band
    G(strip(s * 0.62, 0.0, -0.53, s * 3.74, 0.0, 1.2, 0.07, 0.05), ACCENT);   // leading-edge light strip
    // engine nacelle, intake lip, nozzle, glowing nozzle ring
    H(T(along(new THREE.CylinderGeometry(0.46, 0.5, 2.7, 12)), s * 0.98, -0.1, 1.6), LIGHT);
    H(T(along(new THREE.CylinderGeometry(0.53, 0.53, 0.2, 12)), s * 0.98, -0.1, 0.22), DARK);
    H(T(along(new THREE.CylinderGeometry(0.41, 0.47, 0.42, 12)), s * 0.98, -0.1, 3.13), DARK);
    G(T(new THREE.TorusGeometry(0.42, 0.045, 5, 14), s * 0.98, -0.1, 3.35), ACCENT);
    // wing gun: pod, barrel, glowing muzzle tip
    H(T(along(new THREE.CylinderGeometry(0.17, 0.2, 1.4, 8)), s * 2.0, -0.08, 0.35), DARK);
    H(T(along(new THREE.CylinderGeometry(0.06, 0.07, 1.5, 6)), s * 2.0, -0.08, -1.05), GUNM);
    G(T(along(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 6)), s * 2.0, -0.08, -1.82), TIP);
    // canted tail fin + tip light
    const fin = new THREE.ExtrudeGeometry(shape([0, 0, 1.35, 0, 1.5, 1.15, 1.05, 1.18]), { depth: 0.08, bevelEnabled: false });
    fin.translate(0, 0, -0.04); fin.rotateY(-Math.PI / 2); fin.rotateZ(-s * 0.3); fin.translate(s * 0.98, 0.3, 1.45);
    H(fin, PAINT);
    G(T(box(0.07, 0.05, 0.42), s * 1.32, 1.42, 2.72), ACCENT);
    // canard
    const can = box(0.95, 0.05, 0.42); can.rotateY(s * 0.35); can.translate(s * 0.62, -0.02, -1.7);
    H(can, LIGHT);
    // under-wing missile on a pylon
    H(T(box(0.08, 0.22, 0.7), s * 1.3, -0.28, -0.1), DARK);
    H(T(along(new THREE.CylinderGeometry(0.11, 0.11, 1.3, 8)), s * 1.3, -0.5, -0.2), MISSILE);
    const mn = new THREE.ConeGeometry(0.11, 0.3, 8); mn.rotateX(-Math.PI / 2); mn.translate(s * 1.3, -0.5, -1.0);
    H(mn, ORANGE);
    // wingtip pod + navigation light (red left, green right)
    H(T(box(0.16, 0.12, 0.85), s * 3.88, -0.12, 1.6), DARK);
    nav.push(prep(T(new THREE.IcosahedronGeometry(0.13, 0), s * 3.9, -0.06, 1.15), s < 0 ? 3.0 : 0.3, s < 0 ? 0.25 : 3.0, s < 0 ? 0.2 : 0.55));
    // fuselage side strip + canopy rail
    G(T(box(0.04, 0.05, 2.2), s * 0.78, 0.02, 0.2), ACCENT2);
    G(T(box(0.035, 0.035, 2.0), s * 0.54, 0.36, -0.95), ACCENT2);
  }
  G(T(box(0.06, 0.035, 1.9), 0, 0.64, 1.15), ACCENT2);                  // spine light
  nav.push(prep(T(new THREE.IcosahedronGeometry(0.1, 0), 0, 0.7, 2.3), 2.6, 2.6, 2.6));   // tail strobe

  const hullMat = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.5, roughness: 0.42, flatShading: true });
  const canopyMat = new THREE.MeshStandardMaterial({ color: 0x0b2232, metalness: 0.9, roughness: 0.1, emissive: new THREE.Color(0.03, 0.2, 0.3) });
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const navMat = new THREE.MeshBasicMaterial({ vertexColors: true });
  const engineMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });

  const canopy = new THREE.SphereGeometry(0.5, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2);
  canopy.scale(1.12, 0.95, 2.5); canopy.translate(0, 0.33, -0.95);

  // engine flame: base at z = 0 (nozzle), tip at z = +1 (scaled along z with throttle)
  const outer = new THREE.ConeGeometry(0.38, 1, 12, 1, true); outer.rotateX(Math.PI / 2); outer.translate(0, 0, 0.5);
  const inner = new THREE.ConeGeometry(0.2, 0.7, 10, 1, true); inner.rotateX(Math.PI / 2); inner.translate(0, 0, 0.35);
  const disc = new THREE.CircleGeometry(0.37, 14);
  const flameGeo = mergeGeometries([fadeZ(prep(outer, 0.45, 1.8, 2.8), 0, 1, 1.3), fadeZ(prep(inner, 1.6, 2.5, 3.2), 0, 0.7, 1), prep(disc, 1.1, 2.0, 2.8)]);

  const group = new THREE.Group();
  const meshes = [
    new THREE.Mesh(mergeGeometries(hull), hullMat),
    new THREE.Mesh(canopy, canopyMat),
    new THREE.Mesh(mergeGeometries(glow), glowMat),
    new THREE.Mesh(mergeGeometries(nav), navMat)
  ];
  for (const m of meshes) group.add(m);
  const engines = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Mesh(flameGeo, engineMat);
    e.position.set(s * 0.98, -0.1, 3.35);
    e.renderOrder = 2;
    group.add(e); engines.push(e);
  }
  let tris = 0;
  group.traverse(o => { if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
  return { group, engines, hullMat, engineMat, navMat, tris };
}

// ================= player =================
export function createPlayer(ctx) {
  const ship = buildShip();
  const object = new THREE.Group(); object.name = 'player';
  const visual = new THREE.Group(); visual.name = 'player-visual';
  visual.add(ship.group);
  object.add(visual);
  object.userData.engines = ship.engines;
  object.userData.visual = visual;
  object.userData.bank = 0;
  object.userData.triangles = ship.tris;
  if (ctx.scene) ctx.scene.add(object);

  const position = object.position, quaternion = object.quaternion;
  const velocity = new THREE.Vector3();
  const stats = {}, upgrades = {};
  let gear = null;                             // campaign gear mods (entities/gear.js → setGear); null in Endless / Arena
  let C = ctx;

  // ---- private state ----
  let pitchRate = 0, yawRate = 0, rollRate = 0, hYaw = 0, hPitch = 0, fwdSpeed = 0;
  let boostLock = false, boostIdle = 0;
  let fireCd = 0, missileCd = 0, jumpCd = 0, jumpLock = 0, padCd = 0, collideCd = 0, regenWait = 0;
  let hazardAcc = 0, hazardTick = 0, hazardSfx = 0, hazardFx = 0, hazardSlow = 1, alarmCd = 0, lockSfxCd = 0, sprayCd = 0;
  let gunSide = 0, pylonSide = 0, lockTimer = 0;
  let bankVis = 0, pitchVis = 0, clock = 0, hitFlash = 0, visibleWanted = true;
  let overLiquid = false;

  // ---- scratch ----
  const _f = new THREE.Vector3(), _u = new THREE.Vector3(), _r = new THREE.Vector3(), _v = new THREE.Vector3();
  const _d = new THREE.Vector3(), _n = new THREE.Vector3(), _cn = new THREE.Vector3(), _cp = new THREE.Vector3(), _g = new THREE.Vector3();
  const _aim = new THREE.Vector3(), _mz = new THREE.Vector3(), _ax = new THREE.Vector3(), _hd = new THREE.Vector3();
  const _hp = new THREE.Vector3(), _probe = new THREE.Vector3(), _pf = new THREE.Vector3();
  const _q = new THREE.Quaternion(), _qv = new THREE.Quaternion(), _e = new THREE.Euler(), _m = new THREE.Matrix4();
  const ZERO = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), AXIS_Z = new THREE.Vector3(0, 0, 1);
  const NO_INPUT = { steerX: 0, steerY: 0, fire: false, missile: false, boost: false, brake: false, jump: false };
  const boltSpec = { speed: 450, damage: 10, life: 1.7, color: BOLT_COLOR, size: 1, homing: 0, target: null };
  const missileSpec = { speed: 120, maxSpeed: 330, accel: 280, turnRate: 3.3, damage: 60, splash: 16, life: 4.5, color: null };
  const hitRing = [];
  for (let i = 0; i < 8; i++) hitRing.push({ amount: 0, dir: new THREE.Vector3(), shieldOnly: false, source: null });
  let hitIdx = 0;

  const api = {
    object, position, velocity, quaternion,
    radius: 2.6, alive: true,
    hull: 100, maxHull: 100, shield: 100, maxShield: 100, energy: 1, missiles: 6, maxMissiles: 6,
    speed: 0, throttle01: 0, boosting: false, mode: 'space', altitude: 0,
    weaponName: 'BLASTER', lockTarget: null, lockProgress: 0, locked: false,
    aimTarget: null, aimPoint: new THREE.Vector3(),     // aim-assist target and the point the guns converge on
    stats, upgrades, lastUpgrade: null,
    bank: 0, boundaryWarning: 0, hazard: null, invuln: 0, jumpReady: 1,
    // power-up timers (s left; nets = charges). Set by entities/powers.js; netted = caught in an enemy net (slowed)
    pw: { laser: 0, aegis: 0, net: 0, nets: 0, infinity: 0, overdrive: 0, damage: 0, storm: 0, nano: 0, netted: 0 },
    forward(out) { return (out || new THREE.Vector3()).set(0, 0, -1).applyQuaternion(quaternion); },
    up(out) { return (out || new THREE.Vector3()).set(0, 1, 0).applyQuaternion(quaternion); },
    right(out) { return (out || new THREE.Vector3()).set(1, 0, 0).applyQuaternion(quaternion); },
    update, setMode, placeAt, damage, applyPickup, applyUpgrade, setVisible, reset, setGear,
    gearName: '',                              // name of the fitted cannon (campaign), shown as the weapon name
    throttleMode: false, throttle: 0.5,        // campaign: manual throttle (−0.3 reverse … 1 full), see manualThrottle()
    parked: false,                             // campaign: docked / landed with the engines off
    // Open Reach: primary weapon heat (0..100; at 100 the guns vent down to 40) and the cockpit power preset
    heatOn: false, heat: 0, venting: false, preset: 0,
    setPreset(i) { api.preset = ((i | 0) % PRESETS.length + PRESETS.length) % PRESETS.length; recomputeStats(); }
  };

  function sfx(name) { const a = C.audio; if (a && a.play) a.play(name); }

  // ================= stats & upgrades =================
  // cockpit power presets: balanced, acceleration, weapon cooling, shield recovery
  const PRESETS = [
    { id: 'BAL' },
    { id: 'ACC', cruise: 1.15, boost: 1.12, turn: 1.06, cool: 0.8 },
    { id: 'GUN', cool: 1.7, dmg: 0.92 },
    { id: 'SHD', sregen: 1.7, sdelay: -0.6, dmg: 0.92 }
  ];
  api.PRESETS = PRESETS;
  const lv = id => upgrades[id] | 0;
  const NOGEAR = {};
  function recomputeStats() {
    const engine = lv('engine'), plasma = lv('plasma'), regen = lv('regen'), mis = lv('missiles');
    const g = gear || NOGEAR, n = k => +g[k] || 0;
    stats.cruise = BASE.cruise * (1 + 0.07 * engine) * Math.max(0.5, 1 + n('cruise'));
    stats.boostSpeed = BASE.boostSpeed * (1 + 0.08 * engine) * Math.max(0.5, 1 + n('boost'));
    stats.brakeSpeed = BASE.brakeSpeed;
    stats.turnRate = BASE.turnRate * (1 + 0.06 * engine) * Math.max(0.5, 1 + n('turn'));
    stats.boostDrain = BASE.boostDrain * (1 - 0.15 * engine) * Math.max(0.1, 1 - n('drain'));
    stats.energyRegen = ENERGY_REGEN * Math.max(0.3, 1 + n('eregen'));
    stats.infBoost = n('infboost') > 0;
    stats.fireRate = BASE.fireRate * (1 + 0.2 * lv('rapid')) * Math.max(0.25, 1 + n('rof'));
    stats.plasma = plasma;
    stats.damage = BASE.damage * (1 + 0.15 * lv('power')) * (1 + 0.35 * plasma) * Math.max(0.25, 1 + n('dmg'));
    stats.boltSpeed = BASE.boltSpeed * Math.max(0.5, 1 + n('bspd'));
    stats.boltSize = 1 + 0.3 * plasma + n('bsize');
    stats.boltLife = BASE.boltLife * Math.max(0.5, 1 + n('blife'));
    stats.spread = lv('spread') + Math.round(n('spread'));
    stats.twin = Math.max(lv('twin'), Math.round(n('twin')));
    stats.homing = Math.min(1, 0.15 * lv('homing') + n('homing'));
    stats.maxHull = Math.max(30, BASE.maxHull + 25 * lv('hull') + n('hull'));
    stats.maxShield = Math.max(10, BASE.maxShield + 25 * lv('shield') + n('shield'));
    stats.shieldRegen = BASE.shieldRegen * (1 + 0.4 * regen) * Math.max(0.2, 1 + n('sregen'));
    stats.shieldRegenDelay = Math.max(0.4, BASE.shieldRegenDelay - 0.6 * regen - n('sdelay'));
    stats.maxMissiles = Math.max(1, BASE.maxMissiles + 2 * mis + Math.round(n('mis')));
    stats.missileDamage = BASE.missileDamage * (1 + 0.25 * mis) * Math.max(0.3, 1 + n('misdmg'));
    stats.missileSpeedK = Math.max(0.5, 1 + n('misspd'));
    stats.missileSplash = 16 * Math.max(0.3, 1 + n('missplash'));
    stats.magnetRadius = BASE.magnetRadius + 25 * lv('magnet') + n('magnet');
    stats.armor = Math.min(0.6, 0.1 * lv('armor') + n('armor'));
    stats.lockTime = LOCK_TIME * Math.max(0.25, 1 - n('lock') - n('mislock'));
    stats.hullRegen = n('regen');
    stats.jumpK = 1 + n('jump');
    stats.hoverK = Math.max(0.5, 1 + n('hover'));
    stats.hazardResist = clamp(n('hazard'), 0, 1);
    stats.boltColor = C && C.gear && C.gear.boltColor ? C.gear.boltColor : null;
    // heat per second of continuous fire (heavier and multi-barrel guns run hotter) and cooling per second
    stats.heatRate = 20 * Math.sqrt(Math.max(0.2, stats.damage / BASE.damage)) * (stats.twin >= 2 ? 1.35 : stats.twin === 1 ? 1.2 : 1) * (1 + 0.25 * stats.spread);
    stats.cool = 12 * Math.max(0.5, 1 + 0.5 * n('eregen'));
    const pr = PRESETS[api.preset || 0] || PRESETS[0];
    if (pr.cruise) stats.cruise *= pr.cruise;
    if (pr.boost) stats.boostSpeed *= pr.boost;
    if (pr.turn) stats.turnRate *= pr.turn;
    if (pr.dmg) stats.damage *= pr.dmg;
    if (pr.cool) stats.cool *= pr.cool;
    if (pr.sregen) stats.shieldRegen *= pr.sregen;
    if (pr.sdelay) stats.shieldRegenDelay = Math.max(0.3, stats.shieldRegenDelay + pr.sdelay);
    api.maxHull = stats.maxHull; api.maxShield = stats.maxShield; api.maxMissiles = stats.maxMissiles;
  }
  // campaign: apply the fitted gear (null = none). Hull / shield / missiles keep their fill fraction.
  function setGear(mods) {
    const fh = api.maxHull > 0 ? api.hull / api.maxHull : 1, fs = api.maxShield > 0 ? api.shield / api.maxShield : 1;
    const fm = api.maxMissiles > 0 ? api.missiles / api.maxMissiles : 1;
    gear = mods && Object.keys(mods).length ? mods : null;
    recomputeStats();
    if (api.alive) {
      api.hull = Math.max(1, Math.round(api.maxHull * fh));
      api.shield = Math.round(api.maxShield * fs);
      api.missiles = Math.round(api.maxMissiles * fm);
    }
    updateWeaponName();
  }
  function updateWeaponName() {
    if (api.gearName) { api.weaponName = api.gearName; return; }
    const t = lv('twin');
    let n = lv('plasma') > 0 ? 'PLASMA' : 'BLASTER';
    if (t >= 2) n = 'TRI ' + n; else if (t === 1) n = 'TWIN ' + n;
    if (lv('spread') > 0) n += ' + SPREAD';
    if (lv('homing') > 0) n = 'SEEKER ' + n;
    api.weaponName = n;
  }
  function applyUpgrade(id) {
    const u = UPGRADE_BY_ID[id];
    if (!u) return false;
    const cur = upgrades[id] | 0;
    if (cur >= u.maxLevel) return false;
    upgrades[id] = cur + 1;
    const oH = api.maxHull, oS = api.maxShield, oM = api.maxMissiles;
    recomputeStats();
    api.hull = Math.min(api.maxHull, api.hull + (api.maxHull - oH) + (id === 'hull' ? 25 : 0));
    api.shield = id === 'shield' ? api.maxShield : Math.min(api.maxShield, api.shield + (api.maxShield - oS));
    api.missiles = id === 'missiles' ? api.maxMissiles : Math.min(api.maxMissiles, api.missiles + (api.maxMissiles - oM));
    api.lastUpgrade = id;
    updateWeaponName();
    return true;
  }
  // Returns: repair → hull restored, shield → shield restored, missiles → missiles added, energy → 1,
  // upgrade → the installed upgrade id (or null when everything is maxed: full refit instead), credits/core → 0.
  function applyPickup(kind) {
    switch (kind) {
      case 'repair': { const a = Math.max(0, Math.min(api.maxHull - api.hull, Math.max(30, api.maxHull * 0.35))); api.hull += a; return a; }
      case 'shield': { const a = Math.max(0, api.maxShield - api.shield); api.shield = api.maxShield; regenWait = 0; return a; }
      case 'missiles': { const a = Math.max(0, Math.min(api.maxMissiles - api.missiles, 4)); api.missiles += a; return a; }
      case 'energy': api.energy = 1; boostLock = false; return 1;
      case 'upgrade': {
        const ids = upgradeOffers(C.rng, upgrades, 1);
        if (ids.length && applyUpgrade(ids[0])) return ids[0];
        api.hull = api.maxHull; api.shield = api.maxShield; api.missiles = api.maxMissiles;
        return null;
      }
      default: return 0;       // credits / core: scored by main / the director via 'pickupCollected'
    }
  }

  // ================= damage =================
  function damage(amount, fromPoint, source) {
    if (!api.alive || !(amount > 0)) return 0;
    const hazard = source === 'hazard';
    if (!hazard && api.invuln > 0) return 0;
    if (api.pw.aegis > 0) {                    // AEGIS bubble soaks everything
      if (!hazard && C.fx && C.fx.shieldHit) {
        if (fromPoint && typeof fromPoint.x === 'number') _hd.subVectors(fromPoint, position); else _hd.set(0, 0, -1).applyQuaternion(quaternion);
        _hd.normalize(); _hp.copy(position).addScaledVector(_hd, api.radius * 2.2);
        C.fx.shieldHit(_hp, _hd);
      }
      return 0;
    }
    if (C.gear) { amount = C.gear.onPlayerDamage(amount, source, fromPoint); if (!(amount > 0)) return 0; }   // dodge, blast / boost armor, thorns
    if (hazard && stats.hazardResist > 0) amount *= 1 - stats.hazardResist;
    amount *= 1 - (stats.armor || 0);
    // direction from the ship toward the attacker
    if (fromPoint && typeof fromPoint.x === 'number') _hd.set(fromPoint.x - position.x, fromPoint.y - position.y, fromPoint.z - position.z);
    else if (source && source.position) _hd.subVectors(source.position, position);
    else if (hazard) _hd.set(0, -1, 0);
    else _hd.set(0, 0, -1).applyQuaternion(quaternion);
    if (_hd.lengthSq() < 1e-8) _hd.set(0, 0, -1).applyQuaternion(quaternion);
    _hd.normalize();
    const toShield = Math.min(Math.max(0, api.shield), amount);
    api.shield -= toShield;
    const toHull = amount - toShield;
    api.hull -= toHull;
    regenWait = stats.shieldRegenDelay;
    const shieldOnly = toHull <= 1e-6;
    if (!hazard) api.invuln = shieldOnly ? IFRAME_SHIELD : IFRAME_HULL;
    const fx = C.fx;
    _hp.copy(position).addScaledVector(_hd, api.radius * 1.15);
    if (fx) {
      if (toShield > 0 && fx.shieldHit) fx.shieldHit(_hp, _hd);
      if (toHull > 0 && fx.sparks) fx.sparks(_hp, _hd, HULL_SPARK, 10);
    }
    if (toHull > 0) hitFlash = 1;
    if (!hazard || hazardSfx <= 0) { sfx(shieldOnly ? 'shieldHit' : 'hit'); if (hazard) hazardSfx = 0.8; }
    const ev = hitRing[hitIdx = (hitIdx + 1) & 7];
    ev.amount = amount; ev.dir.copy(_hd); ev.shieldOnly = shieldOnly; ev.source = source || null;
    if (C.events) C.events.emit('playerHit', ev);
    if (api.hull <= 0 && C.gear) {                 // PHOENIX relics: once per location, the ship refuses to die
      const k = C.gear.tryPhoenix();
      if (k > 0) { api.hull = Math.max(1, api.maxHull * k); api.shield = api.maxShield; api.invuln = 2; return amount; }
    }
    if (api.hull <= 0) die();
    else if (api.hull < api.maxHull * 0.25 && alarmCd <= 0) { sfx('alarm'); alarmCd = 5; }
    return amount;
  }
  function die() {
    if (!api.alive) return;
    api.alive = false; api.hull = 0; api.boosting = false;
    clearLock(); api.aimTarget = null;
    const fx = C.fx;
    if (fx) {
      if (fx.explosion) fx.explosion(position, 3.2, DEATH_COLOR);
      if (fx.debris) fx.debris(position, 26, DEBRIS_COLOR);
      if (fx.shockwave) fx.shockwave(position, 2.4, CYAN);
    }
    sfx('explosionL');
    object.visible = false;
    if (C.events) C.events.emit('playerDied', { position: position.clone() });
  }

  // ================= flight =================
  function throttle(dt, inp, slowK) {
    const s = stats, inf = api.pw.infinity > 0 || s.infBoost;
    if (api.pw.netted > 0) slowK *= 0.3;
    if (api.mode === 'hover') slowK *= s.hoverK || 1;
    if (api.throttleMode) return manualThrottle(dt, inp, slowK, inf);
    api.boosting = !!inp.boost && (inf || (!boostLock && api.energy > 0));
    if (api.boosting) {
      if (inf) { api.energy = 1; boostLock = false; }
      else {
        api.energy -= s.boostDrain * dt;
        if (api.energy <= 0) { api.energy = 0; boostLock = true; }
      }
      boostIdle = 0;
    } else {
      boostIdle += dt;
      if (boostIdle > ENERGY_REGEN_DELAY) api.energy = Math.min(1, api.energy + (s.energyRegen || ENERGY_REGEN) * dt);
      if (boostLock && api.energy >= BOOST_RELOCK) boostLock = false;
    }
    const want = (api.boosting ? s.boostSpeed * (inf ? 1.22 : 1) : inp.brake ? s.brakeSpeed : s.cruise) * slowK;
    fwdSpeed = damp(fwdSpeed, want, want > fwdSpeed ? (api.boosting ? 2.2 : 1.3) : 2.6, dt);
  }

  // Campaign flight: the ship holds the throttle you set. THRUST (boost input) raises it, SLOW (brake input) lowers it
  // to a full stop and a little reverse; holding THRUST at full throttle lights the afterburner (uses energy).
  let fullHold = 0, zeroLock = false;
  function manualThrottle(dt, inp, slowK, inf) {
    const s = stats;
    if (inp.boost) api.throttle = Math.min(1, api.throttle + dt * 0.75);
    if (inp.brake) {                         // stops at zero; press SLOW again (from a standstill) for reverse
      const was = api.throttle;
      api.throttle = Math.max(zeroLock ? 0 : -0.3, api.throttle - dt * 1.1);
      if (was > 0 && api.throttle <= 0) { api.throttle = 0; zeroLock = true; }
    } else zeroLock = false;
    if (api.parked) api.throttle = 0;
    fullHold = inp.boost && api.throttle >= 1 ? fullHold + dt : 0;
    api.boosting = fullHold > 0.35 && (inf || (!boostLock && api.energy > 0));
    if (api.boosting) {
      if (inf) { api.energy = 1; boostLock = false; }
      else { api.energy -= s.boostDrain * dt; if (api.energy <= 0) { api.energy = 0; boostLock = true; } }
      boostIdle = 0;
    } else {
      boostIdle += dt;
      if (boostIdle > ENERGY_REGEN_DELAY) api.energy = Math.min(1, api.energy + (s.energyRegen || ENERGY_REGEN) * dt);
      if (boostLock && api.energy >= BOOST_RELOCK) boostLock = false;
    }
    const want = (api.boosting ? s.boostSpeed * (inf ? 1.22 : 1) : api.throttle * s.cruise) * slowK;
    fwdSpeed = damp(fwdSpeed, want, Math.abs(want) > Math.abs(fwdSpeed) ? (api.boosting ? 2.2 : 1.1) : 1.6, dt);
    if (Math.abs(want) < 0.01 && Math.abs(fwdSpeed) < 0.4) fwdSpeed = 0;
  }

  // SPACE: stick → pitch / yaw rates in ship axes, roll auto-levels toward world up, velocity eases toward forward × speed.
  function flySpace(dt, inp) {
    const s = stats;
    throttle(dt, inp, 1);
    _f.set(0, 0, -1).applyQuaternion(quaternion);
    _u.set(0, 1, 0).applyQuaternion(quaternion);
    _r.set(1, 0, 0).applyQuaternion(quaternion);
    const tr = s.turnRate * (api.boosting ? 0.82 : inp.brake ? 1.2 : 1);
    let wantPitch = clamp(inp.steerY || 0, -1, 1) * tr;
    let wantYaw = -clamp(inp.steerX || 0, -1, 1) * tr;
    // soft boundary: warn from 90 % of the radius, steer back beyond it
    api.boundaryWarning = 0;
    const w = C.world;
    if (w && w.bounds && w.bounds.radius > 0) {
      const ctr = w.bounds.center || ZERO, R = w.bounds.radius;
      _d.subVectors(ctr, position);
      const dist = _d.length();
      api.boundaryWarning = smoothstep(R * 0.9, R, dist);
      if (dist > R) {
        const k = clamp((dist - R) / 180, 0.15, 1);
        _d.multiplyScalar(1 / dist);
        const lx = _d.dot(_r), ly = _d.dot(_u), lz = _d.dot(_f);
        const yawErr = Math.atan2(-lx, lz), pitchErr = Math.atan2(ly, Math.sqrt(lx * lx + lz * lz));
        wantYaw = wantYaw * (1 - 0.75 * k) + clamp(yawErr * 1.6, -1, 1) * tr * k;
        wantPitch = wantPitch * (1 - 0.75 * k) + clamp(pitchErr * 1.6, -1, 1) * tr * k;
      }
    }
    pitchRate = damp(pitchRate, wantPitch, 10, dt);
    yawRate = damp(yawRate, wantYaw, 10, dt);
    // gentle roll auto-level (fades out when the nose points straight up / down)
    const horiz = Math.sqrt(Math.max(0, 1 - _f.y * _f.y));
    const rollErr = Math.atan2(_r.y, _u.y);
    rollRate = damp(rollRate, clamp(-ROLL_LEVEL * rollErr, -ROLL_MAX, ROLL_MAX) * horiz, 6, dt);
    _e.set(pitchRate * dt, yawRate * dt, rollRate * dt, 'YXZ');
    quaternion.multiply(_q.setFromEuler(_e)).normalize();
    // velocity lags the nose a little → slight drift in hard turns
    _f.set(0, 0, -1).applyQuaternion(quaternion);
    const a = 1 - Math.exp(-SPACE_GRIP * dt);
    velocity.x += (_f.x * fwdSpeed - velocity.x) * a;
    velocity.y += (_f.y * fwdSpeed - velocity.y) * a;
    velocity.z += (_f.z * fwdSpeed - velocity.z) * a;
    position.addScaledVector(velocity, dt);
    // altitude in space = height above the planet surface (if the sector has one)
    const pl = w && w.planet;
    api.altitude = pl && pl.position ? Math.max(0, position.distanceTo(pl.position) - (pl.radius || 0)) : 0;
  }

  // HOVER: stick X yaws, stick Y pitches the nose (auto-centres). Gravity from the world, a hover field holds ~4 above
  // the ground (or a liquid surface), pitching up climbs freely, JUMP / jump pads give vertical impulses.
  function flyHover(dt, inp) {
    const s = stats, w = C.world;
    throttle(dt, inp, hazardSlow);
    const tr = s.turnRate * (api.boosting ? 0.85 : 1);
    let wantYaw = -clamp(inp.steerX || 0, -1, 1) * tr;
    api.boundaryWarning = 0;
    if (w && w.bounds && w.bounds.radius > 0) {
      const ctr = w.bounds.center || ZERO, R = w.bounds.radius;
      const dx = ctr.x - position.x, dz = ctr.z - position.z, dist = Math.sqrt(dx * dx + dz * dz);
      api.boundaryWarning = smoothstep(R * 0.9, R, dist);
      if (dist > R) {
        const k = clamp((dist - R) / 120, 0.15, 1);
        const err = wrapAngle(Math.atan2(-dx, -dz) - hYaw);
        wantYaw = wantYaw * (1 - 0.75 * k) + clamp(err * 1.6, -1, 1) * tr * k;
      }
    }
    yawRate = damp(yawRate, wantYaw, 9, dt);
    hYaw = wrapAngle(hYaw + yawRate * dt);
    hPitch = damp(hPitch, clamp(inp.steerY || 0, -1, 1) * HOVER_PITCH_MAX, 4.5, dt);
    pitchRate = 0; rollRate = 0;
    _e.set(hPitch, hYaw, 0, 'YXZ');
    quaternion.setFromEuler(_e);

    // ground under (and a little ahead of) the ship; liquids count as ground for the hover field
    let gHere = -Infinity, gAhead = -Infinity;
    if (w && w.heightAt) {
      gHere = w.heightAt(position.x, position.z);
      gAhead = w.heightAt(position.x + velocity.x * 0.25, position.z + velocity.z * 0.25);
      if (!Number.isFinite(gHere)) gHere = -Infinity;
      if (!Number.isFinite(gAhead)) gAhead = gHere;
    }
    let ground = Math.max(gHere, gAhead);
    let slopeVy = Number.isFinite(gHere) && Number.isFinite(gAhead) ? clamp((gAhead - gHere) / 0.25, -80, 80) : 0;
    let harm = false;
    overLiquid = false;
    const hl = w ? w.hazardLevel : null;
    if (hl != null && Number.isFinite(hl) && ground < hl) {
      overLiquid = true; ground = hl; slopeVy = 0;
      // lava / toxic liquids weaken the hover field: the hull dips in unless you jump or climb
      if (w.hazardAt) { _probe.set(position.x, hl - 0.5, position.z); const hz = w.hazardAt(_probe); harm = !!(hz && hz.damagePerSec > 0); }
    }
    const hoverH = harm ? HOVER_HEIGHT_HARM : HOVER_HEIGHT;
    const alt = position.y - ground;             // +Infinity without ground

    // horizontal: velocity eases toward heading × speed (less grip on slippery worlds)
    const cp = Math.cos(hPitch), fx = -Math.sin(hYaw) * cp, fz = -Math.cos(hYaw) * cp;
    const a = 1 - Math.exp(-HOVER_GRIP * traction(w) * dt);
    velocity.x += (fx * fwdSpeed - velocity.x) * a;
    velocity.z += (fz * fwdSpeed - velocity.z) * a;

    // jump
    if (inp.jump && jumpCd <= 0) {
      velocity.y = Math.max(velocity.y, 0) + JUMP_SPEED * (s.jumpK || 1);
      jumpCd = JUMP_COOLDOWN; jumpLock = 0.35;
      sfx('jump');
      const fxm = C.fx;
      if (fxm && fxm.shockwave && Number.isFinite(ground) && alt < 12) { _v.set(position.x, ground + 0.3, position.z); fxm.shockwave(_v, 0.45, CYAN); }
    }

    // vertical
    let gy = -9;
    if (w && w.gravityAt) { w.gravityAt(position, _g); gy = _g.y; }
    gy *= GRAV_SCALE;
    let ay = gy;
    const vy = velocity.y, vRel = vy - slopeVy, targetVy = fwdSpeed * Math.sin(hPitch);
    const climbing = hPitch > 0.06;
    if (climbing) {
      ay -= gy * Math.min(1, hPitch / 0.3);                     // thrust carries the weight while climbing
      if (targetVy > vy) ay += (targetVy - vy) * CLIMB_GAIN;
    }
    const airborne = jumpLock > 0 || climbing || alt > hoverH + 9 || (vRel > 4 && alt > hoverH + 0.8);
    if (!airborne) {
      // skim: the hover field carries the weight and springs toward hoverH (stiff up, soft down = terrain following)
      ay -= gy;
      const e = hoverH - alt;
      ay += (e > 0 ? HOVER_K_UP : HOVER_K_DOWN) * e - HOVER_C * vRel;
    } else {
      if (hPitch < -0.06 && vy > targetVy) ay += (targetVy - vy) * 2.2;                 // dive
      if (alt < hoverH + 3 && vRel < 0) ay += HOVER_K_UP * Math.max(0, hoverH - alt) - HOVER_C * 1.2 * vRel;   // cushion
    }
    ay -= vy * VERT_DRAG;
    velocity.y += ay * dt;
    position.addScaledVector(velocity, dt);

    // cheap floor (collideSphere does the precise work)
    if (Number.isFinite(ground)) {
      const floorY = ground + (harm ? -0.4 : 0.9);
      if (position.y < floorY) { position.y = floorY; if (velocity.y < slopeVy) velocity.y = Math.max(0, slopeVy); }
    }
    api.altitude = Number.isFinite(ground) ? position.y - ground : 0;

    // spray when skimming water fast
    sprayCd -= dt;
    if (overLiquid && !harm && api.altitude < hoverH + 2.5 && fwdSpeed > 35 && sprayCd <= 0 && C.fx && C.fx.sparks) {
      sprayCd = 0.06; _v.set(position.x, ground + 0.15, position.z); C.fx.sparks(_v, UP, WATER_SPRAY, 3);
    }
  }
  function traction(w) {
    if (!w) return 1;
    if (typeof w.traction === 'number') return w.traction;
    const env = w.envId && ENVIRONMENTS[w.envId];
    return env && typeof env.traction === 'number' ? env.traction : 1;
  }

  function onJumpPad(e) {
    if (!api.alive || api.mode !== 'hover' || padCd > 0 || !e) return;
    const st = e.strength > 0 ? e.strength : 1;
    const impulse = st < 6 ? st * PAD_BASE : st;          // a multiplier (≈1) or a speed in u/s
    let dx = 0, dy = 1, dz = 0;
    const d = e.dir;
    if (d && (d.x || d.y || d.z)) { const l = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z); dx = d.x / l; dy = d.y / l; dz = d.z / l; }
    if (velocity.y < 0) velocity.y = 0;
    velocity.x += dx * impulse; velocity.y += dy * impulse; velocity.z += dz * impulse;
    jumpLock = 1.2; padCd = 0.6;
    sfx('jumpPad');
    const fx = C.fx;
    if (fx && fx.shockwave) fx.shockwave(e.position || position, 1.2, CYAN);
  }
  if (ctx.events && ctx.events.on) ctx.events.on('jumpPad', onJumpPad);

  // ================= collisions & hazards =================
  function collide() {
    const w = C.world;
    if (!w || !w.collideSphere) return;
    for (let it = 0; it < 3; it++) {
      const depth = w.collideSphere(position, api.radius, _cn);
      if (!(depth > 0)) break;
      if (_cn.lengthSq() < 1e-8) { if (velocity.lengthSq() > 1e-6) _cn.copy(velocity).negate(); else _cn.set(0, 1, 0); }
      _cn.normalize();
      position.addScaledVector(_cn, Math.min(depth, 20) + 0.02);
      const vn = velocity.dot(_cn);
      if (vn >= 0) continue;
      const impact = -vn;
      const floorLike = api.mode === 'hover' && _cn.y > 0.62;
      if (!floorLike && impact > IMPACT_SPEED) {
        velocity.addScaledVector(_cn, -vn * (1 + BOUNCE));
        fwdSpeed *= 0.55;
        // knock the nose away from the obstacle
        if (api.mode === 'space') {
          _r.set(1, 0, 0).applyQuaternion(quaternion); _u.set(0, 1, 0).applyQuaternion(quaternion);
          yawRate -= _cn.dot(_r) * 2.6; pitchRate += _cn.dot(_u) * 2.6;
        } else yawRate -= (_cn.x * Math.cos(hYaw) - _cn.z * Math.sin(hYaw)) * 2.6;
        if (collideCd <= 0) {
          collideCd = 0.4;
          _cp.copy(position).addScaledVector(_cn, -api.radius);
          api.damage((impact - IMPACT_SPEED) * 0.55 + 3, _cp, 'collision');
          if (C.fx && C.fx.sparks) C.fx.sparks(_cp, _cn, HULL_SPARK, 16);
          if (!api.alive) return;
        }
      } else velocity.addScaledVector(_cn, -vn);                 // slide along
    }
  }
  function hazards(dt) {
    hazardSlow = 1; api.hazard = null;
    const w = C.world;
    if (!w || !w.hazardAt) { hazardAcc = 0; return; }
    _probe.copy(position);
    if (api.mode === 'hover') _probe.y -= api.radius * 0.85;            // the hull bottom
    const hz = w.hazardAt(_probe);
    if (!hz) { hazardAcc = 0; hazardTick = 0; return; }
    api.hazard = hz.type || 'hazard';
    if (hz.slow > 0 || hz.type === 'water') hazardSlow = 1 - clamp(hz.slow > 0 ? hz.slow : 0.45, 0, 0.9);
    const dps = hz.damagePerSec || 0;
    if (dps > 0) {
      hazardAcc += dps * dt;
      hazardTick -= dt;
      if (hazardTick <= 0) { hazardTick = HAZARD_TICK; const amt = hazardAcc; hazardAcc = 0; api.damage(amt, null, 'hazard'); }
      hazardFx -= dt;
      if (hazardFx <= 0 && C.fx && C.fx.smoke) { hazardFx = 0.15; C.fx.smoke(position, 0.9); }
    }
  }

  // ================= combat =================
  function inCone(e, cosA, range) {
    const rad = e.radius || 0;
    const dx = e.position.x - position.x, dy = e.position.y - position.y, dz = e.position.z - position.z;
    const d2 = dx * dx + dy * dy + dz * dz, lim = range + rad;
    if (d2 > lim * lim) return false;
    const along = dx * _f.x + dy * _f.y + dz * _f.z;
    if (along <= 0) return false;
    const allowed = along * Math.sqrt(Math.max(0, 1 - cosA * cosA)) / cosA + rad * 0.75;
    return d2 - along * along <= allowed * allowed;
  }
  function clearLock() { api.lockTarget = null; api.locked = false; api.lockProgress = 0; lockTimer = 0; }
  function updateLock(dt, E) {
    lockSfxCd -= dt;
    let cand = api.lockTarget;
    if (cand && (cand.alive === false || !cand.position || !inCone(cand, api.locked ? COS_KEEP : COS_LOCK, api.locked ? LOCK_KEEP_RANGE : LOCK_RANGE))) cand = null;
    if (!cand && E) { cand = E.nearestInCone(position, _f, COS_LOCK, LOCK_RANGE); if (cand && (cand.alive === false || !cand.position)) cand = null; }
    if (cand !== api.lockTarget) {
      api.lockTarget = cand; api.locked = false; lockTimer = 0;
      if (cand && lockSfxCd <= 0) { sfx('lock'); lockSfxCd = 0.3; }
    }
    const lt = stats.lockTime || LOCK_TIME;
    if (cand && !api.locked) { lockTimer += dt; if (lockTimer >= lt) { api.locked = true; sfx('locked'); } }
    api.lockProgress = cand ? (api.locked ? 1 : lockTimer / lt) : 0;
  }
  function fireGun(W, fx, local) {
    _mz.copy(local).applyQuaternion(_qv).add(position);
    _d.subVectors(_aim, _mz);
    if (_d.lengthSq() < 1e-6) _d.copy(_f);
    _d.normalize();
    W.fireBolt('player', _mz, _d, boltSpec);
    if (fx && fx.muzzle) fx.muzzle(_mz, _d, boltSpec.color, velocity);
  }
  function shoot(W, tgt, effSpeed) {
    const s = stats, fx = C.fx;
    _qv.copy(quaternion).multiply(visual.quaternion);              // guns bank with the model
    boltSpec.speed = effSpeed;
    boltSpec.life = s.boltLife;
    boltSpec.size = s.boltSize;
    boltSpec.homing = s.homing;
    boltSpec.target = s.homing > 0 ? (tgt || (api.locked ? api.lockTarget : null)) : null;
    boltSpec.color = s.boltColor || (s.plasma > 0 ? PLASMA_COLOR : BOLT_COLOR);
    const dmgK = api.pw.damage > 0 ? 2 : 1;
    boltSpec.damage = s.damage * dmgK * (s.twin >= 2 ? 0.75 : s.twin === 1 ? 0.8 : 1);
    if (s.twin >= 1) { fireGun(W, fx, GUN_L); fireGun(W, fx, GUN_R); if (s.twin >= 2) fireGun(W, fx, GUN_NOSE); }
    else { gunSide ^= 1; fireGun(W, fx, gunSide ? GUN_R : GUN_L); }
    if (s.spread > 0) {
      boltSpec.damage = s.damage * 0.55 * dmgK; boltSpec.life = s.boltLife * 0.65; boltSpec.size = s.boltSize * 0.85;
      boltSpec.homing = 0; boltSpec.target = null;
      _mz.copy(GUN_NOSE).applyQuaternion(_qv).add(position);
      _d.subVectors(_aim, _mz).normalize();
      _ax.set(0, 1, 0).applyQuaternion(_qv);
      for (let i = 1; i <= s.spread; i++) {
        _v.copy(_d).applyAxisAngle(_ax, i * SPREAD_ANGLE); W.fireBolt('player', _mz, _v, boltSpec);
        _v.copy(_d).applyAxisAngle(_ax, -i * SPREAD_ANGLE); W.fireBolt('player', _mz, _v, boltSpec);
      }
    }
    fireCd += 1 / (s.fireRate * (api.pw.overdrive > 0 ? 2 : 1));
    if (C.stats) C.stats.shots = (C.stats.shots | 0) + 1 + (s.twin >= 1 ? 1 : 0);
    if (api.heatOn) {
      api.heat += s.heatRate / s.fireRate;
      if (api.heat >= 100) { api.heat = 100; api.venting = true; sfx('alarm'); }
    }
    sfx('laser');
  }
  function launchMissile(W) {
    const pw = api.pw, P = C.powers;
    const tg = api.locked && api.lockTarget && api.lockTarget.alive !== false ? api.lockTarget : null;   // dumb-fire without a lock
    _qv.copy(quaternion).multiply(visual.quaternion);
    if (pw.nets > 0 && P && P.launchNet) {                         // NET LAUNCHER replaces missiles while it has charges
      missileCd = 0.6;
      _mz.copy(GUN_NOSE).applyQuaternion(_qv).add(position);
      P.launchNet(_mz, _f, tg || api.aimTarget, Math.max(60, fwdSpeed));
      if (--pw.nets <= 0) pw.net = 0;
      return;
    }
    const storm = pw.storm > 0;
    missileCd = storm ? 0.13 : MISSILE_COOLDOWN;
    if ((!storm && api.missiles <= 0) || !W || !W.fireMissile) { sfx('click'); return; }
    pylonSide ^= 1;
    _mz.copy(pylonSide ? PYLON_R : PYLON_L).applyQuaternion(_qv).add(position);
    const mk = stats.missileSpeedK || 1;
    missileSpec.speed = (Math.max(60, fwdSpeed) + 45) * mk;
    missileSpec.maxSpeed = 330 * mk; missileSpec.turnRate = 3.3 * (0.5 + 0.5 * mk);
    missileSpec.splash = stats.missileSplash || 16;
    missileSpec.damage = stats.missileDamage * (pw.damage > 0 ? 2 : 1);
    W.fireMissile('player', _mz, _f, tg || (storm ? api.aimTarget : null), missileSpec);
    if (!storm) api.missiles--;
  }
  function combat(dt, inp) {
    fireCd -= dt; missileCd -= dt;
    if (fireCd < -dt) fireCd = -dt;
    _f.set(0, 0, -1).applyQuaternion(quaternion);
    const E = C.enemies, W = C.weapons;
    const query = !!(E && E.nearestInCone);
    updateLock(dt, query ? E : null);
    // aim assist: lead the nearest enemy inside a 4° cone
    let tgt = query ? E.nearestInCone(position, _f, COS_AIM, AIM_RANGE) : null;
    if (tgt && (tgt.alive === false || !tgt.position)) tgt = null;
    const effSpeed = stats.boltSpeed + Math.max(0, velocity.dot(_f));
    let aimed = false;
    if (tgt) {
      leadTarget(position, tgt.position, tgt.velocity || ZERO, effSpeed, _aim);
      _d.subVectors(_aim, position);
      const dl = _d.length();
      aimed = dl > 1 && _d.dot(_f) >= dl * COS_LEAD_OK;
    }
    if (!aimed) { tgt = null; _aim.copy(position).addScaledVector(_f, CONVERGE); }
    api.aimTarget = tgt; api.aimPoint.copy(_aim);
    // trigger: FIRE held, or auto-fire with an enemy inside 6° / 700
    if (api.heatOn) {
      api.heat = Math.max(0, api.heat - stats.cool * dt);
      if (api.venting && api.heat <= 40) api.venting = false;
    }
    let trigger = !!inp.fire;
    if (!trigger && query && fireCd <= 0 && C.settings && C.settings.autoFire) {
      const a = tgt && inCone(tgt, COS_AUTO, AUTO_RANGE) ? tgt : E.nearestInCone(position, _f, COS_AUTO, AUTO_RANGE);
      trigger = !!(a && a.alive !== false);
    }
    const P = C.powers;
    if (api.pw.laser > 0 && P && P.laser) {                        // LASER BEAM replaces the blasters
      if (trigger) {
        _qv.copy(quaternion).multiply(visual.quaternion);
        _mz.copy(GUN_NOSE).applyQuaternion(_qv).add(position);
        _d.subVectors(_aim, _mz); if (_d.lengthSq() < 1e-6) _d.copy(_f); _d.normalize();
        P.laser(dt, _mz, _d, api.pw.damage > 0 ? 2 : 1);
      } else P.laser(dt, null);
    } else if (trigger && fireCd <= 0 && W && W.fireBolt && !(api.heatOn && api.venting)) shoot(W, tgt, effSpeed);
    if (inp.missile && missileCd <= 0) launchMissile(W);
  }

  // ================= visuals =================
  function visuals(dt) {
    const s = stats, tr = s.turnRate || 1;
    // engines: brightness here; flame length + trail via fx.engineGlow when available
    const thr = clamp(fwdSpeed / s.boostSpeed, 0, 1);
    const fl = 0.93 + 0.07 * Math.sin(clock * 53) * Math.sin(clock * 37);
    const b = (0.55 + thr * 0.7 + (api.boosting ? 0.55 : 0)) * fl;
    if (api.boosting) ship.engineMat.color.setRGB(b * 1.3, b * 1.1, b * 0.95); else ship.engineMat.color.setRGB(b, b, b);
    const fx = C.fx;
    if (fx && fx.engineGlow) fx.engineGlow(object, 0.35 + thr * 0.75 + (api.boosting ? 0.6 : 0));
    else {
      const L = (0.5 + thr * 1.1 + (api.boosting ? 0.9 : 0)) * fl;
      ship.engines[0].scale.set(1, 1, L); ship.engines[1].scale.set(1, 1, L);
    }
    // bank into turns; on planets also lean with the terrain when skimming
    let bankT, pitchT = 0;
    if (api.mode === 'hover') {
      const rx = Math.cos(hYaw), rz = -Math.sin(hYaw);
      const slip = velocity.x * rx + velocity.z * rz;
      bankT = clamp(yawRate / tr, -1.2, 1.2) * 0.62 - clamp(slip / 45, -0.3, 0.3);
      const w = C.world;
      if (w && w.groundNormalAt && !overLiquid && api.altitude < HOVER_HEIGHT + 7) {
        w.groundNormalAt(position.x, position.z, _n);
        const k = 1 - clamp((api.altitude - HOVER_HEIGHT) / 7, 0, 1);
        const ny = Math.max(0.25, _n.y), fx2 = -Math.sin(hYaw), fz2 = -Math.cos(hYaw);
        pitchT = Math.atan(-(_n.x * fx2 + _n.z * fz2) / ny) * 0.75 * k;
        bankT += Math.atan(-(_n.x * rx + _n.z * rz) / ny) * 0.75 * k;
      }
    } else {
      bankT = clamp(yawRate / tr, -1.2, 1.2) * 0.75;
      pitchT = clamp(pitchRate / tr, -1, 1) * 0.07;
    }
    bankVis = damp(bankVis, bankT, 7, dt);
    pitchVis = damp(pitchVis, pitchT, 6, dt);
    visual.rotation.set(pitchVis, 0, bankVis);
    object.userData.bank = bankVis; api.bank = bankVis;
    // nav lights double-blink; hull flashes red on hull damage
    const ph = clock % 1.4;
    ship.navMat.color.setScalar(ph < 0.09 || (ph > 0.2 && ph < 0.27) ? 2.2 : 0.45);
    if (hitFlash > 0) {
      hitFlash = Math.max(0, hitFlash - dt * 5);
      ship.hullMat.emissive.setRGB(hitFlash * 1.6, hitFlash * 0.2, hitFlash * 0.12);
    }
  }

  // ================= update =================
  function update(dt, input, c) {
    if (c) C = c;
    if (!(dt > 0)) return;
    if (dt > 0.05) dt = 0.05;
    const inp = input || NO_INPUT;
    clock += dt;
    if (!api.alive) { api.boosting = false; return; }
    if (api.invuln > 0) api.invuln = Math.max(0, api.invuln - dt);
    const pw = api.pw;
    for (const k in pw) if (k !== 'nets' && pw[k] > 0) pw[k] = Math.max(0, pw[k] - dt);
    if (pw.net <= 0) pw.nets = 0;
    if (pw.nano > 0 && !C.netAuthority && api.hull < api.maxHull) api.hull = Math.min(api.maxHull, api.hull + 9 * dt);
    if (stats.hullRegen > 0 && !C.netAuthority && api.hull < api.maxHull) api.hull = Math.min(api.maxHull, api.hull + stats.hullRegen * dt);
    jumpCd -= dt; jumpLock -= dt; padCd -= dt; collideCd -= dt; alarmCd -= dt; hazardSfx -= dt;
    api.jumpReady = jumpCd <= 0 ? 1 : 1 - jumpCd / JUMP_COOLDOWN;

    if (api.parked) {                          // docked at a station / landed / pilot out on foot: engines off, no combat
      velocity.set(0, 0, 0); fwdSpeed = 0; api.speed = 0; api.boosting = false; api.throttle01 = 0;
      clearLock(); api.aimTarget = null;
      visuals(dt);
      return;
    }
    if (api.mode === 'hover') flyHover(dt, inp); else flySpace(dt, inp);
    collide();
    if (!api.alive) return;
    hazards(dt);
    if (!api.alive) return;
    // shields recharge after a quiet spell
    regenWait -= dt;
    if (regenWait <= 0 && api.shield < api.maxShield) api.shield = Math.min(api.maxShield, api.shield + stats.shieldRegen * dt);
    combat(dt, inp);
    visuals(dt);
    api.speed = velocity.length();
    api.throttle01 = clamp(fwdSpeed / stats.boostSpeed, 0, 1);
  }

  // ================= placement / modes =================
  function resetMotionState() {
    pitchRate = yawRate = rollRate = 0;
    bankVis = pitchVis = 0;
    visual.rotation.set(0, 0, 0);
    object.userData.bank = 0; api.bank = 0;
    jumpLock = 0; jumpCd = 0; padCd = 0; collideCd = 0;
    hazardAcc = 0; hazardTick = 0; hazardSlow = 1; overLiquid = false;
  }
  function setMode(m) {
    const mode = m === 'hover' ? 'hover' : 'space';
    _pf.set(0, 0, -1).applyQuaternion(quaternion);
    api.mode = mode;
    if (mode === 'hover') {
      hYaw = Math.atan2(-_pf.x, -_pf.z); hPitch = 0;
      _e.set(0, hYaw, 0, 'YXZ'); quaternion.setFromEuler(_e);
    }
    pitchRate = yawRate = rollRate = 0; jumpLock = 0;
  }
  // Puts the ship at `p` facing `f`, moving forward at half cruise (no sideways / vertical velocity), with 1 s of spawn protection.
  function placeAt(p, f) {
    if (p) position.set(p.x, p.y, p.z);
    if (f && (f.x || f.y || f.z)) _pf.set(f.x, f.y, f.z).normalize(); else _pf.set(0, 0, -1).applyQuaternion(quaternion);
    fwdSpeed = api.throttleMode ? stats.cruise * Math.max(0, api.throttle) : stats.cruise * 0.5;
    if (api.mode === 'hover') {
      hYaw = Math.atan2(-_pf.x, -_pf.z); hPitch = 0;
      _e.set(0, hYaw, 0, 'YXZ'); quaternion.setFromEuler(_e);
      velocity.set(-Math.sin(hYaw) * fwdSpeed, 0, -Math.cos(hYaw) * fwdSpeed);
      const w = C.world;
      if (w && w.heightAt) {
        let g = w.heightAt(position.x, position.z);
        if (w.hazardLevel != null && Number.isFinite(w.hazardLevel) && g < w.hazardLevel) g = w.hazardLevel;
        if (Number.isFinite(g)) { if (position.y < g + HOVER_HEIGHT) position.y = g + HOVER_HEIGHT; api.altitude = position.y - g; }
      }
    } else {
      _m.lookAt(ZERO, _pf, Math.abs(_pf.y) > 0.99 ? AXIS_Z : UP);
      quaternion.setFromRotationMatrix(_m);
      velocity.copy(_pf).multiplyScalar(fwdSpeed);
    }
    resetMotionState();
    clearLock(); api.aimTarget = null;
    api.invuln = SPAWN_PROTECT;
    api.speed = fwdSpeed; api.throttle01 = clamp(fwdSpeed / stats.boostSpeed, 0, 1);
    _f.set(0, 0, -1).applyQuaternion(quaternion);
    api.aimPoint.copy(position).addScaledVector(_f, CONVERGE);
    object.updateMatrixWorld(true);
  }
  function setVisible(v) { visibleWanted = !!v; object.visible = visibleWanted && api.alive; }
  function reset() {
    api.heat = 0; api.venting = false;
    for (const k in upgrades) delete upgrades[k];
    for (const k in api.pw) api.pw[k] = 0;
    recomputeStats();
    api.hull = api.maxHull; api.shield = api.maxShield; api.energy = 1; api.missiles = api.maxMissiles;
    api.alive = true; api.mode = 'space'; api.boosting = false; api.invuln = 0; api.hazard = null; api.lastUpgrade = null;
    position.set(0, 0, 0); quaternion.identity(); velocity.set(0, 0, 0);
    fwdSpeed = 0; hYaw = 0; hPitch = 0;
    boostLock = false; boostIdle = 0;
    fireCd = 0; missileCd = 0; regenWait = 0; alarmCd = 0; lockSfxCd = 0; hazardSfx = 0; hazardFx = 0; sprayCd = 0;
    hitFlash = 0; ship.hullMat.emissive.setRGB(0, 0, 0);
    resetMotionState();
    clearLock(); api.aimTarget = null; api.aimPoint.set(0, 0, -CONVERGE);
    api.speed = 0; api.throttle01 = 0; api.altitude = 0; api.boundaryWarning = 0; api.jumpReady = 1;
    object.visible = visibleWanted;
    updateWeaponName();
  }

  reset();
  return api;
}
