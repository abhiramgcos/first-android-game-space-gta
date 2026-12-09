// Open Reach props: friendly ships, pods, gates, beacons, thermals, tow loads, and one landmark per destination.
// Everything is low-poly merged geometry with vertex colours on ONE shared material (flat shaded), so a prop is one draw call.
//
//   buildActor(kind, opts) -> THREE.Mesh | THREE.Group     (kinds: see ACTORS below)
//   buildLandmark(locId)   -> { group, colliders: [{ x, y, z, r }] (local), phase: 'space' | 'surface', radius, name } | null
//   LANDMARKS[locId]       -> { name, phase, desc }
//   sharedMaterial()
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

let MAT = null, GLOW = null, GLASS = null;
export function sharedMaterial() {
  if (!MAT) MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.3, flatShading: true });
  return MAT;
}
function glowMat() { if (!GLOW) GLOW = new THREE.MeshBasicMaterial({ vertexColors: true }); return GLOW; }
function glassMat() { if (!GLASS) GLASS = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }); return GLASS; }

// ---------- tiny geometry kit (build time only) ----------
function paint(g, c) {
  g = g.index ? g.toNonIndexed() : g;
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c[0]; a[i * 3 + 1] = c[1]; a[i * 3 + 2] = c[2]; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
const E = new THREE.Euler();
function place(g, x, y, z, rx, ry, rz) {
  if (rx || ry || rz) { E.set(rx || 0, ry || 0, rz || 0); g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(E)); }
  g.translate(x || 0, y || 0, z || 0);
  return g;
}
function K() {
  const parts = [];
  const k = {
    box(w, h, d, x, y, z, c, rx, ry, rz) { parts.push(paint(place(new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz), c)); return k; },
    cyl(rt, rb, h, seg, x, y, z, c, rx, ry, rz, open) { parts.push(paint(place(new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!open), x, y, z, rx, ry, rz), c)); return k; },
    sph(r, x, y, z, c, ws, hs) { parts.push(paint(place(new THREE.SphereGeometry(r, ws || 8, hs || 6), x, y, z), c)); return k; },
    ico(r, x, y, z, c, d) { parts.push(paint(place(new THREE.IcosahedronGeometry(r, d || 0), x, y, z), c)); return k; },
    tor(R, r, x, y, z, c, rx, ry, rz, arc, seg) { parts.push(paint(place(new THREE.TorusGeometry(R, r, 6, seg || 24, arc || Math.PI * 2), x, y, z, rx, ry, rz), c)); return k; },
    cone(r, h, seg, x, y, z, c, rx, ry, rz) { parts.push(paint(place(new THREE.ConeGeometry(r, h, seg), x, y, z, rx, ry, rz), c)); return k; },
    geo() { const g = mergeGeometries(parts); g.computeVertexNormals(); g.computeBoundingSphere(); return g; },
    mesh(mat) { return new THREE.Mesh(k.geo(), mat || sharedMaterial()); },
    get n() { return parts.length; }
  };
  return k;
}
// palette
const C = {
  hull: [0.62, 0.64, 0.68], dark: [0.2, 0.21, 0.24], rust: [0.5, 0.3, 0.18], gold: [0.85, 0.62, 0.2], guild: [0.25, 0.55, 0.42],
  white: [0.9, 0.9, 0.88], red: [0.7, 0.16, 0.16], blue: [0.25, 0.42, 0.7], glass: [0.3, 0.9, 1.4], lamp: [1.8, 1.4, 0.5],
  cyan: [0.4, 1.6, 2.0], green: [0.4, 1.8, 0.7], magenta: [2.2, 0.5, 1.9], orange: [2.0, 0.9, 0.3], ice: [0.7, 0.85, 0.95],
  rock: [0.36, 0.33, 0.31], basalt: [0.16, 0.14, 0.14], crystal: [0.6, 0.4, 0.9], wood: [0.45, 0.32, 0.2], sand: [0.7, 0.6, 0.42]
};
export const PALETTE = C;

// ---------- ships and small props (all face −Z, +Y up) ----------
const ACTORS = {
  tug() {
    return K().box(5, 3.2, 11, 0, 0, 0, C.gold).box(3.4, 2, 3.4, 0, 2.5, -2.5, C.white).box(3, 1, 0.2, 0, 2.7, -4.25, C.glass)
      .cyl(1.1, 1.3, 6, 8, -3.6, -0.4, 1.5, C.dark, Math.PI / 2).cyl(1.1, 1.3, 6, 8, 3.6, -0.4, 1.5, C.dark, Math.PI / 2)
      .box(0.8, 0.8, 4, 0, 1.6, 6.5, C.dark).mesh();
  },
  freighter(o) {
    const c = (o && o.color) || C.guild;
    const k = K().box(9, 7, 34, 0, 0, 0, C.hull).box(6, 3, 6, 0, 4.6, -14, C.white).box(5, 1, 0.3, 0, 5, -17.1, C.glass);
    for (let i = 0; i < 3; i++) k.box(9.6, 5, 6, 0, 0, -6 + i * 8, c);
    return k.cyl(2, 2.4, 6, 8, -3, 0, 19, C.dark, Math.PI / 2).cyl(2, 2.4, 6, 8, 3, 0, 19, C.dark, Math.PI / 2).mesh();
  },
  ambulance() {
    return K().box(6, 4, 16, 0, 0, 0, C.white).box(6.2, 1.2, 16.2, 0, 0.4, 0, C.red).box(1.2, 4.2, 0.2, 0, 0.6, -8.15, C.red).box(4.2, 1.2, 0.2, 0, 0.6, -8.16, C.red)
      .box(4, 1, 0.3, 0, 2.2, -8.1, C.glass).cyl(1.2, 1.4, 4, 8, -2.4, -0.6, 9, C.dark, Math.PI / 2).cyl(1.2, 1.4, 4, 8, 2.4, -0.6, 9, C.dark, Math.PI / 2).mesh();
  },
  skiff() {
    return K().box(3, 1.6, 8, 0, 0, 0, C.blue).cone(1.5, 3, 6, 0, 0, -5.4, C.white, -Math.PI / 2).box(2, 0.8, 2, 0, 1.1, -1, C.glass)
      .box(8, 0.3, 2.4, 0, -0.2, 1.5, C.hull).cyl(0.7, 0.8, 2.6, 8, 0, 0, 5, C.dark, Math.PI / 2).mesh();
  },
  liner() {
    const k = K().cyl(7, 7, 70, 14, 0, 0, 0, C.white, Math.PI / 2).cone(7, 14, 14, 0, 0, -42, C.white, -Math.PI / 2);
    for (let i = 0; i < 9; i++) k.box(14.4, 1, 1.2, 0, 2, -28 + i * 7, C.lamp);
    return k.tor(9, 1.4, 0, 0, 18, C.blue).cyl(4, 5, 8, 10, 0, 0, 39, C.dark, Math.PI / 2).mesh();
  },
  gunboat() {
    return K().box(5, 3, 14, 0, 0, 0, C.red).box(12, 0.6, 5, 0, 0, 2, C.dark).box(3, 1.6, 4, 0, 2, -2, C.dark).box(2.4, 0.8, 0.2, 0, 2.2, -4.1, C.glass)
      .cyl(1, 1.2, 4, 8, -4.5, 0, 5, C.dark, Math.PI / 2).cyl(1, 1.2, 4, 8, 4.5, 0, 5, C.dark, Math.PI / 2).mesh();
  },
  pod() { return K().sph(1.6, 0, 0, 0, C.white, 10, 8).cyl(0.9, 0.9, 1.4, 8, 0, 0, 1.6, C.dark, Math.PI / 2).sph(0.5, 0, 1.4, 0, C.orange).mesh(); },
  drum() { return K().cyl(1.1, 1.1, 2.4, 10, 0, 0, 0, C.cyan).mesh(); },
  crate() { return K().box(3, 3, 3, 0, 0, 0, C.gold).box(3.1, 0.5, 3.1, 0, 0.6, 0, C.dark).mesh(); },
  hull() { return K().box(14, 9, 10, 0, 0, 0, C.rust).box(14.4, 1, 10.4, 0, 3, 0, C.dark).box(1, 9.4, 10.4, -4, 0, 0, C.dark).box(1, 9.4, 10.4, 4, 0, 0, C.dark).mesh(); },
  icepod() { return K().ico(5, 0, 0, 0, C.ice, 1).tor(5.2, 0.4, 0, 0, 0, C.dark, Math.PI / 2).mesh(); },
  launch() { return K().box(5, 2.4, 13, 0, 0, 0, C.wood).box(4, 1.6, 4, 0, 1.8, 1, C.white).cone(2.5, 3, 4, 0, 0, -8, C.wood, -Math.PI / 2, Math.PI / 4).mesh(); },
  reactor() { return K().sph(6, 0, 0, 0, C.dark, 12, 8).tor(7, 0.8, 0, 0, 0, C.orange).tor(7, 0.8, 0, 0, 0, C.orange, Math.PI / 2).sph(3, 0, 0, 0, C.orange).mesh(); },
  letter() { return K().ico(1.8, 0, 0, 0, C.crystal, 0).cone(1, 3, 5, 0, 2.4, 0, C.crystal).cone(1, 3, 5, 0, -2.4, 0, C.crystal, Math.PI).mesh(); },
  transmitter() { return K().box(2, 2, 2, 0, 0, 0, C.dark).cyl(0.15, 0.15, 5, 6, 0, 3.5, 0, C.hull).sph(0.6, 0, 6.2, 0, C.magenta).mesh(); },
  buoy() { return K().cyl(1.2, 1.6, 3, 8, 0, 0, 0, C.orange).cyl(0.2, 0.2, 4, 6, 0, 3.5, 0, C.hull).sph(0.6, 0, 5.6, 0, C.lamp).mesh(); },
  // a hoop to fly through: green while open
  gate(o) {
    const r = (o && o.radius) || 22;
    return K().tor(r, 1.4, 0, 0, 0, [0.4, 0.5, 0.55], 0, 0, 0, Math.PI * 2, 32).box(3, 3, 3, r, 0, 0, C.lamp).box(3, 3, 3, -r, 0, 0, C.lamp).mesh();
  },
  // a tall light pillar marking an on-foot objective
  beacon() { return K().cyl(0.5, 0.8, 4, 6, 0, 2, 0, C.dark).cyl(0.18, 0.18, 30, 4, 0, 19, 0, C.magenta).mesh(); },
  thermal() {
    const g = new THREE.CylinderGeometry(26, 34, 260, 12, 1, true); g.translate(0, 130, 0);
    return new THREE.Mesh(paint(g, [1.0, 0.45, 0.2]), glassMat());
  },
  dish() { return K().cyl(4, 0.6, 1.2, 10, 0, 0, 0, C.hull, Math.PI / 2).cyl(0.2, 0.2, 3, 5, 0, 0, -1.8, C.dark, Math.PI / 2).sph(0.5, 0, 0, -3.4, C.magenta).mesh(); },
  ring() { return K().tor(30, 1.2, 0, 0, 0, C.green, Math.PI / 2, 0, 0, Math.PI * 2, 40).mesh(glowMat()); }   // target zone (flat, horizontal)
};
export function buildActor(kind, opts) {
  const f = ACTORS[kind];
  const m = f ? f(opts) : ACTORS.crate();
  m.name = 'or:' + kind;
  return m;
}

// ---------- landmarks: one recognisable silhouette per destination ----------
export const LANDMARKS = {
  cinderhold: { name: 'CINDERHOLD YARD', phase: 'surface', desc: 'A horseshoe of landing pads under the Docks' },
  rustmoor: { name: 'THE SIDEWAYS CARRIER', phase: 'surface', desc: 'A war carrier lying on its side, its spine walkable' },
  pells_rest: { name: 'TIDAL PIER', phase: 'surface', desc: 'Fishing islands joined by a long tidal pier' },
  hask: { name: 'HASK DEEP MINE', phase: 'surface', desc: 'A glacier mine, a warming hut and the rover road' },
  ashen_drift: { name: 'ORE SHIP & MAST', phase: 'space', desc: 'A rotating ore ship beside a broken mast' },
  marrow_sea: { name: 'THE CRESCENT HOSPITAL', phase: 'space', desc: 'A crescent of wards, one of them dark' },
  glasswater: { name: 'ICE RELAY', phase: 'surface', desc: 'A relay mast frozen under clear lake ice' },
  verdance: { name: 'CANOPY PUMP STATION', phase: 'surface', desc: 'A pump station over a flooded turbine hall' },
  tidewell_prime: { name: 'STORM TOWERS', phase: 'surface', desc: 'A chain of storm towers with sheltered decks' },
  brine_ring: { name: 'TETHERED ICE RIGS', phase: 'space', desc: 'Ice rigs on long tethers' },
  l4332: { name: 'AURELION\'S ROOST', phase: 'surface', desc: 'A basalt roost over a lava-tube listening station' },
  scorchmere: { name: 'THREE CHIMNEYS', phase: 'surface', desc: 'Three thermal chimneys and a hatchery ledge' },
  ashveil: { name: 'HANDLERS\' MARKET', phase: 'surface', desc: 'A shaded market of awnings in the ash' },
  obsidian_crown: { name: 'GOLD SPIRES', phase: 'surface', desc: 'Gold spires and walkable terraces' },
  wyrms_teeth: { name: 'THE POACHING TENDER', phase: 'space', desc: 'A tender wedged between volcanic shards' },
  shardlight: { name: 'THE READING CIRCLE', phase: 'surface', desc: 'A ring of standing crystals that pulse in turn' },
  prism_deep: { name: 'THE LIVING ARCHIVE', phase: 'surface', desc: 'Canyon walls banded with light' },
  whisperfrost: { name: 'THE SORTING TOWER', phase: 'surface', desc: 'A mail tower half-buried in violet ice' },
  halcyon: { name: 'LANTERN PLATFORMS', phase: 'surface', desc: 'Lantern platforms in a blue jungle' },
  singing_belt: { name: 'THE BELL', phase: 'space', desc: 'A bell-shaped crystal rock with a relay in its mouth' },
  forge_omega: { name: 'THE FIST', phase: 'space', desc: 'A dry-dock gantry shaped like a closed fist' },
  ironreach: { name: 'THE BURIED BOW', phase: 'surface', desc: 'A dreadnought bow sunk in the dunes' },
  dreadmoor: { name: 'BROKEN GREENHOUSE', phase: 'surface', desc: 'A lab dome with a shattered roof' },
  null_basin: { name: 'THE PENS', phase: 'surface', desc: 'Ring-shaped leviathan pens, half under the sea' },
  foundry_belt: { name: 'THE HOLLOW ROCK', phase: 'space', desc: 'An asteroid that opens to launch carriers' },
  cradle: { name: 'THE CRADLE SPIRE', phase: 'surface', desc: 'The spire where the Lattice was born' },
  aurum: { name: 'THE GOLD MOUNTAIN', phase: 'surface', desc: 'A gold mountain with a small ship lodged in it' },
  requiem: { name: 'THE FROZEN GATE', phase: 'surface', desc: 'A fortress gate in rose ice, doors frozen open' },
  zenith: { name: 'THE BROKEN SPIRE', phase: 'surface', desc: 'A broken spire and its optical bench' },
  crown_halo: { name: 'WRECK OF THE IRON CROWN', phase: 'space', desc: 'The Iron Crown, its reactor still glowing' }
};

// a row of lit windows along x (count n, spacing d) at (x0, y, z)
function windows(g, x0, y, z, n, d, c, w, h) { for (let i = 0; i < n; i++) g.box(w || 2.2, h || 1.1, 0.4, x0 + i * d, y, z, c || [1.7, 1.4, 0.7]); }
const LB = {
  cinderhold(k, col) {
    for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + i * 0.7 / 6) * 2 - Math.PI * 0.3; const x = Math.cos(a) * 70, z = Math.sin(a) * 70;
      k.cyl(12, 12, 2, 12, x, 1, z, C.dark).tor(10, 0.5, x, 2.2, z, C.lamp, Math.PI / 2); col.push([x, 2, z, 12]); }
    k.box(10, 24, 10, 0, 12, -10, C.hull).box(14, 3, 14, 0, 25, -10, C.white).box(12, 2, 0.4, 0, 22, -17.2, C.glass); col.push([0, 12, -10, 12]);
  },
  rustmoor(k, col, g) {
    k.box(150, 34, 40, 0, 17, 0, C.rust, 0, 0, 0).box(150, 4, 42, 0, 36, 0, C.dark).box(30, 50, 12, 40, 12, 26, C.hull, Math.PI / 2 * 0.1)
      .box(160, 2, 8, 0, 2, -24, C.dark).cyl(6, 8, 20, 10, -82, 17, 0, C.dark, 0, 0, Math.PI / 2);
    for (let i = -3; i <= 3; i++) k.box(3, 36, 44, i * 20, 17, 0, C.dark);
    col.push([-50, 17, 0, 24], [0, 17, 0, 24], [50, 17, 0, 24]);
    windows(g, -66, 26, 20.4, 23, 6, [1.5, 0.9, 0.4], 2, 1); windows(g, -66, 10, 20.4, 23, 6, [0.4, 1.2, 1.6], 2, 0.8);
    g.box(4, 4, 4, -82, 17, 0, [2.4, 1.0, 0.3]);
  },
  pells_rest(k, col) {
    const isl = [[-120, 0], [0, 30], [120, -10]];
    for (const [x, z] of isl) { k.cyl(30, 40, 8, 10, x, 2, z, C.sand).box(10, 7, 8, x, 9, z, C.wood).cone(8, 5, 4, x, 15, z, C.red, 0, Math.PI / 4); col.push([x, 4, z, 30]); }
    for (let i = 0; i < 24; i++) { const x = -110 + i * 10; k.box(10.5, 1, 5, x, 4, (x < 0 ? 15 : 10), C.wood).cyl(0.6, 0.6, 8, 5, x, 0, 12, C.dark); }
  },
  hask(k, col) {
    k.box(6, 40, 6, -20, 20, 0, C.dark).box(6, 40, 6, 20, 20, 0, C.dark).box(48, 4, 6, 0, 40, 0, C.dark).cyl(5, 5, 6, 12, 0, 44, 0, C.red, Math.PI / 2)
      .box(16, 9, 12, 60, 4.5, 20, C.red).cone(12, 6, 4, 60, 12, 20, C.white, 0, Math.PI / 4).box(3, 2, 0.3, 60, 5, 13.9, C.lamp);
    for (let i = 0; i < 12; i++) k.cyl(0.4, 0.4, 5, 5, -60 - i * 30, 2.5, 30 + (i % 2) * 14, C.orange);
    col.push([0, 20, 0, 22], [60, 5, 20, 12]);
  },
  ashen_drift(k, col) {
    k.box(40, 22, 110, 0, 0, 0, C.rust).box(42, 6, 30, 0, 14, 30, C.dark).box(8, 160, 8, 70, 30, -20, C.hull, 0, 0, 0.35).box(30, 6, 6, 92, 100, -20, C.hull, 0, 0, 0.9);
    col.push([0, 0, -30, 30], [0, 0, 30, 30]);
  },
  marrow_sea(k, col, g) {
    for (let i = 0; i < 9; i++) { const a = -0.9 + i * 0.225; const x = Math.sin(a) * 140, z = -Math.cos(a) * 140 + 140;
      k.box(34, 18, 26, x, 0, z, i === 6 ? C.dark : C.white, 0, -a).box(30, 2, 1, x, 4, z - 13.5, i === 6 ? C.dark : C.lamp, 0, -a); col.push([x, 0, z, 20]);
      if (i !== 6) for (let r = 0; r < 3; r++) g.box(30, 1.4, 0.6, x, -4 + r * 4, z - 13.6, [1.6, 1.7, 1.9], 0, -a); }
    g.box(6, 6, 6, 0, 20, 140, [2.6, 0.4, 0.4]);
    k.tor(140, 2.5, 0, -10, 140, C.hull, Math.PI / 2, 0, 0, 1.8, 30);
  },
  glasswater(k, col) {
    k.cyl(1.2, 2, 80, 6, 0, 20, 0, C.hull).box(14, 3, 14, 0, -18, 0, C.dark).sph(4, 0, 62, 0, C.cyan).box(160, 1.5, 160, 0, 2, 0, C.ice);
    col.push([0, 30, 0, 6]);
  },
  verdance(k, col) {
    k.box(80, 6, 60, 0, 24, 0, C.hull).box(84, 1.5, 64, 0, 28, 0, C.guild);
    for (const x of [-34, 34]) for (const z of [-24, 24]) k.cyl(2.5, 3, 24, 8, x, 12, z, C.dark);
    k.cyl(10, 10, 30, 12, -15, 40, 0, C.hull).cyl(10, 10, 30, 12, 15, 40, 0, C.hull).box(60, 12, 40, 0, 4, 0, C.dark).box(56, 1, 36, 0, 10, 0, C.blue);
    col.push([0, 24, 0, 40]);
  },
  tidewell_prime(k, col) {
    for (let i = 0; i < 5; i++) { const x = -160 + i * 80; k.cyl(5, 8, 90, 8, x, 45, 0, C.hull).box(30, 3, 22, x, 60, 0, C.dark).box(30, 1, 22, x, 70, 0, C.white).sph(3, x, 94, 0, C.cyan); col.push([x, 45, 0, 10]); }
  },
  brine_ring(k, col) {
    for (let i = 0; i < 4; i++) { const x = -90 + i * 60, y = (i % 2) * 30 - 15;
      k.box(30, 22, 30, x, y, 0, C.ice).box(10, 10, 10, x, y + 16, 0, C.hull).cyl(0.4, 0.4, 120, 4, x, y + 76, 0, C.dark); col.push([x, y, 0, 20]); }
  },
  l4332(k, col) {
    k.cone(50, 160, 7, 0, 80, 0, C.basalt).cyl(32, 40, 10, 9, 0, 150, 0, C.basalt).tor(30, 3, 0, 156, 0, C.gold, Math.PI / 2)
      .box(18, 10, 14, 90, 5, 30, C.dark).cyl(9, 9, 30, 10, 90, 5, 55, C.basalt, Math.PI / 2).sph(3, 90, 14, 30, C.orange);
    col.push([0, 60, 0, 42], [90, 5, 30, 12]);
  },
  scorchmere(k, col) {
    for (const [x, z] of [[-50, 0], [0, -40], [50, 10]]) { k.cyl(10, 18, 120, 9, x, 60, z, C.basalt).cyl(9, 9, 4, 9, x, 121, z, C.orange); col.push([x, 50, z, 18]); }
    k.box(70, 6, 30, 0, 70, 50, C.basalt); col.push([0, 70, 50, 30]);
  },
  ashveil(k, col) {
    for (let i = 0; i < 8; i++) { const x = (i % 4) * 26 - 39, z = Math.floor(i / 4) * 30 - 15;
      k.box(20, 0.6, 18, x, 9, z, i % 2 ? C.orange : C.red, 0.1).cyl(0.5, 0.5, 9, 4, x - 9, 4.5, z - 8, C.wood).cyl(0.5, 0.5, 9, 4, x + 9, 4.5, z + 8, C.wood).box(6, 3, 4, x, 1.5, z, C.wood); }
    col.push([0, 5, 0, 50]);
  },
  obsidian_crown(k, col) {
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = Math.cos(a) * 60, z = Math.sin(a) * 60, h = 90 + (i % 3) * 40;
      k.cone(10, h, 5, x, h / 2, z, C.gold); col.push([x, h / 3, z, 12]); }
    k.cyl(40, 46, 8, 8, 0, 4, 0, C.basalt).cyl(28, 32, 8, 8, 0, 12, 0, C.basalt).cyl(16, 20, 8, 8, 0, 20, 0, C.basalt);
    col.push([0, 10, 0, 40]);
  },
  wyrms_teeth(k, col) {
    k.cone(30, 140, 5, -60, 0, 0, C.basalt, 0, 0, 0.5).cone(30, 140, 5, 60, 0, 0, C.basalt, 0, 0, -0.5)
      .box(16, 12, 60, 0, 0, 0, C.red).box(18, 6, 14, 0, 9, -10, C.dark).box(10, 10, 10, 0, -8, 18, C.dark);
    col.push([0, 0, 0, 30], [-60, 0, 0, 32], [60, 0, 0, 32]);
  },
  shardlight(k, col) {
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = Math.cos(a) * 55, z = Math.sin(a) * 55;
      k.cone(5, 34, 5, x, 17, z, C.crystal).sph(2, x, 36, z, C.magenta); col.push([x, 14, z, 6]); }
  },
  prism_deep(k, col) {
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) {
      k.box(8, 70, 40, s * 70, 35, -140 + i * 40, [0.2, 0.32, 0.25]).box(1, 4, 38, s * 65.5, 20 + (i % 4) * 12, -140 + i * 40, [0.4, 1.8, 0.8]);
      col.push([s * 70, 35, -140 + i * 40, 24]);
    }
  },
  whisperfrost(k, col) {
    k.box(40, 120, 40, 0, 40, 0, C.hull).box(44, 6, 44, 0, 100, 0, C.dark).box(120, 3, 6, 50, 70, 0, C.dark, 0, 0, -0.15).box(100, 3, 6, -40, 55, 10, C.dark, 0, 0.4, 0.1)
      .box(140, 40, 140, 0, -2, 0, [0.55, 0.45, 0.85]);
    col.push([0, 40, 0, 30]);
  },
  halcyon(k, col) {
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, x = Math.cos(a) * 45, z = Math.sin(a) * 45;
      k.cyl(1, 1.4, 40, 5, x, 20, z, C.wood).cyl(9, 9, 1.5, 10, x, 40, z, C.wood).sph(2.4, x, 44, z, C.lamp); col.push([x, 20, z, 9]); }
  },
  singing_belt(k, col) {
    k.cyl(18, 60, 70, 10, 0, 0, 0, C.crystal).sph(18, 0, 35, 0, C.crystal).box(8, 8, 8, 0, -20, 0, C.hull).sph(3, 0, -20, 0, C.cyan);
    col.push([0, 10, 0, 50]);
  },
  forge_omega(k, col) {
    k.box(30, 120, 30, -60, 0, 0, C.dark).box(30, 120, 30, 60, 0, 0, C.dark).box(150, 26, 34, 0, 60, 0, C.dark)
      .box(36, 30, 36, -60, -60, 0, C.hull).box(36, 30, 36, 60, -60, 0, C.hull);
    for (let i = 0; i < 4; i++) k.box(14, 18, 36, -45 + i * 30, 40, 0, C.hull);
    col.push([-60, 0, 0, 26], [60, 0, 0, 26], [0, 60, 0, 40]);
  },
  ironreach(k, col) {
    k.box(40, 30, 130, 0, 10, 0, [0.38, 0.42, 0.46], 0.35, 0.2).cone(20, 50, 4, 0, 40, -68, [0.38, 0.42, 0.46], -1.1, Math.PI / 4).box(12, 20, 20, 0, 34, 20, C.dark, 0.35, 0.2);
    col.push([0, 14, -20, 30], [0, 14, 30, 30]);
  },
  dreadmoor(k, col) {
    k.cyl(52, 52, 4, 16, 0, 2, 0, C.dark);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; k.box(2, 48, 2, Math.cos(a) * 48, 24, Math.sin(a) * 48, C.hull, 0, -a, Math.cos(a) * 0.5); }
    k.tor(36, 1.2, 0, 44, 0, C.hull, Math.PI / 2).box(30, 30, 30, 0, 15, 0, C.guild);
    col.push([0, 20, 0, 52]);
  },
  null_basin(k, col) {
    for (let i = 0; i < 3; i++) { const x = -110 + i * 110; k.tor(34, 4, x, 4, 0, C.dark, Math.PI / 2).cyl(3, 3, 30, 6, x + 34, 4, 0, C.rust).cyl(3, 3, 30, 6, x - 34, 4, 0, C.rust); col.push([x + 34, 4, 0, 6], [x - 34, 4, 0, 6]); }
    k.box(30, 20, 20, 0, 10, 70, C.hull).box(10, 8, 0.4, 0, 12, 59.8, C.lamp); col.push([0, 10, 70, 18]);
  },
  foundry_belt(k, col, g) {
    k.ico(110, 0, 0, 0, C.rock, 1).box(60, 50, 200, 0, 0, 60, C.dark).box(64, 8, 4, 0, 30, 162, C.lamp).box(64, 8, 4, 0, -30, 162, C.lamp);
    g.box(58, 44, 1, 0, 0, 160.4, [1.2, 0.55, 0.2]);
    for (let i = 0; i < 6; i++) g.box(3, 3, 3, -24 + i * 9.6, 26, 163, [2.6, 2.2, 1.2]);
    col.push([0, 0, -40, 100], [-80, 0, 30, 60], [80, 0, 30, 60]);
  },
  cradle(k, col) {
    k.cyl(4, 14, 260, 8, 0, 130, 0, C.white).cyl(18, 18, 6, 12, 0, 200, 0, C.hull).sph(8, 0, 268, 0, C.cyan).tor(30, 2, 0, 140, 0, C.cyan, Math.PI / 2);
    col.push([0, 60, 0, 16], [0, 160, 0, 12]);
  },
  aurum(k, col) {
    k.cone(130, 220, 7, 0, 110, 0, C.gold).box(8, 5, 20, 40, 120, 30, C.white, 0.4, 0.6, 0.3).box(5, 1, 6, 42, 123, 22, C.glass, 0.4, 0.6, 0.3);
    col.push([0, 60, 0, 100], [0, 150, 0, 50]);
  },
  requiem(k, col) {
    k.box(30, 90, 30, -50, 45, 0, [0.85, 0.6, 0.7]).box(30, 90, 30, 50, 45, 0, [0.85, 0.6, 0.7]).box(130, 20, 30, 0, 100, 0, [0.85, 0.6, 0.7])
      .box(34, 70, 4, -24, 35, -20, C.dark, 0, 0.9).box(34, 70, 4, 24, 35, -20, C.dark, 0, -0.9);
    col.push([-50, 45, 0, 22], [50, 45, 0, 22]);
  },
  zenith(k, col) {
    k.cyl(6, 16, 150, 8, 0, 75, 0, [0.75, 0.8, 0.55]).box(16, 30, 16, 14, 150, 0, [0.75, 0.8, 0.55], 0, 0, -0.6)
      .box(40, 4, 10, 260, 2, 0, C.dark).cyl(5, 5, 6, 10, 250, 8, 0, C.cyan, 0, 0, Math.PI / 2).cyl(5, 5, 6, 10, 270, 8, 0, C.cyan, 0, 0, Math.PI / 2);
    col.push([0, 60, 0, 18], [260, 4, 0, 20]);
  },
  crown_halo(k, col, g) {
    const HULL = [0.36, 0.08, 0.09], PLATE = [0.22, 0.06, 0.07], RIB = [0.13, 0.12, 0.14], ROT = [0.15, 0.25, 0.35];
    // fore section: long armoured hull, ribs, a bridge tower, turrets
    k.box(64, 34, 210, 0, 0, -20, HULL, ROT[0], ROT[1], ROT[2]);
    for (let i = 0; i < 9; i++) k.box(70, 38, 4, 0, 0, -110 + i * 24, RIB, ROT[0], ROT[1], ROT[2]);
    for (let i = 0; i < 6; i++) k.box(66, 3, 30, 0, 18, -100 + i * 34, PLATE, ROT[0], ROT[1], ROT[2]);
    k.box(18, 30, 26, 0, 30, 30, [0.18, 0.17, 0.2], ROT[0], ROT[1], ROT[2]).box(26, 4, 30, 0, 46, 30, RIB, ROT[0], ROT[1], ROT[2]);
    for (const x of [-22, 22]) for (const z of [-80, -30]) k.cyl(4, 5, 6, 8, x, 20, z, RIB, ROT[0], ROT[1], ROT[2]).cyl(1.2, 1.2, 22, 6, x, 22, z - 12, RIB, ROT[0] + Math.PI / 2, ROT[1], ROT[2]);
    // aft section torn off and drifting: engine bells
    k.box(60, 30, 90, 40, 70, 190, HULL, 0.7, 0.1, 0.2);
    for (let i = 0; i < 3; i++) k.cyl(10, 14, 18, 10, 22 + i * 18, 60, 240, RIB, 0.7 + Math.PI / 2, 0.1, 0.2);
    // the exposed reactor
    k.tor(18, 2.4, 0, -6, 104, RIB, 0.4, 0.2, 0.3);
    g.sph(12, 0, -6, 104, [3.0, 1.3, 0.35], 14, 10);
    // lit windows down the flank, flicker of fires
    for (let i = 0; i < 14; i++) for (const sx of [-32.6, 32.6]) g.box(0.6, 1.8, 5, sx, 4, -112 + i * 14, [1.8, 1.2, 0.5]);
    g.box(6, 2, 6, 30, 40, 30, [3, 0.9, 0.3]); g.box(4, 2, 4, 50, 82, 170, [3, 0.9, 0.3]);
    col.push([0, 0, -90, 40], [0, 0, 0, 40], [0, -6, 104, 24], [40, 70, 190, 40]);
  }
};
export function buildLandmark(locId) {
  const L = LANDMARKS[locId], f = LB[locId];
  if (!L || !f) return null;
  const k = K(), col = [], g = K();
  f(k, col, g);
  const mesh = k.mesh();
  mesh.name = 'or:landmark:' + locId;
  const group = new THREE.Group();
  group.add(mesh);
  if (g.n) { const gm = g.mesh(glowMat()); gm.name = 'or:landmark-glow'; group.add(gm); }
  mesh.geometry.computeBoundingSphere();
  return { group, colliders: col.map(c => ({ x: c[0], y: c[1], z: c[2], r: c[3] })), phase: L.phase, radius: mesh.geometry.boundingSphere.radius, name: L.name };
}
