// Frontier campaign galaxy: 6 star systems × (4 planets + 1 asteroid belt) = 24 planets and 6 belts.
// Pure data (no three.js) so node tools can read it too (web/tools/gen-docs.mjs → docs/GALAXY.md).
// Story: docs/STORY.md.
//
// Planet  { id, kind: 'planet', sys, name, title, env, variant: { hue, sat, light }, gravity?, danger 1..6, desc,
//           orbit: { hollow, monsters: [[type, n]], derelicts }, surface: { hollow, outpost, monsters, derelicts } }
// Belt    { id, kind: 'belt', sys, name, desc, danger, tint, orbit: {...} }
//   env      base environment preset (world/environments.js); variant recolours it (hue shift in degrees, saturation and
//            lightness multipliers) so every planet looks different even when two share a terrain type.
//   hollow   size of the pirate (Red Corsair) presence (patrol squads in orbit, outpost guards on the surface), 0..5
//   outpost  shield generators of a pirate outpost on the surface (0 = none); destroying them pays out
//   monsters [[enemy type, count]]: drake, leviathan, swarmer, stalker, sentinel (entities/enemies.js)
//   derelicts abandoned ships to salvage (entities/derelicts.js); regenerated on every visit

export const SYSTEMS = [
  { id: 'cinder', name: 'CINDER VERGE', star: 'yellow', rgb: [1.0, 0.86, 0.62], chapter: 1, veil: false, map: [0.12, 0.62],
    desc: 'A quiet yellow star at the edge of the Reach. Home to Cinderhold colony and the Ashen Drift, the graveyard of the Severance war.' },
  { id: 'tidewell', name: 'TIDEWELL', star: 'blue', rgb: [0.62, 0.76, 1.0], chapter: 2, veil: false, map: [0.28, 0.3],
    desc: 'Ocean worlds under a hard blue star. The Lantern Guild keeps the free colonies alive here, barely.' },
  { id: 'drakon', name: "DRAKON'S REACH", star: 'red giant', rgb: [1.0, 0.42, 0.26], chapter: 3, veil: false, map: [0.44, 0.7],
    desc: 'A swollen red giant and its molten worlds. The Aurum Drakes nest on L4332. Corsair poachers hunt them for their golden bones.' },
  { id: 'glasswind', name: 'GLASSWIND', star: 'white', rgb: [1.0, 0.97, 0.93], chapter: 4, veil: true, map: [0.62, 0.34],
    desc: 'Beyond the Veil. Crystal worlds that sing, guarded by the Choir, and the ruins of the Lattice Assembly.' },
  { id: 'hollow', name: 'CORSAIR EXPANSE', star: 'dying orange', rgb: [1.0, 0.55, 0.3], chapter: 5, veil: true, map: [0.78, 0.66],
    desc: 'Pirate country. Fortress worlds, shipyards built from stolen hulls, and the beasts the Corsairs keep.' },
  { id: 'cradle', name: 'THE CRADLE', star: 'blue-white', rgb: [0.8, 0.9, 1.0], chapter: 6, veil: true, map: [0.9, 0.28],
    desc: 'Where the Lattice began. The Corsair King\'s flagship, the Iron Crown, waits here.' }
];

const P = (id, sys, name, title, env, variant, danger, desc, orbit, surface, extra) =>
  Object.assign({ id, kind: 'planet', sys, name, title, env, variant, danger, desc, orbit, surface }, extra || {});
const B = (id, sys, name, danger, tint, desc, orbit, extra) =>
  Object.assign({ id, kind: 'belt', sys, name, title: 'ASTEROID BELT', danger, tint, desc, orbit }, extra || {});
const O = (hollow, monsters, derelicts) => ({ hollow, monsters: monsters || [], derelicts: derelicts == null ? 4 : derelicts });
const SF = (hollow, outpost, monsters, derelicts) => ({ hollow, outpost, monsters: monsters || [], derelicts: derelicts == null ? 3 : derelicts });

export const LOCATIONS = [
  // ---------------- 1 · CINDER VERGE ----------------
  P('cinderhold', 'cinder', 'CINDERHOLD', 'Colony world', 'desert', { hue: 0, sat: 1, light: 1 }, 1,
    'Red dunes, mesas and a stubborn mining colony. Brann\'s Workshop is here.',
    O(1, [], 4), SF(0, 0, [['stalker', 2]], 3), { home: true }),
  P('rustmoor', 'cinder', 'RUSTMOOR', 'Scrap wastes', 'desert', { hue: -14, sat: 1.15, light: 0.9 }, 1,
    'Rust-coloured wastes full of war scrap. Pirate scavengers strip the wrecks for parts.',
    O(2, [], 4), SF(1, 3, [['stalker', 2]], 4), { gravity: 10 }),
  P('pells_rest', 'cinder', "PELL'S REST", 'Fishing colony', 'ocean', { hue: 12, sat: 1, light: 1.05 }, 1,
    'Warm shallow seas and island villages. Something large has been taking the fishing boats.',
    O(1, [], 4), SF(0, 0, [['leviathan', 1]], 3)),
  P('hask', 'cinder', 'HASK', 'Frozen mining moon', 'ice', { hue: -12, sat: 1, light: 0.95 }, 2,
    'Glaciers over abandoned mine shafts. Stalkers nest in the old tunnels.',
    O(1, [], 4), SF(1, 3, [['stalker', 3]], 3)),
  B('ashen_drift', 'cinder', 'THE ASHEN DRIFT', 1, 0.06,
    'The graveyard of the Severance war: thousands of wrecks tumbling through a band of grey rock.',
    O(2, [], 10)),

  // ---------------- 2 · TIDEWELL ----------------
  P('marrow_sea', 'tidewell', 'MARROW SEA', 'Guild capital', 'ocean', { hue: 28, sat: 1, light: 1 }, 2,
    'Teal oceans and floating cities. The Lantern Guild\'s convoys gather in orbit.',
    O(3, [], 4), SF(0, 0, [['leviathan', 2]], 3)),
  P('glasswater', 'tidewell', 'GLASSWATER', 'Frozen lakes', 'ice', { hue: 22, sat: 1.2, light: 1 }, 2,
    'Lakes frozen as clear as glass, and stalkers hunting under the ice.',
    O(1, [], 4), SF(1, 3, [['stalker', 3]], 3)),
  P('verdance', 'tidewell', 'VERDANCE', 'Hive jungle', 'jungle', { hue: 0, sat: 1, light: 1 }, 3,
    'Giant trees over toxic swamps. A hive has overrun the Guild outpost.',
    O(1, [], 4), SF(0, 0, [['swarmer', 10], ['stalker', 1]], 3)),
  P('tidewell_prime', 'tidewell', 'TIDEWELL PRIME', 'Storm world', 'ocean', { hue: -35, sat: 1.1, light: 0.85 }, 3,
    'Endless storms over a violet sea. Leviathans surface with the lightning.',
    O(3, [], 4), SF(0, 0, [['leviathan', 2], ['swarmer', 4]], 3)),
  B('brine_ring', 'tidewell', 'THE BRINE RING', 2, 0.55,
    'Icy rocks, Guild mining rigs, and the Void Leviathans that hunt them.',
    O(1, [['leviathan', 2]], 9)),

  // ---------------- 3 · DRAKON'S REACH ----------------
  P('l4332', 'drakon', 'L4332', 'Dragon homeworld', 'lava', { hue: 14, sat: 1.15, light: 1.08 }, 4,
    'A molten world under the red giant. The Aurum Drakes nest in its volcanoes, and their Golden Matriarch rules the lava fields.',
    O(1, [['drake', 3]], 4), SF(1, 3, [['drake', 4]], 3), { gravity: 12, dragons: true }),
  P('scorchmere', 'drakon', 'SCORCHMERE', 'Drake hatcheries', 'lava', { hue: -12, sat: 1, light: 0.9 }, 3,
    'Deep red lava seas where young drakes hatch. Corsair poachers work the edges.',
    O(2, [['drake', 2]], 4), SF(1, 3, [['drake', 3], ['stalker', 2]], 3)),
  P('ashveil', 'drakon', 'ASHVEIL', 'Ash deserts', 'desert', { hue: -22, sat: 0.35, light: 0.75 }, 3,
    'Grey dunes buried under centuries of volcanic ash. Stalkers hide in the drifts.',
    O(1, [['drake', 1]], 4), SF(0, 0, [['stalker', 4], ['drake', 1]], 4)),
  P('obsidian_crown', 'drakon', 'OBSIDIAN CROWN', 'Dragon graveyard', 'crystal', { hue: 150, sat: 0.9, light: 0.95 }, 4,
    'Golden crystal spires grown from the bones of ancient dragons.',
    O(1, [['drake', 1]], 4), SF(0, 0, [['drake', 2], ['sentinel', 2]], 4)),
  B('wyrms_teeth', 'drakon', "THE WYRM'S TEETH", 3, 0.02,
    'Volcanic shards thrown off the red giant. Drakes nest here between hunts, among the wrecks of the hunters they caught.',
    O(2, [['drake', 3]], 9)),

  // ---------------- 4 · GLASSWIND (beyond the Veil) ----------------
  P('shardlight', 'glasswind', 'SHARDLIGHT', 'Singing crystal', 'crystal', { hue: 0, sat: 1, light: 1 }, 4,
    'Violet crystal plateaus that hum in the wind. The Choir guards them.',
    O(1, [['sentinel', 2]], 4), SF(0, 0, [['sentinel', 6]], 3)),
  P('prism_deep', 'glasswind', 'PRISM DEEP', 'Emerald crystal', 'crystal', { hue: -140, sat: 1.05, light: 1 }, 5,
    'Green crystal canyons. Swarms feed on the light.',
    O(1, [['sentinel', 1]], 4), SF(0, 0, [['sentinel', 4], ['swarmer', 6]], 3)),
  P('whisperfrost', 'glasswind', 'WHISPERFROST', 'Violet ice', 'ice', { hue: 45, sat: 1.1, light: 0.95 }, 4,
    'Violet glaciers over the buried archives of the Lattice Assembly.',
    O(1, [], 4), SF(0, 0, [['stalker', 3], ['sentinel', 2]], 4)),
  P('halcyon', 'glasswind', 'HALCYON', 'Blue jungle', 'jungle', { hue: 95, sat: 1, light: 1 }, 5,
    'A sapphire jungle that glows at dusk. The hives here are old and huge.',
    O(1, [], 4), SF(0, 0, [['swarmer', 10], ['stalker', 2]], 3)),
  B('singing_belt', 'glasswind', 'THE SINGING BELT', 4, 0.74,
    'Crystal asteroids ring like bells as they collide. An intact Lattice relay hides inside.',
    O(1, [['sentinel', 3]], 9)),

  // ---------------- 5 · CORSAIR EXPANSE ----------------
  P('forge_omega', 'hollow', 'FORGE OMEGA', 'Pirate fortress', 'lava', { hue: 180, sat: 1, light: 1 }, 5,
    'Cold cyan fire and endless factories. The Corsairs refit their fleet here.',
    O(4, [], 4), SF(2, 4, [], 3)),
  P('ironreach', 'hollow', 'IRONREACH', 'Steel deserts', 'desert', { hue: 190, sat: 0.5, light: 0.9 }, 5,
    'Blue-grey dunes stripped for metal. Pirate tank columns patrol the plains.',
    O(2, [], 4), SF(3, 4, [['stalker', 3]], 3)),
  P('dreadmoor', 'hollow', 'DREADMOOR', 'Bio-labs', 'jungle', { hue: 170, sat: 1.1, light: 0.9 }, 6,
    'Purple toxic jungle around the Corsairs\' smuggling dens. The swarms here are their guard dogs.',
    O(2, [['swarmer', 4]], 4), SF(1, 3, [['swarmer', 12], ['stalker', 2]], 3)),
  P('null_basin', 'hollow', 'NULL BASIN', 'Dead sea', 'ocean', { hue: -80, sat: 0.9, light: 0.6 }, 6,
    'A dark green sea where corrupted leviathans circle.',
    O(2, [['leviathan', 2]], 4), SF(0, 0, [['leviathan', 3]], 3)),
  B('foundry_belt', 'hollow', 'THE FOUNDRY BELT', 5, 0.08,
    'Shipyards anchored in the rocks, building carriers around the clock.',
    O(5, [], 8)),

  // ---------------- 6 · THE CRADLE ----------------
  P('cradle', 'cradle', 'CRADLE', 'Garden world', 'ocean', { hue: -10, sat: 1, light: 1.05 }, 5,
    'Where the Lattice was born: blue seas and the Cradle Spire.',
    O(2, [], 4), SF(0, 0, [['leviathan', 1], ['swarmer', 4]], 3)),
  P('aurum', 'cradle', 'AURUM', 'Golden crystal', 'crystal', { hue: 150, sat: 1.2, light: 1.15 }, 6,
    'A world of living gold where the Aurum Drakes were born. Their elders still circle it.',
    O(1, [['drake', 4]], 4), SF(0, 0, [['drake', 4], ['sentinel', 3]], 4), { dragons: true }),
  P('requiem', 'cradle', 'REQUIEM', 'Rose ice', 'ice', { hue: 130, sat: 1, light: 1 }, 6,
    'Pink glaciers over the Corsair King\'s hidden fortress.',
    O(3, [], 4), SF(2, 4, [['stalker', 4], ['sentinel', 2]], 3)),
  P('zenith', 'cradle', 'ZENITH', 'Lattice spire', 'desert', { hue: 70, sat: 0.8, light: 1 }, 6,
    'Lime dunes and the broken spire of the first hyperlane.',
    O(2, [], 4), SF(2, 4, [['stalker', 4]], 4)),
  B('crown_halo', 'cradle', 'THE CROWN HALO', 6, 0.6,
    'A halo of wreckage around the Iron Crown\'s anchorage.',
    O(5, [['sentinel', 2]], 8))
];

export const LOC = {};
for (const l of LOCATIONS) LOC[l.id] = l;
export const SYS = {};
for (const s of SYSTEMS) { SYS[s.id] = s; s.locations = LOCATIONS.filter(l => l.sys === s.id).map(l => l.id); }

export const START_LOCATION = 'cinderhold';
export const systemOf = id => (LOC[id] ? SYS[LOC[id].sys] : null);
// difficulty used by enemies (0 at danger 1, 3.0 at danger 6), on surfaces +0.2
export const dangerToDifficulty = d => Math.max(0, (d - 1) * 0.6);
// planets as seen from orbit: radius of a sibling seen in the backdrop
export const BACKDROP_R = { desert: 520, ice: 480, lava: 560, jungle: 600, ocean: 640, crystal: 500 };
// planet ids grouped by system, in order (galaxy map)
export function locationsOf(sysId) { return SYS[sysId] ? SYS[sysId].locations.map(id => LOC[id]) : []; }
