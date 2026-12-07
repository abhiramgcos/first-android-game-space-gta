// Frontier upgrade catalogue + offer picking.
// The effects live in entities/player.js (Player.applyUpgrade → recomputed stats); this file is data only.
//   UPGRADES            [{ id, name, desc, maxLevel, color, weight }]
//   upgradeOffers(rng, owned, n = 3) -> ids   (unique, not maxed, weighted)

export const UPGRADES = [
  { id: 'rapid',    name: 'Rapid Fire',      desc: '+20% blaster fire rate',             maxLevel: 4, color: '#ffd166', weight: 10 },
  { id: 'power',    name: 'Overcharge',      desc: '+15% blaster damage',                maxLevel: 4, color: '#ff6b6b', weight: 9 },
  { id: 'twin',     name: 'Twin Cannons',    desc: 'Both wing guns fire (II: + nose gun)', maxLevel: 2, color: '#5fe3ff', weight: 7 },
  { id: 'spread',   name: 'Spread Shot',     desc: '+2 angled side bolts',               maxLevel: 2, color: '#ff9a3c', weight: 7 },
  { id: 'plasma',   name: 'Plasma Bolts',    desc: 'Bigger bolts, +35% damage',          maxLevel: 3, color: '#b58cff', weight: 6 },
  { id: 'homing',   name: 'Seeker Bolts',    desc: 'Bolts curve toward your target',     maxLevel: 3, color: '#7dffb0', weight: 6 },
  { id: 'missiles', name: 'Missile Rack',    desc: '+2 missiles, +25% missile damage',   maxLevel: 3, color: '#ff7a3c', weight: 8 },
  { id: 'shield',   name: 'Shield Matrix',   desc: '+25 max shield',                     maxLevel: 4, color: '#4fa8ff', weight: 9 },
  { id: 'hull',     name: 'Reinforced Hull', desc: '+25 max hull and a quick repair',    maxLevel: 4, color: '#5dff7a', weight: 9 },
  { id: 'regen',    name: 'Shield Recharge', desc: 'Shields recharge faster and sooner', maxLevel: 3, color: '#6fd3ff', weight: 7 },
  { id: 'engine',   name: 'Afterburners',    desc: '+speed, +turn rate, cheaper boost',  maxLevel: 3, color: '#9ef0ff', weight: 8 },
  { id: 'magnet',   name: 'Tractor Beam',    desc: '+25 pickup magnet range',            maxLevel: 3, color: '#e0a3ff', weight: 6 },
  { id: 'armor',    name: 'Ablative Armor',  desc: '-10% damage taken',                  maxLevel: 3, color: '#c8d2e0', weight: 6 }
];

export const UPGRADE_BY_ID = {};
for (const u of UPGRADES) UPGRADE_BY_ID[u.id] = u;
export const getUpgrade = id => UPGRADE_BY_ID[id] || null;

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
// "Rapid Fire II" — for toasts / cards (level = the level just reached).
export function upgradeLabel(id, level) {
  const u = UPGRADE_BY_ID[id];
  if (!u) return String(id).toUpperCase();
  return level > 1 ? u.name + ' ' + (ROMAN[level] || level) : u.name;
}

// Pick up to n unique upgrade ids that are not maxed yet, weighted by `weight`
// (slightly favouring upgrades the player has not started, so offers stay varied).
// owned: { [id]: level } (player.upgrades) or null. rng: () => [0,1) (falls back to Math.random).
export function upgradeOffers(rng, owned, n = 3) {
  const r = typeof rng === 'function' ? rng : Math.random;
  const lv = owned || {};
  const pool = [];
  for (const u of UPGRADES) {
    const l = lv[u.id] | 0;
    if (l >= u.maxLevel) continue;
    pool.push([u.id, u.weight * (l === 0 ? 1 : 1 - 0.12 * l)]);
  }
  const out = [];
  while (out.length < n && pool.length) {
    let tot = 0;
    for (let i = 0; i < pool.length; i++) tot += pool[i][1];
    let x = r() * tot, k = pool.length - 1;
    for (let i = 0; i < pool.length; i++) { x -= pool[i][1]; if (x <= 0) { k = i; break; } }
    out.push(pool[k][0]);
    pool.splice(k, 1);
  }
  return out;
}
