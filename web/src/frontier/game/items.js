// Frontier campaign gear: 200 upgrades in 20 categories (10 each, Common → Mythic), crafting materials and Workshop recipes.
// Pure data + helpers (no three.js) so node tools can read it (web/tools/gen-docs.mjs → docs/UPGRADES.md).
// One item per category can be fitted (the category is the slot). Effects are applied by entities/gear.js.
//
// Item { id, cat, name, tier 1..6, mods, source: 'loot' | 'craft' | 'boss' | 'story', from?, flavor? }
// mods (all optional, summed over the fitted items):
//   guns      dmg rof bspd blife (+fractions)  bsize (+size)  twin (1 wing guns, 2 + nose)  spread (+pairs)  homing (0..1)  color (bolt look)
//   on hit    crit (chance)  critx (+crit multiplier, base ×2)  burn (× hit damage per s, 3 s)  slow (0..0.7, 2.5 s)
//             chain (+targets) chainPct  pierce (+enemies)  splash (radius) splashPct  leech (hull per damage)
//             execute (bonus vs < 30 % hp)  bossDmg (vs big ships / bosses)  firstStrike (vs undamaged)
//   missiles  mis (+capacity)  misdmg misspd missplash (+fractions)  misregen (per minute)  cluster (bomblets)  misstun (s)  misburn  mislock
//   defence   hull shield (+max)  armor (reduction)  sregen (+fraction)  sdelay (−s)  regen (hull/s)  dodge  intercept  thorns  mres
//   flight    cruise turn boost eregen (+fractions)  drain (−fraction)  infboost  veil  ram (damage)  boostArmor  boostAura (dps)
//   utility   lock (−lock time)  radar  magnet (+units)  luck  salvage  credits  mats  pwdur  jump  hazard (resist)  hover
//   drones    drones (count)  droneDmg  droneType ('gun' | 'missile' | 'laser' | 'repair' | 'shield')
//   relics    phoenix (revive with this hull fraction, once per location)  killHeal  killShield  aura (dps, 45 m)

export const TIERS = [
  null,
  { name: 'COMMON', color: '#c8d2dc', value: 40 },
  { name: 'UNCOMMON', color: '#6dff9a', value: 90 },
  { name: 'RARE', color: '#58b6ff', value: 200 },
  { name: 'EPIC', color: '#c77dff', value: 450 },
  { name: 'LEGENDARY', color: '#ffc53d', value: 1000 },
  { name: 'MYTHIC', color: '#ff5c8a', value: 2500 }
];

export const CATEGORIES = [
  { id: 'cannon', name: 'CANNONS', abbr: 'CN', color: '#5fe3ff', desc: 'Your primary guns: damage, fire rate and bolt pattern.' },
  { id: 'ammo', name: 'AMMO CORES', abbr: 'AM', color: '#ff9a3c', desc: 'What your bolts do on impact: burn, freeze, chain, pierce, explode.' },
  { id: 'rack', name: 'MISSILE RACKS', abbr: 'MR', color: '#ff7a3c', desc: 'Missile capacity, speed and reloading.' },
  { id: 'warhead', name: 'WARHEADS', abbr: 'WH', color: '#ff5a5a', desc: 'Missile payloads: blast radius, clusters, stuns and fire.' },
  { id: 'shield', name: 'SHIELD GENERATORS', abbr: 'SH', color: '#4fa8ff', desc: 'Shield capacity and how fast it comes back.' },
  { id: 'armor', name: 'ARMOR PLATING', abbr: 'AR', color: '#c8d2e0', desc: 'Hull strength and damage reduction.' },
  { id: 'engine', name: 'ENGINES', abbr: 'EN', color: '#9ef0ff', desc: 'Cruise speed and turn rate.' },
  { id: 'booster', name: 'BOOSTERS', abbr: 'BO', color: '#ffd166', desc: 'Boost speed and energy. The Hyper Booster crosses the Veil.' },
  { id: 'reactor', name: 'REACTORS', abbr: 'RE', color: '#ffe14f', desc: 'Power for fire rate, energy and power-up duration.' },
  { id: 'targeting', name: 'TARGETING COMPUTERS', abbr: 'TG', color: '#ff6b9a', desc: 'Lock-on speed, critical hits and homing.' },
  { id: 'sensor', name: 'SENSOR ARRAYS', abbr: 'SE', color: '#7dffb0', desc: 'Radar range, salvage speed and loot quality.' },
  { id: 'tractor', name: 'TRACTOR BEAMS', abbr: 'TR', color: '#e0a3ff', desc: 'Pickup magnet range and salvage.' },
  { id: 'repair', name: 'REPAIR SYSTEMS', abbr: 'RP', color: '#5dff7a', desc: 'Hull regeneration and recovery.' },
  { id: 'counter', name: 'COUNTERMEASURES', abbr: 'CM', color: '#a8b8ff', desc: 'Dodging hits and shooting down missiles.' },
  { id: 'drone', name: 'DRONE BAYS', abbr: 'DR', color: '#80f0ff', desc: 'Companion drones that fight, repair or shield.' },
  { id: 'atmo', name: 'ATMOSPHERIC KITS', abbr: 'AT', color: '#ffb070', desc: 'Planet surfaces: jumps, hover speed, lava and toxin resistance.' },
  { id: 'cargo', name: 'CARGO MODULES', abbr: 'CG', color: '#ffe680', desc: 'More credits and materials from everything.' },
  { id: 'frame', name: 'HULL FRAMES', abbr: 'FR', color: '#b0c4de', desc: 'The chassis: big trade-offs between speed, armor and firepower.' },
  { id: 'relic', name: 'RELICS', abbr: 'RL', color: '#ff8af0', desc: 'Strange artifacts with unique powers.' },
  { id: 'afterburner', name: 'AFTERBURNER MODS', abbr: 'AB', color: '#ff8a3c', desc: 'What happens while you boost: ramming, burning wakes, shields.' }
];
export const CAT = {};
for (const c of CATEGORIES) CAT[c.id] = c;

// [id, name, tier, mods, source?, from?, flavor?]
const DATA = {
  cannon: [
    ['c_pulse', 'Pulse Blaster Mk I', 1, { dmg: 0.05 }, 'loot', null, 'Reliable, cheap, and bolted onto half the ships in the Reach.'],
    ['c_repeater', 'Light Repeater', 1, { rof: 0.25, dmg: -0.1 }],
    ['c_twin', 'Twin Pulse Array', 2, { twin: 1, dmg: 0.05 }],
    ['c_scatter', 'Scatter Blaster', 2, { spread: 1, dmg: -0.05 }],
    ['c_heavy', 'Heavy Autocannon', 3, { dmg: 0.35, rof: -0.15, bsize: 0.3 }],
    ['c_plasma', 'Plasma Repeater', 3, { dmg: 0.25, bsize: 0.4, color: 'plasma' }],
    ['c_rail', 'Rail Driver', 4, { dmg: 0.9, rof: -0.45, bspd: 0.8, pierce: 2, color: 'rail' }, 'loot', null, 'One shot, three holes.'],
    ['c_storm', 'Stormcaller Triad', 4, { twin: 2, rof: 0.15, chain: 1, chainPct: 0.35, color: 'ion' }],
    ['c_sunlance', 'Sunlance Cannon', 5, { dmg: 0.45, twin: 1, burn: 0.35, bsize: 0.3, color: 'fire' }],
    ['c_dragonfire', 'Dragonfire Cannon', 6, { dmg: 0.7, twin: 1, spread: 1, burn: 0.6, splash: 7, splashPct: 0.5, color: 'dragon' }, 'craft', null, 'Ember Fangs set in a corsair gun barrel. It roars.']
  ],
  ammo: [
    ['a_kinetic', 'Hardened Slugs', 1, { dmg: 0.08 }],
    ['a_tracer', 'Tracer Rounds', 1, { bspd: 0.25, blife: 0.2 }],
    ['a_incendiary', 'Incendiary Core', 2, { burn: 0.25 }],
    ['a_cryo', 'Cryo Core', 2, { slow: 0.3 }],
    ['a_ion', 'Ion Core', 3, { chain: 1, chainPct: 0.45 }],
    ['a_hollowpoint', 'Hollow-Point Core', 3, { crit: 0.12, critx: 0.5 }],
    ['a_void', 'Void Core', 4, { pierce: 2, dmg: 0.12 }],
    ['a_nova', 'Nova Core', 4, { splash: 6, splashPct: 0.45 }],
    ['a_bloodlight', 'Bloodlight Core', 5, { leech: 0.05, dmg: 0.1 }, 'loot', null, 'Every hit feeds the hull.'],
    ['a_stalker', 'Stalker Fang Core', 6, { crit: 0.25, critx: 1.0, pierce: 1, execute: 0.35 }, 'craft', null, 'Ground from stalker claws. It finds the soft spots.']
  ],
  rack: [
    ['r_pod', 'Pod Rack', 1, { mis: 1 }],
    ['r_quick', 'Quick-Load Rack', 1, { misregen: 2 }],
    ['r_twin', 'Twin Rack', 2, { mis: 2 }],
    ['r_hunter', 'Hunter Rack', 2, { misspd: 0.25, mislock: 0.2 }],
    ['r_heavy', 'Heavy Rack', 3, { mis: 2, misdmg: 0.2 }],
    ['r_auto', 'Autoloader', 3, { misregen: 5, mis: 1 }],
    ['r_swarm', 'Swarm Rack', 4, { mis: 4, misdmg: -0.15, misregen: 4 }],
    ['r_siege', 'Siege Rack', 4, { misdmg: 0.5, missplash: 0.3, mis: -1 }],
    ['r_bottomless', 'Bottomless Rack', 5, { mis: 4, misregen: 10 }],
    ['r_leviathan', 'Leviathan Spine Launcher', 6, { mis: 6, misregen: 12, misdmg: 0.35, misspd: 0.3 }, 'craft', null, 'A leviathan spine, hollowed out and loaded.']
  ],
  warhead: [
    ['w_he', 'HE Warhead', 1, { misdmg: 0.15 }],
    ['w_shaped', 'Shaped Charge', 1, { misdmg: 0.25, missplash: -0.3 }],
    ['w_frag', 'Fragmentation Warhead', 2, { missplash: 0.4 }],
    ['w_napalm', 'Napalm Warhead', 2, { misburn: 0.3 }],
    ['w_emp', 'EMP Warhead', 3, { misstun: 1.5 }],
    ['w_cluster', 'Cluster Warhead', 3, { cluster: 3 }],
    ['w_glacier', 'Glacier Warhead', 4, { misstun: 1.2, missplash: 0.5 }],
    ['w_seeker', 'Seeker Swarm Warhead', 4, { cluster: 5, misdmg: -0.1 }],
    ['w_nova', 'Nova Warhead', 5, { misdmg: 0.6, missplash: 1.0, cluster: 2 }],
    ['w_hollowbreaker', 'Corsair Breaker', 6, { misdmg: 0.8, misstun: 1.5, cluster: 4, missplash: 0.5 }, 'craft', null, 'Built from pirate power cores, aimed at pirates.']
  ],
  shield: [
    ['s_deflector', 'Deflector Mk I', 1, { shield: 15 }],
    ['s_quick', 'Quickcharge Emitter', 1, { sregen: 0.3, sdelay: 0.5 }],
    ['s_bulwark', 'Bulwark Projector', 2, { shield: 35, sregen: -0.1 }],
    ['s_pulse', 'Pulse Capacitor', 2, { shield: 20, sdelay: 0.8 }],
    ['s_layered', 'Layered Barrier', 3, { shield: 45, sregen: 0.15 }],
    ['s_reflex', 'Reflex Shield', 3, { shield: 25, thorns: 0.15 }],
    ['s_fortress', 'Fortress Shell', 4, { shield: 80, sregen: -0.2, cruise: -0.05 }],
    ['s_phase', 'Phase Shield', 4, { shield: 40, dodge: 0.08, sregen: 0.25 }],
    ['s_aegis', 'Aegis Lattice', 5, { shield: 90, sregen: 0.4, sdelay: 1 }],
    ['s_choir', 'Choir Prism Barrier', 6, { shield: 120, sregen: 0.6, sdelay: 1.5, thorns: 0.2 }, 'craft', null, 'Choir crystals still sing inside it.']
  ],
  armor: [
    ['ar_steel', 'Steel Plating', 1, { hull: 15 }],
    ['ar_ablative', 'Ablative Tiles', 1, { armor: 0.05 }],
    ['ar_composite', 'Composite Plating', 2, { hull: 25, armor: 0.04 }],
    ['ar_reactive', 'Reactive Armor', 2, { mres: 0.25, hull: 10 }],
    ['ar_titan', 'Titanium Shell', 3, { hull: 45, cruise: -0.03 }],
    ['ar_spiked', 'Spiked Hull', 3, { hull: 20, thorns: 0.25, ram: 30 }],
    ['ar_nanoweave', 'Nanoweave Armor', 4, { hull: 40, regen: 1.5 }],
    ['ar_bastion', 'Bastion Plate', 4, { hull: 70, armor: 0.08, turn: -0.06 }],
    ['ar_carapace', 'Corsair Carapace', 5, { hull: 80, armor: 0.1, mres: 0.2 }],
    ['ar_wyrmscale', 'Wyrmscale Plating', 6, { hull: 120, armor: 0.15, hazard: 0.5, thorns: 0.2 }, 'craft', null, 'Drake scales overlapped like the real thing. Lava slides right off.']
  ],
  engine: [
    ['e_ion', 'Ion Thrusters', 1, { cruise: 0.06 }],
    ['e_gimbal', 'Gimbal Nozzles', 1, { turn: 0.1 }],
    ['e_fusion', 'Fusion Drive', 2, { cruise: 0.1, turn: 0.05 }],
    ['e_vector', 'Vector Thrusters', 2, { turn: 0.18 }],
    ['e_racer', 'Racer Engine', 3, { cruise: 0.16, boost: 0.08 }],
    ['e_agile', 'Agile Drive', 3, { turn: 0.22, dodge: 0.04 }],
    ['e_warp', 'Warp Coil Engine', 4, { cruise: 0.2, turn: 0.12 }],
    ['e_comet', 'Comet Drive', 4, { cruise: 0.14, boost: 0.15, eregen: 0.2 }],
    ['e_singularity', 'Singularity Drive', 5, { cruise: 0.25, turn: 0.2, boost: 0.1 }],
    ['e_solwind', 'Solwind Engine', 6, { cruise: 0.32, turn: 0.28, boost: 0.15, dodge: 0.06 }, 'boss', 'goldDrake', 'It flies the way the Matriarch flew.']
  ],
  booster: [
    ['b_afterburner', 'Afterburner Mk I', 1, { boost: 0.06 }],
    ['b_eco', 'Eco Burner', 1, { drain: 0.25 }],
    ['b_surge', 'Surge Booster', 2, { boost: 0.12, drain: -0.1 }],
    ['b_cell', 'Cell Recycler', 2, { eregen: 0.4 }],
    ['b_ramjet', 'Ramjet', 3, { boost: 0.15, ram: 40 }],
    ['b_tandem', 'Tandem Burner', 3, { boost: 0.1, drain: 0.25, eregen: 0.2 }],
    ['b_nitro', 'Nitro Injector', 4, { boost: 0.25, drain: -0.15 }],
    ['b_phaseslip', 'Phase-Slip Booster', 4, { boost: 0.12, boostArmor: 0.35, drain: 0.2 }],
    ['b_overdrive', 'Overdrive Booster', 5, { boost: 0.3, drain: 0.4, eregen: 0.5 }],
    ['b_hyper', 'HYPER BOOSTER', 6, { infboost: 1, boost: 0.4, veil: 1, ram: 60, boostArmor: 0.25 }, 'craft', null,
      'Forged around a Golden Dragon Bone. Unlimited boost, and a drive that can punch through the Veil.']
  ],
  reactor: [
    ['re_fission', 'Fission Core', 1, { rof: 0.06 }],
    ['re_capacitor', 'Capacitor Bank', 1, { eregen: 0.25 }],
    ['re_fusion', 'Fusion Core', 2, { rof: 0.1, eregen: 0.1 }],
    ['re_overclock', 'Overclocked Core', 2, { rof: 0.15, sregen: -0.1 }],
    ['re_flux', 'Flux Reactor', 3, { rof: 0.14, pwdur: 0.25 }],
    ['re_twin', 'Twin Reactor', 3, { rof: 0.1, dmg: 0.08, eregen: 0.15 }],
    ['re_antimatter', 'Antimatter Core', 4, { dmg: 0.15, rof: 0.12 }],
    ['re_zeropoint', 'Zero-Point Core', 4, { pwdur: 0.6, eregen: 0.3 }],
    ['re_starheart', 'Star Heart Reactor', 5, { rof: 0.2, dmg: 0.15, pwdur: 0.3 }],
    ['re_crown', 'Crown Core', 6, { rof: 0.3, dmg: 0.25, pwdur: 0.5, eregen: 0.5 }, 'boss', 'crown', 'Torn from the reactor of the Iron Crown.']
  ],
  targeting: [
    ['t_firecontrol', 'Fire Control Mk I', 1, { lock: 0.15 }],
    ['t_assist', 'Aim Assist Suite', 1, { homing: 0.1 }],
    ['t_ballistic', 'Ballistic Computer', 2, { crit: 0.06, bspd: 0.1 }],
    ['t_seeker', 'Seeker Logic', 2, { homing: 0.2, lock: 0.1 }],
    ['t_predator', 'Predator Optics', 3, { crit: 0.1, critx: 0.3 }],
    ['t_hunter', 'Hunter-Killer AI', 3, { lock: 0.4, misdmg: 0.15 }],
    ['t_weakpoint', 'Weak-Point Scanner', 4, { bossDmg: 0.25, crit: 0.06 }],
    ['t_executioner', 'Executioner Suite', 4, { execute: 0.4 }],
    ['t_oracle', 'Oracle Array', 5, { crit: 0.15, critx: 0.6, homing: 0.15 }],
    ['t_choir', 'Choir Resonator', 6, { crit: 0.2, critx: 1.0, chain: 2, chainPct: 0.4 }, 'craft', null, 'Tuned to the Choir\'s song: every crit rings through the crowd.']
  ],
  sensor: [
    ['se_radar', 'Long-Range Radar', 1, { radar: 0.25 }],
    ['se_scanner', 'Salvage Scanner', 1, { salvage: 0.2 }],
    ['se_deep', 'Deep Scanner', 2, { radar: 0.4, luck: 0.05 }],
    ['se_prospector', 'Prospector Array', 2, { mats: 0.25 }],
    ['se_tactical', 'Tactical Sensors', 3, { radar: 0.3, lock: 0.15, firstStrike: 0.25 }],
    ['se_vault', 'Vault Finder', 3, { luck: 0.15, salvage: 0.15 }],
    ['se_ghost', 'Ghost Sensor', 4, { dodge: 0.06, radar: 0.3 }],
    ['se_omni', 'Omni Array', 4, { radar: 0.6, salvage: 0.3, luck: 0.1 }],
    ['se_seer', 'Seer Lattice', 5, { luck: 0.25, mats: 0.3, radar: 0.4 }],
    ['se_warden', "Warden's Eye", 6, { luck: 0.35, mats: 0.4, salvage: 0.6, radar: 0.8, crit: 0.05 }, 'story', null, 'ECHO gave you part of itself. It sees everything worth taking.']
  ],
  tractor: [
    ['tr_basic', 'Tractor Beam Mk I', 1, { magnet: 15 }],
    ['tr_wide', 'Wide Tractor', 1, { magnet: 25 }],
    ['tr_salvager', 'Salvager Beam', 2, { magnet: 20, salvage: 0.2 }],
    ['tr_maglock', 'Mag-Lock Field', 2, { magnet: 40 }],
    ['tr_scrap', 'Scrap Collector', 3, { magnet: 30, mats: 0.15 }],
    ['tr_greed', 'Greed Engine', 3, { magnet: 25, credits: 0.15 }],
    ['tr_lens', 'Gravity Lens', 4, { magnet: 60, salvage: 0.25 }],
    ['tr_harvester', 'Harvester Array', 4, { magnet: 40, mats: 0.25, credits: 0.1 }],
    ['tr_snare', 'Singularity Snare', 5, { magnet: 90, salvage: 0.4, luck: 0.1 }],
    ['tr_pearl', 'Pearl Siphon', 6, { magnet: 120, salvage: 0.5, mats: 0.35, pwdur: 0.25 }, 'craft', null, 'Void Pearls pull at everything nearby.']
  ],
  repair: [
    ['rp_patch', 'Patch Kit', 1, { regen: 0.5 }],
    ['rp_weld', 'Weld Bots', 1, { regen: 0.8 }],
    ['rp_nano', 'Nano-Repair Swarm', 2, { regen: 1.2 }],
    ['rp_scavenger', 'Scavenger Repair', 2, { killHeal: 4 }],
    ['rp_matrix', 'Regen Matrix', 3, { regen: 2 }],
    ['rp_leech', 'Leech Coupler', 3, { leech: 0.03, regen: 0.6 }],
    ['rp_fabricator', 'Emergency Fabricator', 4, { regen: 1.5, hull: 20, killHeal: 3 }],
    ['rp_symbiote', 'Symbiote Hull', 4, { regen: 2.6 }],
    ['rp_phoenix', 'Phoenix Protocol', 5, { phoenix: 0.4, regen: 1 }, 'loot', null, 'Once per world, the ship refuses to die.'],
    ['rp_heart', 'Leviathan Heart', 6, { regen: 4, killHeal: 8, hull: 30, phoenix: 0.6 }, 'boss', 'leviathanQueen', 'Still beating. Your hull heals around it.']
  ],
  counter: [
    ['cm_chaff', 'Chaff Pods', 1, { intercept: 0.15 }],
    ['cm_flare', 'Flare Launcher', 1, { intercept: 0.2, mres: 0.05 }],
    ['cm_jammer', 'Lock Jammer', 2, { dodge: 0.05 }],
    ['cm_decoy', 'Holo Decoy', 2, { dodge: 0.07, intercept: 0.1 }],
    ['cm_pointdef', 'Point Defense Laser', 3, { intercept: 0.4 }],
    ['cm_shadow', 'Shadow Coating', 3, { dodge: 0.1 }],
    ['cm_mirror', 'Mirror Field', 4, { thorns: 0.3, dodge: 0.05 }],
    ['cm_ecm', 'ECM Suite', 4, { intercept: 0.5, dodge: 0.08 }],
    ['cm_ghost', 'Ghost Drive', 5, { dodge: 0.16, intercept: 0.35 }],
    ['cm_veilstep', 'Veilstep Module', 6, { dodge: 0.22, intercept: 0.6, boostArmor: 0.3 }, 'craft', null, 'Steps half out of the world when something is about to hit you.']
  ],
  drone: [
    ['d_gun', 'Gun Drone', 1, { drones: 1, droneDmg: 4, droneType: 'gun' }],
    ['d_spotter', 'Spotter Drone', 1, { drones: 1, droneDmg: 2, droneType: 'gun', lock: 0.1 }],
    ['d_twin', 'Twin Gun Drones', 2, { drones: 2, droneDmg: 4, droneType: 'gun' }],
    ['d_repair', 'Repair Drone', 2, { drones: 1, droneType: 'repair', regen: 1 }],
    ['d_missile', 'Missile Drone', 3, { drones: 1, droneDmg: 18, droneType: 'missile' }],
    ['d_shield', 'Shield Drone', 3, { drones: 1, droneType: 'shield', sregen: 0.3, shield: 20 }],
    ['d_laser', 'Laser Drones', 4, { drones: 2, droneDmg: 7, droneType: 'laser' }],
    ['d_wing', 'Drone Wing', 4, { drones: 3, droneDmg: 5, droneType: 'gun' }],
    ['d_sentinel', 'Sentinel Drones', 5, { drones: 3, droneDmg: 9, droneType: 'laser' }],
    ['d_hive', 'Hive Mind Bay', 6, { drones: 4, droneDmg: 10, droneType: 'laser', crit: 0.05 }, 'craft', null, 'Grown, not built. They hum when they kill.']
  ],
  atmo: [
    ['at_struts', 'Hover Struts', 1, { jump: 0.15 }],
    ['at_filters', 'Heat Filters', 1, { hazard: 0.25 }],
    ['at_skimmer', 'Skimmer Fins', 2, { hover: 0.1 }],
    ['at_springs', 'Gravity Springs', 2, { jump: 0.35 }],
    ['at_sealed', 'Sealed Hull', 3, { hazard: 0.5 }],
    ['at_glider', 'Glider Wings', 3, { hover: 0.15, jump: 0.2 }],
    ['at_magma', 'Magma Plating', 4, { hazard: 0.75, hull: 15 }],
    ['at_stormrider', 'Storm Rider Kit', 4, { hover: 0.22, turn: 0.08 }],
    ['at_titan', 'Titan Landers', 5, { jump: 0.6, hazard: 0.6, hover: 0.15 }],
    ['at_drakewing', 'Drakewing Kit', 6, { jump: 0.8, hover: 0.3, hazard: 1.0 }, 'craft', null, 'Drake-scale fins. Lava, toxin and gravity stop mattering.']
  ],
  cargo: [
    ['cg_hold', 'Expanded Hold', 1, { credits: 0.08 }],
    ['cg_clamps', 'Crate Clamps', 1, { mats: 0.1 }],
    ['cg_broker', 'Broker Uplink', 2, { credits: 0.15 }],
    ['cg_sorter', 'Auto-Sorter', 2, { mats: 0.15, luck: 0.03 }],
    ['cg_smuggler', 'Smuggler Compartment', 3, { credits: 0.22, luck: 0.05 }],
    ['cg_refinery', 'Micro Refinery', 3, { mats: 0.25 }],
    ['cg_contract', 'Guild Contract', 4, { credits: 0.3, mats: 0.1 }],
    ['cg_vault', 'Vault Hold', 4, { luck: 0.12, credits: 0.12 }],
    ['cg_hoard', "Dragon's Hoard", 5, { credits: 0.45, luck: 0.15 }],
    ['cg_auric', 'Auric Strongbox', 6, { credits: 0.6, luck: 0.25, mats: 0.3 }, 'craft', null, 'Lined with drake gold. Money seems to find it.']
  ],
  frame: [
    ['f_scout', 'Scout Frame', 1, { cruise: 0.08, hull: -10 }],
    ['f_hauler', 'Hauler Frame', 1, { hull: 20, cruise: -0.05 }],
    ['f_interceptor', 'Interceptor Frame', 2, { cruise: 0.12, turn: 0.12, hull: -15 }],
    ['f_gunboat', 'Gunboat Frame', 2, { dmg: 0.12, cruise: -0.06 }],
    ['f_raider', 'Raider Frame', 3, { dmg: 0.15, rof: 0.1, shield: -15 }],
    ['f_bulwark', 'Bulwark Frame', 3, { hull: 50, shield: 25, cruise: -0.1, turn: -0.08 }],
    ['f_striker', 'Striker Frame', 4, { dmg: 0.2, crit: 0.06, hull: -10 }],
    ['f_specter', 'Specter Frame', 4, { dodge: 0.12, cruise: 0.1, hull: -20 }],
    ['f_juggernaut', 'Juggernaut Frame', 5, { hull: 100, armor: 0.1, dmg: 0.1, cruise: -0.12, turn: -0.1 }],
    ['f_wyrm', 'Wyrm Frame', 6, { hull: 60, dmg: 0.2, cruise: 0.12, turn: 0.12, burn: 0.2 }, 'craft', null, 'A chassis grown around a dragon\'s spine.']
  ],
  relic: [
    ['rl_coin', 'Lucky Coin', 1, { luck: 0.05, credits: 0.05 }],
    ['rl_idol', "Miner's Idol", 1, { mats: 0.1, regen: 0.3 }],
    ['rl_compass', "Varn's Compass", 2, { salvage: 0.25, radar: 0.2 }, 'loot', null, 'It still points at L4332.'],
    ['rl_tooth', 'Stalker Tooth Charm', 2, { crit: 0.05, firstStrike: 0.2 }],
    ['rl_ember', 'Ember Heart', 3, { aura: 10 }],
    ['rl_bloodstone', 'Bloodstone', 3, { leech: 0.04 }],
    ['rl_pendant', 'Lattice Shard Pendant', 4, { pwdur: 0.4, killShield: 6 }],
    ['rl_hourglass', 'Smuggler\'s Hourglass', 4, { killHeal: 6, killShield: 6 }],
    ['rl_sunheart', 'Sunheart', 5, { aura: 25, burn: 0.15 }],
    ['rl_aurelion', "Aurelion's Eye", 6, { phoenix: 0.6, crit: 0.1, aura: 15, dmg: 0.15 }, 'boss', 'goldDrake', 'The Matriarch\'s eye still burns.']
  ],
  afterburner: [
    ['ab_flare', 'Flare Nozzle', 1, { boost: 0.04, boostAura: 5 }],
    ['ab_shieldburn', 'Shield Burner', 1, { boostArmor: 0.15 }],
    ['ab_spike', 'Ram Spike', 2, { ram: 35 }],
    ['ab_trail', 'Plasma Trail', 2, { boostAura: 12 }],
    ['ab_slipstream', 'Slipstream Mod', 3, { boost: 0.1, drain: 0.2 }],
    ['ab_ram', 'Battering Ram', 3, { ram: 70, boostArmor: 0.2 }],
    ['ab_inferno', 'Inferno Wake', 4, { boostAura: 25, boost: 0.06 }],
    ['ab_phantom', 'Phantom Burn', 4, { boostArmor: 0.45, dodge: 0.04 }],
    ['ab_comet', 'Comet Tail', 5, { ram: 110, boostAura: 20, boostArmor: 0.3 }],
    ['ab_dragonbreath', 'Dragonbreath Thrusters', 6, { boostAura: 45, ram: 90, boost: 0.12, burn: 0.1 }, 'craft', null, 'Boost through a squadron. Leave ash.']
  ]
};

export const ITEMS = [];
export const ITEM = {};
for (const c of CATEGORIES) {
  for (const row of DATA[c.id]) {
    const [id, name, tier, mods, source, from, flavor] = row;
    const it = { id, cat: c.id, name, tier, mods, source: source || (tier >= 6 ? 'craft' : 'loot'), from: from || null, flavor: flavor || '' };
    ITEMS.push(it); ITEM[id] = it;
  }
}

// ---------------- materials ----------------
export const MATERIALS = [
  { id: 'scrap', name: 'Salvage Parts', color: '#b8c4d0', desc: 'Useful bits of dead ships. From derelicts and wrecks.' },
  { id: 'dragonScale', name: 'Drake Scale', color: '#ff6a3c', desc: 'Heat-proof and harder than plating. Dropped by Ember Drakes.' },
  { id: 'emberFang', name: 'Ember Fang', color: '#ffb347', desc: 'Still warm. A rare drop from Ember Drakes.' },
  { id: 'goldenBone', name: 'Golden Dragon Bone', color: '#ffd24a', desc: 'Living gold that bends space. The Golden Matriarch of L4332 always carries one; other drakes very rarely.' },
  { id: 'voidPearl', name: 'Void Pearl', color: '#9d8cff', desc: 'Grown inside Void Leviathans. It pulls on everything around it.' },
  { id: 'hiveChitin', name: 'Hive Chitin', color: '#9dff6a', desc: 'Light, strong shell plates from Hive Swarmers.' },
  { id: 'stalkerClaw', name: 'Stalker Claw', color: '#e0e0c0', desc: 'A hooked claw that cuts through hull plate. From Stalkers.' },
  { id: 'choirShard', name: 'Choir Shard', color: '#a0f0ff', desc: 'A singing crystal from the Choir sentinels beyond the Veil.' },
  { id: 'hollowCore', name: 'Corsair Power Core', color: '#ff4a5a', desc: 'The power core of a pirate gunship or carrier.' },
  { id: 'latticeFragment', name: 'Lattice Fragment', color: '#5fe3ff', desc: 'A piece of the old hyperlane network. ECHO needs four.' }
];
export const MAT = {};
for (const m of MATERIALS) MAT[m.id] = m;

// ---------------- Workshop recipes (Brann, Cinderhold) ----------------
// { id, item | random tier, needs: { material: n }, credits }
export const RECIPES = [
  { id: 'rc_hyper', item: 'b_hyper', needs: { goldenBone: 1, dragonScale: 4, scrap: 30 }, credits: 2000, story: true },
  { id: 'rc_dragonfire', item: 'c_dragonfire', needs: { emberFang: 3, dragonScale: 6, scrap: 40 }, credits: 3000 },
  { id: 'rc_wyrmscale', item: 'ar_wyrmscale', needs: { dragonScale: 8, scrap: 30 }, credits: 2000 },
  { id: 'rc_drakewing', item: 'at_drakewing', needs: { dragonScale: 5, emberFang: 1 }, credits: 1800 },
  { id: 'rc_dragonbreath', item: 'ab_dragonbreath', needs: { emberFang: 4, scrap: 30 }, credits: 3000 },
  { id: 'rc_wyrmframe', item: 'f_wyrm', needs: { goldenBone: 1, dragonScale: 10 }, credits: 4000 },
  { id: 'rc_auric', item: 'cg_auric', needs: { dragonScale: 4, emberFang: 2 }, credits: 5000 },
  { id: 'rc_leviathan', item: 'r_leviathan', needs: { voidPearl: 4, scrap: 30 }, credits: 2500 },
  { id: 'rc_pearl', item: 'tr_pearl', needs: { voidPearl: 3 }, credits: 2000 },
  { id: 'rc_stalker', item: 'a_stalker', needs: { stalkerClaw: 6, scrap: 20 }, credits: 1500 },
  { id: 'rc_hive', item: 'd_hive', needs: { hiveChitin: 8, scrap: 30 }, credits: 2500 },
  { id: 'rc_choir', item: 's_choir', needs: { choirShard: 6, scrap: 30 }, credits: 3000 },
  { id: 'rc_resonator', item: 't_choir', needs: { choirShard: 8 }, credits: 3500 },
  { id: 'rc_veilstep', item: 'cm_veilstep', needs: { voidPearl: 2, choirShard: 4 }, credits: 3000 },
  { id: 'rc_breaker', item: 'w_hollowbreaker', needs: { hollowCore: 4, scrap: 30 }, credits: 2500 },
  { id: 'rc_fab_rare', random: 3, needs: { scrap: 40 }, credits: 600, name: 'Fabricate: random RARE' },
  { id: 'rc_fab_epic', random: 4, needs: { scrap: 80, hollowCore: 1 }, credits: 1500, name: 'Fabricate: random EPIC' },
  { id: 'rc_fab_leg', random: 5, needs: { scrap: 150, hollowCore: 2 }, credits: 4000, name: 'Fabricate: random LEGENDARY' }
];
export const RECIPE = {};
for (const r of RECIPES) RECIPE[r.id] = r;

// ---------------- loot rolls ----------------
const LOOT_BY_TIER = [[], [], [], [], [], [], []];
for (const it of ITEMS) if (it.source === 'loot') LOOT_BY_TIER[it.tier].push(it.id);
export function tierWeights(danger, luck) {
  const d = Math.max(1, Math.min(6, danger || 1)), L = 1 + 2 * Math.max(0, luck || 0);
  return [0, Math.max(4, 60 - 10 * d), 30, (8 + 4 * d) * L, Math.max(0, 4 * d - 2) * L, (d >= 3 ? (d - 2) * 2 : 0.5) * L, 0];
}
export function rollTier(rng, danger, luck, minTier) {
  const w = tierWeights(danger, luck);
  let tot = 0;
  for (let t = minTier || 1; t <= 5; t++) tot += w[t];
  let r = rng() * tot;
  for (let t = minTier || 1; t <= 5; t++) { r -= w[t]; if (r <= 0) return t; }
  return 5;
}
// a random lootable item of a tier (and category, optional)
export function randomItem(rng, tier, cat) {
  let pool = LOOT_BY_TIER[Math.max(1, Math.min(5, tier))];
  if (cat) { const f = pool.filter(id => ITEM[id].cat === cat); if (f.length) pool = f; }
  return pool[Math.floor(rng() * pool.length)];
}
export function rollItem(rng, danger, luck, minTier) { return randomItem(rng, rollTier(rng, danger, luck, minTier)); }

// ---------------- descriptions ----------------
const pct = v => (v > 0 ? '+' : '−') + Math.round(Math.abs(v) * 100) + '%';
const num = v => (v > 0 ? '+' : '−') + Math.abs(Math.round(v * 10) / 10);
const LINES = {
  dmg: v => pct(v) + ' damage', rof: v => pct(v) + ' fire rate', bspd: v => pct(v) + ' bolt speed', blife: v => pct(v) + ' range',
  bsize: v => 'Bigger bolts', twin: v => (v >= 2 ? 'Triple cannons' : 'Twin wing cannons'), spread: v => '+' + v + ' spread pair' + (v > 1 ? 's' : ''),
  homing: v => pct(v) + ' bolt homing',
  crit: v => pct(v) + ' critical chance', critx: v => pct(v) + ' critical damage',
  burn: v => 'Burn: ' + Math.round(v * 100) + '% of hit damage per second for 3 s', slow: v => 'Freeze: slows targets ' + Math.round(v * 100) + '%',
  chain: v => 'Chain lightning: +' + v + ' target' + (v > 1 ? 's' : ''), chainPct: () => null,
  pierce: v => 'Pierces ' + v + ' extra target' + (v > 1 ? 's' : ''), splash: v => 'Explosive bolts (' + v + ' m)', splashPct: () => null,
  leech: v => 'Lifesteal: ' + Math.round(v * 100) + '% of damage', execute: v => pct(v) + ' damage to targets under 30% hull',
  bossDmg: v => pct(v) + ' damage to big ships and bosses', firstStrike: v => pct(v) + ' damage to undamaged targets',
  mis: v => num(v) + ' missiles', misdmg: v => pct(v) + ' missile damage', misspd: v => pct(v) + ' missile speed',
  missplash: v => pct(v) + ' blast radius', misregen: v => 'Reloads ' + v + ' missiles per minute', cluster: v => 'Cluster: ' + v + ' bomblets',
  misstun: v => 'Missiles stun for ' + v + ' s', misburn: v => 'Missiles set targets on fire', mislock: v => pct(-v) + ' lock time',
  hull: v => num(v) + ' max hull', shield: v => num(v) + ' max shield', armor: v => pct(v) + ' damage reduction',
  sregen: v => pct(v) + ' shield recharge', sdelay: v => 'Shields recharge ' + v + ' s sooner', regen: v => 'Repairs ' + v + ' hull per second',
  dodge: v => Math.round(v * 100) + '% chance to dodge hits', intercept: v => Math.round(v * 100) + '% chance to shoot down missiles',
  thorns: v => 'Reflects ' + Math.round(v * 100) + '% of damage taken', mres: v => pct(v) + ' resistance to missiles and blasts',
  cruise: v => pct(v) + ' speed', turn: v => pct(v) + ' turn rate', boost: v => pct(v) + ' boost speed', drain: v => pct(-v) + ' boost energy use',
  eregen: v => pct(v) + ' energy recharge', infboost: () => 'Unlimited boost', veil: () => 'Can cross the Veil',
  ram: v => 'Boost-ram: ' + v + ' damage', boostArmor: v => pct(v) + ' damage reduction while boosting', boostAura: v => 'Burning wake: ' + v + ' damage/s while boosting',
  lock: v => pct(-v) + ' lock time', radar: v => pct(v) + ' radar range', magnet: v => '+' + v + ' m pickup range', luck: v => pct(v) + ' loot quality',
  salvage: v => pct(v) + ' salvage speed', credits: v => pct(v) + ' credits', mats: v => pct(v) + ' material drops', pwdur: v => pct(v) + ' power-up duration',
  jump: v => pct(v) + ' jump height', hazard: v => Math.round(v * 100) + '% lava / toxin resistance', hover: v => pct(v) + ' speed on planets',
  drones: (v, m) => v + ' ' + ({ gun: 'gun', missile: 'missile', laser: 'laser', repair: 'repair', shield: 'shield' }[m.droneType] || '') + ' drone' + (v > 1 ? 's' : ''),
  droneDmg: () => null, droneType: () => null, color: () => null,
  phoenix: v => 'Phoenix: revive once per world with ' + Math.round(v * 100) + '% hull', killHeal: v => '+' + v + ' hull per kill',
  killShield: v => '+' + v + ' shield per kill', aura: v => 'Damage aura: ' + v + ' per second around you'
};
export function describeMods(mods) {
  const out = [];
  for (const k in mods) {
    const f = LINES[k];
    if (!f) continue;
    const s = f(mods[k], mods);
    if (s) out.push(s);
  }
  return out;
}
export const tierOf = id => (ITEM[id] ? TIERS[ITEM[id].tier] : TIERS[1]);
