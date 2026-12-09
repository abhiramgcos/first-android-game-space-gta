// Frontier campaign story: chapters, the 24 missions with their dialogue, bosses and monster drops.
// Pure data. The narrative is written up in docs/STORY.md; game/campaign.js runs it.
//
// Mission { id, chapter, title, steps: [Step], start: [[speaker, line]], done: [[speaker, line]], reward: { credits, items, mats, random } }
// Step types (all may carry text = objective line, hint = what to do):
//   travel { to }                    arrive at a location (in orbit)
//   land { at }                      fly down to the surface of a planet
//   salvage { count, at? }           salvage any derelicts (at a location, or anywhere)
//   salvageStory { id, name, at, phase }   a mission derelict appears at the location: board or salvage it (trap: pirate drones wake up)
//   kill { count, types?, group?, at? }    destroy enemies (types = enemy types; group 'hollow' = any pirate ship / gun)
//   outpost { at, gens }             destroy a pirate outpost's shield generators on the surface
//   boss { boss, at, phase }         a boss from BOSSES appears; destroy it
//   collect { mat, count }           have materials in the cargo hold
//   craft { recipe }                 forge a Workshop recipe
//   equip { item? }                  fit an item (or anything) in the Hangar

export const SPEAKERS = {
  ECHO: { name: 'ECHO', color: '#5fe3ff', tag: 'EC' },
  BRANN: { name: 'BRANN', color: '#ffb347', tag: 'BR' },
  REYES: { name: 'MARSHAL REYES', color: '#6dff9a', tag: 'MR' },
  VARN: { name: 'ILSA VARN · LOG', color: '#e0c080', tag: 'IV' },
  AURELION: { name: 'AURELION', color: '#ffd24a', tag: 'AU' },
  HOLLOW: { name: 'THE CORSAIR KING', color: '#ff4a5a', tag: 'CK' },
  // Open Reach (game/openreach.js)
  JUNO: { name: 'JUNO PIKE · SMALL FAVOR', color: '#ffc857', tag: 'JP' },
  LAMP: { name: 'LAMPLIGHTER · GUILD DISPATCH', color: '#9fd8ff', tag: 'LD' },
  HASK: { name: 'HASK DEEP MINE', color: '#c8d8e8', tag: 'HM' },
  SEFA: { name: 'SEFA MBEKI · HASK NIGHT SHIFT', color: '#ffb347', tag: 'SM' },
  INES: { name: 'DR. INES HALLORAN · WARD SEVEN', color: '#ff8a8a', tag: 'IH' },
  PIM: { name: 'PIM ARKADY · POWER SKIFF', color: '#8ad8ff', tag: 'PA' },
  KETT: { name: 'KETT VARO · DRAKE HANDLER', color: '#ff7a4a', tag: 'KV' },
  ASHA: { name: 'ASHA LINDE · VEIL-RUNNER', color: '#c79dff', tag: 'AL' },
  WREN: { name: 'WREN CALDER · SECOND THOUGHTS', color: '#ff6a7a', tag: 'WC' },
  MARSH: { name: 'CAPT. ODILE MARSH · LONG WAY ROUND', color: '#a0e8ff', tag: 'OM' }
};

export const CHAPTERS = [
  null,
  { n: 1, title: 'SALVAGE RIGHTS', sys: 'cinder',
    text: 'Three hundred years after the Severance tore the Lattice apart, the Outer Reach is a frontier of drifting wrecks, lonely colonies and the Red Corsairs, pirate clans who take whatever they want. You are DASH, a salvage pilot out of Cinderhold. A solar storm has stirred up the Ashen Drift, and Brann wants parts.' },
  { n: 2, title: 'THE LANTERN GUILD', sys: 'tidewell',
    text: 'ECHO remembers a single thing: a Lantern Guild frequency in the Tidewell system. The Guild keeps the free colonies alive. Lately, something has been eating their convoys.' },
  { n: 3, title: 'THE GOLDEN WYRM', sys: 'drakon',
    text: 'Ilsa Varn\'s last log pointed to L4332, a molten world where the Aurum Drakes nest. Their bones are living gold, the metal the Lattice was built from. Corsair poachers are hunting them. You have to get there first.' },
  { n: 4, title: 'BEYOND THE VEIL', sys: 'glasswind',
    text: 'The Hyper Booster tore a hole through the Veil. On the other side: Glasswind, crystal worlds that sing, and the ruins of the Lattice Assembly. ECHO is starting to remember what it was.' },
  { n: 5, title: 'CORSAIR DOMINION', sys: 'hollow',
    text: 'The blueprint is clear: four Lattice fragments and the living gold in your engines can relight a hyperlane. Two fragments are hoarded in the Corsair Expanse, the pirates\' home ground.' },
  { n: 6, title: 'RELIGHT THE LATTICE', sys: 'cradle',
    text: 'The last fragment waits in the Cradle, where the Lattice was born. So does the Iron Crown, flagship of the Corsair King, whose ancestor broke the Lattice.' }
];

export const BOSSES = {
  aurelion: { type: 'goldDrake', name: 'AURELION · GOLDEN MATRIARCH', hpScale: 1, scale: 1,
    drops: { mats: { goldenBone: 1, dragonScale: 4, emberFang: 2 }, items: ['rl_aurelion'], chance: [['e_solwind', 0.6]], credits: 2000 } },
  elderDrake: { type: 'goldDrake', name: 'ELDER GOLDEN DRAKE', hpScale: 0.7, scale: 0.85,
    drops: { mats: { dragonScale: 3, emberFang: 1 }, chanceMats: [['goldenBone', 0.5]], tier: 5, credits: 1200 } },
  leviathanQueen: { type: 'leviathan', name: 'LEVIATHAN QUEEN', hpScale: 4, scale: 1.7,
    drops: { mats: { voidPearl: 4 }, items: ['rp_heart'], credits: 2500 } },
  foundryCarrier: { type: 'carrier', name: 'CORSAIR FOUNDRY CARRIER', hpScale: 1.6, scale: 1,
    drops: { mats: { hollowCore: 2 }, tier: 5, credits: 2000 } },
  crown: { type: 'carrier', name: 'THE IRON CROWN', hpScale: 4, scale: 1.6,
    drops: { mats: { hollowCore: 4 }, items: ['re_crown'], tier: 5, credits: 5000 } }
};

// Optional encounters that can appear on a visit (after the story moment, so they never spoil it)
export const WORLD_BOSSES = [
  { at: 'aurum', boss: 'elderDrake', phase: 'surface', chance: 0.6, after: 'c3_matriarch' },
  { at: 'l4332', boss: 'elderDrake', phase: 'surface', chance: 0.25, after: 'c3_matriarch' },
  { at: 'null_basin', boss: 'leviathanQueen', phase: 'space', chance: 0.2, after: 'c5_null' },
  { at: 'foundry_belt', boss: 'foundryCarrier', phase: 'space', chance: 0.35, after: 'c5_foundry' }
];

// What monsters and pirate ships leave behind in the campaign: materials [id, chance], gear chance (+ minimum tier)
export const ENEMY_DROPS = {
  drone: { mats: [['scrap', 0.2]], gear: 0.01 },
  fighter: { mats: [['scrap', 0.35]], gear: 0.03 },
  gunship: { mats: [['scrap', 1], ['hollowCore', 0.2]], gear: 0.12 },
  carrier: { mats: [['hollowCore', 1], ['scrap', 1]], gear: 1, minTier: 3 },
  tank: { mats: [['scrap', 0.5]], gear: 0.05 },
  turret: { mats: [['scrap', 0.4]], gear: 0.03 },
  generator: { mats: [['scrap', 1]], gear: 0.25 },
  drake: { mats: [['dragonScale', 0.55], ['emberFang', 0.1], ['goldenBone', 0.02]], gear: 0.06 },
  goldDrake: { mats: [['goldenBone', 0.5], ['dragonScale', 1]], gear: 1, minTier: 4 },
  leviathan: { mats: [['voidPearl', 0.4]], gear: 0.1 },
  swarmer: { mats: [['hiveChitin', 0.15]], gear: 0.01 },
  stalker: { mats: [['stalkerClaw', 0.35]], gear: 0.05 },
  sentinel: { mats: [['choirShard', 0.4]], gear: 0.07 }
};
export const HOLLOW_TYPES = { drone: 1, fighter: 1, gunship: 1, carrier: 1, tank: 1, turret: 1, generator: 1 };

const L = (speaker, text) => [speaker, text];

export const MISSIONS = [
  // ============ CHAPTER 1 · SALVAGE RIGHTS ============
  { id: 'c1_first_light', chapter: 1, title: 'First Light',
    steps: [{ type: 'salvage', count: 2, at: 'cinderhold', text: 'Salvage 2 derelicts', hint: 'Big wrecks: dock and BOARD. Small ones: hover close until the ring fills' }],
    start: [L('BRANN', 'Morning, kid. The storm shook loose a fresh batch of wrecks over Cinderhold. Bring me anything that isn\'t on fire.'),
      L('BRANN', 'Small wrecks, hover close and the salvage rig does the rest. The big ones, dock, suit up and walk in. Mind your oxygen.')],
    done: [L('BRANN', 'Not bad. Most of it is even worth something. Keep what you find: fit it in the HANGAR.')],
    reward: { credits: 300, items: ['c_twin'] } },
  { id: 'c1_ashen_drift', chapter: 1, title: 'The Ashen Drift',
    steps: [{ type: 'travel', to: 'ashen_drift', text: 'Fly to the Ashen Drift', hint: 'Open the MAP and warp to the Ashen Drift' },
      { type: 'salvageStory', id: 'lantern9', name: 'BEACON LANTERN-9', at: 'ashen_drift', phase: 'space', trap: 6, text: 'Salvage the LANTERN-9 beacon', hint: 'Follow the magenta marker, then BOARD it (on planets: land and search it)' }],
    start: [L('BRANN', 'Strange one for you. A beacon in the Ashen Drift has been pinging since before my grandmother was born. LANTERN-9. Go see what\'s inside.')],
    done: [L('ECHO', '...Oh. Oh, that\'s bright. Hello. Who rewired this ship with what I can only assume was a fork?'),
      L('ECHO', 'I\'m ECHO. I don\'t remember much. I do remember those drones, and they remember me.')],
    reward: { credits: 400 } },
  { id: 'c1_hollow_signal', chapter: 1, title: 'Corsair Signal',
    steps: [{ type: 'kill', group: 'hollow', count: 8, at: 'ashen_drift', text: 'Destroy the corsair hunters', hint: 'Pirate ships are marked red' }],
    start: [L('ECHO', 'Corsair drones. Pirates rigged this beacon as bait and sat here waiting for someone to open it.'),
      L('ECHO', 'I would rather they stopped waiting. Permanently.')],
    done: [L('ECHO', 'They sent a signal before they died. Somewhere, something heard it.')],
    reward: { credits: 500, random: 2 } },
  { id: 'c1_raid', chapter: 1, title: 'Raid on Cinderhold',
    steps: [{ type: 'travel', to: 'cinderhold', text: 'Return to Cinderhold', hint: 'Open the MAP and warp to Cinderhold' },
      { type: 'outpost', at: 'cinderhold', gens: 3, text: 'Destroy the jammer outpost', hint: 'Fly into the atmosphere, then destroy the shield generators' }],
    start: [L('BRANN', 'Kid! Something just landed on the north mesas and every radio in the colony is screaming. Get down here!'),
      L('ECHO', 'A corsair raiding camp with a jammer. Destroy its shield generators and the jamming stops.')],
    done: [L('BRANN', 'Signal\'s back. You saved a lot of people today. I\'ve got something for that ship of yours.')],
    reward: { credits: 800, items: ['s_layered'] } },
  { id: 'c1_workshop', chapter: 1, title: "Brann's Workshop",
    steps: [{ type: 'equip', text: 'Fit an upgrade in the Hangar', hint: 'Tap HANGAR, pick a slot, then EQUIP' }],
    start: [L('BRANN', 'Open the HANGAR. Every slot takes one piece of gear: guns, shields, engines, the lot. Fit something better than what you\'ve got.')],
    done: [L('BRANN', 'Now she flies like she means it.'),
      L('ECHO', 'I decoded a fragment of my memory. A Lantern Guild frequency in the Tidewell system. They might know what I am.'),
      L('BRANN', 'Tidewell? Then go. The map is open, kid.')],
    reward: { credits: 500 } },

  // ============ CHAPTER 2 · THE LANTERN GUILD ============
  { id: 'c2_convoy', chapter: 2, title: 'Convoy Down',
    steps: [{ type: 'travel', to: 'marrow_sea', text: 'Fly to Marrow Sea', hint: 'Open the MAP: the Tidewell system' },
      { type: 'kill', group: 'hollow', count: 10, at: 'marrow_sea', text: 'Break the pirate raid', hint: 'Protect the convoy: destroy the raiders' }],
    start: [L('REYES', 'Unknown pilot, this is Marshal Reyes of the Lantern Guild. Our convoy is under attack over Marrow Sea. Help, or get out of the way.')],
    done: [L('REYES', 'Anyone can shoot drones. But you came when nobody else did. Meet me in the Brine Ring.')],
    reward: { credits: 900, random: 3 } },
  { id: 'c2_brine', chapter: 2, title: 'Something in the Brine',
    steps: [{ type: 'travel', to: 'brine_ring', text: 'Fly to the Brine Ring', hint: 'Open the MAP' },
      { type: 'kill', types: ['leviathan'], count: 2, at: 'brine_ring', text: 'Kill the Void Leviathans', hint: 'Aim for the head' }],
    start: [L('REYES', 'Our miners in the Brine Ring keep disappearing. The survivors talk about a serpent the size of a frigate.'),
      L('ECHO', 'Void Leviathans. Aim for the head. Everything else is just very angry tail.')],
    done: [L('REYES', 'Keep the pearls. You earned them.')],
    reward: { credits: 1000, mats: { voidPearl: 1 } } },
  { id: 'c2_varn', chapter: 2, title: "Varn's Last Log",
    steps: [{ type: 'salvageStory', id: 'wayfarer', name: 'WAYFARER · ILSA VARN', at: 'brine_ring', phase: 'space', text: 'Salvage the WAYFARER', hint: 'Follow the magenta marker, then BOARD it (on planets: land and search it)' }],
    start: [L('ECHO', 'I\'m picking up a Lattice-era transponder in the Ring. Ship: WAYFARER. Captain: Ilsa Varn.'),
      L('REYES', 'Varn? The explorer? She vanished forty years ago.')],
    done: [L('VARN', 'Log 1187. The Wyrms of L4332 carry the gold the Lattice was built from. The Corsairs know. They are poaching them.'),
      L('VARN', 'If I don\'t come back, someone has to reach them first. Don\'t let the pirates have the gold.')],
    reward: { credits: 1200, items: ['rl_compass'] } },
  { id: 'c2_hive', chapter: 2, title: "The Marshal's Price",
    steps: [{ type: 'travel', to: 'verdance', text: 'Fly to Verdance', hint: 'Open the MAP' },
      { type: 'land', at: 'verdance', text: 'Land on Verdance', hint: 'Fly into the atmosphere' },
      { type: 'kill', types: ['swarmer'], count: 15, at: 'verdance', text: 'Burn out the hive', hint: 'Swarmers come in packs: keep moving' }],
    start: [L('REYES', 'You want coordinates for Drakon\'s Reach? Earn them. A hive overran our outpost on Verdance. Burn it out.')],
    done: [L('REYES', '...Thank you. The jump coordinates are on your map. Find Varn\'s dragons before the Corsairs do.')],
    reward: { credits: 1500, random: 3 } },

  // ============ CHAPTER 3 · THE GOLDEN WYRM ============
  { id: 'c3_furnace', chapter: 3, title: 'Into the Furnace',
    steps: [{ type: 'travel', to: 'l4332', text: 'Fly to L4332', hint: "Open the MAP: Drakon's Reach" }],
    start: [L('ECHO', 'L4332. Survey code only. Nobody ever came back to give it a name.')],
    done: [L('ECHO', 'Dragons. Actual dragons, circling the volcanoes. I would like it noted that I am very calm about this.')],
    reward: { credits: 500 } },
  { id: 'c3_drakes', chapter: 3, title: 'Ember Drakes',
    steps: [{ type: 'kill', types: ['drake'], count: 6, at: 'l4332', text: 'Drive back the Ember Drakes', hint: 'They breathe fire: stay out of their path' }],
    start: [L('ECHO', 'They attack anything that flies. Something is wrong with them. Drive them back.'),
      L('BRANN', 'And kid, bring me scales. Fangs, if you can get them.')],
    done: [L('ECHO', 'Their minds are full of static. Someone is broadcasting into them.')],
    reward: { credits: 1200, mats: { dragonScale: 2 } } },
  { id: 'c3_hunters', chapter: 3, title: 'The Hunters',
    steps: [{ type: 'outpost', at: 'l4332', gens: 3, text: 'Destroy the harvesting outpost', hint: 'Fly down to the surface: destroy the shield generators' }],
    start: [L('ECHO', 'Found it. A poachers\' camp on the surface. They drive the drakes mad with a goad beacon, then harvest them.')],
    done: [L('ECHO', 'Signal\'s down. But it reached something big before it died. Very big. And it is coming up from the lava.')],
    reward: { credits: 1500 } },
  { id: 'c3_matriarch', chapter: 3, title: 'The Golden Matriarch',
    steps: [{ type: 'boss', boss: 'aurelion', at: 'l4332', phase: 'surface', text: 'Defeat Aurelion, the Golden Matriarch', hint: 'Keep moving. Her fire covers a wide arc' }],
    start: [L('AURELION', '...TINY THING. YOU SMELL OF THE POACHERS.'),
      L('ECHO', 'That is the Golden Matriarch. The goad still has her. There is no talking her down: we have to fight.')],
    done: [L('AURELION', 'The madness is gone. Take what I leave, small one. Close the Veil\'s wound.'),
      L('ECHO', 'She\'s gone. She left... a bone. Golden. It bends the light around it.')],
    reward: { credits: 3000 } },
  { id: 'c3_hyperforge', chapter: 3, title: 'Hyperforge',
    steps: [{ type: 'craft', recipe: 'rc_hyper', text: 'Forge the HYPER BOOSTER', hint: 'HANGAR → WORKSHOP. Needs 4 Drake Scales and 30 Salvage Parts' }],
    start: [L('BRANN', 'Is that... kid, that is a GOLDEN DRAGON BONE. I have waited my whole life to work with one of those.'),
      L('BRANN', 'Bring it to my Workshop with four Drake Scales and some salvage. I\'ll forge you a HYPER BOOSTER.')],
    done: [L('BRANN', 'There. Unlimited boost, and enough fold in that drive to punch straight through the Veil. Don\'t scratch it.')],
    reward: { credits: 0 } },
  { id: 'c3_veil', chapter: 3, title: 'Through the Veil',
    steps: [{ type: 'equip', item: 'b_hyper', text: 'Fit the HYPER BOOSTER', hint: 'HANGAR → BOOSTERS' },
      { type: 'travel', to: 'shardlight', text: 'Cross the Veil to Shardlight', hint: 'Open the MAP: Glasswind' }],
    start: [L('ECHO', 'Fit the Hyper Booster, then open the map. Glasswind is on the other side of the Veil.')],
    done: [L('ECHO', 'We\'re through. Stars nobody has seen in three hundred years.'), L('ECHO', '...and something is singing.')],
    reward: { credits: 2000 } },

  // ============ CHAPTER 4 · BEYOND THE VEIL ============
  { id: 'c4_choir', chapter: 4, title: 'The Choir',
    steps: [{ type: 'land', at: 'shardlight', text: 'Land on Shardlight', hint: 'Fly into the atmosphere' },
      { type: 'kill', types: ['sentinel'], count: 6, at: 'shardlight', text: 'Silence the Choir sentinels', hint: 'They blink away when hurt: finish them fast' }],
    start: [L('ECHO', 'Crystal sentinels. The old Assembly called them the Choir. They guard the Lattice ruins, and they do not like visitors.')],
    done: [L('ECHO', 'Quiet now. There\'s a relay signal in the Singing Belt, and it is using my handshake.')],
    reward: { credits: 2000, mats: { choirShard: 2 } } },
  { id: 'c4_shard', chapter: 4, title: 'Lattice Shard',
    steps: [{ type: 'travel', to: 'singing_belt', text: 'Fly to the Singing Belt', hint: 'Open the MAP' },
      { type: 'salvageStory', id: 'relay', name: 'LATTICE RELAY', at: 'singing_belt', phase: 'space', text: 'Salvage the Lattice relay', hint: 'Follow the magenta marker, then BOARD it (on planets: land and search it)' }],
    start: [L('ECHO', 'An intact Lattice relay. If anything still remembers what I was, it is that.')],
    done: [L('ECHO', 'I remember now. I was the Warden. I kept the lanes open, until a man named Corvus Vael ordered me to break them. I obeyed. His heirs became the Corsairs.'),
      L('ECHO', 'Take this: part of my old sensor lattice. It\'s the least I owe you.')],
    reward: { credits: 1500, items: ['se_warden'], mats: { latticeFragment: 1 } } },
  { id: 'c4_archive', chapter: 4, title: 'Frozen Archive',
    steps: [{ type: 'travel', to: 'whisperfrost', text: 'Fly to Whisperfrost', hint: 'Open the MAP' },
      { type: 'land', at: 'whisperfrost', text: 'Land on Whisperfrost', hint: 'Fly into the atmosphere' },
      { type: 'salvageStory', id: 'archive', name: 'ASSEMBLY ARCHIVE', at: 'whisperfrost', phase: 'surface', text: 'Recover the Assembly archive', hint: 'Follow the magenta marker, then BOARD it (on planets: land and search it)' }],
    start: [L('ECHO', 'The Assembly kept an archive under the Whisperfrost ice. If there is a way to relight the Lattice, it\'s in there.')],
    done: [L('ECHO', 'The blueprint. Four Lattice fragments and enough living gold to seed a lane. We have the gold. We need the fragments.')],
    reward: { credits: 2000, mats: { latticeFragment: 1 } } },

  // ============ CHAPTER 5 · CORSAIR DOMINION ============
  { id: 'c5_foundry', chapter: 5, title: 'Foundry Run',
    steps: [{ type: 'travel', to: 'foundry_belt', text: 'Fly to the Foundry Belt', hint: 'Open the MAP: Corsair Expanse' },
      { type: 'boss', boss: 'foundryCarrier', at: 'foundry_belt', phase: 'space', text: 'Destroy the Foundry carrier', hint: 'Shoot down its drones, then hit the hull' }],
    start: [L('ECHO', 'The Foundry Belt. The Corsairs build their carriers here from stolen hulls. One is almost finished.')],
    done: [L('ECHO', 'Carrier down. The whole Expanse just heard that.')],
    reward: { credits: 2500 } },
  { id: 'c5_forge', chapter: 5, title: 'Forge Omega',
    steps: [{ type: 'travel', to: 'forge_omega', text: 'Fly to Forge Omega', hint: 'Open the MAP' },
      { type: 'outpost', at: 'forge_omega', gens: 4, text: 'Tear down the forge shield grid', hint: 'Fly down to the surface: destroy the shield generators' }],
    start: [L('ECHO', 'Forge Omega is a pirate fortress. Its shield grid protects a Lattice fragment they dug up. Tear the grid down.')],
    done: [L('ECHO', 'Fragment recovered. Three down.')],
    reward: { credits: 2500, mats: { latticeFragment: 1 } } },
  { id: 'c5_null', chapter: 5, title: 'The Null Beast',
    steps: [{ type: 'travel', to: 'null_basin', text: 'Fly to Null Basin', hint: 'Open the MAP' },
      { type: 'boss', boss: 'leviathanQueen', at: 'null_basin', phase: 'space', text: 'Kill the Leviathan Queen', hint: 'Aim for the head. Dodge the acid' }],
    start: [L('ECHO', 'Something huge in Null Basin\'s orbit. The Corsairs keep it as a war-beast, fed on captured ships. It is... still growing.')],
    done: [L('ECHO', 'It\'s over. Its heart is still beating. Brann would want that.')],
    reward: { credits: 3000 } },

  // ============ CHAPTER 6 · RELIGHT THE LATTICE ============
  { id: 'c6_home', chapter: 6, title: 'Homecoming',
    steps: [{ type: 'travel', to: 'cradle', text: 'Fly to the Cradle', hint: 'Open the MAP: The Cradle' },
      { type: 'land', at: 'cradle', text: 'Land on the Cradle', hint: 'Fly into the atmosphere' },
      { type: 'salvageStory', id: 'spire', name: 'THE CRADLE SPIRE', at: 'cradle', phase: 'surface', text: 'Recover the last fragment from the Spire', hint: 'Follow the magenta marker, then BOARD it (on planets: land and search it)' }],
    start: [L('ECHO', 'The Cradle. Where I was made. The last fragment is in the Spire.')],
    done: [L('ECHO', 'Four fragments. Everything we need, except the Corsair King\'s flagship is sitting on the only open lane.')],
    reward: { credits: 3000, mats: { latticeFragment: 1 } } },
  { id: 'c6_crown', chapter: 6, title: 'The Iron Crown',
    steps: [{ type: 'travel', to: 'crown_halo', text: 'Fly to the Crown Halo', hint: 'Open the MAP' },
      { type: 'boss', boss: 'crown', at: 'crown_halo', phase: 'space', text: 'Destroy the Iron Crown', hint: 'Its escorts first, then the hull' }],
    start: [L('HOLLOW', 'Warden. My ancestor gave you an order three hundred years ago. Today you obey me.'),
      L('ECHO', 'It\'s talking to me. Don\'t listen to it. Shoot it.')],
    done: [L('HOLLOW', 'The Reach... was... mine...'), L('ECHO', 'Not anymore.')],
    reward: { credits: 6000 } },
  { id: 'c6_relight', chapter: 6, title: 'Relight the Lattice',
    steps: [{ type: 'travel', to: 'cradle', text: 'Return to the Cradle', hint: 'Open the MAP' }],
    start: [L('ECHO', 'Take us to the Cradle. I\'ll do the rest.')],
    done: [L('ECHO', 'Four fragments, one golden bone, one stubborn pilot. Relighting the first lane in three centuries...'),
      L('ECHO', '...There. Can you see it? The Reach is one again.'),
      L('BRANN', 'Kid. You did it. Drinks are on me. Forever.'),
      L('ECHO', 'The story is complete, but the Reach is still full of wrecks, monsters and pirate stragglers. Fly anywhere.')],
    reward: { credits: 10000 } }
];
export const MISSION = {};
MISSIONS.forEach((m, i) => { m.index = i; MISSION[m.id] = m; });
