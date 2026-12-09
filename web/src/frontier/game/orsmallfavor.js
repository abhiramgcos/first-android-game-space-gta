// Open Reach: the "Small Favor" encounter and the Coolant Run job (docs/OPEN_REACH.md §1). Composed by game/openreach.js.
//   A courier job at Cinderhold Docks (two coolant drums for the Hask mine) → warping to Hask drops you out in the
//   Ashen Drift, where Juno Pike's tug is tied to a spinning ore drum → three ways to help → an optional shortcut
//   through the drum → deliver on Hask → in a later session, Juno brings you in when you limp home damaged.
// Owns: jobs, world flags, people (relationship points), the live encounter. Persists in inventory.state:
//   job { id, drums, early } | null,  flags { id: session it was set },  people { id: points },  sessions
//
//   createOpenReach(ctx, inv, ui) -> OR
//   ui: { travel(id, direct), location() -> id, parkedOnSurface() -> bool, repairFree() }
//   OR: jobsAt(stationId), accept(id), abandon(), routeVia(from, to), onArrive(id, world), onLeave(), update(dt),
//       action() -> { id: 'or', label, op } | null, doAction(a), hud(S, project, W, H), hint, dockAssist(hullFrac), afterAssist(), flag(id), rel(id)
import * as THREE from 'three/webgpu';
import { createSmallFavor } from '../entities/smallfavor.js';
import { LOC } from './galaxy.js';

export const JOBS = {
  coolant: {
    id: 'coolant', title: 'COOLANT RUN', station: 'cinderhold', to: 'hask', client: 'Hask Deep Mine',
    drums: 2, pay: 700, early: 200, length: 'SHORT',
    desc: 'Two drums of reactor coolant for the glacier mine on Hask. The route crosses the Ashen Drift. Land anywhere on Hask to deliver.'
  }
};
const TRUSTED = 2;
const HOLD_TIME = 6;

export function createSmallFavorPlay(ctx, inv, ui) {
  const st = () => {
    const s = inv.state;
    if (!s.flags || typeof s.flags !== 'object') s.flags = {};
    if (!s.people || typeof s.people !== 'object') s.people = {};
    if (s.job && !JOBS[s.job.id]) s.job = null;
    if (s.job === undefined) s.job = null;
    return s;
  };
  const say = (speaker, text) => ctx.events.emit('dialogue', { speaker, text });
  const notice = (text, color) => ctx.events.emit('notice', { text, color });
  const banner = (text, sub) => ctx.events.emit('banner', { text, sub });
  const play = (n, o) => { if (ctx.audio) ctx.audio.play(n, o); };
  const flag = id => st().flags[id] != null;
  const setFlag = id => { st().flags[id] = st().sessions | 0; inv.save(); };
  const rel = (who, n) => { const p = st().people; if (n) { p[who] = (p[who] | 0) + n; inv.saveSoon(); } return p[who] | 0; };

  let enc = null;     // live encounter in the Drift
  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _lp = new THREE.Vector3(), _n = new THREE.Vector3();
  const markers = [0, 1, 2, 3].map(() => ({ x: 0, y: 0, label: '', color: '#ffc857', dist: 0, progress: 0, salvaging: false, onScreen: true, story: true }));
  const scr = { x: 0, y: 0, behind: false };

  function spawnEncounter(world) {
    const sp = world.spawn;
    const fwd = _v.copy(sp.forward).normalize();
    const pos = sp.position.clone().addScaledVector(fwd, 560).add(_w.set(0, 25, 0));
    for (let i = 0; i < 14 && world.collideSphere && world.collideSphere(pos, 90, _n) > 0; i++) pos.y += 70;   // clear of the rocks
    const axis = new THREE.Vector3().crossVectors(fwd, _w.set(0, 1, 0));
    if (axis.lengthSq() < 1e-4) axis.set(1, 0, 0);
    const sf = createSmallFavor(ctx, { position: pos, axis, up: new THREE.Vector3(0, 1, 0) });
    ctx.scene.add(sf.group);
    enc = { sf, phase: 'stuck', holding: false, hold: 0, helped: false, offered: false, crossed: 0, prevX: null,
      fetch: false, said50: false, said85: false, resolved: false, bumpT: 0 };
    sf.onCouplingShot = () => resolve('shoot');
    if (!ctx.shootables) ctx.shootables = [];
    ctx.shootables.push(sf.coupling);
    say('ECHO', 'Distress call on the Guild band. Dropping us out of cruise. It\'s close.');
    say('JUNO', 'Small Favor to anyone listening. I\'m fine. My tow line isn\'t: it\'s wrapped round a spinning ore drum, and every turn winds it tighter.');
    say('ECHO', 'Options. Match the spin and take the load with our tractor. Shoot the release coupling, the bright thing on the drum. Or tag it for Guild dispatch and keep flying.');
    banner('DISTRESS CALL', 'SMALL FAVOR · THE ASHEN DRIFT');
  }

  function resolve(kind) {
    if (!enc || enc.resolved) return;
    const sf = enc.sf;
    enc.resolved = true; enc.holding = false; sf.setBeam(null);
    if (kind === 'tractor') {
      sf.release(); enc.phase = 'free'; enc.helped = true;
      rel('juno', 2); setFlag('sf_helped');
      play('locked');
      say('JUNO', 'Weight\'s off... unhooking... and she\'s free! Kestrel, I owe you one.');
      say('JUNO', 'Heading for Hask? That drum\'s hollow. When the slot in the middle bulkhead comes round, go straight through. Cuts the Drift in half.');
      say('ECHO', 'I would like it noted that I am against this.');
      enc.offered = true;
    } else if (kind === 'shoot') {
      sf.release(); enc.phase = 'free';
      rel('juno', 1); setFlag('sf_shot');
      play('explosionS', { pitch: 1.4 });
      say('JUNO', 'Clean shot! Line\'s free. Not many could have made that one, Kestrel. Thanks.');
    } else if (kind === 'tag') {
      sf.frozen = true; enc.phase = 'tagged';
      rel('lamplighter', 1); setFlag('sf_tagged');
      say('LAMP', 'Coordinates logged, Kestrel. Recovery is on its way to the Small Favor.');
      say('JUNO', 'On its way. Lovely. I\'ll put the kettle on.');
    } else if (kind === 'cut') {
      sf.cut = true; enc.phase = 'free';
      setFlag('sf_cut');
      play('explosionS', { pitch: 0.8 });
      say('JUNO', 'Had to cut it myself. Lost the winch with it. Next time, Kestrel.');
    }
    setFlag('sf_resolved');
    notice('Resume your route to Hask when ready (USE)', '#5fe3ff');
  }

  function bump(player, lp, sign) {
    const sf = enc.sf;
    // push back out of the bulkhead the way you came, and bounce
    lp.x = sign * 4.5;
    sf.toWorld(lp, player.position);
    if (player.velocity) player.velocity.multiplyScalar(-0.35);
    if (player.throttle != null) player.throttle = Math.min(player.throttle, 0.1);
    if (ctx.fx && ctx.fx.shake) ctx.fx.shake(0.7);
    play('hit', { pitch: 0.5, volume: 1.4 });
    enc.crossed = 0; enc.bumpT = 1.2;
    const j = st().job;
    if (j && j.drums >= 2 && !sf.loose.active) {
      j.drums = 1; inv.save();
      setFlag('sf_bumped');
      // it tumbles out of the drum's open end, away from you
      sf.endPoint(-sign, _v);
      sf.toWorld(_w.set(-sign * 30, 8, 6), _n); _w.subVectors(_n, sf.group.position).normalize().multiplyScalar(11);
      sf.spawnLoose(_v, _w);
      enc.looseT = 2;
      say('JUNO', 'Ooh. That\'s a drum loose out of your hold, Kestrel. Chase it, or I can fetch it for you.');
    } else say('ECHO', 'That was the bulkhead. Wait for the slot.');
  }

  const R = {
    JOBS,
    hint: '',
    flag, rel,
    get job() { return st().job; },
    get encounter() { return enc; },
    jobsAt(stationId) {
      const out = [];
      for (const id in JOBS) {
        const J = JOBS[id];
        if (J.station !== stationId) continue;
        const j = st().job;
        out.push({ job: J, status: j && j.id === id ? 'active' : flag(id + '_done') ? 'done' : j ? 'busy' : 'offer' });
      }
      return out;
    },
    accept(id) {
      const J = JOBS[id];
      if (!J || st().job || flag(id + '_done')) return false;
      st().job = { id, drums: J.drums, early: false };
      inv.save();
      say('LAMP', 'Lamplighter, Guild dispatch. Two drums of coolant for the Hask Deep Mine. ' + J.pay + ' credits on delivery, more if it\'s early. Fly safe, Kestrel.');
      say('ECHO', 'Hask is across the Ashen Drift. Open the MAP and warp there.');
      notice('Job accepted: ' + J.title, '#ffc857');
      return true;
    },
    abandon() { st().job = null; inv.save(); notice('Job abandoned', '#ff9a3c'); },
    // a warp inside Cinder Verge to Hask, carrying the coolant, drops out in the Drift the first time
    routeVia(from, to) {
      const j = st().job;
      if (!j || j.id !== 'coolant' || flag('sf_resolved') || to !== 'hask' || from === 'ashen_drift') return null;
      if (!LOC[from] || LOC[from].sys !== 'cinder') return null;
      return 'ashen_drift';
    },
    onArrive(id, world) {
      R.onLeave();
      const j = st().job;
      if (id === 'ashen_drift' && j && j.id === 'coolant' && !flag('sf_resolved')) spawnEncounter(world);
      else if (id === 'hask' && j && j.id === 'coolant') {
        say('ECHO', 'Hask. Drop into the atmosphere, land anywhere near the mine, and hand over the coolant.');
        if (j.early) banner('EARLY ARRIVAL', 'The shortcut paid off');
      }
    },
    onLeave() {
      if (!enc) return;
      const sh = ctx.shootables, i = sh ? sh.indexOf(enc.sf.coupling) : -1;
      if (i >= 0) sh.splice(i, 1);
      enc.sf.dispose(); enc = null; R.hint = '';
    },
    update(dt) {
      const p = ctx.player;
      const j = st().job;
      if (!enc) {
        R.hint = j && j.id === 'coolant' ? (ui.location() === 'hask' ? 'JOB: land on Hask and deliver the coolant (USE)' : 'JOB: coolant for Hask · ' + j.drums + ' drum' + (j.drums === 1 ? '' : 's')) : '';
        return;
      }
      const sf = enc.sf;
      sf.update(dt);
      if (enc.bumpT > 0) enc.bumpT -= dt;
      const dist = p.position.distanceTo(sf.group.position);
      if (enc.phase === 'stuck') {
        if (sf.tension > 0.5 && !enc.said50) { enc.said50 = true; say('JUNO', 'Line\'s at half. Not panicking. Just mentioning it.'); }
        if (sf.tension > 0.85 && !enc.said85) { enc.said85 = true; say('JUNO', 'Right, I\'m getting the cutters out.'); }
        if (sf.tension >= 1) { resolve('cut'); return; }
        if (ctx.settings && ctx.settings.relaxed) sf.tension = Math.max(0, sf.tension - dt / 300);   // relaxed timers: the line winds at half speed
        if (enc.holding) {
          const ok = dist < sf.drum.radius + 130 && (p.speed || 0) < 40;
          const K = ctx.gear && ctx.gear.K;
          const k = 1 + (K && K.magnet ? K.magnet / 25 : 0);
          enc.hold = ok ? enc.hold + dt * k : Math.max(0, enc.hold - dt * 0.6);
          sf.setBeam(p.position);
          if (dist > 420) { enc.holding = false; sf.setBeam(null); say('JUNO', 'Lost you. Come back and hold steady.'); }
          if (enc.hold >= HOLD_TIME) resolve('tractor');
        }
      }
      // the drum's shell is solid; the bulkhead has one slot
      sf.localOf(p.position, _lp);
      const half = sf.drum.half, Rd = sf.drum.radius;
      const r = Math.hypot(_lp.y, _lp.z);
      if (Math.abs(_lp.x) < half + 1 && Math.abs(r - Rd) < 4.6 && r > 1e-3) {
        const target = r < Rd ? Rd - 4.6 : Rd + 4.6;
        _lp.y *= target / r; _lp.z *= target / r;
        sf.toWorld(_lp, p.position);
        if (p.velocity) p.velocity.multiplyScalar(0.6);
      }
      const inside = r < Rd - 2 && Math.abs(_lp.x) < half;
      if (inside && enc.prevX != null && Math.sign(_lp.x) !== Math.sign(enc.prevX) && enc.bumpT <= 0) {
        if (sf.angleBlocked(_lp)) bump(p, _lp, Math.sign(enc.prevX));
        else { enc.crossed = Math.sign(_lp.x); play('lock', { pitch: 1.6 }); }
      }
      enc.prevX = inside ? _lp.x : null;
      // shortcut: through the slot and out of the far end
      if (enc.helped && enc.crossed && Math.sign(_lp.x) === enc.crossed && Math.abs(_lp.x) > half + 3 && r < Rd + 8) {
        enc.crossed = 0;
        if (j) j.early = true;
        setFlag('sf_shortcut'); rel('juno', 1);
        say('JUNO', 'Ha! Clean through. You\'ll beat the schedule, Kestrel.');
        notice('SHORTCUT · arriving early', '#6dff9a');
        ui.travel('hask', true);
        return;
      }
      // the loose drum: chase it, or Juno fetches it
      if (sf.loose.active) {
        if (enc.looseT > 0) enc.looseT -= dt;
        if (enc.looseT <= 0 && p.position.distanceTo(sf.loose.position) < 10) {
          sf.takeLoose(); if (j) { j.drums = Math.min(2, j.drums + 1); inv.save(); }
          play('pickup'); notice('Coolant drum recovered', '#5fe3ff');
          say('JUNO', 'Nice catch.');
        } else if (enc.fetch) {
          sf.tugGoTo(sf.loose.position, 26);
          if (sf.tug.position.distanceTo(sf.loose.position) < 9) {
            sf.takeLoose(); enc.fetch = false; sf.tugGoTo(null);
            if (j) { j.drums = Math.min(2, j.drums + 1); inv.save(); }
            setFlag('sf_juno_caught');
            say('JUNO', 'Got it. I\'ll drop it at the Hask mine myself on my way. Go on.');
          }
        } else if (sf.loose.position.distanceTo(sf.group.position) > 1600) {
          sf.takeLoose(); notice('The coolant drum drifted out of reach', '#ff9a3c');
        }
      }
      R.hint = enc.phase === 'stuck'
        ? (enc.holding ? 'Hold steady near the drum: ' + Math.round(enc.hold / HOLD_TIME * 100) + '%' : 'Help Juno: hold the drum (USE up close), shoot the coupling, or tag it (USE)')
        : enc.helped && !flag('sf_shortcut') ? 'Shortcut: fly through the drum when the bulkhead slot lines up' : 'Resume your route to Hask (USE)';
    },
    action() {
      const p = ctx.player, j = st().job;
      if (ctx.phase === 'surface' && ui.location() === 'hask' && j && j.id === 'coolant' && j.drums > 0 && ui.parkedOnSurface()) {
        return { id: 'or', label: 'DELIVER COOLANT', op: 'deliver' };
      }
      if (!enc || ctx.phase !== 'space') return null;
      const sf = enc.sf, dist = p.position.distanceTo(sf.group.position);
      if (enc.phase === 'stuck') {
        if (enc.holding) return { id: 'or', label: 'LET GO', op: 'letgo' };
        if (dist < sf.drum.radius + 130 && (p.speed || 0) < 45) return { id: 'or', label: 'HOLD THE DRUM', op: 'hold' };
        if (dist < 1200) return { id: 'or', label: 'TAG FOR GUILD', op: 'tag' };
        return null;
      }
      if (sf.loose.active && !enc.fetch && enc.phase === 'free' && !sf.cut) return { id: 'or', label: 'ASK JUNO', op: 'fetch' };
      return { id: 'or', label: 'GO ON TO HASK', op: 'resume' };
    },
    doAction(a) {
      if (!a) return;
      const j = st().job;
      switch (a.op) {
        case 'hold':
          if (!enc) return;
          enc.holding = true; play('lock');
          say('JUNO', 'That\'s it. Match her spin and hold steady.');
          break;
        case 'letgo': if (enc) { enc.holding = false; enc.sf.setBeam(null); } break;
        case 'tag': resolve('tag'); break;
        case 'fetch': if (enc) { enc.fetch = true; say('JUNO', 'On it.'); } break;
        case 'resume':
          if (enc && enc.sf.loose.active) notice('You left a coolant drum behind', '#ff9a3c');
          ui.travel('hask', true);
          break;
        case 'deliver': {
          if (!j) return;
          const J = JOBS[j.id];
          const pay = Math.round(J.pay * j.drums / J.drums) + (j.early ? J.early : 0);
          inv.state.credits += pay;
          setFlag(j.id + '_done');
          say('HASK', j.drums < J.drums ? 'One drum short, but we\'ll manage. Thanks, Kestrel.' : j.early ? 'Early! You\'re the first courier to beat the Drift all year.' : 'Both drums, intact. The reactor thanks you. So do we.');
          if (flag('sf_juno_caught')) say('HASK', 'And a tug pilot dropped off your other drum, with your call sign chalked on it. Friends in odd places.');
          banner('DELIVERED', '+' + pay + ' credits' + (j.early ? ' · early bonus' : ''));
          play('upgrade');
          st().job = null; inv.save();
          break;
        }
      }
    },
    // HUD markers for the encounter (pushed into S.markers)
    hud(S, project, W, H) {
      if (!enc || !S.markers || ctx.phase !== 'space') return;
      const p = ctx.player, sf = enc.sf;
      let m = 0;
      const put = (pos, label, color, progress) => {
        const o = markers[m++];
        project(pos, scr);
        o.x = Math.max(24, Math.min(W - 24, scr.x)); o.y = Math.max(70, Math.min(H - 90, scr.y));
        o.onScreen = !scr.behind; o.dist = p.position.distanceTo(pos); o.label = label; o.color = color; o.progress = progress || 0;
        S.markers.push(o);
      };
      if (enc.phase === 'stuck') {
        put(sf.tug.position, 'SMALL FAVOR · LINE ' + Math.round(sf.tension * 100) + '%', '#ffc857', enc.holding ? enc.hold / HOLD_TIME : sf.tension);
        if (p.position.distanceTo(sf.coupling.position) < 1100) put(sf.coupling.position, 'COUPLING', '#ff4fd8', 0);
      } else put(sf.tug.position, 'SMALL FAVOR', '#ffc857', 0);
      if (enc.helped && !flag('sf_shortcut')) {
        // the end of the drum nearest you
        sf.localOf(p.position, _lp);
        sf.endPoint(_lp.x >= 0 ? 1 : -1, _v);
        const wait = sf.slotWait(_lp.set(0, _lp.y, _lp.z));
        put(_v, wait <= 0 ? 'SHORTCUT · SLOT OPEN' : 'SHORTCUT · SLOT ' + Math.ceil(wait) + 's', '#6dff9a', 0);
      }
      if (sf.loose.active) put(sf.loose.position, 'COOLANT DRUM', '#5fe3ff', 0);
    },
    // later sessions: Juno talks you in when you come home hurt
    dockAssist(hullFrac) {
      const s = st();
      if (!flag('sf_helped') || flag('juno_assist') || rel('juno') < TRUSTED || hullFrac >= 0.5) return false;
      if ((s.sessions | 0) <= (s.flags.sf_helped | 0)) return false;          // not in the same session you helped her
      setFlag('juno_assist');
      say('JUNO', 'Small Favor to Kestrel. Leave the throttle alone. I\'ve got you.');
      return true;
    },
    afterAssist() {
      ui.repairFree();
      say('JUNO', 'There. Hull\'s patched, first one\'s on me. Now we\'re even. Mostly.');
    }
  };
  return R;
}
