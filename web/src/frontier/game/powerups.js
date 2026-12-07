// Power-ups that float around space and planets (Frontier and Arena). Data only: effects live in entities/powers.js
// (visuals, laser, nets, EMP, spawner) and entities/player.js (timers in player.pw).
// Which power-ups show up depends on the scene: every planet type favours its own tech, more strongly on the surface.
// The Arena server keeps a copy of BASE + THEMES in server/lib/game.js: keep the two in sync.

export const POWERUPS = [
  { id: 'laser',     name: 'LASER BEAM',     short: 'LASER',     dur: 14,  color: '#ff5a86', glow: [3.6, 0.7, 1.4], desc: 'Hold FIRE for a continuous beam' },
  { id: 'aegis',     name: 'AEGIS SHIELD',   short: 'AEGIS',     dur: 8,   color: '#7fdcff', glow: [0.8, 2.6, 3.8], desc: 'Invulnerable bubble' },
  { id: 'net',       name: 'NET LAUNCHER',   short: 'NETS',      dur: 45,  color: '#9dff6a', glow: [1.3, 3.6, 0.8], desc: 'MISSILE fires nets that trap ships', charges: 3 },
  { id: 'infinity',  name: 'INFINITY BOOST', short: 'INFINITY',   dur: 300, color: '#ffe14f', glow: [3.6, 3.0, 0.6], desc: 'Unlimited, faster boost for 5 minutes' },
  { id: 'overdrive', name: 'OVERDRIVE',      short: 'OVERDRIVE', dur: 15,  color: '#ffa43c', glow: [3.8, 1.7, 0.4], desc: 'Double fire rate' },
  { id: 'damage',    name: 'DOUBLE DAMAGE',  short: '2× DAMAGE', dur: 15,  color: '#ff4fd8', glow: [3.6, 0.7, 3.2], desc: 'Every weapon hits twice as hard' },
  { id: 'emp',       name: 'EMP NOVA',       short: 'EMP',       dur: 0,   color: '#b58cff', glow: [2.0, 1.2, 4.0], desc: 'Shockwave: damages and stuns everything nearby' },
  { id: 'storm',     name: 'MISSILE STORM',  short: 'STORM',     dur: 12,  color: '#ff6a3c', glow: [3.8, 1.0, 0.3], desc: 'Unlimited rapid missiles' },
  { id: 'nano',      name: 'NANO REPAIR',    short: 'NANO',      dur: 12,  color: '#5dff7a', glow: [0.8, 3.6, 1.0], desc: 'Hull repairs itself' }
];
export const POWERUP_BY_ID = {};
for (const p of POWERUPS) POWERUP_BY_ID[p.id] = p;

const BASE = { laser: 8, aegis: 8, net: 8, infinity: 6, overdrive: 9, damage: 7, emp: 6, storm: 7, nano: 8 };
// planet type -> favoured tech (multipliers)
export const THEMES = {
  desert:  { infinity: 3, storm: 2, overdrive: 1.4 },
  ice:     { aegis: 2.2, net: 2, laser: 1.5 },
  lava:    { damage: 3, overdrive: 2, storm: 1.4 },
  jungle:  { net: 3, nano: 2.2 },
  ocean:   { aegis: 3, nano: 2, infinity: 1.4 },
  crystal: { laser: 3, emp: 2.2 }
};

// [[id, weight]] for a planet type (envId) and scene ('space' | 'surface'); the theme is stronger on the surface.
export function powerupWeights(envId, scene) {
  const th = THEMES[envId] || {}, k = scene === 'surface' ? 1.7 : 1;
  return POWERUPS.map(p => [p.id, BASE[p.id] * (th[p.id] ? 1 + (th[p.id] - 1) * k : 1)]);
}
export function pickPowerup(rng, envId, scene) {
  const w = powerupWeights(envId, scene);
  let tot = 0;
  for (const e of w) tot += e[1];
  let r = (typeof rng === 'function' ? rng() : Math.random()) * tot;
  for (const e of w) { r -= e[1]; if (r <= 0) return e[0]; }
  return w[w.length - 1][0];
}
