// Frontier — director: sector plans, objectives, waves, difficulty, jump-gate unlock.         [Enemies]
// Contract: docs/ARCHITECTURE.md §9 (+ game design §2).
//
//   startRun(seed)            new run: name/env shuffles, kill counter, sector 0 state
//   planSector(index) -> plan  deterministic per run; planning a different index than the current one starts that sector
//   enterPhase(phase, world)  'space' | 'surface'. Idempotent: clears enemies and (re)spawns only what is still needed
//                             (remaining waves / boss with its remaining hull, surviving generators, guards, tanks, patrols,
//                             uncollected crates and cores). Damage on the boss and generators is kept across visits.
//   update(dt, ctx)           waves, reinforcements, objective tracking (events), jump-gate activation
//   objective { text, progress, done }, hint, sectorIndex, sectorComplete, runKills, upgradeOffers() -> ids
//
// Events: listens to 'enemyKilled' and 'pickupCollected'; emits 'objectiveComplete' { phase, text, score },
// 'notice' { text, color } for small updates and 'banner' { text, sub } for big moments (an addition to §6).
import * as THREE from 'three/webgpu';
import { mulberry32, pickWeighted, randInt, clamp, TAU } from '../core/util.js';
import { upgradeOffers as pickUpgradeOffers } from './upgrades.js';

const ENV_IDS = ['desert', 'ice', 'lava', 'jungle', 'ocean', 'crystal'];
const STAR_NAMES = ['VEGA', 'ALTAIR', 'RIGEL', 'DENEB', 'KEPLER', 'SIRIUS', 'ANTARES', 'POLLUX', 'CASTOR', 'MIRA', 'LYRA',
  'CYGNI', 'HYDRA', 'ORION', 'TAURI', 'SPICA', 'ARCTURUS', 'CAPELLA', 'PROCYON', 'BELLATRIX', 'MINTAKA', 'ACHERNAR',
  'FOMALHAUT', 'REGULUS', 'ALDEBARAN', 'ELNATH', 'MERAK', 'DUBHE', 'ZETA', 'KAPPA', 'SIGMA', 'NOVA'];
const STAR_TYPES = [['yellow', 3], ['white', 2], ['blue', 2], ['red-dwarf', 2], ['orange', 1.2]];
const STAR_RGB = { yellow: [1.0, 0.86, 0.62], white: [1.0, 0.97, 0.93], blue: [0.62, 0.76, 1.0], 'red-dwarf': [1.0, 0.42, 0.28], orange: [1.0, 0.66, 0.38] };
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const COL = { info: '#5fe3ff', warn: '#ff9a3c', danger: '#ff4a5a', objective: '#ff4fd8', gold: '#ffd24a' };
const CRATE_KINDS = [['upgrade', 35], ['repair', 25], ['missiles', 20], ['shield', 20]];
const MAX_WAVE = 20;
const BONUS_SPACE = 500, BONUS_SURFACE = 750;

// objective modes
const M_WAVES = 0, M_BOSS = 1, M_DESCEND = 2, M_GENS = 3, M_CLIMB = 4, M_CLEAR_SURF = 5, M_GATE_WAIT = 6, M_GATE = 7;

function shuffle(arr, r) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
  return arr;
}
function mix32(a, b) {
  let h = (a ^ Math.imul((b + 0x9E3779B9) | 0, 0x85EBCA6B)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7FEB352D);
  h = Math.imul(h ^ (h >>> 15), 0x846CA68B);
  return (h ^ (h >>> 16)) >>> 0;
}

export function createDirector(ctx) {
  let runSeed = 1, nameOrder = null, envBags = [];
  const plans = new Map();
  let S = null;                                  // per-sector state
  let curPhase = null, curWorld = null, subscribed = false;
  let objSig = -1;
  const objective = { text: '', progress: 0, done: false };
  const _v = new THREE.Vector3(), _t = new THREE.Vector3(), _f = new THREE.Vector3();
  const tmpPts = [];
  const waveW = [['drone', 4], ['fighter', 5], ['gunship', 0]];

  const D = {
    objective, hint: '',
    sectorIndex: 0, sectorComplete: false, runKills: 0, plan: null, phase: null,
    startRun, planSector, enterPhase, update, upgradeOffers,
    get state() { return S; }                    // debug / tests
  };

  // ---------- events ----------
  const notice = (text, color) => { if (ctx.events) ctx.events.emit('notice', { text, color: color || COL.info }); };
  const banner = (text, sub) => { if (ctx.events) ctx.events.emit('banner', { text, sub: sub || '' }); };
  function subscribe() {
    if (subscribed || !ctx.events) return;
    subscribed = true;
    ctx.events.on('enemyKilled', onKilled);
    ctx.events.on('pickupCollected', onPickup);
  }
  subscribe();

  // ---------- run / sector plans ----------
  function startRun(seed) {
    subscribe();
    runSeed = (seed >>> 0) || 1;
    nameOrder = shuffle(STAR_NAMES.slice(), mulberry32(mix32(runSeed, 77)));
    envBags = [];
    plans.clear();
    D.runKills = 0;
    curPhase = null; curWorld = null; D.phase = null;
    beginSector(0);
    ctx.difficulty = 0;
  }
  function envFor(index) {                       // shuffled bags of the six environments: no repeats until all used
    const bag = Math.floor(index / ENV_IDS.length);
    while (envBags.length <= bag) {
      const r = mulberry32(mix32(runSeed, 1000 + envBags.length));
      const arr = shuffle(ENV_IDS.slice(), r);
      const prev = envBags[envBags.length - 1];
      if (prev && arr[0] === prev[prev.length - 1]) {   // no back-to-back repeat across bag boundaries
        const j = 1 + Math.floor(r() * (arr.length - 1));
        const t = arr[0]; arr[0] = arr[j]; arr[j] = t;
      }
      envBags.push(arr);
    }
    return envBags[bag][index % ENV_IDS.length];
  }
  function planFor(index) {
    let p = plans.get(index);
    if (p) return p;
    if (!nameOrder) nameOrder = shuffle(STAR_NAMES.slice(), mulberry32(mix32(runSeed, 77)));
    const seed = mix32(runSeed, index + 1);
    const r = mulberry32(seed);
    const prefix = nameOrder[index % nameOrder.length];
    const name = prefix + '-' + randInt(r, 100, 999);
    const starType = pickWeighted(r, STAR_TYPES);
    const c = STAR_RGB[starType];
    const planetName = prefix + ' ' + ROMAN[randInt(r, 1, 5)];
    p = {
      index, seed, name, starColor: new THREE.Color(c[0], c[1], c[2]), starType,
      envId: envFor(index), planetName, difficulty: Math.round(index * 6) / 10, boss: index % 3 === 2
    };
    plans.set(index, p);
    return p;
  }
  function planSector(index) {
    index = Math.max(0, Math.floor(index) || 0);
    const p = planFor(index);
    if (!S || index !== S.index) beginSector(index);
    return p;
  }
  function beginSector(index) {
    const plan = planFor(index);
    S = {
      index, plan, rng: mulberry32(mix32(plan.seed, 0xD1EC7)),
      // space
      target: 8 + 3 * index, kills: 0, spawned: 0, wave: 0, waveSize: 0, waveT: -1, waveTimer: 0,
      spaceVisited: false, spaceDone: false,
      boss: index % 3 === 2, bossSpawned: false, bossDone: false, bossT: 3.5, bossEnemy: null, bossHp: 1,
      // surface
      surfaceVisited: false, surfaceDone: false, genTotal: 3 + Math.floor(index / 2), genDone: 0,
      gens: [], guards: [], tanks: [], patrols: [], crates: [], cores: [], coresTaken: 0, reinforceT: 30, exitAlt: 420,
      // gate
      gateOpen: false, gateWorld: null, gatePos: null, gateT: 0
    };
    D.sectorIndex = index; D.sectorComplete = false; D.plan = plan;
    objSig = -1;
    refreshObjective();
  }

  // ---------- phases ----------
  function enterPhase(phase, world) {
    subscribe();
    if (!S) beginSector(D.sectorIndex || 0);
    snapshotDamage();
    curPhase = phase; curWorld = world || ctx.world || null; D.phase = phase;
    ctx.difficulty = Math.round(S.index * 6) / 10 + (phase === 'surface' ? 0.2 : 0);
    if (ctx.enemies && ctx.enemies.clear) ctx.enemies.clear();
    if (phase === 'space') enterSpace(curWorld);
    else if (phase === 'surface') enterSurface(curWorld);
    objSig = -1;
    refreshObjective();
  }
  // keep boss / generator damage when the player leaves and comes back (enemies.clear() leaves hp untouched)
  function snapshotDamage() {
    const b = S.bossEnemy;
    if (b && !S.bossDone && b.maxHp > 0) S.bossHp = clamp(b.hp / b.maxHp, 0.05, 1);
    for (let i = 0; i < S.gens.length; i++) {
      const g = S.gens[i];
      if (g.alive && g.ref && g.ref.maxHp > 0) g.hp = clamp(g.ref.hp / g.ref.maxHp, 0.05, 1);
      g.ref = null;
    }
    S.bossEnemy = null;
  }
  function enterSpace(world) {
    if (!S.spaceVisited) { S.spaceVisited = true; S.waveT = 4.5; }
    else {
      S.spawned = S.kills;                       // survivors of an interrupted wave were cleared: they come back later
      if (!S.spaceDone && S.kills < S.target) S.waveT = 3.0;
      if (S.bossSpawned && !S.bossDone) { S.bossSpawned = false; S.bossT = 2.5; }
    }
    if (S.gateOpen && world && world !== S.gateWorld) S.gateOpen = false;   // a new space world: open its gate again
    if (S.spaceDone && S.surfaceDone && !S.gateOpen) S.gateT = Math.max(S.gateT, 2.5);
  }
  function enterSurface(world) {
    if (world && world.exitAltitude > 0) S.exitAlt = Math.round(world.exitAltitude);
    const first = !S.surfaceVisited;
    if (first) { S.surfaceVisited = true; layoutSurface(world); }
    spawnSurface();
    syncPickups();
    S.reinforceT = 28;
    const left = S.genTotal - S.genDone;
    if (!S.surfaceDone) notice(first ? 'Destroy ' + S.genTotal + ' shield generators' : left + ' shield generator' + (left === 1 ? '' : 's') + ' remaining', COL.objective);
  }

  // ---------- spawn helpers ----------
  function playerPos() { return ctx.player && ctx.player.position ? ctx.player.position : _f.set(0, 0, 0); }
  function heightAt(world, x, z) {
    if (!world || world.kind !== 'surface' || !world.heightAt) return NaN;
    const h = world.heightAt(x, z);
    return Number.isFinite(h) ? h : NaN;
  }
  // world.spawnPoints(kind, n) as fresh Vector3s; falls back to a ring around the player / origin
  function points(world, kind, n) {
    const out = [];
    if (n <= 0) return out;
    tmpPts.length = 0;
    const res = world && world.spawnPoints ? world.spawnPoints(kind, n, tmpPts) : null;
    const arr = Array.isArray(res) ? res : tmpPts;
    for (let i = 0; i < arr.length && out.length < n; i++) {
      const p = arr[i];
      if (p && Number.isFinite(p.x) && Number.isFinite(p.z)) out.push(new THREE.Vector3(p.x, Number.isFinite(p.y) ? p.y : 0, p.z));
    }
    const r = S.rng, surface = world && world.kind === 'surface';
    const c = surface ? (world.bounds && world.bounds.center) || _t.set(0, 0, 0) : playerPos();
    while (out.length < n) {
      const a = r() * TAU, d = surface ? 150 + r() * 550 : 600 + r() * 300;
      const p = new THREE.Vector3(c.x + Math.cos(a) * d, c.y + (surface ? 0 : (r() - 0.5) * 200), c.z + Math.sin(a) * d);
      const h = heightAt(world, p.x, p.z);
      if (surface) p.y = (Number.isFinite(h) ? h : 0) + (kind === 'air' ? 80 : 0);
      out.push(p);
    }
    return out;
  }
  // put an air spawn 480..850 m (boss: 900..1000) from the player, with a formation offset, clear of planet / ground / edge
  function placeAir(world, anchor, minD, maxD, out) {
    const P = playerPos(), r = S.rng;
    _t.subVectors(anchor || P, P);
    let d = _t.length();
    if (d < 1) { _t.set(r() - 0.5, (r() - 0.5) * 0.4, r() - 0.5); d = _t.length() || 1; }
    out.copy(P).addScaledVector(_t, clamp(d, minD, maxD) / d);
    out.x += (r() - 0.5) * 60; out.y += (r() - 0.5) * 24; out.z += (r() - 0.5) * 60;
    const pn = world && world.planet;
    if (pn && pn.position && pn.radius) {
      _t.subVectors(out, pn.position);
      const dp = _t.length(), min = pn.radius * 1.15 + 60;
      if (dp < min) out.copy(pn.position).addScaledVector(_t, min / Math.max(dp, 1));
    }
    const surface = world && world.kind === 'surface';
    if (surface) {
      const h = heightAt(world, out.x, out.z);
      if (Number.isFinite(h) && out.y < h + 50) out.y = h + 50 + r() * 40;
      const top = (world.exitAltitude || 420) - 80;
      if (out.y > top) out.y = top;
    }
    const b = world && world.bounds;
    if (b && b.radius > 0) {
      _t.subVectors(out, b.center);
      if (surface) _t.y = 0;
      const db = _t.length(), lim = b.radius - 80;
      if (db > lim && lim > 0) {
        out.x = b.center.x + _t.x * lim / db; out.z = b.center.z + _t.z * lim / db;
        if (!surface) out.y = b.center.y + _t.y * lim / db;
      }
    }
    return out;
  }
  function toward(from) { return new THREE.Vector3().subVectors(playerPos(), from).normalize(); }
  function countTag(tag) {
    const l = ctx.enemies && ctx.enemies.list;
    if (!l) return 0;
    let n = 0;
    for (let i = 0; i < l.length; i++) if (l[i].tag === tag && l[i].alive !== false) n++;
    return n;
  }
  function countAir() {
    const l = ctx.enemies && ctx.enemies.list;
    if (!l) return 0;
    let n = 0;
    for (let i = 0; i < l.length; i++) { const t = l[i].type; if (t === 'fighter' || t === 'drone' || t === 'gunship') n++; }
    return n;
  }

  // ---------- space: waves + boss ----------
  function spawnWave(world) {
    const en = ctx.enemies;
    if (!en || !en.spawn) return;
    const remaining = S.target - S.spawned;
    if (remaining <= 0) return;
    const si = S.index, r = S.rng;
    let size = Math.min(remaining, 3 + Math.floor(si * 0.5) + S.wave * (1 + Math.floor(si / 3)));
    if (remaining - size < Math.max(3, Math.ceil(size * 0.35))) size = remaining;   // fold a small remainder into this wave
    size = Math.min(size, MAX_WAVE);
    const pts = points(world, 'air', Math.ceil(size / 3));   // one squad of up to 3 per spawn point
    const maxGun = si >= 1 ? 1 + Math.floor(si / 3) : 0;
    let gunships = 0, spawned = 0;
    for (let i = 0; i < size; i++) {
      placeAir(world, pts[Math.floor(i / 3) % pts.length], 480, 850, _v);
      waveW[1][1] = 5 + si * 0.4;
      waveW[2][1] = gunships < maxGun ? 0.8 + si * 0.35 : 0;
      const type = pickWeighted(r, waveW);
      const e = en.spawn(type, _v, { tag: 'wave', forward: toward(_v), aggro: true });
      if (e) { spawned++; if (type === 'gunship') gunships++; }
    }
    S.spawned += spawned; S.wave++; S.waveSize = spawned; S.waveTimer = 0; S.waveT = -1;
    if (spawned > 0) banner(S.spawned >= S.target && S.wave > 1 ? 'FINAL WAVE' : 'WAVE ' + S.wave + ' INCOMING', spawned + ' hostiles inbound');
  }
  function spawnBoss(world) {
    const en = ctx.enemies;
    if (!en || !en.spawn) return;
    const pts = points(world, 'air', 1);
    placeAir(world, pts[0], 900, 1000, _v);
    const e = en.spawn('carrier', _v, { tag: 'boss', forward: toward(_v), aggro: true });
    if (!e) { S.bossT = 2; return; }
    if (S.bossHp < 1) e.hp = Math.max(1, Math.round(e.maxHp * S.bossHp));
    S.bossEnemy = e; S.bossSpawned = true;
    const esc = 2 + Math.floor(S.index / 3);
    for (let i = 0; i < esc; i++) {
      _t.set((S.rng() - 0.5) * 120, 15 + S.rng() * 30, (S.rng() - 0.5) * 120).add(e.position);
      en.spawn('fighter', _t, { tag: 'escort', forward: toward(_t), aggro: true });
    }
    banner('WARNING: CARRIER INBOUND', 'Destroy the carrier');
    if (ctx.audio && ctx.audio.play) ctx.audio.play('alarm');
  }
  function updateSpace(dt, world) {
    if (S.spaceDone) return;
    if (S.kills < S.target) {
      if (S.waveT > 0) { S.waveT -= dt; if (S.waveT <= 0) spawnWave(world); }
      else {
        S.waveTimer += dt;
        const alive = countTag('wave');
        if (S.spawned < S.target) {
          if (alive <= Math.max(1, Math.floor(S.waveSize * 0.25)) || S.waveTimer > 45) S.waveT = alive === 0 ? 2.0 : 3.0;
        } else if (alive === 0) { S.spawned = S.kills; S.waveT = 2.0; }   // safety net: lost wave members come back
      }
    } else if (S.boss && !S.bossDone) {
      if (!S.bossSpawned) { S.bossT -= dt; if (S.bossT <= 0) spawnBoss(world); }
      else if (!S.bossEnemy || !S.bossEnemy.alive) { S.bossSpawned = false; S.bossT = 2.5; }   // vanished without a kill
    }
    if (S.kills >= S.target && (!S.boss || S.bossDone)) completeSpace();
  }
  function completeSpace() {
    if (S.spaceDone) return;
    S.spaceDone = true;
    if (ctx.events) ctx.events.emit('objectiveComplete', { phase: 'space', text: S.boss ? 'Carrier destroyed' : 'Hostile waves cleared', score: BONUS_SPACE });
    if (S.surfaceDone) { D.sectorComplete = true; S.gateT = 2.5; banner(S.boss ? 'CARRIER DESTROYED' : 'HOSTILES CLEARED', 'Sector secured'); }
    else banner(S.boss ? 'CARRIER DESTROYED' : 'HOSTILES CLEARED', 'Descend to ' + S.plan.planetName + ' — destroy the shield generators');
  }

  // ---------- surface: generators, guards, tanks, patrols, crates, cores ----------
  function layoutSurface(world) {
    const r = S.rng, si = S.index;
    const gp = points(world, 'generator', S.genTotal);
    S.gens = [];
    for (let i = 0; i < gp.length; i++) {
      const h = heightAt(world, gp[i].x, gp[i].z);
      if (Number.isFinite(h)) gp[i].y = h;
      S.gens.push({ pos: gp[i], alive: true, hp: 1, ref: null });
    }
    S.genTotal = S.gens.length;
    // 1–2 turrets on the ground around each generator (not in the hazard liquid, not on a cliff)
    S.guards = [];
    const hz = world && world.hazardLevel;
    for (let gi = 0; gi < S.gens.length; gi++) {
      const g = S.gens[gi], nT = 1 + (r() < 0.35 + 0.08 * si ? 1 : 0), a0 = r() * TAU;
      for (let k = 0; k < nT; k++) {
        for (let tries = 0; tries < 8; tries++) {
          const a = a0 + k * Math.PI * (0.85 + r() * 0.3) + tries * 0.9, d = 16 + r() * 10;
          const x = g.pos.x + Math.cos(a) * d, z = g.pos.z + Math.sin(a) * d;
          let h = heightAt(world, x, z);
          if (!Number.isFinite(h)) h = g.pos.y;
          if (hz != null && h < hz + 0.5 && tries < 7) continue;
          if (Math.abs(h - g.pos.y) > 14 && tries < 7) continue;
          S.guards.push({ pos: new THREE.Vector3(x, h, z), alive: true, ref: null });
          break;
        }
      }
    }
    S.tanks = [];
    const tp = points(world, 'ground', 2 + si);
    for (let i = 0; i < tp.length; i++) S.tanks.push({ pos: tp[i], alive: true, ref: null });
    S.patrols = [];
    const np = 2 + Math.floor(si / 2);
    for (let i = 0; i < np && S.gens.length; i++) {
      const g = S.gens[i % S.gens.length];
      const h = heightAt(world, g.pos.x, g.pos.z);
      S.patrols.push({ anchor: new THREE.Vector3(g.pos.x, (Number.isFinite(h) ? h : g.pos.y) + 55 + r() * 35, g.pos.z), r: 90 + r() * 60, alive: true, ref: null });
    }
    S.crates = [];
    const cp = points(world, 'crate', 6 + Math.floor(r() * 5));
    for (let i = 0; i < cp.length; i++) S.crates.push({ kind: pickWeighted(r, CRATE_KINDS), pos: cp[i], taken: false, ref: null });
    S.cores = [];
    const kp = points(world, 'core', 2 + (r() < 0.5 ? 1 : 0));
    for (let i = 0; i < kp.length; i++) S.cores.push({ kind: 'core', pos: kp[i], taken: false, ref: null });
    S.coresTaken = 0;
  }
  function spawnSurface() {
    const en = ctx.enemies;
    if (!en || !en.spawn) return;
    for (let i = 0; i < S.gens.length; i++) {
      const g = S.gens[i];
      if (!g.alive) continue;
      const e = en.spawn('generator', g.pos, { tag: 'gen' });
      if (e) { e.dirIndex = i; if (g.hp < 1) e.hp = Math.max(1, Math.round(e.maxHp * g.hp)); g.ref = e; }
    }
    for (let i = 0; i < S.guards.length; i++) {
      const g = S.guards[i];
      if (!g.alive) continue;
      const e = en.spawn('turret', g.pos, { tag: 'guard' });
      if (e) { e.dirIndex = i; g.ref = e; }
    }
    for (let i = 0; i < S.tanks.length; i++) {
      const g = S.tanks[i];
      if (!g.alive) continue;
      const e = en.spawn('tank', g.pos, { tag: 'tank' });
      if (e) { e.dirIndex = i; g.ref = e; }
    }
    for (let i = 0; i < S.patrols.length; i++) {
      const g = S.patrols[i];
      if (!g.alive) continue;
      _v.set(g.anchor.x + (S.rng() - 0.5) * 60, g.anchor.y, g.anchor.z + (S.rng() - 0.5) * 60);
      const e = en.spawn('fighter', _v, { tag: 'patrol', anchor: g.anchor, patrolRadius: g.r, leash: 900 });
      if (e) { e.dirIndex = i; g.ref = e; }
    }
  }
  // crates & cores: spawn the uncollected ones that are not already lying there (main clears pickups on transitions)
  function syncPickups() {
    const pk = ctx.pickups;
    if (!pk || !pk.spawn) return;
    const live = pk.list || null;
    for (let pass = 0; pass < 2; pass++) {
      const arr = pass === 0 ? S.crates : S.cores;
      for (let i = 0; i < arr.length; i++) {
        const c = arr[i];
        if (c.taken) continue;
        if (c.ref && live && live.indexOf(c.ref) >= 0 && c.ref.kind === c.kind) continue;
        c.ref = pk.spawn(c.kind, c.pos) || null;
      }
    }
  }
  function updateSurface(dt, world) {
    if (!S.surfaceDone && S.genDone >= S.genTotal) completeSurface();
    if (S.surfaceDone) return;
    S.reinforceT -= dt;
    if (S.reinforceT <= 0) {
      S.reinforceT = Math.max(20, 36 - S.index * 2);
      const air = countAir(), cap = 3 + Math.floor(S.index / 2);
      const en = ctx.enemies;
      if (air < cap && en && en.spawn) {
        const n = Math.min(2 + (S.index >= 4 ? 1 : 0), cap - air);
        const pts = points(world, 'air', 1);
        let k = 0;
        for (let i = 0; i < n; i++) {
          placeAir(world, pts[0], 420, 650, _v);
          if (en.spawn('fighter', _v, { tag: 'reinf', forward: toward(_v), aggro: true })) k++;
        }
        if (k) notice('Enemy reinforcements inbound', COL.warn);
      }
    }
  }
  function completeSurface() {
    if (S.surfaceDone) return;
    S.surfaceDone = true;
    if (ctx.events) ctx.events.emit('objectiveComplete', { phase: 'surface', text: 'Shield generators destroyed', score: BONUS_SURFACE });
    banner('SHIELD GRID DOWN', 'Climb above ' + S.exitAlt + ' m to return to orbit');
    const left = S.cores.length - S.coresTaken;
    if (left > 0) notice('Bonus: ' + left + ' data core' + (left > 1 ? 's' : '') + ' still on the surface', COL.gold);
    if (S.spaceDone) { D.sectorComplete = true; S.gateT = 2.5; }
  }

  // ---------- event handlers ----------
  function onKilled(ev) {
    if (!S || !ev) return;
    const e = ev.enemy, tag = e ? e.tag : null, idx = e && e.dirIndex != null ? e.dirIndex : -1;
    if (ev.score > 0) D.runKills++;
    switch (tag) {
      case 'wave':
        if (!S.spaceDone && S.kills < S.target) {
          S.kills++;
          const rem = S.target - S.kills;
          if (rem > 0 && rem <= 3 && S.spawned >= S.target) notice(rem + (rem === 1 ? ' hostile' : ' hostiles') + ' remaining', COL.warn);
          if (rem === 0 && S.boss) S.bossT = 3.5;
        }
        break;
      case 'boss':
        if (!S.bossDone) { S.bossDone = true; S.bossEnemy = null; S.bossHp = 0; }
        break;
      case 'gen': {
        const g = S.gens[idx];
        if (g && g.alive && g.ref === e) {
          g.alive = false; g.ref = null; S.genDone++;
          if (S.genDone < S.genTotal) banner('GENERATOR DESTROYED', S.genDone + ' / ' + S.genTotal);
        }
        break;
      }
      case 'guard': { const g = S.guards[idx]; if (g && g.ref === e) { g.alive = false; g.ref = null; } break; }
      case 'tank': { const g = S.tanks[idx]; if (g && g.ref === e) { g.alive = false; g.ref = null; } break; }
      case 'patrol': { const g = S.patrols[idx]; if (g && g.ref === e) { g.alive = false; g.ref = null; } break; }
    }
    refreshObjective();
  }
  function onPickup(ev) {
    if (!S || !ev || curPhase !== 'surface' || !ev.position) return;
    const kind = ev.kind, arr = kind === 'core' ? S.cores : S.crates;
    let best = -1, bd = 3600;                    // exact reference match first, else nearest same-kind within 60 m
    for (let i = 0; i < arr.length; i++) {
      const c = arr[i];
      if (c.taken || c.kind !== kind) continue;
      if (c.ref && c.ref.kind === kind && c.ref.position && c.ref.position.distanceToSquared(ev.position) < 0.01) { best = i; break; }
      const dx = c.pos.x - ev.position.x, dz = c.pos.z - ev.position.z, d2 = dx * dx + dz * dz;
      if (d2 < bd) { bd = d2; best = i; }
    }
    if (best < 0) return;
    arr[best].taken = true; arr[best].ref = null;
    if (kind === 'core') {
      S.coresTaken++;
      notice(S.coresTaken >= S.cores.length ? 'All data cores recovered' : 'Data cores ' + S.coresTaken + ' / ' + S.cores.length, COL.gold);
    }
  }

  // ---------- objective / hint ----------
  function mode() {
    const surf = curPhase === 'surface';
    if (S.spaceDone && S.surfaceDone) return surf ? M_CLEAR_SURF : S.gateOpen ? M_GATE : M_GATE_WAIT;
    if (surf) return S.surfaceDone ? M_CLIMB : M_GENS;
    if (!S.spaceDone) return S.kills >= S.target && S.boss ? M_BOSS : M_WAVES;
    return M_DESCEND;
  }
  function refreshObjective() {
    if (!S) return;
    const m = mode();
    const sig = m * 1e7 + S.kills * 1e4 + S.genDone * 100 + S.genTotal + (S.spawned >= S.target ? 0.5 : 0);
    if (m === M_BOSS) {
      const b = S.bossEnemy;
      objective.progress = b && b.maxHp > 0 ? clamp(1 - b.hp / b.maxHp, 0, 1) : 0;
    }
    if (sig === objSig) return;
    objSig = sig;
    const planet = S.plan.planetName;
    switch (m) {
      case M_WAVES:
        objective.text = 'Destroy the hostile fighters ' + S.kills + '/' + S.target;
        objective.progress = S.target ? S.kills / S.target : 1; objective.done = false;
        D.hint = S.surfaceDone ? 'Clear the remaining hostiles to open the jump gate' : 'Clear the waves, then descend to ' + planet;
        break;
      case M_BOSS:
        objective.text = 'Destroy the carrier'; objective.done = false;
        D.hint = 'Hit the carrier hull — shoot down its drones';
        break;
      case M_DESCEND:
        objective.text = 'Destroy the shield generators ' + S.genDone + '/' + S.genTotal;
        objective.progress = S.genTotal ? S.genDone / S.genTotal : 0; objective.done = false;
        D.hint = 'Descend to ' + planet + ' — destroy the shield generators';
        break;
      case M_GENS:
        objective.text = 'Destroy the shield generators ' + S.genDone + '/' + S.genTotal;
        objective.progress = S.genTotal ? S.genDone / S.genTotal : 0; objective.done = false;
        D.hint = 'Follow the magenta markers — turrets guard each generator';
        break;
      case M_CLIMB:
        objective.text = 'Shield generators destroyed'; objective.progress = 1; objective.done = true;
        D.hint = 'Climb above ' + S.exitAlt + ' m to return to orbit';
        break;
      case M_CLEAR_SURF:
        objective.text = 'Sector secured'; objective.progress = 1; objective.done = true;
        D.hint = 'Climb above ' + S.exitAlt + ' m to return to orbit';
        break;
      case M_GATE_WAIT:
        objective.text = 'Sector secured'; objective.progress = 1; objective.done = true;
        D.hint = 'Jump gate powering up…';
        break;
      case M_GATE:
        objective.text = 'Jump gate open'; objective.progress = 1; objective.done = true;
        D.hint = 'Jump gate open — fly through it';
        break;
    }
  }

  // ---------- update ----------
  function update(dt, c) {
    if (!S || !curPhase) return;
    const cx = c || ctx;
    if (cx.phase && cx.phase !== curPhase) return;          // transition (or a phase we were not told about)
    const world = cx.world || curWorld;
    if (curPhase === 'space') updateSpace(dt, world);
    else if (curPhase === 'surface') updateSurface(dt, world);
    if (S.spaceDone && S.surfaceDone) D.sectorComplete = true;
    if (curPhase === 'space' && D.sectorComplete && !S.gateOpen) {
      S.gateT -= dt;
      if (S.gateT <= 0 && world && world.activateJumpGate) {
        S.gateOpen = true; S.gateWorld = world;
        S.gatePos = world.activateJumpGate() || null;
        banner('JUMP GATE OPEN', 'Fly through the gate to jump');
      }
    }
    refreshObjective();
  }

  function upgradeOffers() {
    const pl = ctx.player;
    return pickUpgradeOffers(typeof ctx.rng === 'function' ? ctx.rng : Math.random, (pl && pl.upgrades) || {}, 3);
  }

  return D;
}
