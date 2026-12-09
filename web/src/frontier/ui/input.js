// Frontier — input: floating touch stick, hold/tap HUD buttons, tilt, keyboard, gamepad.
// Contract: docs/ARCHITECTURE.md §8 / §10 — createInput(ctx, hud, canvas) -> { read(), joystick, calibrateTilt(), reset() }
//
// read() returns ONE reused object (no allocations):
//   steerX, steerY   -1..1, +Y = nose up, ctx.settings.invertY applied, deadzone + expo curve
//   fire, boost, brake                held
//   missile, jump, cam, pause         pressed since the previous read() (edges; dropped after 0.6 s)
//   taps              reused array of non-gameplay button ids tapped since the previous read():
//                     start, toggleTilt, toggleInvert, toggleAutoFire, home, retry, resume, mute, upgrade0..2
// Touch: a pointerdown on a HUD button (hud.hit) binds that pointer to the button until up/cancel (holds work with
// multi-touch); gameplay buttons act on DOWN, screen/menu buttons (taps) act on UP over the same button.
// A pointerdown in the left 45 % that hits no button starts the floating stick (play modes only).
// Keyboard: WASD/arrows steer, Space fire, E missile, Shift boost, X brake, Q jump, C cam, P/Esc pause,
//           Enter start/retry/resume (+ upgrade pick), M mute, 1-3 upgrade cards, ←/→ upgrade focus.
//           Campaign: F use (dock / board / land / exit ship / search), G galaxy map, H hangar; on foot WASD walk,
//           arrows look, Q jump, E or F use.
// Gamepad (standard): left stick / d-pad steer, RT fire, LB boost, A jump, B (or RB) missile, X (or LT) brake,
//           Y cam, Start pause, Back/View use (campaign); A/Start = start/retry/resume on screens, d-pad + A picks an upgrade.

const HOLD = { fire: 1, boost: 1, brake: 1 };
const EDGE = { missile: 1, jump: 1, cam: 1, pause: 1 };
const PLAY = { space: 1, surface: 1, transition: 1, foot: 1 };
const UPG = ['upgrade0', 'upgrade1', 'upgrade2'];
const PREVENT = { Space: 1, ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, Tab: 1 };
const DEF = { invertY: false, tilt: false, autoFire: false };
const EDGE_TTL = 600;                       // ms
const STICK_DZ = 0.08, STICK_EXPO = 0.35;
const PAD_DZ = 0.15, PAD_EXPO = 0.35;
const TILT_DZ = 0.06, TILT_EXPO = 0.3;
const KB_RISE = 7, KB_FALL = 12;            // keyboard steering ramp (units per second)
const DEG = Math.PI / 180;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
function shape(m, dz, e) {                  // radial deadzone, then a cubic expo curve (fine control near centre)
  if (m <= dz) return 0;
  const v = Math.min(1, (m - dz) / (1 - dz));
  return (1 - e) * v + e * v * v * v;
}
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()) || 1;

export function createInput(ctx, hud, canvas) {
  const out = { steerX: 0, steerY: 0, fire: false, missile: false, boost: false, brake: false, jump: false, cam: false, pause: false, taps: [] };
  const P = hud && hud.pressed ? hud.pressed : null;       // HUD button visuals (press counts)
  const win = typeof window !== 'undefined' ? window : null;
  const doc = typeof document !== 'undefined' ? document : null;
  const nav = typeof navigator !== 'undefined' ? navigator : null;

  // ---------- state ----------
  const slots = [];
  for (let i = 0; i < 12; i++) slots.push({ pid: -1, id: '', kind: 0, sx: 0, sy: 0 });   // kind 1 hold, 2 edge, 3 tap
  const holdPtr = { fire: 0, boost: 0, brake: 0 };
  const edgeT = { missile: 0, jump: 0, cam: 0, pause: 0 };
  const pend = [];
  const stick = { ox: 0, oy: 0, x: 0, y: 0, radius: 60 };
  let stickPid = -1;
  let lookPid = -1, lookLX = 0, lookLY = 0, lookDX = 0, lookDY = 0;   // on-foot look drag (pixels since the last read)
  const keys = Object.create(null);
  const kb = { fire: false, boost: false, brake: false };
  let kbX = 0, kbY = 0;
  // gamepad
  let padOn = false, padX = 0, padY = 0, padLX = 0;
  const padPrev = new Uint8Array(20);
  const padHold = { fire: false, boost: false, brake: false };
  // tilt
  let motionOn = false, tiltOK = false, tsx = 0, tgz = 0, zx = 0, zz = 4.9, calPending = false, permAsked = false;
  // canvas offset
  let rl = 0, rt = 0;

  const settings = () => ctx.settings || DEF;
  const mode = () => (hud && hud.mode) || '';
  const vw = () => (hud && hud.W) || (win ? win.innerWidth : 800);
  const vh = () => (hud && hud.H) || (win ? win.innerHeight : 400);
  const ready = min => !(hud && hud.screenAge < min);
  function press(id, d) {
    if (P && P[id] !== undefined) { const v = P[id] + d; P[id] = v > 0 ? v : 0; }
  }
  function edge(id) { edgeT[id] = now(); }
  function take(id, t) { const e = edgeT[id]; if (!e) return false; edgeT[id] = 0; return t - e < EDGE_TTL; }
  function pushTap(id) {
    for (let i = 0; i < pend.length; i++) if (pend[i] === id) return;
    if (pend.length < 16) pend.push(id);
  }
  function setFocus(f) { if (hud) hud.focus = f; }
  function moveFocus(d) {
    const f = hud && hud.focus >= 0 ? hud.focus : -1;
    setFocus(f < 0 ? (d > 0 ? 0 : 2) : clamp(f + d, 0, 2));
  }
  function pickFocused() {
    const f = hud && hud.focus >= 0 ? hud.focus : -1;
    if (f < 0) setFocus(1); else pushTap(UPG[f]);
  }
  // "confirm" on keyboard / gamepad for the current screen
  function confirm() {
    const m = mode();
    if (m === 'menu') pushTap('campaign');
    else if (m === 'over') { if (ready(0.7)) pushTap('retry'); }
    else if (m === 'paused') pushTap('resume');
    else if (m === 'upgrade') { if (ready(0.55)) pickFocused(); }
  }

  // ---------- pointers ----------
  function refreshRect() {
    if (canvas && canvas.getBoundingClientRect) { const r = canvas.getBoundingClientRect(); rl = r.left || 0; rt = r.top || 0; }
  }
  function capture(e) { try { if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or already released */ } }
  function onDown(e) {
    if (e.cancelable) e.preventDefault();
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    refreshRect();
    unlockMotion();
    const px = e.clientX - rl, py = e.clientY - rt;
    const id = hud && hud.hit ? hud.hit(px, py) : null;
    if (id) {
      let s = null;
      for (let i = 0; i < slots.length; i++) if (slots[i].pid === -1) { s = slots[i]; break; }
      if (!s) return;
      s.pid = e.pointerId; s.id = id; s.sx = px; s.sy = py;
      if (HOLD[id]) { s.kind = 1; holdPtr[id]++; }
      else if (EDGE[id]) { s.kind = 2; edge(id); }
      else s.kind = 3;
      press(id, 1);
      capture(e);
      return;
    }
    if (stickPid < 0 && PLAY[mode()] && px < vw() * 0.45) {
      stickPid = e.pointerId;
      stick.radius = Math.min(70, vh() * 0.16);
      stick.ox = stick.x = px; stick.oy = stick.y = py;
      capture(e);
    } else if (lookPid < 0 && mode() === 'foot' && px >= vw() * 0.45) {   // on foot: drag the right side to look around
      lookPid = e.pointerId; lookLX = px; lookLY = py;
      capture(e);
    }
  }
  function onMove(e) {
    if (e.pointerId === lookPid) {
      const px = e.clientX - rl, py = e.clientY - rt;
      lookDX += px - lookLX; lookDY += py - lookLY; lookLX = px; lookLY = py;
      return;
    }
    if (e.pointerId !== stickPid) return;
    const px = e.clientX - rl, py = e.clientY - rt;
    stick.x = px; stick.y = py;
    // floating stick: the base follows the thumb once it goes past the rim, so reversing is instant
    const dx = px - stick.ox, dy = py - stick.oy, d = Math.sqrt(dx * dx + dy * dy), lim = stick.radius * 1.15;
    if (d > lim) { const f = (d - lim) / d; stick.ox += dx * f; stick.oy += dy * f; }
  }
  function release(e, isUp) {
    const pid = e.pointerId;
    if (pid === stickPid) { stickPid = -1; return; }
    if (pid === lookPid) { lookPid = -1; return; }
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (s.pid !== pid) continue;
      press(s.id, -1);
      if (s.kind === 1) holdPtr[s.id] = Math.max(0, holdPtr[s.id] - 1);
      else if (s.kind === 3 && isUp) {
        const px = e.clientX - rl, py = e.clientY - rt, dx = px - s.sx, dy = py - s.sy;
        if ((hud && hud.hit && hud.hit(px, py) === s.id) || dx * dx + dy * dy < 400) pushTap(s.id);
      }
      s.pid = -1; s.id = ''; s.kind = 0;
    }
  }
  const onUp = e => release(e, true);
  const onCancel = e => release(e, false);

  // ---------- keyboard ----------
  function setKb(id, v) { if (kb[id] !== v) { kb[id] = v; press(id, v ? 1 : -1); } }
  function syncKb() {
    setKb('fire', !!keys.Space);
    setKb('boost', !!(keys.ShiftLeft || keys.ShiftRight));
    setKb('brake', !!keys.KeyX);
  }
  function onKeyDown(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code;
    if (PREVENT[c] && e.cancelable) e.preventDefault();
    const fresh = !keys[c] && !e.repeat;
    keys[c] = true;
    if (fresh) {
      const m = mode();
      switch (c) {
        case 'KeyE': edge('missile'); press('missile', 1); break;
        case 'KeyQ': edge('jump'); press('jump', 1); break;
        case 'KeyC': edge('cam'); press('cam', 1); break;
        case 'KeyP': case 'Escape': edge('pause'); break;
        case 'Enter': case 'NumpadEnter': confirm(); break;
        case 'KeyM': pushTap('mute'); break;
        case 'KeyF': pushTap('use'); break;          // campaign: DOCK / BOARD / LAND / EXIT SHIP / search
        case 'KeyG': pushTap('map'); break;
        case 'KeyH': pushTap('hangar'); break;
        case 'Digit1': case 'Digit2': case 'Digit3': case 'Numpad1': case 'Numpad2': case 'Numpad3':
          if (m === 'upgrade' && ready(0.55)) pushTap(UPG[(c.charCodeAt(c.length - 1) - 49)]);
          break;
        case 'ArrowLeft': case 'KeyA': if (m === 'upgrade') moveFocus(-1); break;
        case 'ArrowRight': case 'KeyD': if (m === 'upgrade') moveFocus(1); break;
      }
    }
    syncKb();
  }
  function onKeyUp(e) {
    const c = e.code;
    if (!keys[c]) return;
    keys[c] = false;
    if (c === 'KeyE') press('missile', -1);
    else if (c === 'KeyQ') press('jump', -1);
    else if (c === 'KeyC') press('cam', -1);
    syncKb();
  }
  function ramp(c, tgt, dt) {
    if (tgt === 0) { const r = KB_FALL * dt; return Math.abs(c) <= r ? 0 : c - (c > 0 ? r : -r); }
    if (c * tgt < 0) c = 0;
    const r = KB_RISE * dt, d = tgt - c;
    return Math.abs(d) <= r ? tgt : c + (d > 0 ? r : -r);
  }

  // ---------- gamepad ----------
  function anyPad() {
    if (!nav || !nav.getGamepads) return false;
    const ps = nav.getGamepads();
    if (ps) for (let i = 0; i < ps.length; i++) if (ps[i] && ps[i].connected !== false) return true;
    return false;
  }
  const btn = (b, i) => { const q = b[i]; return !!q && (q.pressed || q.value > 0.5); };
  function setPadHold(id, v) { if (padHold[id] !== v) { padHold[id] = v; press(id, v ? 1 : -1); } }
  const PAD_EDGE = ['jump', 'missile', '', 'cam', '', 'missile', '', '', '', 'pause'];   // index = button
  function padDown(i) {
    const m = mode();
    if (m === 'menu' || m === 'over' || m === 'paused' || m === 'upgrade') {
      if (i === 0 || i === 9) { if (m === 'paused' && i === 9) edge('pause'); else confirm(); }
      else if (m === 'upgrade' && (i === 14 || i === 15)) moveFocus(i === 14 ? -1 : 1);
      return;
    }
    if (i === 8) { pushTap('use'); return; }        // Back / View: campaign USE (dock, board, land, exit ship, search)
    const id = PAD_EDGE[i];
    if (id) { edge(id); press(id, 1); }
  }
  function padUp(i) {
    const id = i < PAD_EDGE.length ? PAD_EDGE[i] : '';
    if (id && P && P[id] > 0) press(id, -1);
  }
  function pollPad() {
    padX = 0; padY = 0;
    if (!padOn || !nav || !nav.getGamepads) return;
    const ps = nav.getGamepads();
    let gp = null;
    if (ps) for (let i = 0; i < ps.length; i++) if (ps[i] && ps[i].connected !== false) { gp = ps[i]; break; }
    if (!gp) { setPadHold('fire', false); setPadHold('boost', false); setPadHold('brake', false); return; }
    const b = gp.buttons || [], ax = gp.axes || [];
    let lx = ax.length > 0 ? ax[0] : 0, ly = ax.length > 1 ? ax[1] : 0;
    if (btn(b, 14)) lx = -1; else if (btn(b, 15)) lx = 1;
    if (btn(b, 12)) ly = -1; else if (btn(b, 13)) ly = 1;
    const m = Math.sqrt(lx * lx + ly * ly);
    if (m > 0) { const s = shape(Math.min(1, m), PAD_DZ, PAD_EXPO) / m; padX = lx * s; padY = -ly * s; }
    const n = Math.min(b.length, padPrev.length);
    for (let i = 0; i < n; i++) {
      const v = btn(b, i) ? 1 : 0, was = padPrev[i];
      padPrev[i] = v;
      if (v && !was) padDown(i); else if (!v && was) padUp(i);
    }
    // stick flick moves the upgrade focus
    if (mode() === 'upgrade') {
      if (Math.abs(lx) > 0.6 && Math.abs(padLX) <= 0.6) moveFocus(lx > 0 ? 1 : -1);
    }
    padLX = lx;
    setPadHold('fire', btn(b, 7));
    setPadHold('boost', btn(b, 4));
    setPadHold('brake', btn(b, 2) || btn(b, 6));
  }

  // ---------- tilt ----------
  function onMotion(e) {
    const g = e.accelerationIncludingGravity;
    if (!g || g.x == null) return;
    const so = typeof screen !== 'undefined' ? screen.orientation : null;
    const ang = ((so && so.angle) || (win && win.orientation) || 0) * DEG;
    const c = Math.cos(ang), s = Math.sin(ang);
    const sx = g.x * c - g.y * s, gz = g.z || 0;      // screen-space x (right) and the out-of-screen axis
    if (!tiltOK) { tsx = sx; tgz = gz; tiltOK = true; }
    else { tsx += (sx - tsx) * 0.35; tgz += (gz - tgz) * 0.35; }
    if (calPending) { calPending = false; zx = clamp(tsx, -3, 3); zz = tgz; }
  }
  function setMotion(on) {
    if (on === motionOn || !win) return;
    motionOn = on;
    if (on) win.addEventListener('devicemotion', onMotion);
    else { win.removeEventListener('devicemotion', onMotion); tiltOK = false; }
  }
  function unlockMotion() {          // iOS-style permission; a no-op on Android WebView / desktop
    if (permAsked || !settings().tilt) return;
    const DME = typeof DeviceMotionEvent !== 'undefined' ? DeviceMotionEvent : null;
    if (DME && typeof DME.requestPermission === 'function') { permAsked = true; DME.requestPermission().catch(() => {}); }
  }
  function calibrateTilt() {
    if (tiltOK) { zx = clamp(tsx, -3, 3); zz = tgz; } else calPending = true;
  }

  // ---------- clearing ----------
  function clearHolds() {
    for (let i = 0; i < slots.length; i++) { const s = slots[i]; s.pid = -1; s.id = ''; s.kind = 0; }
    holdPtr.fire = holdPtr.boost = holdPtr.brake = 0;
    stickPid = -1; lookPid = -1; lookDX = lookDY = 0;
    for (const c in keys) keys[c] = false;
    kb.fire = kb.boost = kb.brake = false;
    padHold.fire = padHold.boost = padHold.brake = false;
    kbX = kbY = 0;
    if (P) for (const id in P) P[id] = 0;
  }
  function reset() {
    clearHolds();
    edgeT.missile = edgeT.jump = edgeT.cam = edgeT.pause = 0;
    pend.length = 0; out.taps.length = 0;
    out.steerX = out.steerY = 0;
    out.fire = out.boost = out.brake = out.missile = out.jump = out.cam = out.pause = false;
  }

  // ---------- read ----------
  function read() {
    const t = now(), set = settings();
    setMotion(!!set.tilt);
    pollPad();
    let sx = 0, sy = 0;
    const dt = ctx.time && ctx.time.dt > 0 ? Math.min(ctx.time.dt, 0.1) : 1 / 60;
    const foot = mode() === 'foot';
    // on foot WASD walks and the arrow keys look; in the cockpit both steer
    const tx = (keys.KeyD || (!foot && keys.ArrowRight) ? 1 : 0) - (keys.KeyA || (!foot && keys.ArrowLeft) ? 1 : 0);
    const ty = (keys.KeyW || (!foot && keys.ArrowUp) ? 1 : 0) - (keys.KeyS || (!foot && keys.ArrowDown) ? 1 : 0);
    out.lookX = lookDX + (foot ? ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 260 * dt : 0);
    out.lookY = lookDY + (foot ? ((keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0)) * 200 * dt : 0);
    lookDX = 0; lookDY = 0;
    kbX = ramp(kbX, tx, dt); kbY = ramp(kbY, ty, dt);
    if (stickPid >= 0) {
      const R = stick.radius > 0 ? stick.radius : 60;
      const dx = (stick.x - stick.ox) / R, dy = -(stick.y - stick.oy) / R, m = Math.sqrt(dx * dx + dy * dy);
      if (m > 1e-6) { const s = shape(Math.min(1, m), STICK_DZ, STICK_EXPO) / m; sx = dx * s; sy = dy * s; }
    } else if (kbX !== 0 || kbY !== 0) { sx = kbX; sy = kbY; }
    else if (padX !== 0 || padY !== 0) { sx = padX; sy = padY; }
    else if (set.tilt && tiltOK) {
      const ax = -(tsx - zx) / (9.81 * 0.42), ay = -(tgz - zz) / (9.81 * 0.35), m = Math.sqrt(ax * ax + ay * ay);
      if (m > 1e-6) { const s = shape(Math.min(1, m), TILT_DZ, TILT_EXPO) / m; sx = ax * s; sy = ay * s; }
    }
    if (set.invertY) sy = -sy;
    out.steerX = clamp(sx, -1, 1); out.steerY = clamp(sy, -1, 1);
    out.fire = holdPtr.fire > 0 || kb.fire || padHold.fire;
    out.boost = holdPtr.boost > 0 || kb.boost || padHold.boost;
    out.brake = holdPtr.brake > 0 || kb.brake || padHold.brake;
    out.missile = take('missile', t); out.jump = take('jump', t); out.cam = take('cam', t); out.pause = take('pause', t);
    const taps = out.taps;
    taps.length = 0;
    for (let i = 0; i < pend.length; i++) taps.push(pend[i]);
    pend.length = 0;
    return out;
  }

  // ---------- wiring ----------
  const onBlur = () => clearHolds();
  const onVis = () => { if (doc && doc.hidden) clearHolds(); };
  const onPadConn = () => { padOn = true; };
  const onPadDisc = () => { padOn = anyPad(); };
  const onCtx = e => { if (e.cancelable) e.preventDefault(); };
  if (canvas) {
    if (canvas.style) canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', onDown, { passive: false });
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onCancel);
    canvas.addEventListener('contextmenu', onCtx);
  }
  if (win) {
    win.addEventListener('keydown', onKeyDown);
    win.addEventListener('keyup', onKeyUp);
    win.addEventListener('blur', onBlur);
    win.addEventListener('resize', refreshRect);
    win.addEventListener('gamepadconnected', onPadConn);
    win.addEventListener('gamepaddisconnected', onPadDisc);
  }
  if (doc) doc.addEventListener('visibilitychange', onVis);
  padOn = anyPad();
  refreshRect();

  function dispose() {
    setMotion(false);
    if (canvas) {
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onCancel);
      canvas.removeEventListener('contextmenu', onCtx);
    }
    if (win) {
      win.removeEventListener('keydown', onKeyDown); win.removeEventListener('keyup', onKeyUp);
      win.removeEventListener('blur', onBlur); win.removeEventListener('resize', refreshRect);
      win.removeEventListener('gamepadconnected', onPadConn); win.removeEventListener('gamepaddisconnected', onPadDisc);
    }
    if (doc) doc.removeEventListener('visibilitychange', onVis);
  }

  return {
    read, calibrateTilt, reset, dispose,
    get joystick() { return stickPid >= 0 ? stick : null; }
  };
}
