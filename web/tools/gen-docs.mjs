// Writes docs/GALAXY.md and docs/UPGRADES.md from the campaign data, so the docs never drift from the game.
//   node web/tools/gen-docs.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SYSTEMS, LOC, dangerToDifficulty } from '../src/frontier/game/galaxy.js';
import { CATEGORIES, ITEMS, TIERS, MATERIALS, MAT, RECIPES, ITEM, describeMods } from '../src/frontier/game/items.js';
import { ENEMY_DROPS, BOSSES } from '../src/frontier/game/story.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.join(here, '../../docs');
const MONSTER = { drake: 'Ember Drake', leviathan: 'Void Leviathan', swarmer: 'Hive Swarmer', stalker: 'Stalker', sentinel: 'Choir Sentinel' };
const stars = n => '★'.repeat(n) + '☆'.repeat(6 - n);
const mons = list => list.map(([t, n]) => n + '× ' + (MONSTER[t] || t)).join(', ') || '—';
const hollow = n => ['none', 'scouts', 'patrols', 'squadrons', 'heavy', 'fleet'][Math.max(0, Math.min(5, n))];

// ---------------- GALAXY.md ----------------
let g = '# Frontier campaign: the galaxy\n\n';
g += 'Generated from `web/src/frontier/game/galaxy.js` by `node web/tools/gen-docs.mjs`. The story is in [STORY.md](STORY.md).\n\n';
g += 'The Reach has **6 star systems**, each with **4 planets and 1 asteroid belt**: 24 planets and 6 belts. ';
g += 'Systems 4–6 lie beyond the Veil and need the **Hyper Booster**. Derelicts are regenerated on every visit.\n\n';
for (const s of SYSTEMS) {
  g += `## ${s.chapter}. ${s.name}\n\n${s.desc}\n\n`;
  g += `Star: ${s.star}. Story chapter ${s.chapter}.${s.veil ? ' **Beyond the Veil.**' : ''}\n\n`;
  g += '| Location | Type | Danger | Orbit | Surface | Derelicts |\n|---|---|---|---|---|---|\n';
  for (const id of s.locations) {
    const l = LOC[id];
    const type = l.kind === 'belt' ? 'asteroid belt' : `${l.title} (${l.env}${l.variant && l.variant.hue ? ', recoloured' : ''})`;
    const orbit = `Pirates: ${hollow(l.orbit.hollow)}; ${mons(l.orbit.monsters)}`;
    const surf = l.kind === 'belt' ? '—' : `Pirates: ${hollow(l.surface.hollow)}${l.surface.outpost ? `, outpost (${l.surface.outpost} generators)` : ''}; ${mons(l.surface.monsters)}`;
    const der = l.kind === 'belt' ? `${l.orbit.derelicts}` : `${l.orbit.derelicts} + ${l.surface.derelicts} on the ground`;
    g += `| **${l.name}**<br>${l.desc} | ${type} | ${stars(l.danger)} | ${orbit} | ${surf} | ${der} |\n`;
  }
  g += '\n';
}
g += '## Difficulty\n\nEnemy strength follows the danger rating: ' +
  [1, 2, 3, 4, 5, 6].map(d => `★${d} = ${dangerToDifficulty(d).toFixed(1)}`).join(', ') + ' (+0.2 on planet surfaces).\n';
fs.writeFileSync(path.join(docs, 'GALAXY.md'), g);

// ---------------- UPGRADES.md ----------------
const src = it => it.source === 'loot' ? 'loot' : it.source === 'craft' ? 'Workshop' : it.source === 'boss' ? 'boss drop' : 'story';
let u = '# Frontier campaign: 200 upgrades\n\n';
u += 'Generated from `web/src/frontier/game/items.js` by `node web/tools/gen-docs.mjs`.\n\n';
u += `**${ITEMS.length} upgrades in ${CATEGORIES.length} categories.** Each category is one slot in the Hangar: you fit one item per slot, and the slots stack. `;
u += 'Tiers: ' + TIERS.slice(1).map(t => t.name).join(' → ') + '. ';
u += 'Loot comes from derelicts, monsters and Hollow ships; higher-danger worlds roll better tiers. Mythic gear is forged in the Workshop or dropped by bosses.\n\n';
u += '## Categories\n\n| # | Category | What it does |\n|---|---|---|\n';
CATEGORIES.forEach((c, i) => { u += `| ${i + 1} | [${c.name}](#${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}) | ${c.desc} |\n`; });
u += '\n';
for (const c of CATEGORIES) {
  u += `## ${c.name}\n\n${c.desc}\n\n| Item | Tier | Effects | Source |\n|---|---|---|---|\n`;
  for (const it of ITEMS.filter(i => i.cat === c.id)) {
    const fx = describeMods(it.mods).join('; ') + (it.flavor ? `<br>*${it.flavor}*` : '');
    u += `| **${it.name}** | ${TIERS[it.tier].name} | ${fx} | ${src(it)} |\n`;
  }
  u += '\n';
}
u += '## Materials\n\n| Material | Where |\n|---|---|\n';
for (const m of MATERIALS) u += `| **${m.name}** | ${m.desc} |\n`;
u += '\n### Monster drops\n\n| Enemy | Materials (chance per kill) | Gear chance |\n|---|---|---|\n';
for (const k in ENEMY_DROPS) {
  const d = ENEMY_DROPS[k];
  u += `| ${MONSTER[k] || k} | ${d.mats.map(([m, c]) => `${MAT[m].name} ${Math.round(c * 100)}%`).join(', ')} | ${Math.round(d.gear * 100)}% |\n`;
}
u += '\n### Bosses\n\n| Boss | Drops |\n|---|---|\n';
for (const k in BOSSES) {
  const b = BOSSES[k], d = b.drops, parts = [];
  if (d.mats) for (const m in d.mats) parts.push(`${d.mats[m]}× ${MAT[m].name}`);
  if (d.chanceMats) for (const [m, c] of d.chanceMats) parts.push(`${MAT[m].name} (${Math.round(c * 100)}%)`);
  if (d.items) for (const i of d.items) parts.push(`**${ITEM[i].name}**`);
  if (d.chance) for (const [i, c] of d.chance) parts.push(`${ITEM[i].name} (${Math.round(c * 100)}%)`);
  if (d.tier) parts.push(`a random ${TIERS[d.tier].name} item`);
  u += `| ${b.name} | ${parts.join(', ')} |\n`;
}
u += '\n## Workshop recipes\n\nBrann\'s Workshop (HANGAR → WORKSHOP) forges these from materials and credits:\n\n| Makes | Needs |\n|---|---|\n';
for (const r of RECIPES) {
  const what = r.item ? `**${ITEM[r.item].name}** (${TIERS[ITEM[r.item].tier].name})` : r.name;
  const needs = Object.entries(r.needs).map(([m, n]) => `${n}× ${MAT[m].name}`).concat([`${r.credits.toLocaleString('en-US')} credits`]).join(', ');
  u += `| ${what} | ${needs} |\n`;
}
fs.writeFileSync(path.join(docs, 'UPGRADES.md'), u);
console.log(`docs/GALAXY.md (${SYSTEMS.length} systems, ${Object.keys(LOC).length} locations), docs/UPGRADES.md (${ITEMS.length} items, ${CATEGORIES.length} categories)`);
