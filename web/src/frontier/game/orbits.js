// Open Reach orbital clock (docs/OPEN_REACH.md §3). Bodies move on circular orbits that advance only during active play
// (the campaign keeps the clock in inventory.state.or.clock, seconds). Periods run from 24 minutes (innermost) to
// 84 minutes (outermost). Used by the system map, job pay (long hauls pay more when bodies are far apart) and
// close-approach sprint jobs.
import { SYS, LOC } from './galaxy.js';

// orbital order, innermost first (the brief's order for the first three systems)
export const ORDER = {
  cinder: ['cinderhold', 'rustmoor', 'ashen_drift', 'pells_rest', 'hask'],
  tidewell: ['verdance', 'marrow_sea', 'brine_ring', 'glasswater', 'tidewell_prime'],
  drakon: ['l4332', 'scorchmere', 'wyrms_teeth', 'ashveil', 'obsidian_crown'],
  glasswind: ['shardlight', 'prism_deep', 'singing_belt', 'whisperfrost', 'halcyon'],
  hollow: ['forge_omega', 'ironreach', 'foundry_belt', 'dreadmoor', 'null_basin'],
  cradle: ['cradle', 'aurum', 'crown_halo', 'requiem', 'zenith']
};
const PMIN = 24 * 60, PMAX = 84 * 60;
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; }

export function orbitOf(id) {
  const L = LOC[id]; if (!L) return null;
  const list = ORDER[L.sys] || SYS[L.sys].locations, i = Math.max(0, list.indexOf(id)), n = list.length;
  return { index: i, radius: 1 + i * 0.85, period: PMIN + (PMAX - PMIN) * i / Math.max(1, n - 1), phase: hash(id) * Math.PI * 2 };
}
export function angleAt(id, t) { const o = orbitOf(id); return o ? o.phase + (t / o.period) * Math.PI * 2 : 0; }
export function posAt(id, t, out) {
  const o = orbitOf(id); out = out || { x: 0, y: 0 };
  if (!o) { out.x = 0; out.y = 0; return out; }
  const a = o.phase + (t / o.period) * Math.PI * 2;
  out.x = Math.cos(a) * o.radius; out.y = Math.sin(a) * o.radius;
  return out;
}
const _a = { x: 0, y: 0 }, _b = { x: 0, y: 0 };
export function separation(a, b, t) {
  if (!LOC[a] || !LOC[b] || LOC[a].sys !== LOC[b].sys) return null;
  posAt(a, t, _a); posAt(b, t, _b);
  return Math.hypot(_a.x - _b.x, _a.y - _b.y);
}
// 0.85 (bodies close together) … 1.25 (opposite sides of the star)
export function haulFactor(a, b, t) {
  const d = separation(a, b, t);
  if (d == null) return 1;
  const oa = orbitOf(a), ob = orbitOf(b), max = oa.radius + ob.radius, min = Math.abs(oa.radius - ob.radius);
  return 0.85 + 0.4 * (max > min ? (d - min) / (max - min) : 0.5);
}
// pairs of bodies in this system that are close right now
export function closeApproaches(sysId, t) {
  const list = ORDER[sysId] || [], out = [];
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const d = separation(list[i], list[j], t), oi = orbitOf(list[i]), oj = orbitOf(list[j]);
    if (d != null && d < Math.abs(oi.radius - oj.radius) + 0.45) out.push([list[i], list[j]]);
  }
  return out;
}
