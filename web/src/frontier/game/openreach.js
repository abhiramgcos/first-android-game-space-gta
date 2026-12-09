// Open Reach (docs/OPEN_REACH.md): the expansion's director. Composes
//   • the Small Favor encounter + Coolant Run (game/orsmallfavor.js)
//   • six regional campaigns, 30 missions (game/ordata.js), opening as the original story advances
//   • station job boards, careers and ranks, cruise signals on in-system warps
//   • landmarks (one silhouette per destination, solid), background traffic, consequences of choices
//   • the orbital clock (game/orbits.js), pins (story lead + personal goal), journal data, express routes
// Steps are played by game/orrunner.js. Persists in inventory.state.or (+ flags / people / sessions / job).
//
//   createOpenReach(ctx, inv, ui) -> OR
//   ui: { travel(id, direct), location(), phase(), world(), parkedOnSurface(), repairFree(), choice(opts, cb),
//         openInterior(opts), giveItem(id), state() }
import * as THREE from 'three/webgpu';
import { createSmallFavorPlay, JOBS as SF_JOBS } from './orsmallfavor.js';
import { createRunner } from './orrunner.js';
import { REGIONS, REGION, MISSIONS_OR, OR_MISSION, JOB_TEMPLATES, BONUS_JOBS, SIGNALS, CONSEQUENCES, SOUVENIRS, CAREERS, RANKS, rankOf, PEOPLE } from './ordata.js';
import { MISSIONS } from './story.js';
import { LOC, SYS } from './galaxy.js';
import { STATIONS, SHIP_UPGRADES, upgradeCost } from './trade.js';
import { buildLandmark, buildActor, LANDMARKS } from '../entities/oractors.js';
import { haulFactor, closeApproaches, posAt, separation, orbitOf } from './orbits.js';
import { createBehaviors } from './orbehave.js';

const SYS_ORDER = ['cinder', 'tidewell', 'drakon', 'glasswind', 'hollow', 'cradle'];
const EXPRESS = [['cinder', 'drakon', 'express_cv_dr'], ['glasswind', 'cradle', 'express_gw_cr']];
export { PEOPLE, SOUVENIRS, CAREERS, RANKS, REGIONS };

export function createOpenReach(ctx, inv, ui) {
  const st = () => {
    const s = inv.state;
    if (!s.or || typeof s.or !== 'object') s.or = {};
    const o = s.or;
    if (!o.missions) o.missions = {};
    if (!o.careers) o.careers = {};
    if (!o.souvenirs) o.souvenirs = {};
    if (!o.regions) o.regions = {};
    if (!o.seen) o.seen = {};
    if (!(o.clock >= 0)) o.clock = 0;
    if (!o.pin) o.pin = 'story';
    return s;
  };
  const O = () => st().or;
  const sayLines = lines => { if (lines) for (const [speaker, text] of lines) ctx.events.emit('dialogue', { speaker, text }); };
  const notice = (text, color) => ctx.events.emit('notice', { text, color });
  const banner = (text, sub) => ctx.events.emit('banner', { text, sub });
  const play = (n, o) => { if (ctx.audio) ctx.audio.play(n, o); };
  const flag = id => st().flags && st().flags[id] != null;
  const setFlag = id => { if (!st().flags) st().flags = {}; st().flags[id] = st().sessions | 0; inv.saveSoon(); };
  const rel = (who, n) => { const p = st().people || (st().people = {}); if (n) { p[who] = (p[who] | 0) + n; inv.saveSoon(); } return p[who] | 0; };

  const sf = createSmallFavorPlay(ctx, inv, ui);
  const behave = createBehaviors(ctx);
  let rangeR = null, rangeStats = null, ventT = 0;

  // ---------------- runners ----------------
  let missionR = null, jobR = null, signalR = null;
  let landmark = null, landmarkPhase = null, lmPos = new THREE.Vector3();
  const traffic = [];
  let lastTravel = null;
  const env = {
    ctx, inv,
    say: sayLines, notice, banner, play, flag, setFlag, rel,
    loc: () => ui.location(), phase: () => ctx.phase, world: () => ctx.world,
    landmark: () => (landmark && landmarkPhase === ctx.phase ? { position: lmPos, quaternion: landmark.group.quaternion } : null),
    travel: (id, d) => ui.travel(id, d), choice: (o, cb) => ui.choice(o, cb), openInterior: o => ui.openInterior(o),
    parked: () => ui.parkedOnSurface(), jam: null,
    onStep: () => inv.saveSoon(),
    onDone: (task, rs) => onTaskDone(task, rs)
  };

  // ---------------- regions and missions ----------------
  function originalDone(n) {
    const s = st();
    if (n >= MISSIONS.length) return !!s.complete;
    const m = MISSIONS[n - 1];
    return !!(m && s.done && s.done[m.id]) || !!s.complete;
  }
  function regionOpen(rid) { return !!O().regions[rid]; }
  function mstate(id) { const ms = O().missions; return ms[id] || null; }
  function missionStatus(m) {
    const ms = mstate(m.id);
    if (ms && ms.status) return ms.status;
    if (!regionOpen(m.region)) return 'locked';
    const prev = MISSIONS_OR.find(x => x.region === m.region && x.n === m.n - 1);
    if (prev && missionStatus(prev) !== 'done') return 'locked';
    return 'available';
  }
  function checkRegions() {
    for (const r of REGIONS) {
      if (regionOpen(r.id) || !originalDone(r.opensAfter)) continue;
      O().regions[r.id] = st().sessions | 0;
      banner('NEW REGIONAL STORY', SYS[r.sys].name + ' · ' + r.title);
      sayLines(r.intro);
      play('upgrade');
      const first = MISSIONS_OR.find(m => m.region === r.id && m.n === 1);
      if (first && !missionR) activateMission(first.id, true);
      inv.save();
    }
  }
  function activateMission(id, quiet) {
    const m = OR_MISSION[id];
    if (!m || missionStatus(m) === 'locked' || missionStatus(m) === 'done') return false;
    if (missionR) { missionR.leave(); const prev = mstate(missionR.task.id); if (prev && prev.status === 'active') prev.status = 'paused'; }
    const ms = O().missions[id] || (O().missions[id] = { status: 'active', rs: { step: 0, prog: 0, n: 0, branch: {} } });
    ms.status = 'active';
    O().active = id;
    missionR = createRunner(env, { id: m.id, title: m.title, kind: 'mission', steps: m.steps }, ms.rs);
    if (!quiet || ms.rs.step === 0) { banner(m.title.toUpperCase(), REGION[m.region].title); }
    if (ms.rs.step === 0 && !ms.started) { ms.started = true; missionR.start(); } else missionR.arrive();
    inv.save();
    return true;
  }
  function onTaskDone(task, rs) {
    if (task.kind === 'mission') {
      const m = OR_MISSION[task.id], ms = mstate(task.id);
      ms.status = 'done';
      const r = m.reward || {};
      if (r.credits) st().credits += r.credits;
      if (r.items) for (const id of r.items) ui.giveItem(id);
      if (r.rel) for (const k in r.rel) rel(k, r.rel[k]);
      if (r.souvenir) O().souvenirs[r.souvenir] = st().sessions | 0;
      banner('REGIONAL MISSION COMPLETE', m.title + (r.credits ? ' · +' + r.credits + ' credits' : ''));
      play('upgrade');
      if (missionR && missionR.task.id === task.id) { missionR.leave(); missionR = null; O().active = null; }
      const next = MISSIONS_OR.find(x => x.region === m.region && x.n === m.n + 1);
      if (next) setTimeout0(() => activateMission(next.id));
      else { banner(REGION[m.region].title + ' COMPLETE', 'A souvenir for the Kestrel\'s shelf'); const other = MISSIONS_OR.find(x => mstate(x.id) && mstate(x.id).status === 'paused'); if (other) setTimeout0(() => activateMission(other.id, true)); }
      inv.save();
    } else if (task.kind === 'job') {
      const j = O().job, tpl = j;
      let pay = j.pay;
      const early = j.par && (O().clock - j.start) <= j.par;
      if (early && j.early) pay += j.early;
      st().credits += pay;
      careerUp(j.kind);
      banner('JOB DONE', j.title + ' · +' + pay + ' credits' + (early && j.early ? ' (early)' : ''));
      play('upgrade');
      O().jobsDone = (O().jobsDone | 0) + 1;
      O().job = null; jobR && jobR.leave(); jobR = null;
      void tpl;
      inv.save();
    } else if (task.kind === 'range') {
      const s = ctx.stats, t = O().clock - rangeStats.t0, shots = (s.shots | 0) - rangeStats.shots, hits = (s.hits | 0) - rangeStats.hits;
      const acc = shots > 0 ? Math.min(1, hits / shots) : 0, vent = ventT - rangeStats.vent;
      const L2 = rangeR && rangeR._live && rangeR._live();
      const r = { time: +t.toFixed(1), acc: Math.round(acc * 100), vent: +vent.toFixed(1), shipDmg: task.protect && L2 && L2.data ? Math.round(L2.data.damageTaken || 0) : null };
      O().range = O().range || {};
      const prev = O().range[task.ex];
      O().range[task.ex] = r;
      banner('TEST RANGE · ' + task.title, r.time + ' s · ' + r.acc + '% accuracy · ' + r.vent + ' s venting' + (r.shipDmg != null ? ' · freighter took ' + r.shipDmg : ''));
      if (prev) notice('Last time: ' + prev.time + ' s, ' + prev.acc + '%' + (prev.shipDmg != null ? ', freighter took ' + prev.shipDmg : ''), '#9fd8ff');
      rangeR && rangeR.leave(); rangeR = null;
    } else if (task.kind === 'signal') {
      const sg = task.sig;
      if (sg.pay) st().credits += sg.pay;
      if (sg.goods && ctx.campaign && ctx.campaign.giveGood) { const g = ctx.campaign.randomGood ? ctx.campaign.randomGood(false) : 'rations'; ctx.campaign.giveGood(g, sg.goods); }
      careerUp(sg.kind);
      notice(sg.title + ' done' + (sg.pay ? ': +' + sg.pay + ' credits' : ''), '#6dff9a');
      signalR && signalR.leave(); signalR = null;
      inv.saveSoon();
    }
  }
  let deferred = [];
  function setTimeout0(f) { deferred.push(f); }

  // ---------------- careers ----------------
  function careerUp(kind) {
    if (!kind) return;
    const c = O().careers, before = rankOf(c[kind] | 0);
    c[kind] = (c[kind] | 0) + 1;
    const after = rankOf(c[kind]);
    if (after > before) {
      const C = CAREERS[kind];
      banner(C.name.toUpperCase() + ' RANK ' + after, 'Trinket: ' + C.trinkets[after - 1]);
      O().souvenirs['career_' + kind + '_' + after] = st().sessions | 0;
    }
  }
  const rankK = kind => 1 + 0.1 * rankOf(O().careers[kind] | 0);

  // ---------------- job boards ----------------
  function stationRegion(stationId) { const L = LOC[stationId]; return L ? L.sys === 'hollow' ? 'hollow' : L.sys : null; }
  function reachable(at) { if (!at || at === ui.location()) return true; const c = ctx.campaign; return !c || !c.canTravel || c.canTravel(at).ok; }
  function jobTargets(steps) { return steps.map(s => s.at).filter(Boolean); }
  function offers(stationId) {
    const rid = stationRegion(stationId), out = [];
    const tpls = (JOB_TEMPLATES[rid] || []).slice();
    for (const b of BONUS_JOBS) if (b.region === rid && flag(b.flag)) tpls.push(b);
    // rotate: three on the board at a time, changing as the clock runs
    const k = Math.floor(O().clock / 600) + (st().visits && st().visits[stationId] | 0);
    const shown = tpls.filter((t, i) => tpls.length <= 3 || ((i + k) % tpls.length) < 3 || t.flag);
    for (const t of shown) {
      const steps = t.steps();
      if (!jobTargets(steps).every(reachable)) continue;
      const first = jobTargets(steps)[0] || stationId;
      const pay = Math.round(t.pay * rankK(t.kind) * haulFactor(stationId, first, O().clock) / 10) * 10;
      out.push({ key: rid + ':' + t.id, tpl: t, title: t.title, desc: t.desc, pay, early: t.early || 0, par: t.par || 0, kind: t.kind, length: steps.length > 1 ? 'MEDIUM' : 'SHORT', to: first });
    }
    // orbital close approaches: a sprint courier run between the two bodies
    for (const [a, b] of closeApproaches(LOC[stationId].sys, O().clock)) {
      const to = a === stationId ? b : b === stationId ? a : null;
      if (!to || !reachable(to)) continue;
      const surf = LOC[to].kind === 'planet';
      out.push({ key: rid + ':sprint:' + to, tpl: { id: 'sprint', kind: 'courier', steps: () => [surf ? { type: 'deliver', at: to, phase: 'surface', verb: 'DELIVER', text: 'Land on ' + LOC[to].name + ' and deliver' } : { type: 'goto', at: to, text: 'Fly to ' + LOC[to].name }] },
        title: 'CLOSE-APPROACH SPRINT', desc: LOC[stationId].name + ' and ' + LOC[to].name + ' are passing close. A quick, well-paid run while it lasts.', pay: Math.round(500 * rankK('courier') / 10) * 10, early: 250, par: 90, kind: 'courier', length: 'SHORT', to });
    }
    return out;
  }
  function startJob(o) {
    if (O().job || st().job) return false;
    const steps = o.tpl.steps();
    O().job = { key: o.key, title: o.title, kind: o.kind, pay: o.pay, early: o.early, par: o.par, start: O().clock, region: o.key.split(':')[0], tplId: o.tpl.id, to: o.to, rs: { step: 0, prog: 0, n: 0, branch: {} } };
    jobR = createRunner(env, { id: 'job', title: o.title, kind: 'job', steps }, O().job.rs);
    jobR.start();
    sayLines([['LAMP', 'Job logged: ' + o.title.toLowerCase() + '. ' + o.pay + ' credits on completion' + (o.early ? ', ' + o.early + ' more if you are quick' : '') + '.']]);
    notice('Job accepted: ' + o.title, '#ffc857');
    inv.save();
    return true;
  }
  function restoreJob() {
    const j = O().job;
    if (!j || jobR) return;
    const t = (JOB_TEMPLATES[j.region] || []).concat(BONUS_JOBS).find(x => x.id === j.tplId);
    let steps = t ? t.steps() : null;
    if (!steps && j.tplId === 'sprint' && j.to) steps = [LOC[j.to].kind === 'planet' ? { type: 'deliver', at: j.to, phase: 'surface', verb: 'DELIVER', text: 'Land on ' + LOC[j.to].name + ' and deliver' } : { type: 'goto', at: j.to, text: 'Fly to ' + LOC[j.to].name }];
    if (!steps) { O().job = null; return; }
    jobR = createRunner(env, { id: 'job', title: j.title, kind: 'job', steps }, j.rs);
  }

  // ---------------- cruise signals ----------------
  function rollSignal(id) {
    if (signalR || ctx.phase !== 'space' || !lastTravel || lastTravel.to !== id) return;
    const from = LOC[lastTravel.from], to = LOC[id];
    if (!from || !to || from.sys !== to.sys || lastTravel.from === id) return;
    if (missionR && missionR.step && missionR.step.at === id) return;
    if (jobR && jobR.step && jobR.step.at === id && jobR.step.type !== 'deliver') return;
    if (Math.random() > 0.32) return;
    const rid = to.sys;
    const pool = SIGNALS.filter(s => !s.regions || s.regions.includes(rid));
    const sg = pool[Math.floor(Math.random() * pool.length)];
    const steps = sg.steps.map(s => Object.assign({}, s, { at: id }));
    signalR = createRunner(env, { id: 'sig', title: sg.title, kind: 'signal', steps, sig: sg }, { step: 0, prog: 0, n: 0, branch: {} });
    sayLines([['ECHO', 'Signal on the route: ' + sg.line]]);
    signalR.start();
  }

  // ---------------- landmarks, traffic, consequences ----------------
  let origCollide = null, patchedWorld = null;
  function unpatchWorld() { if (patchedWorld && origCollide) patchedWorld.collideSphere = origCollide; patchedWorld = null; origCollide = null; }
  const _c = new THREE.Vector3(), _d = new THREE.Vector3();
  function placeLandmark(id, world) {
    removeLandmark();
    const L = LANDMARKS[id];
    if (!L || !world || L.phase !== ctx.phase) return;
    const lm = buildLandmark(id);
    if (!lm) return;
    const sp = world.spawn, fwd = _c.copy(sp.forward).normalize(), side = _d.crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    if (ctx.phase === 'surface') {
      lmPos.copy(sp.position).addScaledVector(fwd, 430).addScaledVector(side, 140);
      let g = world.heightAt ? world.heightAt(lmPos.x, lmPos.z) : 0;
      if (world.hazardLevel != null && g < world.hazardLevel) g = world.hazardLevel;
      lmPos.y = g;
    } else {
      lmPos.copy(sp.position).addScaledVector(fwd, 1000).addScaledVector(side, (STATIONS[id] ? -480 : 320)).add(new THREE.Vector3(0, 60, 0));
      for (let i = 0; i < 10 && world.collideSphere && world.collideSphere(lmPos, lm.radius * 0.7, _c) > 0; i++) lmPos.y += 140;
    }
    lm.group.position.copy(lmPos);
    lm.group.rotation.y = Math.atan2(-fwd.x, -fwd.z);
    lm.group.updateMatrixWorld(true);
    ctx.scene.add(lm.group);
    landmark = lm; landmarkPhase = ctx.phase;
    // solid: fold its spheres into the world's collision test
    const cols = lm.colliders.map(c => ({ p: new THREE.Vector3(c.x, c.y, c.z).applyMatrix4(lm.group.matrixWorld), r: c.r }));
    if (world.collideSphere) {
      origCollide = world.collideSphere; patchedWorld = world;
      const orig = origCollide;
      world.collideSphere = (pos, r, outN) => {
        let depth = orig.call(world, pos, r, outN);
        for (let i = 0; i < cols.length; i++) {
          const c = cols[i], dx = pos.x - c.p.x, dy = pos.y - c.p.y, dz = pos.z - c.p.z, dd = Math.sqrt(dx * dx + dy * dy + dz * dz), pen = c.r + r - dd;
          if (pen > depth && dd > 1e-4) { depth = pen; if (outN) outN.set(dx / dd, dy / dd, dz / dd); }
        }
        return depth;
      };
    }
  }
  function removeLandmark() {
    unpatchWorld();
    if (landmark) { ctx.scene.remove(landmark.group); landmark.group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    landmark = null; landmarkPhase = null;
  }
  function clearTraffic() { for (const t of traffic) ctx.scene.remove(t.m); traffic.length = 0; }
  function addTraffic(prop, center, n, radius) {
    for (let i = 0; i < n; i++) {
      const m = buildActor(prop);
      const t = { m, c: center.clone(), r: radius + i * 70, a: Math.random() * Math.PI * 2, w: (14 + Math.random() * 10) / (radius + i * 70), y: (i - n / 2) * 30 };
      ctx.scene.add(m); traffic.push(t);
    }
  }
  function updateTraffic(dt) {
    for (const t of traffic) {
      t.a += t.w * dt;
      const x = t.c.x + Math.cos(t.a) * t.r, z = t.c.z + Math.sin(t.a) * t.r;
      t.m.position.set(x, t.c.y + t.y, z);
      t.m.rotation.set(0, -t.a, 0);
    }
  }
  function arriveConsequences(id, world) {
    clearTraffic();
    if (ctx.phase !== 'space') return;
    const L = LOC[id];
    const center = world.station ? world.station.position : lmPos;
    if (STATIONS[id] && world.station) addTraffic(id === 'ironreach' ? 'gunboat' : 'freighter', world.station.position, 2, 420);
    for (const c of CONSEQUENCES) {
      if (!flag(c.flag) || !(c.at === id || (c.sys && c.sys === L.sys))) continue;
      const key = c.flag + '@' + id;
      if ((O().seen[key] | 0) !== (st().sessions | 0)) { O().seen[key] = st().sessions | 0; sayLines(c.arrive); }
      if (c.traffic) for (const t of c.traffic) addTraffic(t.prop, center, t.n, 300);
      if (c.flock && ctx.enemies) for (let i = 0; i < 3; i++) {
        _c.copy(world.spawn.position).addScaledVector(world.spawn.forward, 500 + i * 60).add(new THREE.Vector3((i - 1) * 80, 60, 0));
        ctx.enemies.spawn('drake', _c, { calm: true, anchor: _c.clone(), patrolRadius: 260, tag: 'flock', scale: 0.8 });
      }
    }
  }

  // ---------------- hangar test range ----------------
  const RANGE = {
    weaver: { title: 'WEAVER', steps: [{ type: 'kill', enemy: 'drone', count: 3, calm: true, roam: 120, dist: 380, oy: 40, label: 'PRACTICE DRONE', text: 'Range: hit the weaving drones' }] },
    escort: { title: 'ESCORT', protect: true, steps: [{ type: 'escort', ships: 1, waves: 1, attackers: 3, length: 700, speed: 20, dist: 300, label: 'TARGET FREIGHTER', text: 'Range: keep the freighter safe', dps: 1.6 }] },
    window: { title: 'WINDOW', steps: [{ type: 'shoot', count: 3, hp: 45, cycle: [1.0, 2.8], spread: 70, up: 0, dist: 340, oy: 30, label: 'NODE', text: 'Range: hit the nodes while they show' }] }
  };
  function startRange(ex) {
    const def = RANGE[ex];
    if (!def) return false;
    if (ctx.phase !== 'space' || ui.state() !== 'play') { notice('The test range runs in open space: undock or take off first', '#ff9a3c'); return false; }
    if (rangeR) rangeR.leave();
    rangeStats = { t0: O().clock, shots: ctx.stats.shots | 0, hits: ctx.stats.hits | 0, vent: ventT };
    rangeR = createRunner(env, { id: 'range', title: def.title, kind: 'range', ex, protect: def.protect, steps: def.steps.map(s => Object.assign({}, s, { at: ui.location() })) }, { step: 0, prog: 0, n: 0, branch: {} });
    rangeR.start();
    banner('TEST RANGE', def.title);
    return true;
  }

  // ---------------- the director API ----------------
  let regionT = 0, goalT = 0;
  const R = {
    sf,
    get hint() {
      if (sf.encounter) return sf.hint;
      const pinned = O().pin === 'region' && missionR ? missionR : null;
      if (signalR && signalR.step && signalR.step.at === ui.location()) return 'SIGNAL: ' + signalR.text;
      if (pinned) return pinned.hint || (jobR ? 'JOB: ' + jobR.text : '');
      if (jobR) return 'JOB: ' + jobR.text + (jobR.hint ? ' · ' + jobR.hint : '');
      if (sf.hint) return sf.hint;
      if (missionR && missionR.step && missionR.step.at === ui.location()) return '◆ ' + missionR.task.title + ': ' + missionR.text;
      return '';
    },
    // a pinned regional mission replaces the story objective on the HUD
    get objective() {
      if (O().pin !== 'region' || !missionR) return null;
      return { text: '◆ ' + missionR.text, progress: missionR.progress };
    },
    get instrument() { return (rangeR && rangeR.instrument) || (missionR && missionR.instrument) || (jobR && jobR.instrument) || (signalR && signalR.instrument) || null; },
    get jammed() { return behave.jammedPlayer; },
    startRange, rangeResults: () => O().range || {}, RANGE,
    flag, rel, setFlag,

    // ---- jobs ----
    jobsAt(stationId) {
      const out = sf.jobsAt(stationId).map(x => ({ key: 'coolant', title: x.job.title, desc: x.job.desc, pay: x.job.pay, early: x.job.early, length: x.job.length, status: x.status === 'offer' && O().job ? 'busy' : x.status, client: x.job.client }));
      const busy = !!(O().job || st().job);
      for (const o of offers(stationId)) out.push({ key: o.key, title: o.title, desc: o.desc, pay: o.pay, early: o.early, length: o.length, kind: o.kind, status: O().job && O().job.key === o.key ? 'active' : busy ? 'busy' : 'offer', o });
      return out;
    },
    get job() {
      if (st().job) { const j = st().job; return { title: SF_JOBS[j.id].title, detail: j.drums + ' DRUM' + (j.drums === 1 ? '' : 'S') + ' ABOARD' + (j.early ? ' · EARLY' : '') }; }
      if (O().job) return { title: O().job.title, detail: jobR ? jobR.text : '' };
      return null;
    },
    accept(key, stationId) {
      if (key === 'coolant') { if (O().job) return false; return sf.accept('coolant'); }
      const o = offers(stationId || ui.location()).find(x => x.key === key);
      return o ? startJob(o) : false;
    },
    abandon() {
      if (st().job) sf.abandon();
      if (O().job) { if (jobR) jobR.leave(); jobR = null; O().job = null; inv.save(); notice('Job abandoned', '#ff9a3c'); }
    },

    // ---- missions / journal ----
    regions() { return REGIONS.map(r => ({ r, open: regionOpen(r.id), missions: MISSIONS_OR.filter(m => m.region === r.id).map(m => ({ m, status: missionStatus(m), step: mstate(m.id) && mstate(m.id).rs.step })) })); },
    get activeMission() { return missionR ? { id: missionR.task.id, title: missionR.task.title, text: missionR.text, at: missionR.step && missionR.step.at } : null; },
    activate(id) { return activateMission(id); },
    get pin() { return O().pin; },
    setPin(p) { O().pin = p === 'region' ? 'region' : 'story'; inv.saveSoon(); },
    get goal() { return O().goal || null; },
    setGoal(g) { O().goal = g || null; inv.saveSoon(); },
    goalInfo() {
      const g = O().goal; if (!g) return null;
      if (g.kind === 'upgrade') { const u = SHIP_UPGRADES.find(x => x.id === g.id); if (!u) return null; const lv = (st().ship[u.id] | 0); if (lv >= u.max) return { text: u.name + ' maxed', done: true }; const c = upgradeCost(u, lv); return { text: 'Save ' + c.toLocaleString('en-US') + ' for ' + u.name + ' ' + (lv + 1), progress: Math.min(1, st().credits / c), done: st().credits >= c, at: null }; }
      if (g.kind === 'career') { const n = O().careers[g.id] | 0, r = rankOf(n), next = RANKS[Math.min(RANKS.length - 1, r + 1)]; return { text: CAREERS[g.id].name + ' rank ' + (r + 1) + ' (' + n + '/' + next + ')', progress: Math.min(1, n / next), done: r >= RANKS.length - 1 }; }
      return null;
    },
    pinTargets() {   // where the pins point (map)
      const out = {};
      if (missionR && missionR.step && missionR.step.at) out.lead = missionR.step.at;
      else if (ctx.campaign && ctx.campaign.step) out.lead = ctx.campaign.step.at || ctx.campaign.step.to || null;
      if (O().job && jobR && jobR.step) out.job = jobR.step.at || null;
      return out;
    },
    careers() { return Object.keys(CAREERS).map(k => ({ id: k, name: CAREERS[k].name, n: O().careers[k] | 0, rank: rankOf(O().careers[k] | 0), trinkets: CAREERS[k].trinkets })); },
    souvenirs() { return Object.keys(O().souvenirs).map(id => { if (SOUVENIRS[id]) return { id, name: SOUVENIRS[id].name, desc: SOUVENIRS[id].desc }; const m = /^career_(\w+)_(\d)$/.exec(id); if (m) return { id, name: CAREERS[m[1]].trinkets[+m[2] - 1], desc: CAREERS[m[1]].name + ' rank ' + m[2] }; return null; }).filter(Boolean); },
    people() { return Object.keys(PEOPLE).map(k => ({ id: k, name: PEOPLE[k].name, role: PEOPLE[k].role, rel: rel(k) })).filter(p => p.rel > 0); },
    get clock() { return O().clock; },

    // ---- travel ----
    routeVia(from, to) { lastTravel = { from, to }; return sf.routeVia(from, to); },
    express(from, to) {
      const a = LOC[from] && LOC[from].sys, b = LOC[to] && LOC[to].sys;
      if (!a || !b || a === b) return false;
      if (flag('cr_warden')) return true;
      return EXPRESS.some(([x, y, f]) => flag(f) && ((a === x && b === y) || (a === y && b === x)));
    },
    jumpFee(from, to) {
      const a = LOC[from] && LOC[from].sys, b = LOC[to] && LOC[to].sys;
      if (!a || !b || a === b || R.express(from, to)) return 0;
      return 40 * Math.abs(SYS_ORDER.indexOf(a) - SYS_ORDER.indexOf(b));
    },
    // transfer cruise: 30 s for neighbours … 90 s for opposite sides of the star
    cruiseTime(from, to) {
      const d = separation(from, to, O().clock);
      if (d == null) return 45;
      const oa = orbitOf(from), ob = orbitOf(to), max = oa.radius + ob.radius, min = Math.abs(oa.radius - ob.radius);
      const k = max > min ? (d - min) / (max - min) : 0.5;
      return Math.round(30 + 60 * Math.max(0, Math.min(1, k)));
    },
    cruiseSignals(to) {
      const rid = LOC[to] && LOC[to].sys, out = [];
      const pool = SIGNALS.filter(s => !s.regions || s.regions.includes(rid));
      for (const at of [0.32, 0.68]) if (Math.random() < 0.55) out.push({ at: at + (Math.random() - 0.5) * 0.1, sig: pool[Math.floor(Math.random() * pool.length)], shown: false });
      return out;
    },
    startSignal(sg) {
      if (signalR) signalR.leave();
      const id = ui.location();
      const steps = sg.steps.map(s => Object.assign({}, s, { at: id }));
      signalR = createRunner(env, { id: 'sig', title: sg.title, kind: 'signal', steps, sig: sg }, { step: 0, prog: 0, n: 0, branch: {} });
      signalR.start();
    },
    get signalActive() { return !!(signalR && signalR.step); },
    tickClock(dt) { O().clock += dt * (ctx.settings && ctx.settings.slowOrbits ? 0.5 : 1); },
    priceMod(stationId) { let k = 1; for (const c of CONSEQUENCES) if (c.prices && c.prices[stationId] && flag(c.flag)) k *= c.prices[stationId]; return k; },

    // ---- world hooks ----
    onArrive(id, world) {
      sf.onArrive(id, world);
      placeLandmark(id, world);
      arriveConsequences(id, world);
      restoreJob();
      if (!missionR && O().active) activateMission(O().active, true);
      if (signalR) { signalR.leave(); signalR = null; }
      for (const r of [missionR, jobR]) if (r) r.arrive();
      if (O().job && jobR && jobR.step && jobR.step.type === 'goto') jobR.arrive();
    },
    onPhase(phase, world) {
      placeLandmark(ui.location(), world);
      if (phase !== 'space') clearTraffic();
      for (const r of [missionR, jobR, signalR]) if (r) r.arrive();
    },
    onLeave() {
      sf.onLeave();
      for (const r of [missionR, jobR, signalR, rangeR]) if (r) r.leave();
      if (signalR) signalR = null;
      if (rangeR) rangeR = null;
      behave.clear();
      removeLandmark(); clearTraffic();
    },
    onDocked(at) { for (const r of [missionR, jobR, signalR]) if (r) r.onDocked(at); },
    onClue(d) { for (const r of [missionR, jobR, signalR]) if (r && r.ownsDerelict(d)) { r.onClue(d); return true; } return false; },
    onBoardShip() { for (const r of [missionR, jobR, signalR]) if (r) r.onBoardShip(); },
    footItems() { const out = []; for (const r of [missionR, jobR, signalR]) { const f = r && r.foot(); if (f) for (const it of f) if (!it.done) out.push(it); } return out; },

    update(dt) {
      O().clock += dt * (ctx.settings && ctx.settings.slowOrbits ? 0.5 : 1);
      if (deferred.length) { const d = deferred; deferred = []; for (const f of d) f(); }
      sf.update(dt);
      regionT -= dt;
      if (regionT <= 0) { regionT = 1; checkRegions(); if (!missionR && O().active) activateMission(O().active, true); restoreJob(); }
      for (const r of [missionR, jobR, signalR, rangeR]) if (r) r.update(dt);
      behave.update(dt, env.jam); env.jam = null;
      if (ctx.player && ctx.player.venting) ventT += dt;
      updateTraffic(dt);
      goalT -= dt;
      if (goalT <= 0) { goalT = 2; const gi = R.goalInfo(); if (gi && gi.done && !O().goalSaid) { O().goalSaid = true; notice('Personal goal reached: ' + gi.text, '#6dff9a'); } else if (gi && !gi.done) O().goalSaid = false; }
    },
    action() {
      const a = sf.action(); if (a) return a;
      for (const r of [missionR, jobR, signalR, rangeR]) { const x = r && r.action(); if (x) return { id: 'or', label: x.label, op: x.op, runner: r }; }
      return null;
    },
    doAction(a) { if (a.runner) a.runner.doAction(a.op); else sf.doAction(a); },
    hud(S, project, W, H) {
      if (!S.markers) return;
      sf.hud(S, project, W, H);
      for (const r of [missionR, jobR, signalR, rangeR]) if (r) r.markers(S, project, W, H);
    },
    dockAssist: h => sf.dockAssist(h),
    afterAssist: () => sf.afterAssist(),
    // test hooks
    _runners: () => ({ missionR, jobR, signalR }),
    _openRegion(rid) { O().regions[rid] = st().sessions | 0; const first = MISSIONS_OR.find(m => m.region === rid && m.n === 1); if (first && !missionR) activateMission(first.id, true); }
  };
  return R;
}
