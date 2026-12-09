// Frontier campaign trade: cargo goods, the six trading stations (one per star system) and the shipyard's permanent ship upgrades.
// Pure data + helpers (no three.js). Stations live at galaxy.js locations; docking and the store screens are in main.js / ui/panels.js.
//
// Goods are found in derelicts, planet caches and pirate wrecks, take cargo space, and sell for different prices at each station.
// A station BUYS a good from you at sell(); you buy it there at buy() (a little higher). Contraband only sells at the Black Market.
import { ITEMS, TIERS } from './items.js';

export const GOODS = [
  { id: 'rations', name: 'Ration Packs', base: 30, color: '#d8c890', desc: 'Sealed food. Every colony needs it.' },
  { id: 'ore', name: 'Refined Ore', base: 55, color: '#b0a090', desc: 'Smelted metal ingots. Cheap at mining worlds.' },
  { id: 'cells', name: 'Fusion Cells', base: 85, color: '#5fe3ff', desc: 'Power cells for ships and habitats.' },
  { id: 'meds', name: 'Medical Supplies', base: 120, color: '#6dff9a', desc: 'Medicine and med-kits. Precious on the frontier.' },
  { id: 'spice', name: 'Ember Spice', base: 150, color: '#ff9a3c', desc: 'A rare spice that only grows in volcanic ash.' },
  { id: 'gems', name: 'Choir Gems', base: 420, color: '#a0f0ff', desc: 'Singing crystals from beyond the Veil.' },
  { id: 'tech', name: 'Lattice Tech', base: 300, color: '#c77dff', desc: 'Pre-Severance machine parts. Collectors pay well.' },
  { id: 'artifacts', name: 'Alien Artifacts', base: 600, color: '#ffd24a', desc: 'Relics of the old Reach. Museums and smugglers both want them.' },
  { id: 'contraband', name: 'Contraband', base: 380, color: '#ff4a5a', desc: 'Pirate loot. Only the Black Market will touch it.', illegal: true }
];
export const GOOD = {};
for (const g of GOODS) GOOD[g.id] = g;

// station id = galaxy location id. demand > 1: they pay more (and sell for more); < 1: cheap here
export const STATIONS = {
  cinderhold: { name: 'CINDERHOLD DOCKS', owner: 'Brann & the miners', demand: { rations: 1.4, meds: 1.3, ore: 0.6, cells: 1.1 } },
  marrow_sea: { name: 'LANTERN EXCHANGE', owner: 'The Lantern Guild', demand: { ore: 1.4, cells: 1.3, rations: 0.7, tech: 1.2 } },
  ashveil: { name: 'EMBER BAZAAR', owner: 'Drake-hunters and traders', demand: { meds: 1.5, cells: 1.2, spice: 0.6, rations: 1.2 } },
  halcyon: { name: 'PRISM MARKET', owner: 'Veil-runners', demand: { spice: 1.6, rations: 1.4, gems: 0.6, ore: 1.3 } },
  ironreach: { name: 'BLACK MARKET', owner: 'The Red Corsairs (no questions asked)', black: true, demand: { contraband: 1.3, tech: 1.4, artifacts: 1.2, meds: 1.2 } },
  cradle: { name: 'CRADLE RING', owner: 'The last Lattice keepers', demand: { artifacts: 1.6, tech: 1.5, gems: 1.3, rations: 1.1 } }
};
export const STATION_AT = id => STATIONS[id] || null;

const k = (st, gid) => (st && st.demand && st.demand[gid]) || 1;
// Open Reach consequences scale a station's prices (set by main.js; 1 when unset)
export const PRICE_MOD = { fn: null };
const pm = stationId => (PRICE_MOD.fn ? PRICE_MOD.fn(stationId) || 1 : 1);
export function sellPrice(stationId, gid) {            // what the station pays you
  const g = GOOD[gid], st = STATIONS[stationId];
  if (!g || !st) return 0;
  if (g.illegal && !st.black) return 0;
  return Math.max(1, Math.round(g.base * k(st, gid) * pm(stationId)));
}
export function buyPrice(stationId, gid) {             // what you pay the station
  const g = GOOD[gid], st = STATIONS[stationId];
  if (!g || !st || g.illegal && !st.black) return 0;
  return Math.max(2, Math.round(g.base * k(st, gid) * 1.18 * pm(stationId)));
}
// raw crafting materials sell too (a flat price everywhere)
export const MAT_PRICE = { scrap: 6, dragonScale: 90, emberFang: 260, goldenBone: 4000, voidPearl: 240, hiveChitin: 70, stalkerClaw: 110, choirShard: 200, hollowCore: 180, latticeFragment: 0 };

// ---------------- shipyard: permanent upgrades to the ship itself ----------------
// each level adds `per` of the listed gear mod (game/items.js vocabulary); cost(level) for the next level
export const SHIP_UPGRADES = [
  { id: 'hull', name: 'Hull Reinforcement', max: 5, mod: 'hull', per: 20, unit: '+20 max hull', base: 600 },
  { id: 'shield', name: 'Shield Capacitors', max: 5, mod: 'shield', per: 15, unit: '+15 max shield', base: 600 },
  { id: 'engine', name: 'Engine Tuning', max: 5, mod: 'cruise', per: 0.05, unit: '+5% speed and turn', base: 700, also: { turn: 0.04 } },
  { id: 'guns', name: 'Weapon Couplings', max: 5, mod: 'dmg', per: 0.05, unit: '+5% damage', base: 800 },
  { id: 'missiles', name: 'Missile Bay', max: 3, mod: 'mis', per: 1, unit: '+1 missile', base: 900 },
  { id: 'cargo', name: 'Cargo Bay', max: 5, mod: null, per: 10, unit: '+10 cargo space', base: 500 },
  { id: 'reactor', name: 'Reactor Overhaul', max: 3, mod: 'eregen', per: 0.15, unit: '+15% energy recharge', base: 900 }
];
export const SHIP_UPGRADE = {};
for (const u of SHIP_UPGRADES) SHIP_UPGRADE[u.id] = u;
export const upgradeCost = (u, level) => Math.round(u.base * Math.pow(level + 1, 1.7) / 50) * 50;
export const BASE_CARGO = 20;
export const cargoCapacity = ship => BASE_CARGO + ((ship && ship.cargo) | 0) * 10;
// gear-mod form of the shipyard upgrades (summed into inventory.gearMods)
export function shipMods(ship, out) {
  for (const u of SHIP_UPGRADES) {
    const lv = (ship && ship[u.id]) | 0;
    if (!lv || !u.mod) continue;
    out[u.mod] = (out[u.mod] || 0) + u.per * lv;
    if (u.also) for (const m in u.also) out[m] = (out[m] || 0) + u.also[m] * lv;
  }
  return out;
}

// ---------------- outfitter: gear for sale (a rotating stock per station) ----------------
export function outfitterStock(rng, danger, n) {
  const out = [], seen = {};
  const pool = ITEMS.filter(it => it.source === 'loot');
  for (let t = 0; out.length < n && t < 200; t++) {
    const it = pool[Math.floor(rng() * pool.length)];
    if (seen[it.id] || it.tier > Math.min(5, 2 + Math.ceil(danger / 2))) continue;
    seen[it.id] = 1;
    out.push(it.id);
  }
  return out;
}
export const itemPrice = it => Math.round(TIERS[it.tier].value * 2.5 / 10) * 10;
export const itemSellPrice = it => TIERS[it.tier].value;
