// Open Reach step runner: plays a task (regional mission, job or cruise signal) as a list of steps.
// docs/OPEN_REACH.md §7–8. Each step type builds its own props/enemies when you are at the step's location and phase,
// reports HUD markers, an optional cockpit instrument, the USE action, and completes itself.
//
//   createRunner(env, task, rs) -> runner
//     task: { id, title, kind: 'mission'|'job'|'signal', steps: [step], color }
//     rs (persisted): { step, prog, n, best }      (n = per-step counter, e.g. pods recovered)
//   step (common): { type, at?: locId, phase?: 'space'|'surface', text, hint, say: [[who, line]], done: [[who, line]], flag, near: 'landmark' }
//   types: goto land dock deliver talk board enter walk carry survey collect tow escort kill shoot defend race thread glide choice
//
// env: { ctx, inv, say(lines), notice, banner, play, flag, setFlag, rel, loc(), phase(), world(), landmark(), travel(id, direct),
//        choice(opts, cb), openInterior(opts), parked(), docked(), K() (gear stats), onDone(task, rs), onStep(task, rs) }
import * as THREE from 'three/webgpu';
import { buildActor } from '../entities/oractors.js';
import { LOC } from './galaxy.js';

const TAU = Math.PI * 2;
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _u = new THREE.Vector3(), _n = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const COLS = { obj: '#ff4fd8', ship: '#ffc857', pod: '#5fe3ff', zone: '#6dff9a', foe: '#ff4a5a', clue: '#ff4fd8' };

// a choice step's chosen option inserts that option's steps right after it (rs.branch: { stepIndex: optionId })
export function expandSteps(base, branch) {
  const out = [];
  for (const st of base) {
    out.push(st);
    const k = out.length - 1;
    if (st.type === 'choice' && branch && branch[k] != null) {
      const o = st.options.find(x => x.id === branch[k]);
      if (o && o.steps) for (const s2 of o.steps) out.push(s2);
    }
  }
  return out;
}

export function createRunner(env, task, rs) {
  const ctx = env.ctx;
  if (!rs.branch) rs.branch = {};
  let stepsCache = null, stepsKey = '';
  const steps = () => { const k = JSON.stringify(rs.branch); if (k !== stepsKey || !stepsCache) { stepsKey = k; stepsCache = expandSteps(task.steps, rs.branch); } return stepsCache; };
  let live = null;                 // content built for the current step at the current place
  const markerPool = [];
  let mi = 0;
  const scr = { x: 0, y: 0, behind: false };
  const R = {
    task, rs,
    get step() { return steps()[rs.step] || null; },
    get done() { return rs.step >= steps().length; },
    get count() { return steps().length; },
    text: '', progress: 0, hint: '',
    instrument: null
  };

  // ---------- helpers ----------
  const here = st => !st.at || st.at === env.loc();
  const phaseOK = st => (st.phase || 'space') === env.phase();
  const P = () => ctx.player;
  function groundY(w, x, z) {
    let g = w && w.heightAt ? w.heightAt(x, z) : 0;
    if (w && w.hazardLevel != null && g < w.hazardLevel) g = w.hazardLevel;
    return g;
  }
  // where this step's content goes
  function anchor(st, out) {
    const w = env.world(), lm = env.landmark();
    if (st.near === 'landmark' && lm) {
      out.copy(lm.position);
      // offsets are in the landmark's own frame (so "in front of the doors" stays in front of the doors)
      if (env.phase() === 'surface') { _u.set(st.ox ?? 60, 0, st.oz ?? 60); if (lm.quaternion) _u.applyQuaternion(lm.quaternion); out.x += _u.x; out.z += _u.z; out.y = groundY(w, out.x, out.z); }
      else { _u.set(st.ox ?? 0, st.oy ?? 80, st.oz ?? 0); if (lm.quaternion) _u.applyQuaternion(lm.quaternion); out.add(_u); }
      return out;
    }
    const sp = w.spawn;
    out.copy(sp.position).addScaledVector(sp.forward, st.dist || (env.phase() === 'surface' ? 380 : 650));
    _u.crossVectors(sp.forward, UP); if (_u.lengthSq() < 1e-4) _u.set(1, 0, 0); _u.normalize();
    out.addScaledVector(_u, st.side || 0);
    if (env.phase() === 'surface') out.y = groundY(w, out.x, out.z);
    else out.y += st.oy || 20;
    return out;
  }
  function safeDir(out) {
    const w = env.world();
    out.copy(w.spawn.forward);
    if (env.phase() === 'space' && w.planet) {
      _n.subVectors(w.planet.position, w.spawn.position).normalize();
      out.crossVectors(_n, UP); if (out.lengthSq() < 1e-4) out.set(1, 0, 0);
      out.normalize();
    }
    return out;
  }
  function scatter(c, radius, i, n, out, surface) {
    const a = i / Math.max(1, n) * TAU + (rs.step * 1.7);
    const r = radius * (0.45 + 0.55 * ((i * 0.618) % 1));
    out.set(c.x + Math.cos(a) * r, c.y + (surface ? 0 : Math.sin(a * 2.3) * radius * 0.25), c.z + Math.sin(a) * r);
    if (surface) out.y = groundY(env.world(), out.x, out.z);
    return out;
  }
  function actor(kind, pos, opts) {
    const m = buildActor(kind, opts);
    m.position.copy(pos);
    ctx.scene.add(m);
    live.actors.push(m);
    return m;
  }
  function removeActor(m) {
    ctx.scene.remove(m);
    const i = live.actors.indexOf(m); if (i >= 0) live.actors.splice(i, 1);
  }
  function spawnEnemy(type, pos, opts) {
    const e = ctx.enemies.spawn(type, pos, Object.assign({ tag: 'or:' + task.id }, opts || {}));
    if (e) live.enemies.push(e);
    return e;
  }
  function alive(list) { let n = 0; for (const e of list) if (e.alive) n++; return n; }
  function say(lines) { if (lines) env.say(lines); }
  function put(S, project, W, H, pos, label, color, progress) {
    let o = markerPool[mi]; if (!o) { o = { x: 0, y: 0, label: '', color: '', dist: 0, progress: 0, salvaging: false, onScreen: true, story: true }; markerPool.push(o); }
    mi++;
    project(pos, scr);
    o.x = Math.max(24, Math.min(W - 24, scr.x)); o.y = Math.max(70, Math.min(H - 90, scr.y));
    o.onScreen = !scr.behind; o.dist = P().position.distanceTo(pos); o.label = label; o.color = color; o.progress = progress || 0;
    S.markers.push(o);
  }

  // ---------- step handlers ----------
  const H = {
    goto: {
      arrive(st) { if (here(st) && (env.phase() === (st.phase || 'space'))) R.complete(); }
    },
    land: {
      update(st) { if (here(st) && env.phase() === 'surface' && env.parked()) R.complete(); }
    },
    dock: { onDocked(st, at) { if (!st.at || st.at === at) R.complete(); } },
    talk: { arrive() { R.complete(); } },
    // carry something somewhere: dock at its station, or land on its surface and tap DELIVER
    deliver: {
      onDocked(st, at) { if (st.at === at) R.complete(); },
      action(st) { if (here(st) && env.phase() === 'surface' && env.parked()) return { label: st.verb || 'DELIVER', op: 'deliver' }; return null; },
      doAction(st, op) { if (op === 'deliver') R.complete(); }
    },
    // a story wreck in orbit: dock and walk in; the clue is on its bridge
    board: {
      build(st) {
        const c = anchor(st, _v);
        const d = ctx.derelicts.spawn(st.ship || 'freighter', c.clone(), { story: 'or', name: st.name || 'WRECK', boardable: env.phase() === 'space', foot: env.phase() === 'surface', surface: env.phase() === 'surface', still: env.phase() === 'surface', scale: 1.1 });
        if (d) { d.or = { runner: R, clue: st.clue || 'LOGBOOK', verb: st.verb || 'TAKE' }; live.data.d = d; }
      },
      onClue() { R.complete(); },
      markers(st, put) { const d = live.data.d; if (d && !d.done) put(d.position, st.name || 'WRECK', COLS.clue); }
    },
    // walk into a landmark on foot (Rustmoor's carrier, the Whisperfrost tower…): an interior with the clue
    enter: {
      build(st) {
        const lm = env.landmark(); const c = anchor(st, _v);
        const pos = lm && env.phase() === 'surface' ? _w.copy(lm.position).add(_u.set(st.ox || 30, 0, st.oz || 40)) : c;
        pos.y = groundY(env.world(), pos.x, pos.z);
        const b = actor('beacon', pos);
        live.data.item = { position: b.position, radius: 3, label: st.name || 'ENTRANCE', verb: st.verb || 'GO INSIDE', done: false,
          use() { env.openInterior({ name: st.clue || 'RECORDER', verb: st.clueVerb || 'TAKE', size: st.size || 2, onClue: () => R.complete() }); } };
      },
      foot() { return live.data.item ? [live.data.item] : null; },
      markers(st, put) { if (live.data.item) put(live.data.item.position, st.name || 'ENTRANCE', COLS.clue); }
    },
    // on-foot objectives: N beacons to activate (repair, record, search)
    walk: {
      build(st) {
        const c = anchor(st, _v), n = st.count || 1, items = [];
        for (let i = rs.n | 0; i < n; i++) {
          const p = scatter(c, st.radius || 70, i, n, _w.clone(), true);
          const b = actor('beacon', p);
          const it = { position: b.position, radius: 3, label: st.label || 'OBJECTIVE', verb: st.verb || 'USE', done: false, m: b,
            use() { if (it.done) return; it.done = true; removeActor(b); rs.n = (rs.n | 0) + 1; env.play('pickup'); if (st.each) say([st.each[Math.min(st.each.length - 1, rs.n - 1)]]); if (rs.n >= n) { if (st.toShip) env.notice('Back to the ship', '#6dff9a'); else R.complete(); } } };
          items.push(it);
        }
        live.data.items = items;
      },
      foot() { return live.data.items; },
      markers(st, put) { for (const it of live.data.items || []) if (!it.done) put(it.position, st.label || 'OBJECTIVE', COLS.clue); },
      onBoardShip(st) { if (st.toShip && (rs.n | 0) >= (st.count || 1)) R.complete(); }
    },
    // hold an observation band around a target for a while (creature, landmark, storm); survey instrument
    survey: {
      build(st) {
        const c = anchor(st, _v).clone();
        if (st.creature && env.phase() === 'surface' && st.creature !== 'stalker' && st.creature !== 'leviathan') c.y += st.creature === 'sentinel' ? 38 : 70;   // flyers hover
        if (st.creature) {
          const e = spawnEnemy(st.creature, c, { calm: true, anchor: c.clone(), patrolRadius: st.roam || 140, scale: st.scale || 1, leash: 2000 });
          live.data.target = e;
        } else live.data.point = c;
        live.data.close = 0;
        if (!st.creature && st.prop) actor(st.prop, c);
      },
      update(st, dt) {
        const t = live.data.target, tp = t ? (t.alive ? t.position : null) : live.data.point;
        if (!tp) { if (!live.data.moved) { live.data.moved = true; env.notice('The animal fled. ECHO marks a second observation site', '#ff9a3c'); R.rebuild(); } return; }
        const d = P().position.distanceTo(tp), [lo, hi] = st.band || [90, 320], slow = (P().speed || 0) < (st.vmax || 60);
        const inBand = d >= lo && d <= hi && slow;
        const tt = (st.time || 12) * (ctx.settings && ctx.settings.relaxed ? 0.7 : 1);
        rs.prog = Math.min(1, Math.max(0, (rs.prog || 0) + (inBand ? dt / tt : -dt / (tt * 3))));
        if (t && d < lo * 0.7) { live.data.close += dt; if (live.data.close > 3 && !t.aggro) { t.aggro = true; env.notice('Too close: it turned on you', '#ff4a5a'); } } else live.data.close = Math.max(0, live.data.close - dt);
        const I = live.data.inst || (live.data.inst = { kind: 'survey' });
        I.strength = inBand ? 1 : Math.max(0, 1 - Math.abs(d - (lo + hi) / 2) / hi); I.progress = rs.prog; I.label = d < lo ? 'TOO CLOSE' : d > hi ? 'MOVE CLOSER' : slow ? 'HOLD' : 'SLOW DOWN';
        R.instrument = I;
        if (rs.prog >= 1) R.complete();
      },
      markers(st, put) { const t = live.data.target, tp = t ? t.alive && t.position : live.data.point; if (tp) put(tp, (st.label || 'SURVEY') + ' ' + Math.round((rs.prog || 0) * 100) + '%', '#9fd8ff', rs.prog); }
    },
    // fly over pods / drifting items to pick them up (rescue, transponders, samples)
    collect: {
      build(st) {
        const c = anchor(st, _v).clone(), n = st.count || 3, surf = env.phase() === 'surface';
        live.data.items = [];
        for (let i = rs.n | 0; i < n; i++) {
          const p = scatter(c, st.radius || 260, i, n, _w.clone(), surf);
          if (surf) p.y += 3;
          const m = actor(st.prop || 'pod', p);
          live.data.items.push({ m, vel: new THREE.Vector3((i % 3 - 1) * (st.drift || 0), 0, ((i + 1) % 3 - 1) * (st.drift || 0)) });
        }
      },
      update(st, dt) {
        const n = st.count || 3;
        for (let i = live.data.items.length - 1; i >= 0; i--) {
          const it = live.data.items[i];
          it.m.position.addScaledVector(it.vel, dt); it.m.rotation.y += dt * 0.6;
          if (it.m.position.distanceTo(P().position) < (st.reach || 14)) {
            removeActor(it.m); live.data.items.splice(i, 1);
            rs.n = (rs.n | 0) + 1; env.play('pickup'); env.notice((st.label || 'Recovered') + ' ' + rs.n + '/' + n, '#5fe3ff');
            if (st.each) say([st.each[Math.min(st.each.length - 1, rs.n - 1)]]);
          }
        }
        rs.prog = (rs.n | 0) / n;
        if (st.passengers) { const I = live.data.inst || (live.data.inst = { kind: 'rescue' }); I.aboard = rs.n | 0; I.of = n; I.shake = Math.min(1, (P().speed || 0) / 160); R.instrument = I; }
        if ((rs.n | 0) >= n) R.complete();
      },
      markers(st, put) { for (const it of live.data.items) put(it.m.position, st.label || 'POD', COLS.pod); }
    },
    // tow a load into a zone: USE to attach; the load swings on a cable behind you
    tow: {
      build(st) {
        const c = anchor(st, _v).clone(), surf = env.phase() === 'surface';
        if (surf) c.y += 6;
        const load = actor(st.load || 'hull', c);
        const z = st.to === 'landmark' && env.landmark() ? env.landmark().position.clone().add(_u.set(0, surf ? 20 : 120, 0))
          : _w.copy(c).addScaledVector(safeDir(_n), -(st.toDist || 700)).clone();
        if (surf) z.y = groundY(env.world(), z.x, z.z) + 25;
        const ring = actor('ring', z);
        ring.scale.setScalar((st.zone || 45) / 30);
        live.data = { load, vel: new THREE.Vector3(), zone: z, ring, attached: false, cable: null, L: st.cable || 28 };
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
        live.data.cable = new THREE.Line(g, new THREE.LineBasicMaterial({ color: new THREE.Color(0.6, 2.2, 2.8) })); live.data.cable.frustumCulled = false; live.data.cable.visible = false;
        ctx.scene.add(live.data.cable); live.actors.push(live.data.cable);
      },
      update(st, dt) {
        const D = live.data, p = P();
        if (D.attached) {
          // spring-damper cable: the load trails behind, swings when you turn
          _v.subVectors(D.load.position, p.position);
          const d = _v.length(), over = d - D.L;
          if (over > 0) { _v.multiplyScalar(1 / d); D.vel.addScaledVector(_v, -over * 6 * dt); }
          D.vel.multiplyScalar(Math.exp(-0.8 * dt));
          if (env.phase() === 'surface') { D.vel.y -= 4 * dt; const g = groundY(env.world(), D.load.position.x, D.load.position.z) + 4; if (D.load.position.y < g) { D.load.position.y = g; D.vel.y = Math.max(0, D.vel.y); } }
          D.load.position.addScaledVector(D.vel, dt);
          D.load.rotation.y += D.vel.length() * 0.002;
          const a = D.cable.geometry.attributes.position.array;
          a[0] = p.position.x; a[1] = p.position.y; a[2] = p.position.z; a[3] = D.load.position.x; a[4] = D.load.position.y; a[5] = D.load.position.z;
          D.cable.geometry.attributes.position.needsUpdate = true;
          // swing: the load's sideways velocity relative to your heading
          p.right(_u); const swing = D.vel.dot(_u);
          const I = D.inst || (D.inst = { kind: 'tow' });
          I.tension = Math.min(1, Math.max(0, over / 12 + 0.2)); I.swing = Math.max(-1, Math.min(1, swing / 25)); I.dist = Math.round(D.load.position.distanceTo(D.zone));
          R.instrument = I;
          if (D.load.position.distanceTo(D.zone) < (st.zone || 45)) { D.attached = false; D.cable.visible = false; R.instrument = null; R.complete(); }
        } else R.instrument = null;
      },
      action(st) { const D = live.data; if (!D.attached && P().position.distanceTo(D.load.position) < 45) return { label: 'ATTACH CABLE', op: 'attach' }; if (D.attached) return { label: 'DROP LOAD', op: 'detach' }; return null; },
      doAction(st, op) { const D = live.data; if (op === 'attach') { D.attached = true; D.cable.visible = true; env.play('lock'); env.notice('Cable attached: gentle turns', '#5fe3ff'); } else if (op === 'detach') { D.attached = false; D.cable.visible = false; } },
      markers(st, put) { const D = live.data; put(D.load.position, (st.label || 'LOAD'), COLS.ship); put(D.zone, st.zoneLabel || 'DROP ZONE', COLS.zone); }
    },
    // protect friendly ships flying from A to B; pirates attack them (abstract damage + visible fire), a jammer slows them
    escort: {
      build(st) {
        const c = anchor(st, _v).clone(), w = env.world();
        const dest = st.to === 'landmark' && env.landmark() ? env.landmark().position.clone() : _w.copy(c).addScaledVector(safeDir(_n), Math.min(1300, st.length || 1200)).clone();
        if (env.phase() === 'surface') dest.y = c.y;
        const n = st.ships || 2, ships = [];
        const dir = _u.subVectors(dest, c).normalize().clone();
        if (!ctx.friendlies) ctx.friendlies = [];
        const tough = st.tough || 1;
        for (let i = 0; i < n; i++) {
          const m = actor(st.prop || 'freighter', _w.copy(c).add(_n.set((i - (n - 1) / 2) * 40, (i % 2) * 10, i * 18)));
          m.quaternion.setFromUnitVectors(_n.set(0, 0, -1), dir);
          // a real target: pirates aim at it and their bolts hit it (weapons.js tests ctx.friendlies)
          const sh = { m, hp: 100, alive: true, position: m.position, velocity: new THREE.Vector3(), radius: st.prop === 'liner' ? 14 : st.prop === 'gunboat' ? 7 : 11, parked: false,
            hit(dmg) { if (!sh.alive) return; sh.hp -= dmg * 0.5 / tough; if (sh.hp <= 0) { sh.alive = false; removeActor(sh.m); env.play('explosionL'); env.notice('Convoy ship lost', '#ff4a5a'); if (ctx.fx && ctx.fx.explosion) ctx.fx.explosion(sh.position, 3); } } };
          ships.push(sh); ctx.friendlies.push(sh); live.friendly.push(sh);
        }
        live.data = { ships, dest, dir, waveT: 3, waves: 0, jammer: null, podsDue: 0 };
      },
      update(st, dt) {
        const D = live.data;
        const jam = D.jammer && D.jammer.alive;
        const v = (st.speed || 26) * (jam ? 0.35 : 1);
        let lead = null, livingShips = 0;
        for (const s of D.ships) if (s.alive) { livingShips++; s.m.position.addScaledVector(D.dir, v * dt); if (!lead) lead = s.m.position; }
        if (jam && lead) env.jam = lead;
        let dmgT = 0; for (let i = 0; i < D.ships.length; i++) dmgT += 100 - Math.max(0, D.ships[i].hp); D.damageTaken = dmgT; task.lastDamage = dmgT;
        if (!lead) { // all lost: fail forward
          if (!D.failed) { D.failed = true; env.setFlag(task.id + '_convoy_lost'); env.notice('The convoy is lost. Recover the escape pods', '#ff9a3c'); R.complete(); }
          return;
        }
        // waves anchored to the convoy
        D.waveT -= dt;
        if (D.waveT <= 0 && D.waves < (st.waves || 3)) {
          D.waves++; D.waveT = st.waveGap || 22;
          _w.copy(lead).addScaledVector(D.dir, 420).add(_n.set((Math.random() - 0.5) * 300, 40, (Math.random() - 0.5) * 300));
          for (let i = 0; i < (st.attackers || 3); i++) {
            const e = spawnEnemy('fighter', _v.copy(_w).add(_n.set(i * 25, 0, i * 15)), { anchor: lead.clone(), patrolRadius: 120, aggro: true, role: i === 0 && st.interceptors ? 'interceptor' : null });
            if (e) { const tgt = D.ships.filter(x => x.alive)[i % Math.max(1, livingShips)]; if (tgt) { e.target = tgt; e.orTgt = tgt; } }
          }
          if (st.jammer && D.waves === 1) { D.jammer = spawnEnemy('gunship', _v.copy(_w).add(_n.set(0, 80, 0)), { anchor: lead.clone(), patrolRadius: 200, role: 'jammer' }); env.notice('A jammer is pinning the convoy: break its link', '#ff4a5a'); }
          env.notice('Pirates closing on the convoy', '#ff4a5a');
        }
        // ships carry their velocity (so pirates lead their shots); attackers whose ship died pick another
        for (const sh of D.ships) if (sh.alive) sh.velocity.copy(D.dir).multiplyScalar(v);
        for (const e of live.enemies) {
          if (!e.alive) continue;
          if (e.hasAnchor) e.anchor.copy(lead);
          if (e.orTgt && !e.orTgt.alive) {
            let nt = null; for (const sh of D.ships) if (sh.alive) { nt = sh; break; }
            e.orTgt = nt; e.target = nt;
          }
        }
        if (!D.inst) D.inst = { kind: 'escort', ships: [], jammed: false };
        D.inst.ships.length = D.ships.length;
        for (let i = 0; i < D.ships.length; i++) D.inst.ships[i] = D.ships[i].alive ? Math.max(0, D.ships[i].hp) / 100 : 0;
        D.inst.jammed = !!jam; R.instrument = D.inst;
        if (lead.distanceTo(D.dest) < 80) {
          const lost = D.ships.length - livingShips;
          if (lost) env.setFlag(task.id + '_losses'); else env.setFlag(task.id + '_intact');
          R.complete();
        }
      },
      markers(st, put) {
        const D = live.data;
        for (const s of D.ships) if (s.alive) put(s.m.position, (st.label || 'CONVOY') + ' ' + Math.round(s.hp) + '%', COLS.ship, s.hp / 100);
        if (D.jammer && D.jammer.alive) put(D.jammer.position, 'JAMMER', COLS.foe);
        put(D.dest, 'DESTINATION', COLS.zone);
      }
    },
    // destroy enemies (pirate squads, a tender's guards, swarms)
    kill: {
      build(st) {
        const c = anchor(st, _v).clone(), n = Math.max(0, (st.count || 4) - (rs.n | 0));
        for (let i = 0; i < n; i++) {
          _w.copy(c).add(_n.set((i % 3 - 1) * 60, 30 + (i % 2) * 20, (Math.floor(i / 3) - 1) * 60));
          if (env.phase() === 'surface') _w.y = groundY(env.world(), _w.x, _w.z) + (st.enemy === 'tank' || st.enemy === 'stalker' ? 0 : 60);
          spawnEnemy(st.enemy || 'fighter', _w, { aggro: !st.calm && st.aggro !== false, calm: !!st.calm, anchor: c.clone(), patrolRadius: st.roam || 160, role: st.role || null, hpScale: st.hpScale || 1 });
        }
      },
      update(st) {
        let dead = 0; for (let i = 0; i < live.enemies.length; i++) if (!live.enemies[i].alive) dead++;
        const n = st.count || 4, killed = (rs.n | 0) + dead;
        rs.prog = killed / n;
        if (killed >= n) { rs.n = n; R.complete(); }
      },
      text(st) { const n = st.count || 4, k = Math.min(n, (rs.n | 0) + (live ? live.enemies.filter(e => !e.alive).length : 0)); return k + '/' + n; },
      markers(st, put) { for (const e of live.enemies) if (e.alive) put(e.position, st.label || 'TARGET', COLS.foe); }
    },
    // shoot exposed parts (couplings, a projector, a reactor core); `cycle` exposes them only part of the time
    shoot: {
      build(st) {
        const c = anchor(st, _v).clone();
        const prop = st.prop ? actor(st.prop, c) : null;
        if (prop && st.propScale) prop.scale.setScalar(st.propScale);
        const n = st.count || 1, parts = [];
        for (let i = rs.n | 0; i < n; i++) {
          const p = new THREE.Vector3(Math.cos(i / n * TAU) * (st.spread || 16), (st.up || 10), Math.sin(i / n * TAU) * (st.spread || 16)).add(c);
          const m = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.6, 2.6) }));
          m.position.copy(p); ctx.scene.add(m); live.actors.push(m);
          const sh = { position: m.position, radius: 3, alive: true, hp: st.hp || 60, m,
            hit(dmg) { if (!sh.alive || (st.cycle && !live.data.open)) return; sh.hp -= dmg; if (sh.hp <= 0) { sh.alive = false; removeActor(m); env.play('explosionS'); if (ctx.fx && ctx.fx.explosion) ctx.fx.explosion(sh.position, 1.2); rs.n = (rs.n | 0) + 1; } } };
          parts.push(sh); live.shoot.push(sh);
          if (!ctx.shootables) ctx.shootables = [];
          ctx.shootables.push(sh);
        }
        live.data.parts = parts; live.data.t = 0; live.data.open = true;
        if (st.guards) for (let i = 0; i < st.guards; i++) spawnEnemy(st.guardType || 'fighter', _w.copy(c).add(_n.set((i - 1) * 50, 60, 80)), { aggro: true });
      },
      update(st, dt) {
        const D = live.data;
        if (st.cycle) { D.t += dt; const [o, cl] = st.cycle; D.open = (D.t % (o + cl)) < o; for (const p of D.parts) if (p.alive) p.m.material.color.setRGB(D.open ? 3.2 : 0.3, D.open ? 0.6 : 0.3, D.open ? 2.6 : 0.35); }
        const n = st.count || 1;
        rs.prog = (rs.n | 0) / n;
        if ((rs.n | 0) >= n) R.complete();
      },
      markers(st, put) { for (const p of live.data.parts) if (p.alive) put(p.position, (st.label || 'TARGET') + (st.cycle && !live.data.open ? ' · SHIELDED' : ''), COLS.obj); }
    },
    // hold out at a place while waves come (keep a platform safe)
    defend: {
      build(st) {
        const c = anchor(st, _v).clone();
        live.data = { c, t: rs.prog ? rs.prog * (st.time || 60) : 0, waveT: 2 };
        if (st.prop) actor(st.prop, c);
      },
      update(st, dt) {
        const D = live.data;
        D.t += dt; D.waveT -= dt;
        if (D.waveT <= 0) { D.waveT = st.waveGap || 15; for (let i = 0; i < (st.wave || 3); i++) { _w.copy(D.c).add(_n.set((Math.random() - 0.5) * 500, 90, (Math.random() - 0.5) * 500)); if (env.phase() === 'surface') _w.y = groundY(env.world(), _w.x, _w.z) + 80; spawnEnemy(st.enemy || 'fighter', _w, { aggro: true }); } }
        rs.prog = Math.min(1, D.t / (st.time || 60));
        if (rs.prog >= 1) R.complete();
      },
      markers(st, put) { put(live.data.c, (st.label || 'HOLD') + ' ' + Math.ceil((st.time || 60) * (1 - (rs.prog || 0))) + 's', COLS.zone, rs.prog); }
    },
    // gates in order, against the clock; immediate retry from the first gate if you miss one
    race: {
      build(st) {
        const n = st.gates || 6, w = env.world(), surf = env.phase() === 'surface';
        const c = surf ? (w.bounds ? w.bounds.center.clone() : anchor(st, _v).clone()) : anchor(st, _v).clone().addScaledVector(safeDir(_u), 500);
        const RAD = surf ? Math.min(560, ((w.bounds && w.bounds.radius) || 900) * 0.62) : 620;
        const a0 = Math.random() * Math.PI * 2, span = Math.PI * 2 * 0.86;
        const at = (i, out) => {
          const a = a0 + span * i / n, wob = 1 + 0.18 * Math.sin(i * 1.7);
          out.set(c.x + Math.cos(a) * RAD * wob, c.y, c.z + Math.sin(a) * RAD * wob);
          if (surf) out.y = groundY(w, out.x, out.z) + (st.alt || 45) + Math.sin(i * 0.9) * 15; else out.y += Math.cos(i * 1.1) * 70;
          return out;
        };
        const gates = [];
        for (let i = 0; i < n; i++) {
          const g = actor('gate', at(i, _w), { radius: st.r || 22 });
          g.lookAt(at(i + 1, _n));
          gates.push(g);
        }
        live.data = { gates, i: 0, t: 0, running: false };
      },
      update(st, dt) {
        const D = live.data, g = D.gates[D.i];
        if (D.running) D.t += dt;
        if (g && P().position.distanceTo(g.position) < (st.r || 22) + 4) {
          if (D.i === 0) { D.running = true; D.t = 0; }
          D.i++; env.play('lock', { pitch: 1.2 + D.i * 0.05 });
          g.visible = false;
          if (D.i >= D.gates.length) {
            const t = D.t, best = rs.best;
            if (!best || t < best) rs.best = t;
            env.banner('FINISH  ' + t.toFixed(1) + ' s', (st.par && t <= st.par ? 'UNDER PAR ' + st.par + ' s' : 'PAR ' + (st.par || '-') + ' s') + (best ? ' · BEST ' + Math.min(best, t).toFixed(1) : ''));
            if (st.par && t <= st.par) env.setFlag(task.id + '_par');
            R.complete();
          }
        }
        const I = D.inst || (D.inst = { kind: 'race' }); I.time = D.t; I.gate = D.i; I.of = D.gates.length; I.par = st.par || 0; I.running = D.running; R.instrument = I;
      },
      action() { return live.data.running ? { label: 'RESTART', op: 'restart' } : null; },
      doAction(st, op) { if (op === 'restart') { const D = live.data; D.i = 0; D.t = 0; D.running = false; for (const g of D.gates) g.visible = true; env.notice('Back to the first gate', '#5fe3ff'); } },
      markers(st, put) { const D = live.data, g = D.gates[D.i]; if (g) put(g.position, 'GATE ' + (D.i + 1) + '/' + D.gates.length, COLS.zone); }
    },
    // fly through an opening that cycles open and shut (a bay, a beam, a hatch)
    thread: {
      build(st) {
        const c = anchor(st, _v).clone();
        const g = actor('gate', c, { radius: st.r || 18 });
        g.lookAt(_w.copy(c).addScaledVector(env.world().spawn.forward, -100));
        if (st.prop) { const pm = actor(st.prop, c.clone().addScaledVector(env.world().spawn.forward, st.propOff || 0)); if (st.propScale) pm.scale.setScalar(st.propScale); }
        live.data = { g, t: 0, open: false, mat: null, cool: 0 };
      },
      update(st, dt) {
        const D = live.data, cyc = st.cycle || [6, 10], o = cyc[0] * (ctx.settings && ctx.settings.relaxed ? 1.5 : 1), cl = cyc[1];
        D.t += dt; D.open = (D.t % (o + cl)) < o; if (D.cool > 0) D.cool -= dt;
        D.g.scale.setScalar(D.open ? 1 : 0.35);
        const d = P().position.distanceTo(D.g.position);
        if (d < (st.r || 18) * (D.open ? 1 : 0.35) + 3 && D.cool <= 0) {
          if (D.open) { env.play('lock', { pitch: 1.6 }); R.complete(); }
          else { D.cool = 2; P().velocity.multiplyScalar(-0.4); env.play('hit', { pitch: 0.5, volume: 1.4 }); if (ctx.fx && ctx.fx.shake) ctx.fx.shake(0.6); env.notice('Shut! Wait for it to open', '#ff9a3c'); }
        }
        const left = D.open ? o - (D.t % (o + cl)) : (o + cl) - (D.t % (o + cl));
        const I = D.inst || (D.inst = { kind: 'window' }); I.open = D.open; I.left = left; R.instrument = I;
      },
      markers(st, put) { const D = live.data, [o, cl] = st.cycle || [6, 10], k = D.t % (o + cl); put(D.g.position, (st.label || 'OPENING') + (D.open ? ' · OPEN ' + Math.ceil(o - k) + 's' : ' · OPENS IN ' + Math.ceil(o + cl - k) + 's'), D.open ? COLS.zone : '#ff9a3c'); }
    },
    // engine off inside thermals, beside a companion creature (Drakon's Reach)
    glide: {
      build(st) {
        const c = anchor(st, _v).clone(), w = env.world();
        const cols = [];
        for (let i = 0; i < (st.thermals || 4); i++) {
          const p = c.clone().addScaledVector(w.spawn.forward, i * 300).add(_u.set(Math.sin(i * 1.7) * 120, 0, Math.cos(i * 1.7) * 120));
          p.y = groundY(w, p.x, p.z);
          cols.push(actor('thermal', p));
        }
        const start = cols[0].position.clone(); start.y += 140;
        const e = spawnEnemy(st.creature || 'drake', start, { calm: true, anchor: start.clone(), patrolRadius: 50, scale: st.scale || 0.6, leash: 3000 });
        live.data = { cols, e, i: 0, lift: false };
      },
      update(st, dt) {
        const D = live.data, p = P(), e = D.e;
        if (!e || !e.alive) { if (!D.moved) { D.moved = true; env.notice('The young drake bolted. Another one circles the next thermal', '#ff9a3c'); R.rebuild(); } return; }
        // the companion drifts from thermal to thermal
        const target = D.cols[Math.min(D.cols.length - 1, D.i)].position;
        _w.copy(target); _w.y += 140; e.anchor.lerp(_w, Math.min(1, dt * 0.25));
        if (e.anchor.distanceTo(_w) < 30 && D.i < D.cols.length - 1 && (rs.prog || 0) > (D.i + 1) / D.cols.length) D.i++;
        // lift inside a thermal when the engine is off
        let inCol = false;
        for (const c of D.cols) { const dx = p.position.x - c.position.x, dz = p.position.z - c.position.z; if (dx * dx + dz * dz < 34 * 34 && p.position.y < c.position.y + 280) { inCol = true; break; } }
        const cut = (p.throttle || 0) <= 0.08;
        if (inCol && cut && p.velocity) p.velocity.y += 14 * dt;
        const near = p.position.distanceTo(e.position) < (st.near || 170);
        if (near && cut) rs.prog = Math.min(1, (rs.prog || 0) + dt / ((st.time || 30) * (ctx.settings && ctx.settings.relaxed ? 0.7 : 1)));
        const I = D.inst || (D.inst = { kind: 'glide' }); I.progress = rs.prog || 0; I.engine = !cut; I.lift = inCol && cut; I.near = near; R.instrument = I;
        if (p.position.distanceTo(e.position) < 25 && !e.aggro && (p.speed || 0) > 70) { e.aggro = true; env.notice('You spooked it', '#ff4a5a'); }
        if (rs.prog >= 1) R.complete();
      },
      markers(st, put) { const D = live.data; if (D.e && D.e.alive) put(D.e.position, (st.label || 'JUVENILE') + ' ' + Math.round((rs.prog || 0) * 100) + '%', COLS.ship, rs.prog); }
    },
    // a decision: a panel with options; each sets a flag
    choice: {
      arrive(st) {
        if (live.data.asked) return;
        live.data.asked = true;
        env.choice({ title: st.title || task.title, text: st.text, options: st.options }, id => {
          const o = st.options.find(x => x.id === id) || st.options[0];
          rs.branch[rs.step] = o.id;
          env.setFlag(o.flag || (task.id + '_' + o.id));
          say(o.say);
          if (o.rel) for (const k in o.rel) env.rel(k, o.rel[k]);
          R.complete();
        });
      }
    }
  };
  // carry: walk to the items, then back aboard (alias of walk with toShip)
  H.carry = H.walk;

  // ---------- lifecycle ----------
  function teardown() {
    if (!live) return;
    for (const m of live.actors) { ctx.scene.remove(m); }
    for (const e of live.enemies) if (e.alive && ctx.enemies && ctx.enemies.kill && e.tag === 'or:' + task.id && R.step && R.step.type !== 'kill') { /* leave fights running */ }
    const sh = ctx.shootables;
    if (sh) for (const s of live.shoot) { const i = sh.indexOf(s); if (i >= 0) sh.splice(i, 1); }
    const fr = ctx.friendlies;
    if (fr) for (const s of live.friendly) { const i = fr.indexOf(s); if (i >= 0) fr.splice(i, 1); }
    if (live.data && live.data.d && !live.data.d.done && ctx.derelicts.complete) ctx.derelicts.complete(live.data.d);
    live = null;
    R.instrument = null;
  }
  function build() {
    teardown();
    const st = R.step;
    if (!st) return;
    live = { actors: [], enemies: [], shoot: [], friendly: [], data: {} };
    if (!here(st) || !phaseOK(st) && st.type !== 'goto' && st.type !== 'talk' && st.type !== 'choice' && st.type !== 'dock' && st.type !== 'deliver' && st.type !== 'land') return;
    const h = H[st.type];
    if (h && h.build && env.world()) h.build(st);
    if (h && h.arrive) h.arrive(st);
  }
  R.rebuild = build;
  R.complete = function () {
    const st = R.step;
    if (!st) return;
    say(st.done);
    if (st.flag) env.setFlag(st.flag);
    rs.step++; rs.prog = 0; rs.n = 0;
    env.play('pickup');
    teardown();
    if (R.done) { env.onDone(task, rs); return; }
    env.onStep(task, rs);
    say(R.step.say);
    build();
    R.refresh();
  };
  R.start = function () { say(R.step && R.step.say); build(); };
  R.arrive = build;                         // called on location / phase changes
  R.leave = teardown;
  let refreshT = 0;
  R.update = function (dt) {
    const st = R.step;
    if (!st) return;
    if (!live) build();
    const h = H[st.type];
    if (live && h && h.update && here(st) && phaseOK(st)) h.update(st, dt);
    refreshT -= dt;
    if (refreshT <= 0) { refreshT = 0.25; R.refresh(); }
  };
  R.refresh = function () {
    const st = R.step;
    if (!st) { R.text = ''; R.hint = ''; return; }
    const h = H[st.type];
    let t = st.type === 'choice' ? 'Decide: ' + (st.title ? st.title.charAt(0) + st.title.slice(1).toLowerCase() : task.title) : st.text || task.title;
    if (h && h.text && live) t += ' ' + h.text(st);
    else if (st.count > 1 && (st.type === 'collect' || st.type === 'walk' || st.type === 'carry' || st.type === 'shoot')) t += ' ' + (rs.n | 0) + '/' + st.count;
    R.text = t; R.progress = rs.prog || 0;
    if (st.at && st.at !== env.loc()) R.hint = 'Open the MAP and warp to ' + (LOC[st.at] ? LOC[st.at].name : st.at);
    else if ((st.phase || 'space') === 'surface' && env.phase() === 'space' && st.type !== 'dock') R.hint = 'Fly into the atmosphere of ' + LOC[env.loc()].name;
    else if ((st.phase || 'space') === 'space' && env.phase() === 'surface' && !['deliver', 'land', 'talk', 'choice'].includes(st.type)) R.hint = 'Climb above 420 m to return to orbit';
    else R.hint = st.hint || '';
  };
  R.action = function () {
    const st = R.step; if (!st || !live || !here(st)) return null;
    const h = H[st.type];
    return h && h.action ? h.action(st) : null;
  };
  R.doAction = function (op) { const st = R.step, h = st && H[st.type]; if (h && h.doAction) h.doAction(st, op); };
  R.markers = function (S, project, W, H2) {
    const st = R.step; if (!st || !live || !here(st) || !phaseOK(st)) return;
    mi = 0;
    const h = H[st.type];
    if (h && h.markers) h.markers(st, (pos, label, color, prog) => put(S, project, W, H2, pos, label, color, prog));
  };
  R.foot = function () { const st = R.step, h = st && H[st.type]; return live && h && h.foot && here(st) ? h.foot(st) || null : null; };
  R.onDocked = function (at) { const st = R.step, h = st && H[st.type]; if (h && h.onDocked) h.onDocked(st, at); };
  R.onClue = function () { const st = R.step, h = st && H[st.type]; if (h && h.onClue) h.onClue(st); };
  R.onBoardShip = function () { const st = R.step, h = st && H[st.type]; if (h && h.onBoardShip) h.onBoardShip(st); };
  R.ownsDerelict = d => !!(d && d.or && d.or.runner === R);
  R._live = () => live;                     // tests
  return R;
}
