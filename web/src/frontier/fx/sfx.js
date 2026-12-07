// Frontier audio: synthesized one-shots, a layered engine hum and looping ambience beds — WebAudio only, no files.
// Built on shared createAudio() for the AudioContext and the mute state (localStorage 'od_muted', shared with the
// other modes). Own routing on that context:
//   voices ─┐
//   engine ─┼─► compressor ─► limiter ─► master (mute) ─► destination
//   ambience┘
// Voice management: per-sound minimum gap + per-sound concurrency, and a global cap on concurrent one-shots
// (low-priority sounds are dropped first). Everything is a no-op without WebAudio or before init().
import { createAudio } from '../../shared.js';

const MASTER = 0.9;
const VOICE_SLOTS = 40, VOICE_CAP = 22;          // priority 0 drops at 22 live voices, 1 at 26, 2 at 30
const clampN = (x, a, b) => (x < a ? a : x > b ? b : x);

export function createSfx(ctx) {
  const base = createAudio();
  let ac = null, ready = false;
  let master = null, sfxBus = null, engBus = null, ambBus = null;
  let white = null, brown = null;
  const voiceEnd = new Float64Array(VOICE_SLOTS);

  // ---------- small node helpers (t = AudioContext time) ----------
  function gainNode(v, dest) { const g = ac.createGain(); g.gain.value = v; if (dest) g.connect(dest); return g; }
  function filter(type, f, q, dest) {
    const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q || 0.7;
    if (dest) b.connect(dest);
    return b;
  }
  // oscillator with an (optional) exponential pitch glide f0 → f1 over `glide` seconds
  function osc(type, f0, f1, t, dur, dest, glide) {
    const o = ac.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + (glide || dur));
    o.connect(dest); o.start(t); o.stop(t + dur + 0.03);
    return o;
  }
  function noiseSrc(buf, t, dur, dest, rate) {
    const s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
    if (rate && rate !== 1) s.playbackRate.value = rate;
    s.connect(dest); s.start(t, Math.random() * (buf.duration - 0.05)); s.stop(t + dur + 0.03);
    return s;
  }
  // percussive envelope: ~0 → peak in `a` s, exponential decay to silence at t + d
  function perc(g, t, a, peak, d) {
    const p = g.gain;
    p.setValueAtTime(0.0001, t);
    p.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
    p.exponentialRampToValueAtTime(0.0001, t + d);
    return g;
  }
  function envGain(t, a, peak, d, dest) { return perc(gainNode(0.0001, dest), t, a, peak, d); }

  // ---------- sounds: fn(t, pitch, out, duration?) → length in seconds ----------
  function sLaser(t, p, out) {
    const g = envGain(t, 0.003, 0.16, 0.13, filter('lowpass', 5200, 0.8, out));
    osc('square', 1650 * p, 260 * p, t, 0.13, g, 0.11);
    osc('sine', 900 * p, 170 * p, t, 0.12, envGain(t, 0.003, 0.13, 0.12, out), 0.1);
    noiseSrc(white, t, 0.03, envGain(t, 0.001, 0.07, 0.03, filter('highpass', 3200, 0.7, out)));
    return 0.14;
  }
  function sEnemyLaser(t, p, out) {
    const lp = filter('lowpass', 2600 * p, 4, out);
    lp.frequency.setValueAtTime(2600 * p, t); lp.frequency.exponentialRampToValueAtTime(500 * p, t + 0.18);
    const g = envGain(t, 0.004, 0.16, 0.19, lp);
    osc('sawtooth', 620 * p, 125 * p, t, 0.19, g, 0.17);
    osc('sawtooth', 640 * p, 131 * p, t, 0.19, g, 0.17);
    return 0.2;
  }
  function sMissile(t, p, out) {
    const bp = filter('bandpass', 300 * p, 1.2, out);
    bp.frequency.setValueAtTime(300 * p, t); bp.frequency.exponentialRampToValueAtTime(2600 * p, t + 0.22);
    bp.frequency.exponentialRampToValueAtTime(800 * p, t + 0.7);
    noiseSrc(white, t, 0.72, envGain(t, 0.04, 0.42, 0.72, bp));
    osc('sawtooth', 95 * p, 50 * p, t, 0.55, envGain(t, 0.01, 0.12, 0.55, filter('lowpass', 320, 0.8, out)));
    return 0.75;
  }
  function sLock(t, p, out) {
    osc('square', 1900 * p, 1900 * p, t, 0.035, envGain(t, 0.002, 0.07, 0.035, filter('highpass', 800, 0.7, out)));
    return 0.04;
  }
  function sLocked(t, p, out) {
    osc('square', 880 * p, 880 * p, t, 0.09, envGain(t, 0.003, 0.1, 0.09, filter('lowpass', 3500, 0.7, out)));
    osc('square', 1320 * p, 1320 * p, t + 0.11, 0.12, envGain(t + 0.11, 0.003, 0.1, 0.12, filter('lowpass', 3800, 0.7, out)));
    return 0.25;
  }
  function sExplosionS(t, p, out) {
    const lp = filter('lowpass', 3200 * p, 0.7, out);
    lp.frequency.setValueAtTime(3200 * p, t); lp.frequency.exponentialRampToValueAtTime(260 * p, t + 0.55);
    noiseSrc(white, t, 0.7, envGain(t, 0.004, 0.5, 0.7, lp));
    osc('sine', 140 * p, 42 * p, t, 0.32, envGain(t, 0.004, 0.5, 0.32, out), 0.25);
    noiseSrc(white, t, 0.16, envGain(t, 0.002, 0.12, 0.16, filter('highpass', 2000, 0.7, out)));
    return 0.72;
  }
  function sExplosionL(t, p, out) {
    osc('sine', 85 * p, 26 * p, t, 1.25, envGain(t, 0.006, 0.75, 1.25, out), 0.9);
    const lp = filter('lowpass', 1400 * p, 0.8, out);
    lp.frequency.setValueAtTime(1400 * p, t); lp.frequency.exponentialRampToValueAtTime(85 * p, t + 1.7);
    noiseSrc(brown, t, 2.6, envGain(t, 0.008, 0.8, 2.6, lp));
    noiseSrc(white, t, 0.28, envGain(t, 0.002, 0.26, 0.28, filter('highpass', 1500, 0.7, out)));
    const lp2 = filter('lowpass', 2200 * p, 0.7, out);
    lp2.frequency.setValueAtTime(2200 * p, t); lp2.frequency.exponentialRampToValueAtTime(180 * p, t + 0.9);
    noiseSrc(white, t, 0.9, envGain(t, 0.005, 0.3, 0.9, lp2));
    return 2.65;
  }
  function sHit(t, p, out) {
    osc('square', 240 * p, 90 * p, t, 0.11, envGain(t, 0.002, 0.16, 0.11, filter('lowpass', 2400, 0.7, out)), 0.1);
    noiseSrc(white, t, 0.07, envGain(t, 0.001, 0.24, 0.07, filter('bandpass', 2500 * p, 2, out)));
    osc('triangle', 1250 * p, 760 * p, t, 0.13, envGain(t, 0.002, 0.06, 0.13, out));
    return 0.14;
  }
  function sShieldHit(t, p, out) {
    const g = envGain(t, 0.004, 0.09, 0.42, out);
    osc('sine', 1046 * p, 1046 * p, t, 0.42, g);
    osc('sine', 1571 * p, 1571 * p, t, 0.42, g);
    osc('sine', 2353 * p, 2353 * p, t, 0.38, envGain(t, 0.004, 0.06, 0.38, out));
    osc('sine', 720 * p, 340 * p, t, 0.3, envGain(t, 0.003, 0.09, 0.3, out));
    noiseSrc(white, t, 0.22, envGain(t, 0.003, 0.09, 0.22, filter('bandpass', 6200, 3, out)));
    return 0.45;
  }
  function sPickup(t, p, out) {
    const notes = [784, 1175, 1568];
    for (let i = 0; i < 3; i++) { const s = t + i * 0.06; osc('triangle', notes[i] * p, notes[i] * p, s, 0.13, envGain(s, 0.004, 0.14, 0.13, out)); }
    return 0.27;
  }
  function sUpgrade(t, p, out) {
    const notes = [523.3, 659.3, 784, 1046.5, 1318.5];
    for (let i = 0; i < 5; i++) {
      const s = t + i * 0.07, d = i === 4 ? 0.6 : 0.32;
      osc('triangle', notes[i] * p, notes[i] * p, s, d, envGain(s, 0.005, 0.12, d, out));
      osc('sine', notes[i] * 2 * p, notes[i] * 2 * p, s, d * 0.8, envGain(s, 0.005, 0.04, d * 0.8, out));
    }
    return 0.95;
  }
  function sJumpPad(t, p, out) {
    const lp = filter('lowpass', 400, 2, out);
    lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(4200, t + 0.45);
    osc('sawtooth', 120 * p, 980 * p, t, 0.6, envGain(t, 0.01, 0.18, 0.6, lp), 0.45);
    const bp = filter('bandpass', 500, 1.4, out);
    bp.frequency.setValueAtTime(500 * p, t); bp.frequency.exponentialRampToValueAtTime(3200 * p, t + 0.45);
    noiseSrc(white, t, 0.6, envGain(t, 0.02, 0.17, 0.6, bp));
    return 0.62;
  }
  function sJump(t, p, out) {
    osc('sine', 220 * p, 520 * p, t, 0.22, envGain(t, 0.005, 0.17, 0.22, out), 0.15);
    noiseSrc(white, t, 0.16, envGain(t, 0.004, 0.2, 0.16, filter('lowpass', 1200 * p, 0.7, out)));
    return 0.24;
  }
  function sWarp(t, p, out, dur) {
    const D = dur > 0.6 ? dur : 2.4, R = D * 0.8;
    // riser: detuned saws through an opening resonant low-pass
    const lp = filter('lowpass', 300, 6, out);
    lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(6000, t + R);
    const g = gainNode(0.0001, lp);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + R); g.gain.exponentialRampToValueAtTime(0.0001, t + D);
    osc('sawtooth', 70 * p, 1100 * p, t, D, g, R);
    osc('sawtooth', 70.7 * p, 1112 * p, t, D, g, R);
    // noise riser
    const bp = filter('bandpass', 400, 2, out);
    bp.frequency.setValueAtTime(400 * p, t); bp.frequency.exponentialRampToValueAtTime(5000 * p, t + R);
    const gn = gainNode(0.0001, bp);
    gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(0.24, t + R); gn.gain.exponentialRampToValueAtTime(0.0001, t + D);
    noiseSrc(white, t, D, gn);
    // the jump: big whoosh + sub drop
    const w = t + R * 0.98;
    const lp2 = filter('lowpass', 8000, 0.7, out);
    lp2.frequency.setValueAtTime(8000, w); lp2.frequency.exponentialRampToValueAtTime(200, w + 0.9);
    noiseSrc(white, w, 0.95, envGain(w, 0.02, 0.5, 0.95, lp2));
    osc('sine', 120 * p, 30 * p, w, 0.85, envGain(w, 0.01, 0.6, 0.85, out), 0.8);
    return R + 1.0;
  }
  function sReentry(t, p, out, dur) {
    const D = dur > 0.4 ? dur : 1.9, M = D * 0.5;
    const trem = gainNode(1, out);                                  // rumbling tremolo
    const lfo = ac.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 9;
    const depth = gainNode(0.28, trem.gain); lfo.connect(depth); lfo.start(t); lfo.stop(t + D + 0.05);
    const lp = filter('lowpass', 250 * p, 1, trem);
    lp.frequency.setValueAtTime(250 * p, t); lp.frequency.exponentialRampToValueAtTime(1600 * p, t + M); lp.frequency.exponentialRampToValueAtTime(300 * p, t + D);
    const g = gainNode(0.0001, lp);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.6, t + M); g.gain.exponentialRampToValueAtTime(0.0001, t + D);
    noiseSrc(brown, t, D, g);
    const bp = filter('bandpass', 900 * p, 0.7, trem);
    const gw = gainNode(0.0001, bp);
    gw.gain.setValueAtTime(0.0001, t); gw.gain.exponentialRampToValueAtTime(0.16, t + M); gw.gain.exponentialRampToValueAtTime(0.0001, t + D);
    noiseSrc(white, t, D, gw);
    const gs = gainNode(0.0001, out);
    gs.gain.setValueAtTime(0.0001, t); gs.gain.exponentialRampToValueAtTime(0.12, t + M); gs.gain.exponentialRampToValueAtTime(0.0001, t + D);
    osc('sine', 50 * p, 50 * p, t, D, gs);
    return D + 0.05;
  }
  function sAlarm(t, p, out) {
    const lp = filter('lowpass', 3000, 0.7, out);
    osc('square', 880 * p, 880 * p, t, 0.12, envGain(t, 0.005, 0.11, 0.12, lp));
    osc('square', 660 * p, 660 * p, t + 0.18, 0.14, envGain(t + 0.18, 0.005, 0.11, 0.14, lp));
    return 0.35;
  }
  function sClick(t, p, out) {
    osc('triangle', 1400 * p, 700 * p, t, 0.03, envGain(t, 0.001, 0.13, 0.03, out));
    return 0.035;
  }

  // gap = min seconds between plays, max = concurrent voices of this sound, pri = 0 low … 2 high
  const DEFS = {
    laser: { fn: sLaser, gap: 0.045, max: 6, pri: 0 },
    enemyLaser: { fn: sEnemyLaser, gap: 0.08, max: 5, pri: 0 },
    missile: { fn: sMissile, gap: 0.12, max: 3, pri: 1 },
    lock: { fn: sLock, gap: 0.09, max: 2, pri: 0 },
    locked: { fn: sLocked, gap: 0.3, max: 1, pri: 1 },
    explosionS: { fn: sExplosionS, gap: 0.06, max: 5, pri: 1 },
    explosionL: { fn: sExplosionL, gap: 0.15, max: 3, pri: 2 },
    hit: { fn: sHit, gap: 0.05, max: 4, pri: 0 },
    shieldHit: { fn: sShieldHit, gap: 0.08, max: 2, pri: 1 },
    pickup: { fn: sPickup, gap: 0.06, max: 3, pri: 1 },
    upgrade: { fn: sUpgrade, gap: 0.3, max: 1, pri: 2 },
    jumpPad: { fn: sJumpPad, gap: 0.3, max: 1, pri: 2 },
    jump: { fn: sJump, gap: 0.15, max: 2, pri: 1 },
    warp: { fn: sWarp, gap: 1.0, max: 1, pri: 2 },
    reentry: { fn: sReentry, gap: 1.0, max: 1, pri: 2 },
    alarm: { fn: sAlarm, gap: 0.6, max: 1, pri: 2 },
    click: { fn: sClick, gap: 0.03, max: 2, pri: 2 }
  };
  for (const k in DEFS) { DEFS[k].last = -1e9; DEFS[k].ends = new Float64Array(DEFS[k].max); }

  function liveVoices(now) { let n = 0; for (let i = 0; i < VOICE_SLOTS; i++) if (voiceEnd[i] > now) n++; return n; }
  function claimSlot(arr, end) { let j = 0; for (let i = 1; i < arr.length; i++) if (arr[i] < arr[j]) j = i; arr[j] = end; }

  function play(name, opts) {
    const d = DEFS[name];
    if (!d || !ready || base.muted || ac.state !== 'running') return false;
    const now = ac.currentTime;
    if (now - d.last < d.gap) return false;
    let act = 0;
    for (let i = 0; i < d.ends.length; i++) if (d.ends[i] > now) act++;
    if (act >= d.max) return false;
    if (liveVoices(now) >= VOICE_CAP + d.pri * 4) return false;
    let vol = 1, pitch = 1, pan = 0, dur = 0;
    if (opts) {
      if (typeof opts.volume === 'number') vol = clampN(opts.volume, 0, 2);
      if (opts.pitch > 0) pitch = clampN(opts.pitch, 0.25, 4);
      if (typeof opts.pan === 'number' && opts.pan === opts.pan) pan = clampN(opts.pan, -1, 1);
      if (opts.duration > 0) dur = Math.min(opts.duration, 8);
    }
    if (vol < 0.01) return false;
    d.last = now;
    try {
      let out = gainNode(vol, sfxBus);
      if (pan !== 0 && ac.createStereoPanner) {
        const sp = ac.createStereoPanner(); sp.pan.value = pan; sp.connect(out); out = sp;
      }
      const len = d.fn(now + 0.005, pitch, out, dur);
      claimSlot(d.ends, now + len);
      claimSlot(voiceEnd, now + len);
      return true;
    } catch (e) {
      return false;
    }
  }

  // ---------- engine: layered hum (saws through a throttle-tracking low-pass + sub + thrust hiss) + boost layer ----------
  let eng = null;
  const engWant = { on: false, th: 0, boost: false, set: false };
  let engLast = { on: false, th: -1, boost: false, t: -1 };
  function buildEngine() {
    const t = ac.currentTime;
    const out = gainNode(0, engBus);
    const lp = filter('lowpass', 300, 2.5, out);
    const o1 = ac.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 45;
    const o2 = ac.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = 45.6;
    o1.connect(lp); o2.connect(lp);
    const sub = ac.createOscillator(); sub.type = 'sine'; sub.frequency.value = 22.5;
    sub.connect(gainNode(0.7, out));
    const lfo = ac.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 6.3;
    const wob = gainNode(1.2, null); lfo.connect(wob); wob.connect(o1.frequency); wob.connect(o2.frequency);
    const hissG = gainNode(0, out);
    const hissF = filter('bandpass', 900, 0.9, hissG);
    const hiss = ac.createBufferSource(); hiss.buffer = white; hiss.loop = true; hiss.connect(hissF);
    const bG = gainNode(0, out);
    const bF = filter('bandpass', 1800, 1.5, bG);
    const bo = ac.createOscillator(); bo.type = 'square'; bo.frequency.value = 180; bo.connect(bF);
    const rG = gainNode(0, out);
    const rF = filter('highpass', 400, 0.7, filter('lowpass', 3000, 0.7, rG));
    const roar = ac.createBufferSource(); roar.buffer = white; roar.loop = true; roar.playbackRate.value = 0.8; roar.connect(rF);
    for (const s of [o1, o2, sub, lfo, bo]) s.start(t);
    hiss.start(t, 0.3); roar.start(t, 1.1);
    eng = { out, lp, o1, o2, sub, hissG, hissF, bG, bo, rG };
  }
  function engine(on, throttle01, boost) {
    const th = clampN(+throttle01 || 0, 0, 1), b = !!boost;
    engWant.on = !!on; engWant.th = th; engWant.boost = b; engWant.set = true;
    if (!ready) return;
    if (!eng) buildEngine();
    const t = ac.currentTime;
    // called every simulation step: only touch the audio params when something meaningful changed
    if (engLast.on === engWant.on && engLast.boost === b && Math.abs(engLast.th - th) < 0.03 && t - engLast.t < 0.5) return;
    engLast.on = engWant.on; engLast.boost = b; engLast.th = th; engLast.t = t;
    const tc = 0.12;
    if (!on) {
      eng.out.gain.setTargetAtTime(0, t, 0.15);
      eng.bG.gain.setTargetAtTime(0, t, 0.1); eng.rG.gain.setTargetAtTime(0, t, 0.1);
      return;
    }
    const f = 42 + 50 * th + (b ? 16 : 0);
    eng.o1.frequency.setTargetAtTime(f, t, tc);
    eng.o2.frequency.setTargetAtTime(f * 1.007 + 0.6, t, tc);
    eng.sub.frequency.setTargetAtTime(f * 0.5, t, tc);
    eng.lp.frequency.setTargetAtTime(220 + 900 * th + (b ? 1400 : 0), t, tc);
    eng.out.gain.setTargetAtTime(0.085 + 0.05 * th + (b ? 0.02 : 0), t, 0.2);
    eng.hissG.gain.setTargetAtTime(0.012 + 0.035 * th + (b ? 0.02 : 0), t, tc);
    eng.hissF.frequency.setTargetAtTime(700 + 1600 * th, t, tc);
    eng.bo.frequency.setTargetAtTime(f * 4, t, tc);
    eng.bG.gain.setTargetAtTime(b ? 0.03 : 0, t, 0.08);
    eng.rG.gain.setTargetAtTime(b ? 0.05 : 0, t, 0.08);
  }

  // ---------- ambience beds ----------
  const AMB_IDS = { desert: 1, ice: 1, lava: 1, jungle: 1, ocean: 1, crystal: 1 };
  let amb = null, ambWant = null, ambSet = false;
  function makeAmbience(id) {
    const t = ac.currentTime;
    const a = { id, out: gainNode(0, ambBus), srcs: [] };
    const O = a.out;
    const keep = s => { a.srcs.push(s); return s; };
    const loop = (buf, rate, dest) => {
      const s = ac.createBufferSource(); s.buffer = buf; s.loop = true;
      if (rate) s.playbackRate.value = rate;
      s.connect(dest); s.start(t, Math.random() * (buf.duration - 0.1));
      return keep(s);
    };
    const lfo = (freq, depth, param, type) => {
      const o = ac.createOscillator(); o.type = type || 'sine'; o.frequency.value = freq;
      const g = gainNode(depth, null); o.connect(g); g.connect(param); o.start(t);
      return keep(o);
    };
    const tone = (freq, level, dest) => {
      const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
      const g = gainNode(level, dest); o.connect(g); o.start(t); keep(o);
      return g;
    };
    let level = 0.5;
    switch (id) {
      case 'desert': {                                              // gusting wind
        const g = gainNode(0.5, O); lfo(0.09, 0.3, g.gain);
        const bp = filter('bandpass', 520, 0.8, g); lfo(0.13, 260, bp.frequency);
        loop(white, 0.7, filter('lowpass', 1400, 0.7, bp));
        loop(brown, 1, filter('lowpass', 250, 0.7, gainNode(0.25, O)));
        level = 0.55; break;
      }
      case 'ice': {                                                 // howling resonant wind
        const b1 = filter('bandpass', 680, 10, gainNode(1.3, O)); lfo(0.21, 300, b1.frequency);
        const b2 = filter('bandpass', 1150, 14, gainNode(1.0, O)); lfo(0.16, 380, b2.frequency);
        loop(white, 1, b1); loop(white, 0.9, b2);
        loop(white, 0.6, filter('lowpass', 380, 0.7, gainNode(0.3, O)));
        level = 0.5; break;
      }
      case 'lava': {                                                // deep rumble + bubbling
        const g = gainNode(0.9, O); lfo(0.33, 0.35, g.gain);
        loop(brown, 1, filter('lowpass', 120, 0.9, g));
        tone(38, 0.06, O);
        const gb = gainNode(0.03, O); lfo(6.5, 0.03, gb.gain, 'square');
        loop(white, 1, filter('bandpass', 1800, 1.5, gb));
        level = 0.6; break;
      }
      case 'jungle': {                                              // insect chirr + low drone
        const s1 = gainNode(0.6, O); lfo(0.27, 0.4, s1.gain);
        const a1 = gainNode(0.12, s1); lfo(24, 0.12, a1.gain, 'square');
        loop(white, 1, filter('bandpass', 4700, 7, a1));
        const s2 = gainNode(0.5, O); lfo(0.19, 0.35, s2.gain);
        const a2 = gainNode(0.1, s2); lfo(31, 0.1, a2.gain, 'square');
        loop(white, 0.95, filter('bandpass', 3300, 9, a2));
        tone(110, 0.03, O); tone(164.8, 0.02, O);
        loop(brown, 1, filter('lowpass', 500, 0.7, gainNode(0.25, O)));
        level = 0.5; break;
      }
      case 'ocean': {                                               // surf swells
        const g = gainNode(0.55, O); lfo(0.11, 0.45, g.gain);
        const lp = filter('lowpass', 650, 0.7, g); lfo(0.11, 250, lp.frequency);
        loop(white, 1, lp);
        const gh = gainNode(0.06, O); lfo(0.11, 0.05, gh.gain);
        loop(white, 1.1, filter('highpass', 2500, 0.7, gh));
        loop(brown, 1, filter('lowpass', 200, 0.7, gainNode(0.4, O)));
        level = 0.6; break;
      }
      case 'crystal': {                                             // glassy shimmer
        const fr = [1318.5, 1760, 2637, 3520];
        for (let i = 0; i < 4; i++) { const g = tone(fr[i], 0.012, O); lfo(0.3 + i * 0.19, 0.012, g.gain); }
        const gn = gainNode(0.05, O); lfo(0.23, 0.04, gn.gain);
        loop(white, 1, filter('bandpass', 6500, 3, gn));
        tone(220, 0.02, O);
        level = 0.55; break;
      }
      default: {                                                    // space hum
        const g = gainNode(0.5, O); lfo(0.07, 0.2, g.gain);
        loop(brown, 1, filter('lowpass', 180, 0.7, g));
        const g55 = tone(55, 0.05, O); lfo(0.05, 0.02, g55.gain);
        tone(82.5, 0.025, O);
        level = 0.45;
      }
    }
    O.gain.setValueAtTime(0, t);
    O.gain.linearRampToValueAtTime(level, t + 1.5);
    return a;
  }
  function stopAmbience(a) {
    const t = ac.currentTime, p = a.out.gain;
    if (p.cancelAndHoldAtTime) p.cancelAndHoldAtTime(t); else p.cancelScheduledValues(t);
    p.setTargetAtTime(0, t, 0.35);
    for (let i = 0; i < a.srcs.length; i++) { try { a.srcs[i].stop(t + 2); } catch (e) { /* already stopped */ } }
    const out = a.out;
    if (a.srcs.length) a.srcs[0].onended = () => { try { out.disconnect(); } catch (e) { /* ignore */ } };
  }
  function ambience(envId) {
    const id = envId && AMB_IDS[envId] ? envId : envId ? 'desert' : 'space';
    ambWant = id; ambSet = true;
    if (!ready) return;
    if (amb && amb.id === id) return;
    if (amb) stopAmbience(amb);
    amb = makeAmbience(id);
  }

  // ---------- context / graph ----------
  function makeNoise(seconds, kind) {
    const len = Math.max(1, Math.floor(ac.sampleRate * seconds));
    const b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
    if (kind === 'brown') {
      let last = 0, peak = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last; const a = last < 0 ? -last : last; if (a > peak) peak = a; }
      const k = peak > 0 ? 0.9 / peak : 1;
      for (let i = 0; i < len; i++) d[i] *= k;
    } else for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // crossfade the loop seam
    const fade = Math.min(len >> 3, Math.floor(ac.sampleRate * 0.02));
    for (let i = 0; i < fade; i++) { const k = i / fade; d[len - fade + i] = d[len - fade + i] * (1 - k) + d[i] * k; }
    return b;
  }
  function build() {
    master = gainNode(base.muted ? 0 : MASTER, ac.destination);
    let tail = master;
    if (ac.createDynamicsCompressor) {
      const lim = ac.createDynamicsCompressor();
      lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12;
      lim.connect(master);
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 3.5; comp.attack.value = 0.004; comp.release.value = 0.25;
      comp.connect(lim);
      tail = comp;
    }
    sfxBus = gainNode(0.8, tail);
    engBus = gainNode(1, tail);
    ambBus = gainNode(0.5, tail);
    white = makeNoise(2, 'white');
    brown = makeNoise(3, 'brown');
    ready = true;
  }
  // init() may run outside a user gesture (main calls it from the simulation step); if the browser keeps the
  // context suspended, resume it on the next touch / key press.
  let unlockArmed = false;
  function armUnlock() {
    if (unlockArmed || typeof window === 'undefined' || !window.addEventListener) return;
    unlockArmed = true;
    const unlock = () => {
      if (ac && ac.state === 'suspended' && !suspendedByUs) ac.resume();
      if (!ac || ac.state === 'running') {
        unlockArmed = false;
        window.removeEventListener('pointerdown', unlock, true); window.removeEventListener('touchend', unlock, true); window.removeEventListener('keydown', unlock, true);
      }
    };
    window.addEventListener('pointerdown', unlock, true); window.addEventListener('touchend', unlock, true); window.addEventListener('keydown', unlock, true);
  }
  let suspendedByUs = false;
  function init() {
    suspendedByUs = false;
    base.init();
    if (!ready) {
      ac = base.ctx;
      if (!ac) return;
      try { build(); } catch (e) { ready = false; ac = null; return; }
    }
    if (ac.state !== 'running') armUnlock();
    if (ambSet) ambience(ambWant === 'space' ? null : ambWant);
    if (engWant.set) { engLast.t = -1; engine(engWant.on, engWant.th, engWant.boost); }
  }
  function toggleMute() {
    const m = base.toggleMute();
    if (master) master.gain.setTargetAtTime(m ? 0 : MASTER, ac.currentTime, 0.02);
    return m;
  }
  function suspend() { suspendedByUs = true; base.suspend(); }

  return {
    init, play, engine, ambience, toggleMute, suspend,
    get muted() { return base.muted; },
    get ready() { return ready; },
    get context() { return ac; },
    get voices() { return ready ? liveVoices(ac.currentTime) : 0; },
    names: Object.keys(DEFS)
  };
}
