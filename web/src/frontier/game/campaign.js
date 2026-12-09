// Frontier story campaign: the director for campaign mode (main.js swaps it in for game/director.js).
//   createCampaign(ctx, inv) -> Campaign
//   planLocation(id) -> plan for createSpaceWorld / createSurfaceWorld (recoloured planet, belt, sibling planets in the sky)
//   arrive(id), enterPhase(phase, world), update(dt)          content: pirate patrols / outposts, monsters, derelicts, bosses
//   objective { text, progress, done }, hint, sectorLine     HUD
//   canTravel(id) -> { ok, reason }, equip(id), craft(rid), scrap(id)
//   collectLoot(pickup), onSalvaged(derelict)                 hooks for entities/pickups.js and entities/derelicts.js
//   startNew(), resume(), onDeath()
// Events emitted: 'dialogue' { speaker, text }, 'briefing' { chapter }, 'loot' { … }, 'notice', 'banner'.
// Data: game/galaxy.js (where), game/story.js (missions, bosses, drops), game/items.js (gear). Story: docs/STORY.md.
import * as THREE from 'three/webgpu';
import { mulberry32, hashString, pickWeighted, clamp, TAU } from '../core/util.js';
import { SYS, LOC, START_LOCATION, dangerToDifficulty, BACKDROP_R } from './galaxy.js';
import { ITEM, TIERS, MAT, CAT, RECIPE, rollItem, randomItem } from './items.js';
import { MISSIONS, CHAPTERS, BOSSES, WORLD_BOSSES, ENEMY_DROPS, HOLLOW_TYPES } from './story.js';
import { envVariant } from '../world/environments.js';
import { GOOD, GOODS, STATIONS, sellPrice, buyPrice, MAT_PRICE, SHIP_UPGRADE, upgradeCost, outfitterStock, itemPrice } from './trade.js';

const COL = { info: '#5fe3ff', warn: '#ff9a3c', danger: '#ff4a5a', objective: '#ff4fd8', gold: '#ffd24a', loot: '#7dffb0' };
const MONSTER_NAME = { drake: 'Ember Drake', leviathan: 'Void Leviathan', swarmer: 'Hive Swarmer', stalker: 'Stalker', sentinel: 'Choir Sentinel', goldDrake: 'Golden Drake' };
const DERELICT_W_SPACE = [['pod', 3], ['shuttle', 3], ['fighter', 3], ['freighter', 1.4]];
const DERELICT_W_BELT = [['pod', 2], ['shuttle', 3], ['fighter', 3], ['freighter', 2.4]];
const DERELICT_W_SURF = [['shuttle', 3], ['fighter', 3], ['pod', 1.5], ['freighter', 0.8]];
const SIZE_K = { pod: 0.6, shuttle: 1, fighter: 1, freighter: 1.8 };
const GEAR_CHANCE = { pod: 0.35, shuttle: 0.55, fighter: 0.6, freighter: 1 };
const LOC_MATS = { drake: 'dragonScale', leviathan: 'voidPearl', swarmer: 'hiveChitin', stalker: 'stalkerClaw', sentinel: 'choirShard' };

export function createCampaign(ctx, inv) {
  let S = inv.state;
  let world = null, phase = null, rng = Math.random, visitR = Math.random;
  const objective = { text: '', progress: 0, done: false };
  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _p = new THREE.Vector3();
  const tmp = [];
  // live, per-visit state
  let outpost = null;               // { gens: [enemy], total, left, mission }
  let boss = null;                  // { id, enemy, mission }
  let storyD = null;                // the mission derelict on this visit
  let reinfT = 80, supplyT = 6, saveT = 30, stepCheckT = 0;
  let objSig = '';

  const C = {
    active: true, objective, hint: '', sectorLine: '', locName: '',
    get state() { return S; },
    get location() { return S.location; },
    get phase() { return phase; },
    get mission() { return S.complete ? null : MISSIONS[S.mission] || null; },
    get step() { const m = C.mission; return m ? m.steps[S.step] || null : null; },
    get boss() { return boss; },
    planLocation, arrive, enterPhase, update, canTravel, unlockedChapter,
    equip, craft, scrap, applyGear, collectLoot, onSalvaged, startNew, resume, onDeath, rewardsText
  };

  // ======================================================== helpers
  const emit = (t, p) => { if (ctx.events) ctx.events.emit(t, p); };
  const notice = (text, color) => emit('notice', { text, color: color || COL.info });
  const banner = (text, sub) => emit('banner', { text, sub: sub || '' });
  const say = lines => { if (lines) for (const [speaker, text] of lines) emit('dialogue', { speaker, text }); };
  const loc = () => LOC[S.location];
  const K = () => (ctx.gear && ctx.gear.K) || {};
  const playerPos = () => (ctx.player && ctx.player.position) || _p.set(0, 0, 0);

  // ======================================================== plans
  function planLocation(id) {
    const L = LOC[id], sys = SYS[L.sys];
    const env = L.kind === 'planet' ? envVariant(L.env, L.variant, { gravity: L.gravity || null, name: (L.title || '').toUpperCase() || null }) : null;
    const backdrops = sys.locations.filter(o => o !== id && LOC[o].kind === 'planet').map(o => {
      const P = LOC[o];
      return { id: o, name: P.name, look: envVariant(P.env, P.variant).planetLook, r: BACKDROP_R[P.env] || 500 };
    });
    return {
      index: SYSTEMS_INDEX[L.sys] * 5 + sys.locations.indexOf(id), seed: hashString('loc:' + id), name: sys.name, planetName: L.name,
      starColor: new THREE.Color(sys.rgb[0], sys.rgb[1], sys.rgb[2]), starType: sys.star,
      envId: L.env || 'desert', env, key: 'loc-' + id, belt: L.kind === 'belt', tint: L.tint || 0,
      difficulty: dangerToDifficulty(L.danger), boss: false, backdrops, locId: id,
      station: !!STATIONS[id]          // trading posts get a dockable station; everywhere else a big wreck
    };
  }

  // ======================================================== stations: trade, outfitter, shipyard
  const stockCache = {};
  function stationStock(id) {
    const key = id + ':' + (S.visits[id] | 0);
    if (!stockCache[key]) stockCache[key] = outfitterStock(mulberry32(hashString(key)), LOC[id].danger, 8);
    return stockCache[key];
  }
  function buyGood(stationId, gid, n) {
    const p = buyPrice(stationId, gid);
    if (!p) return 0;
    n = Math.min(n, Math.floor(S.credits / p), inv.cargoCap() - inv.cargoUsed());
    if (n <= 0) return 0;
    S.credits -= p * n; inv.addGood(gid, n); inv.save();
    return n;
  }
  function sellGood(stationId, gid, n) {
    const p = sellPrice(stationId, gid);
    if (!p) return 0;
    n = inv.removeGood(gid, n);
    S.credits += p * n; inv.save();
    return n;
  }
  function sellMat(mid, n) {
    const p = MAT_PRICE[mid] | 0;
    if (!p) return 0;
    n = Math.min(n, inv.mat(mid));
    if (n <= 0) return 0;
    inv.state.mats[mid] -= n; S.credits += p * n; inv.save();
    return n;
  }
  function buyItem(stationId, id) {
    const it = ITEM[id], p = it ? itemPrice(it) : 0;
    if (!p || S.credits < p) return false;
    S.credits -= p; giveItem(id); inv.save();
    return true;
  }
  function sellItem(id) { const v = inv.sellItem(id); if (v) applyGear(); return v; }
  function buyUpgrade(uid) {
    const u = SHIP_UPGRADE[uid], lv = (S.ship[uid] | 0);
    if (!u || lv >= u.max) return false;
    const c = upgradeCost(u, lv);
    if (S.credits < c) return false;
    S.credits -= c; S.ship[uid] = lv + 1; inv.save();
    applyGear();
    return true;
  }
  function repairCost() {
    const p = ctx.player;
    if (!p) return 0;
    const L = loc();
    return Math.round(((p.maxHull - p.hull) * 3 + (p.maxMissiles - p.missiles) * 25) * (0.7 + 0.15 * (L ? L.danger : 1)));
  }
  function repair() {
    const p = ctx.player, c = repairCost();
    if (!p || c <= 0 || S.credits < c) return false;
    S.credits -= c; p.hull = p.maxHull; p.shield = p.maxShield; p.missiles = p.maxMissiles; inv.save();
    return true;
  }
  Object.assign(C, { stationStock, buyGood, sellGood, sellMat, buyItem, sellItem, buyUpgrade, repairCost, repair,
    stationHere: () => (STATIONS[S.location] ? S.location : null), giveGood, lootRoll });

  // goods into the hold (+ a toast); returns how many fitted
  function giveGood(gid, n, quiet) {
    const g = GOOD[gid];
    if (!g) return 0;
    const k = inv.addGood(gid, n);
    if (!quiet) {
      if (k > 0) emit('loot', { kind: 'good', id: gid, name: g.name, color: g.color, n: k, total: inv.good(gid), cap: inv.cargoCap(), used: inv.cargoUsed() });
      if (k < n) notice('Cargo hold full: sell goods at a trading station', COL.warn);
    }
    return k;
  }
  // a random good for this place (danger shifts it toward the valuable ones; pirates carry contraband)
  function randomGood(pirate) {
    const L = loc(), d = L ? L.danger : 1;
    if (pirate && rng() < 0.5) return 'contraband';
    const w = GOODS.filter(g => !g.illegal).map(g => [g.id, g.base < 100 ? 6 : g.base < 200 ? 3 + d * 0.3 : g.base < 450 ? 0.6 + d * 0.35 : 0.2 + d * 0.2]);
    if (L && L.sys === 'glasswind') w.push(['gems', 3]);
    return pickWeighted(rng, w);
  }
  // the contents of a container (derelict room locker, planet cache…): credits + maybe goods, gear, materials
  function lootRoll(size, opts) {
    const L = loc(), d = L ? L.danger : 1, luck = K().luck || 0, out = { credits: 0, items: [], mats: [], goods: [] };
    out.credits = Math.round((15 + rng() * 40) * (0.6 + d * 0.4) * size * (1 + (K().credits || 0)) / 5) * 5;
    if (rng() < 0.55 * size) out.goods.push([randomGood(opts && opts.pirate), 1 + Math.floor(rng() * 2 * size)]);
    if (rng() < 0.28 * size + luck * 0.3) out.items.push(rollItem(rng, d, luck, opts && opts.minTier || 1));
    if (rng() < 0.4) out.mats.push(['scrap', 1 + Math.floor(rng() * 4 * size)]);
    const mons = L ? (L.orbit.monsters || []).concat(L.kind === 'planet' ? L.surface.monsters || [] : []) : [];
    if (mons.length && rng() < matChance(0.12 * size)) { const t = mons[Math.floor(rng() * mons.length)][0]; if (LOC_MATS[t]) out.mats.push([LOC_MATS[t], 1]); }
    return out;
  }
  const SYSTEMS_INDEX = { cinder: 0, tidewell: 1, drakon: 2, glasswind: 3, hollow: 4, cradle: 5 };

  // ======================================================== travel
  // systems open up chapter by chapter; the current step's destination is always reachable (Through the Veil leads into chapter 4)
  function unlockedChapter() {
    if (S.complete) return 6;
    const m = MISSIONS[S.mission];
    if (!m) return 6;
    const st = m.steps[S.step], tgt = st && (st.to || st.at);
    return tgt && LOC[tgt] ? Math.max(m.chapter, SYS[LOC[tgt].sys].chapter) : m.chapter;
  }
  function canTravel(id) {
    const L = LOC[id];
    if (!L) return { ok: false, reason: 'Unknown location' };
    const sys = SYS[L.sys];
    if (sys.chapter > unlockedChapter()) return { ok: false, reason: 'Locked until chapter ' + sys.chapter + ' of the story' };
    if (sys.veil && !inv.has('b_hyper')) return { ok: false, reason: 'Beyond the Veil: forge the HYPER BOOSTER first' };
    if (id === S.location) return { ok: false, reason: 'You are here', here: true };
    return { ok: true };
  }
  function arrive(id) {
    S.location = id;
    S.visits[id] = (S.visits[id] | 0) + 1;
    visitR = mulberry32((hashString(id) ^ Math.imul(S.visits[id], 0x9e3779b1)) >>> 0);
    if (ctx.gear) ctx.gear.reset();
    const L = LOC[id], sys = SYS[L.sys];
    C.locName = L.name;
    C.sectorLine = sys.name + '  ·  ' + L.name + (L.kind === 'planet' ? '  ·  ' + '★'.repeat(L.danger) : '  ·  BELT ' + '★'.repeat(L.danger));
    inv.save();
  }

  // ======================================================== gear / workshop
  function applyGear() {
    if (ctx.gear) ctx.gear.set(inv.gearMods());
    const cn = inv.equippedIn('cannon');
    if (ctx.player) { ctx.player.gearName = cn ? ITEM[cn].name.toUpperCase() : 'BLASTER'; ctx.player.setGear(ctx.gear ? ctx.gear.mods : null); }
  }
  function equip(id) {
    if (!inv.equip(id)) return false;
    applyGear();
    const st = C.step;
    if (st && st.type === 'equip' && (!st.item || st.item === id)) completeStep();
    return true;
  }
  function craft(rid) {
    const id = inv.craft(rid, rng);
    if (!id) return null;
    const it = ITEM[id];
    emit('loot', { kind: 'item', id, name: it.name, color: TIERS[it.tier].color, tier: TIERS[it.tier].name, cat: CAT[it.cat].name, isNew: true, crafted: true });
    if (ctx.audio) ctx.audio.play('upgrade');
    const st = C.step;
    if (st && st.type === 'craft' && st.recipe === rid) completeStep();
    if (!inv.equippedIn(it.cat)) applyGear();
    return id;
  }
  function scrap(id) { const v = inv.scrap(id); if (v) applyGear(); return v; }

  // ======================================================== loot
  function giveItem(id, quiet) {
    const it = ITEM[id];
    if (!it) return false;
    const isNew = inv.add(id);
    if (!quiet) emit('loot', { kind: 'item', id, name: it.name, color: TIERS[it.tier].color, tier: TIERS[it.tier].name, cat: CAT[it.cat].name, isNew });
    if (inv.equippedIn(it.cat) === id) applyGear();          // filled an empty slot
    return isNew;
  }
  function giveMat(id, n, quiet) {
    const m = MAT[id];
    if (!m) return;
    inv.addMat(id, n);
    if (!quiet) emit('loot', { kind: 'mat', id, name: m.name, color: m.color, n, total: inv.mat(id) });
  }
  // a loot pickup that flies out of `pos` (then the tractor beam pulls it in)
  function dropLoot(pos, opts) {
    const pk = ctx.pickups;
    if (!pk) { if (opts.item) giveItem(opts.item); else if (opts.mat) giveMat(opts.mat, opts.n || 1); return; }
    const a = rng() * TAU, s = 10 + rng() * 14;
    _w.set(Math.cos(a) * s, (world && world.kind === 'surface') ? 12 + rng() * 6 : (rng() - 0.5) * s, Math.sin(a) * s);
    const color = opts.item ? TIERS[ITEM[opts.item].tier].color : opts.good ? GOOD[opts.good].color : MAT[opts.mat].color;
    pk.spawn('loot', pos, { item: opts.item || '', mat: opts.mat || opts.good || '', n: opts.n || 1, color, life: 240, velocity: _w, attract: !!opts.attract,
      label: opts.good ? 'good' : '' });
  }
  function collectLoot(p) {
    if (p.kind === 'upgrade') {                    // classic upgrade crate → a random piece of gear
      const L = loc(), id = rollItem(rng, L ? L.danger : 1, K().luck || 0, 2);
      giveItem(id);
      const it = ITEM[id];
      return { label: it.name.toUpperCase(), color: TIERS[it.tier].color };
    }
    if (p.item && ITEM[p.item]) {
      const it = ITEM[p.item], isNew = giveItem(p.item);
      return { label: (isNew ? 'NEW: ' : '') + it.name.toUpperCase(), color: TIERS[it.tier].color };
    }
    if (p.label === 'good' && GOOD[p.mat]) {
      const k = giveGood(p.mat, p.n || 1);
      return { label: k ? '+' + k + ' ' + GOOD[p.mat].name.toUpperCase() : 'CARGO HOLD FULL', color: GOOD[p.mat].color };
    }
    if (p.mat && MAT[p.mat]) {
      giveMat(p.mat, p.n || 1);
      checkCollect();
      return { label: '+' + (p.n || 1) + ' ' + MAT[p.mat].name.toUpperCase(), color: MAT[p.mat].color };
    }
    return null;
  }
  const matChance = c => Math.min(1, c * (1 + (K().mats || 0)));

  // ======================================================== salvage
  function onSalvaged(d) {
    S.stats.salvaged++;
    const L = loc(), danger = L ? L.danger : 1, luck = K().luck || 0, R = visitR;
    const sk = SIZE_K[d.kind] || 1;
    // credits + parts straight into the hold
    const cr = Math.round((40 + rng() * 60) * (0.6 + danger * 0.5) * sk * (d.vault ? 2.5 : 1) * (1 + (K().credits || 0)) / 5) * 5;
    S.credits += cr;
    const sc = Math.max(1, Math.round((2 + rng() * 5) * sk * (d.vault ? 2 : 1)));
    inv.addMat('scrap', sc);
    notice('Salvaged ' + d.name.toLowerCase() + ': +' + cr + ' credits, +' + sc + ' parts', COL.loot);
    // gear
    if (!d.story) {
      if (rng() < (GEAR_CHANCE[d.kind] || 0.5) + luck * 0.3 || d.vault) dropLoot(d.position, { item: rollItem(rng, danger, luck, d.vault ? 3 : 1), attract: true });
      if (d.vault || (d.kind === 'freighter' && rng() < 0.35)) dropLoot(d.position, { item: rollItem(rng, danger, luck, d.vault ? 2 : 1), attract: true });
      // a local material now and then
      const mons = L ? (L.orbit.monsters || []).concat(L.kind === 'planet' ? L.surface.monsters || [] : []) : [];
      if (mons.length && rng() < matChance(0.25)) { const t = mons[Math.floor(rng() * mons.length)][0]; if (LOC_MATS[t]) dropLoot(d.position, { mat: LOC_MATS[t], n: 1, attract: true }); }
      if (danger >= 4 && rng() < matChance(0.12)) dropLoot(d.position, { mat: 'hollowCore', n: 1, attract: true });
      if (rng() < 0.45 * sk) dropLoot(d.position, { good: randomGood(false), n: 1 + Math.floor(rng() * 2 * sk), attract: true });   // cargo to trade
    }
    // traps
    const trap = d.trap | 0;
    if (trap > 0) springTrap(d.position, trap);
    // missions
    const st = C.step;
    if (st && st.type === 'salvage' && (!st.at || st.at === S.location)) { S.prog++; if (S.prog >= st.count) completeStep(); else refresh(true); }
    if (st && st.type === 'salvageStory' && d.story === st.id) { storyD = null; completeStep(); }
    inv.saveSoon();
  }
  function springTrap(pos, n) {
    const en = ctx.enemies;
    if (!en || !en.spawn) return;
    banner('IT\'S A TRAP', 'Pirate drones are waking up');
    if (ctx.audio) ctx.audio.play('alarm');
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU + rng(), r = 60 + rng() * 60;
      _v.set(pos.x + Math.cos(a) * r, pos.y + (rng() - 0.5) * 40, pos.z + Math.sin(a) * r);
      if (world && world.kind === 'surface') { const h = world.heightAt(_v.x, _v.z); if (_v.y < h + 30) _v.y = h + 30 + rng() * 20; }
      en.spawn(i % 3 === 2 ? 'fighter' : 'drone', _v, { tag: 'trap', aggro: true });
    }
  }

  // ======================================================== content
  function points(kind, n) {
    tmp.length = 0;
    if (!world || !world.spawnPoints || n <= 0) return [];
    const res = world.spawnPoints(kind, n, tmp);
    return (Array.isArray(res) ? res : tmp).map(p => p.clone());
  }
  function spawnDerelicts() {
    const L = loc(), dl = ctx.derelicts;
    if (!L || !dl) return;
    const surface = phase === 'surface';
    const n = surface ? (L.surface ? L.surface.derelicts : 0) : L.orbit.derelicts;
    const pts = points('crate', n);
    const W = surface ? DERELICT_W_SURF : L.kind === 'belt' ? DERELICT_W_BELT : DERELICT_W_SPACE;
    const luck = K().luck || 0;
    for (let i = 0; i < pts.length; i++) {
      const kind = pickWeighted(visitR, W);
      const p = pts[i];
      if (surface) { const h = world.heightAt(p.x, p.z); p.y = h + (kind === 'freighter' ? 3 : 1.2); }
      dl.spawn(kind, p, {
        surface, still: surface, vault: visitR() < 0.09 + luck * 0.2,
        trap: !surface && L.danger >= 1 && visitR() < 0.13 ? 3 + Math.floor(visitR() * 3) : 0,
        boardable: !surface && (kind === 'freighter' || kind === 'shuttle'),     // big wrecks: dock and walk inside
        foot: surface                                                            // planet wrecks: land and search on foot
      });
    }
    if (surface) {                                   // supply caches scattered over the map (search on foot)
      const cp = points('crate', 3 + Math.floor(L.danger / 2));
      for (const p of cp) { p.y = world.heightAt(p.x, p.z) + 1.1; dl.spawn('cache', p, { surface: true, still: true, foot: true, vault: visitR() < 0.12 }); }
    }
  }
  // loot from a container on foot (locker, crate, cache, wreck): straight into the hold
  function searchLoot(size, where, opts) {
    const r = lootRoll(size, opts);
    S.credits += r.credits;
    for (const id of r.items) giveItem(id);
    for (const [m, n] of r.mats) giveMat(m, n);
    for (const [g, n] of r.goods) giveGood(g, n);
    if (ctx.audio) ctx.audio.play('pickup');
    notice((where || 'Found') + ': +' + r.credits + ' credits' + (r.items.length ? ', gear' : '') + (r.goods.length ? ', cargo' : ''), COL.loot);
    inv.saveSoon();
    return r;
  }
  // a derelict was boarded and left, or a planet wreck / cache searched on foot
  function onExplored(d) {
    if (!d || d.done) return;
    if (ctx.derelicts) ctx.derelicts.complete(d);
    S.stats.salvaged++;
    const st = C.step;
    if (st && st.type === 'salvage' && (!st.at || st.at === S.location)) { S.prog++; if (S.prog >= st.count) completeStep(); else refresh(true); }
    inv.saveSoon();
  }
  function onStoryTaken(d) {
    const st = C.step;
    if (d) { d.story = null; if (ctx.derelicts) ctx.derelicts.complete(d); }
    storyD = null;
    if (st && st.type === 'salvageStory') completeStep();
  }
  Object.assign(C, { searchLoot, onExplored, onStoryTaken });
  function hollowSquad(anchor, n, aggro, tag) {
    const en = ctx.enemies, L = loc();
    for (let i = 0; i < n; i++) {
      _v.set(anchor.x + (rng() - 0.5) * 80, anchor.y + (rng() - 0.5) * 30, anchor.z + (rng() - 0.5) * 80);
      if (world && world.kind === 'surface') { const h = world.heightAt(_v.x, _v.z); if (_v.y < h + 60) _v.y = h + 60 + rng() * 40; }
      const gun = L.danger >= 3 && i === 0 && rng() < 0.35;
      const type = gun ? 'gunship' : aggro && rng() < 0.4 ? 'drone' : 'fighter';
      en.spawn(type, _v, aggro ? { tag: tag || 'reinf', aggro: true } : { tag: tag || 'patrol', anchor, patrolRadius: 130 + rng() * 90, leash: 1500 });
    }
  }
  function spawnHollowSpace() {
    const L = loc(), h = L.orbit.hollow | 0;
    if (!h) return;
    const pts = points('air', h);
    for (const p of pts) hollowSquad(p, 2 + (L.danger >= 3 ? 1 : 0) + (rng() < 0.4 ? 1 : 0), false);
  }
  function spawnMonsters() {
    const L = loc(), en = ctx.enemies;
    if (!L || !en) return;
    const table = phase === 'surface' ? (L.surface ? L.surface.monsters : []) : L.orbit.monsters;
    for (const [type, n] of table) spawnMonsterGroup(type, n);
  }
  function spawnMonsterGroup(type, n, aggro) {
    const en = ctx.enemies, surface = phase === 'surface';
    if (!en) return;
    if (type === 'swarmer') {                      // packs of 4–5 around a few anchors
      const packs = Math.max(1, Math.round(n / 4.5)), pts = points('air', packs);
      let left = n;
      for (let k = 0; k < pts.length && left > 0; k++) {
        const m = k === pts.length - 1 ? left : Math.min(left, 4 + Math.floor(rng() * 2));
        for (let i = 0; i < m; i++) {
          _v.set(pts[k].x + (rng() - 0.5) * 40, pts[k].y + (rng() - 0.5) * 20, pts[k].z + (rng() - 0.5) * 40);
          en.spawn('swarmer', _v, aggro ? { tag: 'monster', aggro: true } : { tag: 'monster', anchor: pts[k], patrolRadius: 50 + rng() * 40 });
        }
        left -= m;
      }
      return;
    }
    const kind = type === 'stalker' ? 'ground' : type === 'sentinel' ? (surface ? 'turret' : 'crate') : 'air';
    const pts = points(kind, n);
    for (const p of pts) {
      if (type === 'leviathan' && surface) {
        if (world.hazardLevel == null) continue;   // sea serpents need a sea
        p.y = world.hazardLevel + 6;
      }
      if (type === 'sentinel') p.y += surface ? 16 : 0;
      const opts = aggro ? { tag: 'monster', aggro: true } : { tag: 'monster', anchor: p.clone(), patrolRadius: type === 'drake' ? 180 : 220, leash: 1700 };
      en.spawn(type, p, opts);
    }
  }
  // pirate outpost on the surface: shield generators guarded by turrets, tanks and a patrol
  function spawnOutpost(nGens, mission) {
    const en = ctx.enemies, L = loc();
    if (!en || nGens <= 0) return;
    const gp = points('generator', nGens);
    outpost = { gens: [], total: gp.length, left: gp.length, mission: !!mission };
    for (const g of gp) {
      const h = world.heightAt(g.x, g.z);
      g.y = h;
      const e = en.spawn('generator', g, { tag: 'gen' });
      if (e) outpost.gens.push(e);
      const nT = 1 + (rng() < 0.3 + 0.08 * L.danger ? 1 : 0), a0 = rng() * TAU;
      for (let k = 0; k < nT; k++) {
        const a = a0 + k * Math.PI, d = 16 + rng() * 10, x = g.x + Math.cos(a) * d, z = g.z + Math.sin(a) * d;
        const th = world.heightAt(x, z);
        if (world.hazardLevel != null && th < world.hazardLevel + 0.5) continue;
        en.spawn('turret', _v.set(x, th, z), { tag: 'guard' });
      }
    }
    outpost.total = outpost.gens.length; outpost.left = outpost.total;
    const tp = points('ground', 1 + Math.floor(L.danger / 2) + ((L.surface && L.surface.hollow) | 0));
    for (const p of tp) en.spawn('tank', p, { tag: 'tank' });
    for (let i = 0; i < Math.min(3, 1 + ((L.surface && L.surface.hollow) | 0)) && gp.length; i++) {
      const g = gp[i % gp.length];
      _w.set(g.x, world.heightAt(g.x, g.z) + 60 + rng() * 30, g.z);
      en.spawn('fighter', _w, { tag: 'patrol', anchor: _w.clone(), patrolRadius: 90 + rng() * 60, leash: 900 });
    }
    if (outpost.total) notice((mission ? 'Mission: ' : 'Pirate outpost: ') + outpost.total + ' shield generators', COL.objective);
  }
  function spawnBoss(id, mission) {
    const B = BOSSES[id], en = ctx.enemies;
    if (!B || !en || boss) return;
    const P = playerPos(), surface = phase === 'surface';
    const a = rng() * TAU, d = surface ? 520 : 780;
    _v.set(P.x + Math.cos(a) * d, P.y + (surface ? 0 : (rng() - 0.5) * 160), P.z + Math.sin(a) * d);
    if (surface) {
      const b = world.bounds;
      if (b) { _w.subVectors(_v, b.center); _w.y = 0; if (_w.length() > b.radius - 150) _v.copy(b.center).addScaledVector(_w.normalize(), b.radius - 150); }
      _v.y = Math.max(world.heightAt(_v.x, _v.z), world.hazardLevel ?? -1e9) + 90;
    }
    const e = en.spawn(B.type, _v, { tag: 'boss', boss: true, bossName: B.name, hpScale: B.hpScale, scale: B.scale, aggro: true });
    if (!e) return;
    boss = { id, enemy: e, mission: !!mission };
    banner('WARNING: ' + B.name, mission ? 'Destroy it' : 'A rare foe: rich drops');
    if (ctx.audio) ctx.audio.play('alarm');
    if (B.type === 'carrier') {
      for (let i = 0; i < 2 + Math.floor(loc().danger / 2); i++) {
        _w.set((rng() - 0.5) * 140, 15 + rng() * 30, (rng() - 0.5) * 140).add(e.position);
        en.spawn('fighter', _w, { tag: 'escort', aggro: true });
      }
    }
  }
  function storyDerelict(st) {
    const dl = ctx.derelicts;
    if (!dl || storyD) return;
    const surface = phase === 'surface';
    const pts = points('crate', 6);
    // the farthest of a few candidates from the player, so finding it is a short trip
    let best = null, bd = -1;
    for (const p of pts) { const dd = p.distanceTo(playerPos()); if (dd > bd && dd < 1400) { bd = dd; best = p; } }
    if (!best) best = pts[0] || playerPos().clone().add(_w.set(300, 0, -300));
    if (surface) best.y = world.heightAt(best.x, best.z) + 3;
    const kind = st.id === 'lantern9' ? 'shuttle' : 'freighter';
    storyD = dl.spawn(kind, best, { story: st.id, name: st.name, trap: st.trap || 0, surface, still: surface, scale: kind === 'freighter' ? 1 : 1.2,
      boardable: !surface, foot: surface });
    if (storyD) notice('Marker: ' + st.name, COL.objective);
  }

  // ======================================================== phases
  function enterPhase(ph, w) {
    phase = ph; world = w || ctx.world;
    outpost = null; boss = null; storyD = null;
    rng = mulberry32((hashString(S.location + ph) ^ Math.imul(S.visits[S.location] | 0, 0x85ebca6b)) >>> 0);
    const L = loc();
    ctx.difficulty = dangerToDifficulty(L.danger) + (ph === 'surface' ? 0.2 : 0);
    if (ctx.enemies && ctx.enemies.clear) ctx.enemies.clear();
    if (ctx.derelicts) ctx.derelicts.clear();
    spawnDerelicts();
    if (ph === 'space') spawnHollowSpace();
    else if (L.surface && L.surface.outpost > 0 && !missionWantsOutpostHere()) spawnOutpost(L.surface.outpost, false);
    spawnMonsters();
    // optional rare bosses
    for (const wb of WORLD_BOSSES) {
      if (wb.at !== S.location || wb.phase !== ph || (wb.after && !S.done[wb.after])) continue;
      if (C.step && C.step.type === 'boss') continue;
      if (rng() < wb.chance) { spawnBoss(wb.boss, false); break; }
    }
    reinfT = 70 + rng() * 40; supplyT = 8;
    stepArrive();
    refresh(true);
  }
  function missionWantsOutpostHere() { const st = C.step; return st && st.type === 'outpost' && st.at === S.location; }

  // the current step reacts to where we are now
  function stepArrive() {
    const st = C.step;
    if (!st) return;
    const here = !st.at || st.at === S.location;
    switch (st.type) {
      case 'travel': if (st.to === S.location && phase === 'space') completeStep(); break;
      case 'land': if (st.at === S.location && phase === 'surface') completeStep(); break;
      case 'outpost': if (here && phase === 'surface' && !outpost) spawnOutpost(st.gens || 3, true); break;
      case 'boss': if (here && phase === (st.phase || 'space')) spawnBoss(st.boss, true); break;
      case 'salvageStory': if (here && phase === (st.phase || 'space')) storyDerelict(st); break;
      case 'collect': checkCollect(); break;
      case 'equip': if (st.item && inv.isEquipped(st.item)) completeStep(); break;
    }
  }
  function checkCollect() { const st = C.step; if (st && st.type === 'collect' && inv.mat(st.mat) >= st.count) completeStep(); }

  // ======================================================== missions
  function startMission(i) {
    S.mission = i; S.step = 0; S.prog = 0;
    const m = MISSIONS[i];
    if (!m) return;
    if (m.chapter > S.chapterSeen) { S.chapterSeen = m.chapter; emit('briefing', { chapter: CHAPTERS[m.chapter] }); }
    say(m.start);
    inv.save();
    stepArrive();
    refresh(true);
  }
  function completeStep() {
    const m = C.mission;
    if (!m) return;
    S.step++; S.prog = 0;
    if (S.step >= m.steps.length) { completeMission(m); return; }
    if (ctx.audio) ctx.audio.play('pickup');
    inv.save();
    stepArrive();
    refresh(true);
  }
  function completeMission(m) {
    S.done[m.id] = true;
    banner('MISSION COMPLETE', m.title);
    if (ctx.audio) ctx.audio.play('upgrade');
    say(m.done);
    const r = m.reward || {};
    if (r.credits) S.credits += r.credits;
    if (r.items) for (const id of r.items) giveItem(id);
    if (r.mats) for (const k in r.mats) giveMat(k, r.mats[k]);
    if (r.random) { const L = loc(); giveItem(randomItem(rng, r.random)); void L; }
    const next = m.index + 1;
    if (next < MISSIONS.length) startMission(next);
    else {
      S.complete = true; S.mission = MISSIONS.length; S.step = 0;
      banner('THE REACH IS ONE AGAIN', 'Campaign complete: free flight');
      inv.save();
      refresh(true);
    }
  }
  function rewardsText(m) {
    const r = m.reward || {}, out = [];
    if (r.credits) out.push(r.credits.toLocaleString('en-US') + ' credits');
    if (r.items) for (const id of r.items) out.push(ITEM[id].name);
    if (r.mats) for (const k in r.mats) out.push(r.mats[k] + '× ' + MAT[k].name);
    if (r.random) out.push('a random ' + TIERS[r.random].name.toLowerCase() + ' item');
    return out.join(', ');
  }

  // ======================================================== objective / hint
  function refresh(force) {
    const st = C.step, m = C.mission;
    let text = '', prog = 0, done = false, hint = '';
    if (!m || !st) {
      text = 'Explore the Reach'; hint = 'Salvage derelicts, hunt monsters, forge gear · MAP to travel'; done = true; prog = 1;
    } else {
      const atName = st.at ? LOC[st.at].name : st.to ? LOC[st.to].name : '';
      const away = (st.at && st.at !== S.location) || (st.type === 'travel' && st.to !== S.location);
      text = st.text || m.title;
      if (st.count > 1) { text += ' ' + S.prog + '/' + st.count; prog = S.prog / st.count; }
      if (st.type === 'boss' && boss && boss.enemy && boss.enemy.alive) prog = clamp(1 - boss.enemy.hp / boss.enemy.maxHp, 0, 1);
      if (st.type === 'outpost' && outpost && outpost.total) prog = (outpost.total - outpost.left) / outpost.total;
      if (away) hint = 'Open the MAP and warp to ' + atName;
      else if (st.type === 'land' || ((st.type === 'outpost' || st.phase === 'surface') && phase === 'space')) hint = 'Fly into the atmosphere of ' + LOC[S.location].name;
      else if ((st.phase === 'space' || st.type === 'travel') && phase === 'surface') hint = 'Climb above 420 m to return to orbit';
      else if (st.type === 'outpost') hint = 'Follow the magenta markers: turrets guard every generator';
      else hint = st.hint || '';
    }
    const sig = text + '|' + hint + '|' + prog.toFixed(3);
    if (!force && sig === objSig) return;
    objSig = sig;
    objective.text = text; objective.progress = prog; objective.done = done;
    C.hint = hint;
  }

  // ======================================================== events
  function onKilled(ev) {
    if (!C.active || ctx.campaign !== C || !ev || !ev.enemy) return;
    const e = ev.enemy, type = ev.type;
    S.stats.kills++;
    if (ev.credits > 0) S.credits += Math.round(ev.credits * (1 + (K().credits || 0)));
    // drops
    const L = loc();
    if (e.boss && boss && e === boss.enemy) bossDown(e);
    else if (ev.score > 0) {
      const D = ENEMY_DROPS[type];
      if (D) {
        for (const [m, c] of D.mats) if (rng() < matChance(c)) dropLoot(e.position, { mat: m, n: 1 });
        if (rng() < D.gear * (1 + (K().luck || 0) * 0.5)) dropLoot(e.position, { item: rollItem(rng, L ? L.danger : 1, K().luck || 0, D.minTier || 1) });
      }
      const pc = { fighter: 0.08, gunship: 0.35, carrier: 1, tank: 0.15 }[type];          // pirates carry stolen cargo
      if (pc && rng() < pc) dropLoot(e.position, { good: randomGood(true), n: type === 'carrier' ? 4 : 1 });
    }
    // outposts
    if (e.tag === 'gen' && outpost && outpost.gens.indexOf(e) >= 0) {
      outpost.left--;
      if (outpost.left > 0) banner('GENERATOR DESTROYED', (outpost.total - outpost.left) + ' / ' + outpost.total);
      else outpostDown();
      refresh(true);
    }
    // missions
    const st = C.step;
    if (st && st.type === 'kill' && (!st.at || st.at === S.location)) {
      const match = st.types ? st.types.indexOf(type) >= 0 : st.group === 'hollow' ? !!HOLLOW_TYPES[type] : true;
      if (match && ev.score > 0) {
        S.prog++;
        const left = st.count - S.prog;
        if (left <= 0) completeStep();
        else { if (left <= 3) notice(left + ' to go', COL.warn); refresh(true); }
      }
    }
  }
  function outpostDown() {
    const wasMission = outpost.mission;
    banner('OUTPOST DESTROYED', 'The shield grid is down');
    const L = loc();
    const g = outpost.gens.length ? outpost.gens[outpost.gens.length - 1].position : playerPos();
    S.credits += 150 * L.danger;
    dropLoot(g, { item: rollItem(rng, L.danger, K().luck || 0, 2) });
    if (rng() < 0.5) dropLoot(g, { mat: 'hollowCore', n: 1 });
    outpost = null;
    const st = C.step;
    if (wasMission && st && st.type === 'outpost') completeStep();
  }
  function bossDown(e) {
    const B = BOSSES[boss.id], d = B.drops || {}, pos = e.position;
    S.bosses[boss.id] = (S.bosses[boss.id] | 0) + 1;
    banner(B.name + ' DEFEATED', 'Collect the drops');
    if (d.credits) S.credits += d.credits;
    if (d.mats) for (const k in d.mats) for (let i = 0; i < d.mats[k]; i++) dropLoot(pos, { mat: k, n: 1 });
    if (d.chanceMats) for (const [k, c] of d.chanceMats) if (rng() < c) dropLoot(pos, { mat: k, n: 1 });
    if (d.items) for (const id of d.items) dropLoot(pos, { item: id });
    if (d.chance) for (const [id, c] of d.chance) if (rng() < c) dropLoot(pos, { item: id });
    if (d.tier) dropLoot(pos, { item: randomItem(rng, d.tier) });
    const wasMission = boss.mission;
    boss = null;
    const st = C.step;
    if (wasMission && st && st.type === 'boss') completeStep();
  }
  function onPickup(ev) {
    if (!C.active || ctx.campaign !== C || !ev) return;
    if (ev.kind === 'credits' && ev.credits > 0) S.credits += Math.round(ev.credits * (1 + (K().credits || 0)));
  }
  if (ctx.events) { ctx.events.on('enemyKilled', onKilled); ctx.events.on('pickupCollected', onPickup); }

  // ======================================================== per step
  function countTag(fn) {
    const l = ctx.enemies && ctx.enemies.list;
    let n = 0;
    if (l) for (let i = 0; i < l.length; i++) if (l[i].alive !== false && fn(l[i])) n++;
    return n;
  }
  function update(dt) {
    if (!phase) return;
    S.stats.time += dt;
    const L = loc(), st = C.step, en = ctx.enemies;
    // keep a kill mission supplied with targets (only where the mission happens)
    supplyT -= dt;
    if (supplyT <= 0 && st && st.type === 'kill' && (!st.at || st.at === S.location) && en) {
      supplyT = 7;
      if (st.group === 'hollow') {
        if (countTag(e => !!HOLLOW_TYPES[e.type] && e.type !== 'generator' && e.type !== 'turret') < 4) {
          const pts = points('air', 1);
          if (pts.length) { hollowSquad(pts[0], 3, true, 'reinf'); notice('Corsair hunters inbound', COL.warn); }
        }
      } else if (st.types) {
        const t = st.types[0];
        const want = t === 'swarmer' ? 6 : t === 'leviathan' ? 1 : 2;
        if (countTag(e => e.type === t) < want && (t !== 'leviathan' || phase === 'space' || (world && world.hazardLevel != null)) &&
          !((t === 'stalker' || t === 'swarmer') && phase === 'space')) spawnMonsterGroup(t, t === 'swarmer' ? 5 : t === 'leviathan' ? 1 : 2, true);
      }
    }
    // the occasional pirate raid in orbit
    if (phase === 'space' && L.orbit.hollow > 0 && en) {
      reinfT -= dt;
      if (reinfT <= 0) {
        reinfT = 80 + rng() * 50;
        if (countTag(e => e.tag === 'reinf' || e.tag === 'patrol') < 6 + L.danger) {
          const pts = points('air', 1);
          if (pts.length) { hollowSquad(pts[0], 2 + Math.floor(L.danger / 2), true, 'reinf'); notice('Pirate raiders inbound', COL.warn); }
        }
      }
    }
    // the boss vanished without a kill (cleared by a transition): bring it back next time
    if (boss && (!boss.enemy || !boss.enemy.alive) && !(boss.enemy && boss.enemy.hp <= 0)) boss = null;
    stepCheckT -= dt;
    if (stepCheckT <= 0) { stepCheckT = 0.5; checkCollect(); }
    saveT -= dt;
    if (saveT <= 0) { saveT = 30; inv.save(); }
    refresh(false);
  }

  // ======================================================== lifecycle
  function startNew() {
    S = inv.reset();
    phase = null;
    applyGear();
    return S.location;
  }
  function resume() {
    S = inv.state;
    if (!LOC[S.location]) S.location = START_LOCATION;
    applyGear();
    return S.location;
  }
  // called once the first location is built (new game or continue)
  C.begin = function begin() {
    if (S.complete) { refresh(true); return; }
    if (!S.started) { S.started = true; startMission(S.mission | 0); }
    else {
      const m = C.mission;
      if (m && m.chapter > S.chapterSeen) { S.chapterSeen = m.chapter; emit('briefing', { chapter: CHAPTERS[m.chapter] }); }
      if (m) emit('dialogue', { speaker: 'ECHO', text: 'Welcome back. Current mission: ' + m.title + '.' });
      stepArrive();
      refresh(true);
    }
  };
  function onDeath() {
    S.stats.deaths++;
    const lost = Math.round(S.credits * 0.1);
    S.credits -= lost;
    inv.save();
    return lost;
  }

  return C;
}
