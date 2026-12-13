// Frontier — HUD: combat overlay, menu, pause, game-over and upgrade cards on a 2D canvas over the 3D view.
// Contract: docs/ARCHITECTURE.md §10 — createHUD(canvas) -> { resize(W, H, dpr), draw(S), hit(x, y) -> buttonId | null }
//
// Conventions read from S (CSS px, x right / y down — they match what main.js builds):
//   targets[i].angle     screen-space Math.atan2(dy, dx) from the screen centre (0 = right, +PI/2 = down).
//   damageDirs[i].angle  0 = top of the screen, clockwise positive (main.js: atan2(v.x, v.y) in camera space).
//   radar.blips[i]       x, y in -1..1; x = right, y = FORWARD (y > 0 is drawn above the radar centre).
//   colours              CSS string, 0xRRGGBB number or THREE.Color (notices, upgrade offers).
//   optional extras      S.boosting (bool; otherwise BOOST lights while held and energy > 2%),
//                        S.exitAltitude (ALT gauge, default 420), offer.maxLevel (level pips on upgrade cards).
//
// Performance (§5): dpr ≤ 1.5 on phones; panels, button faces, radar disc, reticle, stick and every label /
// sentence are rendered once into small offscreen canvases (re-made only when the text or the size changes)
// and blitted; per-frame fillText only for numbers; no shadowBlur; no per-frame allocations in the play HUD
// (number strings come from lookup tables or change-detected caches). hud.drawMs = smoothed draw() time.
// UI-internal fields used by ui/input.js: hud.mode, hud.W, hud.H, hud.pressed[id], hud.focus, hud.screenAge.

const CYAN = '#5fe3ff', GOLD = '#ffd25a', RED = '#ff4a5a', ORANGE = '#ff9a3c', MAGENTA = '#ff4fd8',
  GREEN = '#6dff9a', BLUE = '#58b6ff', ICE = '#a8dcff';
const FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const TAU = Math.PI * 2;
const PLAY = { space: 1, surface: 1, transition: 1, foot: 1 };
const BLIP = { planet: 0, pickup: 1, gate: 2, enemy: 3, objective: 4, story: 4, derelict: 5 };
const BLIP_COL = ['rgba(95,227,255,0.55)', GOLD, CYAN, RED, MAGENTA, '#7dffb0'];
const TCOL = [RED, MAGENTA, GOLD];                       // target classes: enemy, objective, locked
const UPG_IDS = ['upgrade0', 'upgrade1', 'upgrade2'];
const TOGGLE_IDS = ['toggleTilt', 'toggleInvert', 'toggleAutoFire'];
const TOGGLE_LABELS = ['TILT STEERING', 'INVERT Y', 'AUTO-FIRE'];
const TOGGLE_DESC = ['Steer by tilting the phone', 'Stick up points the nose down', 'Fires when an enemy is in your sights'];
const PRESS_IDS = ['fire', 'missile', 'boost', 'brake', 'jump', 'cam', 'pause', 'mute', 'start', 'toggleTilt',
  'toggleInvert', 'toggleAutoFire', 'home', 'resume', 'retry', 'upgrade0', 'upgrade1', 'upgrade2',
  'campaign', 'newCampaign', 'map', 'hangar', 'respawn', 'use', 'pwr'];
const FACES = ['fire', 'fireA', 'boost', 'missile', 'missileE', 'brake', 'jump', 'cam', 'mute', 'muted', 'pause', 'map', 'hangar'];
const FACEKEY = {};
for (let i = 0; i < FACES.length; i++) FACEKEY[FACES[i]] = ['f:' + FACES[i] + ':0', 'f:' + FACES[i] + ':1'];
for (const f of ['thrust', 'slow', 'use', 'land', 'exit']) FACEKEY[f] = ['f:' + f + ':0', 'f:' + f + ':1'];   // campaign action faces (lazy)
const PERF_KEYS = ['perf0', 'perf1', 'perf2', 'perf3', 'perf4', 'perf5', 'perf6'];
const CARD_KEYS = ['mc0', 'mc1', 'mc2', 'mc3', 'mc4', 'mc5', 'mc6', 'mc7'];
const RX_HYPER = /HYPER|JUMP|WARP/i, RX_ATMOS = /ATMOS|DESCEN|RE-?ENTRY|LANDING|ENTERING/i;
const RX_RED = /HULL|SHIELD|MISSILE|LOCK|CRITICAL|DANGER|HAZARD|INCOMING/i;
const DEF_SC = { brake: true, jump: false };
const DEF_SET = { tilt: false, invertY: false, autoFire: false, cameraMode: 'chase' };
const LEGEND = [
  ['LEFT THUMB', 'drag to steer'],
  ['FIRE', 'hold to shoot'],
  ['MISSILE', 'keep a target in sight to lock, then tap'],
  ['THRUST · SLOW', 'hold to set the throttle (BOOST · BRAKE in runs)'],
  ['KEYS', 'WASD steer · SPACE fire · E missile · SHIFT / X throttle'],
  ['', 'Q jump · C cam · P pause · F use · G map · H hangar']
];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---------- allocation-free number / distance strings ----------
const INTS = [];
function istr(n) {
  n = Math.round(n);
  if (n >= 0 && n < 5000) return INTS[n] || (INTS[n] = '' + n);
  return '' + n;
}
const DIST_M = [], DIST_K = [];
function dstr(d) {
  if (!(d > 0)) return '';
  if (d < 995) { const i = Math.round(d / 10); return DIST_M[i] || (DIST_M[i] = i * 10 + ' m'); }
  const i = Math.min(9999, Math.round(d / 100));
  return DIST_K[i] || (DIST_K[i] = (i / 10).toFixed(1) + ' km');
}
const grp = n => Math.round(n || 0).toLocaleString('en-US');

// ---------- colours ----------
const COLS = new Map();
function css(c, fb) {
  if (typeof c === 'string') return c || fb;
  let n;
  if (typeof c === 'number') n = c & 0xffffff;
  else if (c && typeof c.r === 'number') {
    n = (clamp(Math.round(c.r * 255), 0, 255) << 16) | (clamp(Math.round(c.g * 255), 0, 255) << 8) | clamp(Math.round(c.b * 255), 0, 255);
  } else return fb;
  let s = COLS.get(n);
  if (s === undefined) { s = '#' + n.toString(16).padStart(6, '0'); COLS.set(n, s); }
  return s;
}
function rgba(hex, a) {
  let h = hex.charAt(0) === '#' ? hex.slice(1) : hex;
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16);
  if (h.length !== 6 || isNaN(n)) return hex;
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}
function rr(g, px, py, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  if (g.roundRect) g.roundRect(px, py, w, h, r);
  else {
    g.moveTo(px + r, py); g.arcTo(px + w, py, px + w, py + h, r); g.arcTo(px + w, py + h, px, py + h, r);
    g.arcTo(px, py + h, px, py, r); g.arcTo(px, py, px + w, py, r); g.closePath();
  }
}

// hyperspace streak table (deterministic)
const NSTREAK = 44, stA = new Float32Array(NSTREAK), stS = new Float32Array(NSTREAK), stO = new Float32Array(NSTREAK);
{ let s = 1234567; const r = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let i = 0; i < NSTREAK; i++) { stA[i] = r() * TAU; stS[i] = 0.7 + r() * 1.1; stO[i] = r(); } }

export function createHUD(canvas) {
  const x = canvas.getContext('2d');
  const mc = document.createElement('canvas'); mc.width = mc.height = 4;
  const meas = mc.getContext('2d');
  const hasLS = 'letterSpacing' in x;
  const isPhone = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

  let W = 1, H = 1, DPR = 1, k = 1, frame = 0, gen = 0, campaignMode = false;
  const L = { boost: { x: 0, y: 0 }, missile: { x: 0, y: 0 }, sit: { x: 0, y: 0 }, sit2: { x: 0, y: 0 } };
  const sprites = new Map();
  const pressed = {};
  for (let i = 0; i < PRESS_IDS.length; i++) pressed[PRESS_IDS[i]] = 0;
  const api = { resize, draw, hit, setCampaign, mode: '', W: 1, H: 1, pressed, focus: -1, screenAge: 0, drawMs: 0 };
  // campaign mode changes the top row (MAP / HANGAR) and therefore the panel sizes: rebuild the layout + cached sprites
  function setCampaign(on) {
    on = !!on;
    if (on === campaignMode) return;
    campaignMode = on;
    if (gen > 0) { gen++; sprites.clear(); warnCache.clear(); banT = null; for (let i = 0; i < 3; i++) cardC[i].gen = -1; layout(); prewarm(); }
  }

  // ---------------------------------------------------------------- text styles (pre-rendered sprites)
  function sty(size, weight, color, spacing, outline, upper, max) {
    return { size, weight, color, spacing: spacing || 0, outline: !!outline, upper: !!upper, font: '', cache: new Map(), max: max || 48 };
  }
  const ST = {
    title: sty(50, 900, '#ffffff', 11),
    eyebrow: sty(10.5, 800, CYAN, 5, false, true),
    sub: sty(10, 700, 'rgba(230,242,255,0.75)', 2.6, false, true),
    best: sty(12.5, 800, GOLD, 2.5),
    newBest: sty(16, 900, GOLD, 4),
    h1: sty(30, 900, '#ffffff', 8, true, true),
    h2: sty(20, 900, '#ffffff', 6, false, true),
    h2red: sty(20, 900, '#ff5a6e', 6, false, true),
    big: sty(46, 900, '#ffffff', 1),
    label: sty(8.5, 800, 'rgba(255,255,255,0.58)', 1.6, false, true),
    sector: sty(9, 800, CYAN, 3, false, true),
    obj: sty(12.5, 800, '#ffffff', 0.5, false, true),
    objS: sty(10.5, 800, '#ffffff', 0.3, false, true),
    hint: sty(10.5, 600, 'rgba(225,240,255,0.9)', 0.3),
    notice: sty(11, 700, '#ffffff', 0.4),
    weapon: sty(9, 800, CYAN, 1.4, false, true),
    locked: sty(8.5, 900, GOLD, 3, true),
    tag: sty(7.5, 900, GOLD, 1.5),
    alt: sty(8.5, 800, 'rgba(255,255,255,0.58)', 1.6),
    tileV: sty(19, 900, '#ffffff', 1),
    steer: sty(9, 800, 'rgba(200,240,255,0.85)', 3, true),
    trans: sty(26, 900, '#ffffff', 9, true, true),
    transSub: sty(10.5, 800, 'rgba(200,236,255,0.9)', 5, true, true),
    tiny: sty(8, 700, 'rgba(160,230,255,0.8)', 1)
  };
  const STL = [];
  for (const key in ST) STL.push(ST[key]);

  // direct-draw fonts (numbers only)
  const F = { fps: '', perf: '', perfS: '', score: '', credits: '', val: '', num: '', tiny: '', btnNum: '' };
  const fnt = (w, s) => w + ' ' + (Math.round(s * k * 10) / 10) + 'px ' + FONT;
  function rebuildFonts() {
    F.fps = fnt(800, 15); F.perf = fnt(600, 9.5); F.perfS = fnt(600, 9);
    F.score = fnt(800, 16); F.credits = fnt(700, 11);
    F.val = fnt(700, 10); F.num = fnt(800, 15); F.tiny = fnt(700, 8.5); F.btnNum = fnt(900, 12.5);
    for (let i = 0; i < STL.length; i++) { const s = STL[i]; s.font = fnt(s.weight, s.size); s.cache.clear(); }
  }

  // ---------------------------------------------------------------- canvas helpers
  const snap = v => Math.round(v * DPR) / DPR;
  function mk(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.ceil(w * DPR)); c.height = Math.max(1, Math.ceil(h * DPR));
    const g = c.getContext('2d');
    g.setTransform(DPR, 0, 0, DPR, 0, 0);
    return { c, g, w: c.width / DPR, h: c.height / DPR, tw: 0, pad: 0, used: 0 };
  }
  function sp(key, w, h, paint, a, b) {
    let s = sprites.get(key);
    if (s === undefined) { s = mk(w, h); paint(s.g, w, h, a, b); sprites.set(key, s); }
    return s;
  }
  function setFontOn(g, st) {
    g.font = st.font;
    if (hasLS) g.letterSpacing = (st.spacing * k).toFixed(2) + 'px';
  }
  function tsp(st, str) {
    let s = st.cache.get(str);
    if (s === undefined) {
      const txt = st.upper ? str.toUpperCase() : str;
      setFontOn(meas, st);
      const spc = hasLS ? st.spacing * k : 0;
      const tw = Math.max(1, meas.measureText(txt).width - spc);
      const pad = Math.ceil((st.outline ? 3 : 1.5) * k);
      const h = Math.ceil(st.size * k * 1.45) + pad * 2;
      s = mk(tw + pad * 2 + spc, h);
      const g = s.g;
      setFontOn(g, st); g.textBaseline = 'middle'; g.textAlign = 'left';
      if (st.outline) { g.lineJoin = 'round'; g.lineWidth = 3 * k; g.strokeStyle = 'rgba(0,0,0,0.5)'; g.strokeText(txt, pad, h / 2); }
      g.fillStyle = st.color; g.fillText(txt, pad, h / 2);
      s.tw = tw; s.pad = pad;
      if (st.cache.size >= st.max) prune(st.cache);
      st.cache.set(str, s);
    }
    s.used = frame;
    return s;
  }
  function prune(m) {
    for (const [key, s] of m) if (frame - s.used > 60) m.delete(key);
    if (m.size > 120) m.clear();
  }
  // draw a text sprite; align 0 = left, 0.5 = centre, 1 = right; py = vertical centre
  function T(st, str, px, py, align, a) {
    if (!str) return 0;
    const s = tsp(st, str);
    x.globalAlpha = a;
    x.drawImage(s.c, snap(px - s.pad - s.tw * align), snap(py - s.h / 2), s.w, s.h);
    return s.tw;
  }
  function Tfit(st, str, px, py, align, a, maxW) {
    if (!str) return 0;
    const s = tsp(st, str), sc = s.tw > maxW ? maxW / s.tw : 1;
    x.globalAlpha = a;
    x.drawImage(s.c, snap(px - (s.pad + s.tw * align) * sc), snap(py - s.h / 2), s.w * sc, s.h);
    return s.tw * sc;
  }

  // main-context state cache (Chrome re-parses on every set otherwise)
  let cFont = '', cFill = null, cStroke = null, cAlign = '', cLW = -1;
  function resetCtx() {
    cFont = ''; cFill = null; cStroke = null; cAlign = ''; cLW = -1;
    x.textBaseline = 'middle'; x.lineCap = 'round'; x.lineJoin = 'round'; x.globalAlpha = 1;
  }
  function fill(c) { if (c !== cFill) { x.fillStyle = c; cFill = c; } }
  function strk(c) { if (c !== cStroke) { x.strokeStyle = c; cStroke = c; } }
  function lw(v) { if (v !== cLW) { x.lineWidth = v; cLW = v; } }
  function txt(s, px, py, font, color, align) {
    if (font !== cFont) { x.font = font; cFont = font; }
    if (align !== cAlign) { x.textAlign = align; cAlign = align; }
    fill(color);
    x.fillText(s, px, py);
  }

  // ---------------------------------------------------------------- hit rects (recorded during draw)
  const rects = [];
  for (let i = 0; i < 32; i++) rects.push({ id: '', x: 0, y: 0, w: 0, h: 0, cx: 0, cy: 0, r: 0 });
  let nRects = 0;
  function regRect(id, px, py, w, h) {
    if (nRects >= rects.length) return;
    const o = rects[nRects++];
    o.id = id; o.x = px; o.y = py; o.w = w; o.h = h; o.cx = px + w / 2; o.cy = py + h / 2; o.r = 0;
  }
  function regCircle(id, cx, cy, r) {
    if (nRects >= rects.length) return;
    const o = rects[nRects++];
    o.id = id; o.cx = cx; o.cy = cy; o.r = r; o.x = cx - r; o.y = cy - r; o.w = o.h = 2 * r;
  }
  function hit(px, py) {
    let best = null, bd = 1e9;
    const slopC = 10 * k, slopR = 5 * k;
    for (let i = nRects - 1; i >= 0; i--) {
      const b = rects[i];
      let d;
      if (b.r > 0) { const dx = px - b.cx, dy = py - b.cy; d = Math.sqrt(dx * dx + dy * dy) / (b.r + slopC); }
      else d = Math.max(Math.abs(px - b.cx) / (b.w / 2 + slopR), Math.abs(py - b.cy) / (b.h / 2 + slopR));
      if (d <= 1 && d < bd) { bd = d; best = b.id; }
    }
    return best;
  }

  // ---------------------------------------------------------------- layout
  function setAt(o, deg, d) { const a = deg * Math.PI / 180; o.x = L.fx + Math.cos(a) * d; o.y = L.fy + Math.sin(a) * d; }
  function layout() {
    const u = k;
    L.perfX = 6 * u; L.perfY = 6 * u; L.perfW = 160 * u;
    L.tb = 38 * u; L.tbY = 10 * u; L.pauseX = W - 10 * u - L.tb; L.muteX = L.pauseX - L.tb - 7 * u; L.camX = L.muteX - L.tb - 7 * u;
    // campaign: MAP + HANGAR buttons join the top row (the score panel moves left to make room)
    L.mapX = L.camX - L.tb - 7 * u; L.hangarX = L.mapX - L.tb - 7 * u;
    L.scW = 124 * u; L.scH = L.tb; L.scR = (campaignMode ? L.hangarX : L.camX) - 10 * u; L.scX = L.scR - L.scW; L.scY = L.tbY;
    const left = L.perfX + L.perfW + 10 * u, right = L.scX - 10 * u;
    L.obW = Math.max(150 * u, Math.min(310 * u, right - left)); L.obH = 66 * u; L.obY = 4 * u;
    let oc = W / 2;
    if (oc - L.obW / 2 < left) oc = left + L.obW / 2;
    if (oc + L.obW / 2 > right) oc = right - L.obW / 2;
    L.obCx = oc; L.obX = oc - L.obW / 2;
    L.obBarX = L.obX + L.obW * 0.12; L.obBarW = L.obW * 0.76; L.obBarY = 42 * u;
    // right-thumb cluster: FIRE in the corner, the rest on an arc around it
    L.fr = 46 * u; L.sr = 30 * u; L.fx = W - 82 * u; L.fy = H - 78 * u;
    setAt(L.boost, 180, 92 * u); setAt(L.missile, 228, 92 * u); setAt(L.sit, 276, 92 * u); setAt(L.sit2, 230, 170 * u);
    // dashboard: shield/hull wing · radar · flight wing
    L.radR = 46 * u; L.wingW = 150 * u; L.wingH = 58 * u;
    const half = L.radR + 8 * u + L.wingW;
    L.dcx = Math.min(W / 2, L.boost.x - L.sr - 14 * u - half);
    L.dashB = H - 8 * u; L.radCx = L.dcx; L.radCy = L.dashB - L.radR;
    L.lwX = L.dcx - half; L.rwX = L.dcx + L.radR + 8 * u; L.wY = L.dashB - L.wingH;
    L.segGap = 2 * u; L.segH = 7 * u; L.segW = (L.wingW - 24 * u - 9 * L.segGap) / 10;
    // overlays
    L.dmgR = Math.min(W, H) * 0.31;
    // off-screen arrows ride an ellipse whose four semi-axes keep clear of the top panels, radar and thumb cluster
    L.arrL = W * 0.4;
    L.arrR = clamp(L.missile.x - L.sr - 18 * u - W / 2, W * 0.2, W * 0.4);
    L.arrU = clamp(H / 2 - L.obY - L.obH - 10 * u, H * 0.2, H * 0.4);
    L.arrD = clamp(L.radCy - L.radR - 12 * u - H / 2, H * 0.15, H * 0.4);
    L.noteX = L.perfX; L.noteW = 250 * u; L.noteH = 20 * u;
    L.warnY = L.obY + L.obH + 15 * u;
    L.ghostX = Math.max(96 * u, W * 0.15); L.ghostY = H - 112 * u;
    // menu
    L.wide = W / H >= 1.5;
    if (L.wide) {
      L.mCardW = Math.min(360 * u, W * 0.42); L.mCardX = W - 16 * u - L.mCardW; L.mCardH = 300 * u;
      L.mCardY = Math.max(L.tbY + L.tb + 8 * u, (H - L.mCardH) / 2 + 12 * u);
      if (L.mCardY + L.mCardH > H - 8 * u) L.mCardH = H - 8 * u - L.mCardY;
      L.mLX = L.mCardX / 2 + 4 * u;
      L.mY = Math.max(96 * u, H * 0.27);
    } else {
      L.mLX = W / 2; L.mY = Math.max(92 * u, H * 0.16);
    }
    L.mStartW = 240 * u; L.mStartH = 52 * u; L.mStartY = L.mY + 116 * u;
    // upgrade cards
    L.upY0 = 26 * u; L.upCardY = 90 * u;
    // gradients (re-made per size; reused every frame)
    L.obGrad = x.createLinearGradient(L.obBarX, 0, L.obBarX + L.obBarW, 0);
    L.obGrad.addColorStop(0, MAGENTA); L.obGrad.addColorStop(1, CYAN);
    L.noteGrad = x.createLinearGradient(L.noteX, 0, L.noteX + L.noteW, 0);
    L.noteGrad.addColorStop(0, 'rgba(6,12,24,0.78)'); L.noteGrad.addColorStop(0.6, 'rgba(6,12,24,0.5)'); L.noteGrad.addColorStop(1, 'rgba(6,12,24,0)');
    const m = Math.min(W, H), hy = Math.hypot(W, H);
    L.vig = x.createRadialGradient(W / 2, H / 2, m * 0.32, W / 2, H / 2, hy * 0.58);
    L.vig.addColorStop(0, 'rgba(255,30,50,0)'); L.vig.addColorStop(1, 'rgba(255,30,50,0.7)');
    L.trGrad = [];
    const TR = ['rgba(60,120,255,', 'rgba(95,227,255,', 'rgba(255,120,40,'];
    for (let i = 0; i < 3; i++) {
      const g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, hy * 0.6);
      g.addColorStop(0, TR[i] + '0.42)'); g.addColorStop(0.5, TR[i] + '0.14)'); g.addColorStop(1, TR[i] + '0)');
      L.trGrad.push(g);
    }
    L.menuGrad = x.createLinearGradient(0, 0, 0, H);
    L.menuGrad.addColorStop(0, 'rgba(2,3,10,0.6)'); L.menuGrad.addColorStop(0.55, 'rgba(2,3,10,0.2)'); L.menuGrad.addColorStop(1, 'rgba(2,3,10,0.65)');
  }

  function resize(w, h, dpr) {
    const nw = Math.max(1, w), nh = Math.max(1, h), nd = Math.min(dpr || 1, isPhone ? 1.5 : 2);
    if (nw === W && nh === H && nd === DPR && gen > 0) return;      // main.js re-calls resize on quality drops: keep caches
    W = nw; H = nh; DPR = nd;
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    k = clamp(Math.min(H / 393, W / 800), 0.7, 1.7);
    api.W = W; api.H = H;
    gen++;
    sprites.clear(); warnCache.clear();
    banT = null; stickR = -1; ghostR = -1;
    for (let i = 0; i < 3; i++) cardC[i].gen = -1;
    rebuildFonts();
    layout();
    prewarm();
  }
  // build the combat HUD's static sprites now (page load / rotation) instead of on the first play frame
  function prewarm() {
    sp(PERF_KEYS[3], L.perfW, 72 * k, paintPerf);
    sp('obj', L.obW, L.obH, paintObj); sp('score', L.scW, L.scH, paintScore);
    sp('wingL', L.wingW, L.wingH, paintWingL); sp('wingR', L.wingW, L.wingH, paintWingR);
    sp('radar', 2 * L.radR + 4 * k, 2 * L.radR + 4 * k, paintRadar);
    sp('ret', 48 * k, 48 * k, paintReticle);
    sp('glowG', 96 * k, 96 * k, paintGlow, GOLD); sp('glowC', 96 * k, 96 * k, paintGlow, CYAN);
    for (let p = 0; p < 2; p++) {
      for (let i = 7; i < FACES.length; i++) sp(FACEKEY[FACES[i]][p], L.tb, L.tb, paintTop, FACES[i], p);
      for (let i = 0; i < 7; i++) {
        const f = FACES[i], size = 2 * (i < 2 ? L.fr : L.sr) + 16 * k;
        sp(FACEKEY[f][p], size, size, paintAct, f, p);
      }
    }
    const R = Math.min(70, H * 0.16);
    stickR = ghostR = R;
    sp('stickB', 2 * R + 8 * k, 2 * R + 8 * k, paintStickBase, R); sp('stickG', 2 * R + 8 * k, 2 * R + 8 * k, paintStickBase, R);
    sp('stickK', R * 0.84 + 6 * k, R * 0.84 + 6 * k, paintKnob, R);
    tsp(ST.locked, 'LOCKED'); tsp(ST.tag, 'LOCK'); tsp(ST.alt, 'ALT'); tsp(ST.steer, 'DRAG TO STEER');
  }

  // ---------------------------------------------------------------- painters (run once per size / state)
  function glass(g, px, py, w, h, r, accent, strong) {
    const gr = g.createLinearGradient(0, py, 0, py + h);
    gr.addColorStop(0, strong ? 'rgba(16,30,54,0.86)' : 'rgba(14,27,48,0.62)');
    gr.addColorStop(1, strong ? 'rgba(6,12,26,0.84)' : 'rgba(5,10,22,0.55)');
    rr(g, px, py, w, h, r); g.fillStyle = gr; g.fill();
    g.lineWidth = 1; g.strokeStyle = 'rgba(170,225,255,0.17)'; g.stroke();
    g.beginPath(); g.moveTo(px + r, py + 1.5); g.lineTo(px + w - r, py + 1.5);
    g.strokeStyle = 'rgba(255,255,255,0.08)'; g.stroke();
    if (accent) {
      const a = Math.min(12 * k, w * 0.25, h * 0.45), o = 0.75;
      g.strokeStyle = accent; g.lineWidth = 1.6 * k; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(px + o, py + r + a); g.lineTo(px + o, py + r); g.arcTo(px + o, py + o, px + r, py + o, r - o); g.lineTo(px + r + a, py + o);
      g.moveTo(px + w - o, py + h - r - a); g.lineTo(px + w - o, py + h - r); g.arcTo(px + w - o, py + h - o, px + w - r, py + h - o, r - o); g.lineTo(px + w - r - a, py + h - o);
      g.stroke();
    }
  }
  function gtext(g, s, px, py, size, weight, color, align, spacing) {
    g.font = weight + ' ' + (size * k) + 'px ' + FONT;
    const spc = hasLS && spacing ? spacing * k : 0;
    if (hasLS) g.letterSpacing = spc + 'px';
    g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle';
    g.fillText(s, px + (align === 'center' ? spc / 2 : align === 'right' ? spc : 0), py);
    if (hasLS) g.letterSpacing = '0px';
  }
  function gmeasure(g, s, size, weight, spacing) {
    g.font = weight + ' ' + (size * k) + 'px ' + FONT;
    const spc = hasLS && spacing ? spacing * k : 0;
    if (hasLS) g.letterSpacing = spc + 'px';
    const w = g.measureText(s).width - spc;
    if (hasLS) g.letterSpacing = '0px';
    return w;
  }
  function gdiamond(g, cx, cy, r) {
    g.beginPath(); g.moveTo(cx, cy - r); g.lineTo(cx + r, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r, cy); g.closePath();
  }
  function paintPerf(g, w, h) {
    rr(g, 0, 0, w, h, 8 * k); g.fillStyle = 'rgba(4,8,16,0.52)'; g.fill();
    g.fillStyle = 'rgba(95,227,255,0.6)'; g.fillRect(0, 9 * k, 2 * k, h - 18 * k);
  }
  function paintObj(g, w, h) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 11 * k, 'rgba(95,227,255,0.55)');
    rr(g, w * 0.12, L.obBarY, w * 0.76, 4 * k, 2 * k); g.fillStyle = 'rgba(255,255,255,0.13)'; g.fill();
  }
  function paintScore(g, w, h) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 10 * k, null);
    gtext(g, 'SCORE', 9 * k, 13 * k, 8, 800, 'rgba(255,255,255,0.55)', 'left', 1.6);
    const cw = gmeasure(g, 'CREDITS', 8, 800, 1.6);
    gtext(g, 'CREDITS', 9 * k, 28 * k, 8, 800, 'rgba(255,255,255,0.55)', 'left', 1.6);
    g.fillStyle = GOLD; gdiamond(g, 9 * k + cw + 7 * k, 28 * k, 3 * k); g.fill();
  }
  function icon(g, kind, cx, cy, s, col) {
    g.save(); g.translate(cx, cy); g.scale(s, s);
    g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 2;
    g.beginPath();
    if (kind === 'cross') {
      g.lineWidth = 1.9; g.arc(0, 0, 8.5, 0, TAU); g.stroke();
      g.beginPath();
      g.moveTo(-14, 0); g.lineTo(-5, 0); g.moveTo(5, 0); g.lineTo(14, 0); g.moveTo(0, -14); g.lineTo(0, -5); g.moveTo(0, 5); g.lineTo(0, 14);
      g.stroke(); g.beginPath(); g.arc(0, 0, 2, 0, TAU); g.fill();
    } else if (kind === 'up2' || kind === 'down2') {
      const d = kind === 'up2' ? 1 : -1;
      g.lineWidth = 2.6;
      for (let i = 0; i < 2; i++) { const yy = (i * 7 - 3.5) * d; g.moveTo(-7, yy + 4 * d); g.lineTo(0, yy - 3 * d); g.lineTo(7, yy + 4 * d); }
      g.stroke();
    } else if (kind === 'rocket') {
      g.rotate(Math.PI / 4);
      g.moveTo(0, -11); g.quadraticCurveTo(4.6, -6, 4, 3); g.lineTo(4, 6); g.lineTo(-4, 6); g.lineTo(-4, 3); g.quadraticCurveTo(-4.6, -6, 0, -11); g.fill();
      g.beginPath(); g.moveTo(4, 0); g.lineTo(8, 8); g.lineTo(4, 6); g.closePath(); g.moveTo(-4, 0); g.lineTo(-8, 8); g.lineTo(-4, 6); g.closePath(); g.fill();
      g.globalAlpha *= 0.7; g.beginPath(); g.moveTo(-2.5, 7.5); g.lineTo(0, 12.5); g.lineTo(2.5, 7.5); g.fill();
    } else if (kind === 'jump') {
      g.lineWidth = 2.4;
      g.moveTo(-7, -2); g.lineTo(0, -9); g.lineTo(7, -2); g.moveTo(0, -9); g.lineTo(0, 5); g.moveTo(-9, 10); g.lineTo(9, 10); g.stroke();
    } else if (kind === 'cam') {
      rr(g, -10, -6, 20, 14, 3.5); g.lineWidth = 1.9; g.stroke();
      g.beginPath(); g.arc(0, 1, 4, 0, TAU); g.stroke();
      g.fillRect(-4, -9.5, 8, 3.5);
    } else if (kind === 'pause') {
      g.fillRect(-6.5, -8.5, 4.6, 17); g.fillRect(1.9, -8.5, 4.6, 17);
    } else if (kind === 'use') {                     // hand / grab
      g.lineWidth = 2.2;
      g.moveTo(-6, 9); g.lineTo(-6, -3); g.moveTo(-2, 9); g.lineTo(-2, -8); g.moveTo(2, 9); g.lineTo(2, -7); g.moveTo(6, 9); g.lineTo(6, -4);
      g.moveTo(-9, 2); g.lineTo(-6, 6); g.stroke();
      g.beginPath(); g.moveTo(-7, 10); g.lineTo(7, 10); g.stroke();
    } else if (kind === 'map') {                     // ringed planet + a star: galaxy map
      g.lineWidth = 1.9; g.arc(-1, 1, 6, 0, TAU); g.stroke();
      g.beginPath(); g.ellipse(-1, 1, 11, 3.6, -0.35, 0, TAU); g.stroke();
      g.beginPath(); g.moveTo(8, -10); g.lineTo(9.2, -7.2); g.lineTo(12, -6); g.lineTo(9.2, -4.8); g.lineTo(8, -2); g.lineTo(6.8, -4.8); g.lineTo(4, -6); g.lineTo(6.8, -7.2); g.closePath(); g.fill();
    } else if (kind === 'hangar') {                  // wrench over a hex nut: hangar / gear
      g.lineWidth = 2;
      g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 9, Math.sin(a) * 9); } g.closePath(); g.stroke();
      g.beginPath(); g.arc(0, 0, 3.2, 0, TAU); g.fill();
    } else if (kind === 'mute' || kind === 'muted') {
      g.moveTo(-10, -4); g.lineTo(-5, -4); g.lineTo(1, -9); g.lineTo(1, 9); g.lineTo(-5, 4); g.lineTo(-10, 4); g.closePath(); g.fill();
      g.lineWidth = 2; g.beginPath();
      if (kind === 'muted') { g.moveTo(4.5, -4.5); g.lineTo(11.5, 4.5); g.moveTo(11.5, -4.5); g.lineTo(4.5, 4.5); g.stroke(); }
      else { g.arc(2, 0, 5.5, -0.85, 0.85); g.stroke(); g.beginPath(); g.arc(2, 0, 10, -0.85, 0.85); g.stroke(); }
    }
    g.restore();
  }
  function paintTop(g, w, h, face, p) {
    rr(g, 0.5, 0.5, w - 1, h - 1, 11 * k);
    g.fillStyle = p ? 'rgba(95,227,255,0.3)' : 'rgba(8,16,30,0.5)'; g.fill();
    g.lineWidth = 1; g.strokeStyle = p ? 'rgba(170,240,255,0.95)' : 'rgba(170,225,255,0.26)'; g.stroke();
    icon(g, face === 'muted' ? 'muted' : face, w / 2, h / 2, k * 0.95, p ? '#ffffff' : 'rgba(235,248,255,0.9)');
  }
  const ACT = {
    fire: { col: CYAN, ic: 'cross', label: 'FIRE' },
    fireA: { col: CYAN, ic: 'cross', label: 'FIRE', tag: 'AUTO' },
    boost: { col: GOLD, ic: 'up2', label: 'BOOST', track: true },
    missile: { col: ORANGE, ic: 'rocket', label: '', track: true },
    missileE: { col: ORANGE, ic: 'rocket', label: '', track: true, dim: true },
    brake: { col: ICE, ic: 'down2', label: 'BRAKE' },
    jump: { col: GREEN, ic: 'jump', label: 'JUMP' },
    thrust: { col: GOLD, ic: 'up2', label: 'THRUST', track: true },
    slow: { col: ICE, ic: 'down2', label: 'SLOW' },
    use: { col: CYAN, ic: 'use', label: 'USE' },
    land: { col: GREEN, ic: 'down2', label: 'LAND' },
    exit: { col: GREEN, ic: 'up2', label: 'EXIT' }
  };
  function paintAct(g, w, h, face, p) {
    const d = ACT[face], cx = w / 2, cy = h / 2, big = face === 'fire' || face === 'fireA';
    const r = big ? L.fr : L.sr, col = d.col;
    if (d.dim) g.globalAlpha = 0.5;
    const gr = g.createRadialGradient(cx, cy - r * 0.35, r * 0.1, cx, cy, r);
    gr.addColorStop(0, p ? rgba(col, 0.5) : 'rgba(34,54,84,0.6)');
    gr.addColorStop(1, p ? rgba(col, 0.24) : 'rgba(6,12,26,0.55)');
    g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = gr; g.fill();
    g.lineWidth = (p ? 2.4 : 1.7) * k; g.strokeStyle = rgba(col, p ? 1 : 0.75);
    g.beginPath(); g.arc(cx, cy, r - g.lineWidth / 2, 0, TAU); g.stroke();
    g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,0.1)';
    g.beginPath(); g.arc(cx, cy, r - 5 * k, 0, TAU); g.stroke();
    if (d.track) { g.lineWidth = 3 * k; g.strokeStyle = 'rgba(255,255,255,0.1)'; g.beginPath(); g.arc(cx, cy, r + 4.5 * k, 0, TAU); g.stroke(); }
    if (big) {   // notches
      g.strokeStyle = rgba(col, 0.6); g.lineWidth = 2 * k; g.beginPath();
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; g.moveTo(cx + Math.cos(a) * (r - 1 * k), cy + Math.sin(a) * (r - 1 * k)); g.lineTo(cx + Math.cos(a) * (r - 6 * k), cy + Math.sin(a) * (r - 6 * k)); }
      g.stroke();
    }
    const icol = p ? '#ffffff' : rgba(col === CYAN ? '#e8fbff' : col, 0.95);
    if (big) {
      icon(g, d.ic, cx, cy - 6 * k, k * 1.2, icol);
      gtext(g, d.label, cx, cy + 22 * k, 10, 900, p ? '#ffffff' : 'rgba(235,250,255,0.92)', 'center', 2.5);
      if (d.tag) gtext(g, d.tag, cx, cy - 31 * k, 7.5, 900, GOLD, 'center', 1.5);
    } else if (d.label) {
      icon(g, d.ic, cx, cy - 5 * k, k * 0.95, icol);
      gtext(g, d.label, cx, cy + 15 * k, 7.5, 900, p ? '#ffffff' : 'rgba(235,250,255,0.85)', 'center', 1.2);
    } else icon(g, d.ic, cx, cy - 6 * k, k * 0.85, icol);
    g.globalAlpha = 1;
  }
  function paintGlow(g, w, h, col) {
    const r = w / 2, gr = g.createRadialGradient(r, r, 0, r, r, r);
    gr.addColorStop(0, rgba(col, 0.5)); gr.addColorStop(0.5, rgba(col, 0.18)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }
  function paintRadar(g, w, h) {
    const cx = w / 2, cy = h / 2, R = L.radR;
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R);
    gr.addColorStop(0, 'rgba(10,30,50,0.72)'); gr.addColorStop(1, 'rgba(4,10,22,0.62)');
    g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fillStyle = gr; g.fill();
    // forward field-of-view wedge
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R - 2 * k, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6); g.closePath();
    g.fillStyle = 'rgba(95,227,255,0.08)'; g.fill();
    g.lineWidth = 1; g.strokeStyle = 'rgba(95,227,255,0.14)';
    g.beginPath(); g.arc(cx, cy, R * 0.5, 0, TAU); g.stroke();
    g.beginPath(); g.moveTo(cx - R + 3 * k, cy); g.lineTo(cx + R - 3 * k, cy); g.moveTo(cx, cy - R + 3 * k); g.lineTo(cx, cy + R - 3 * k); g.stroke();
    g.strokeStyle = 'rgba(95,227,255,0.55)'; g.lineWidth = 1.5 * k;
    g.beginPath(); g.arc(cx, cy, R - 0.75 * k, 0, TAU); g.stroke();
    g.lineWidth = 1.2 * k; g.strokeStyle = 'rgba(95,227,255,0.45)'; g.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = i * TAU / 12, l = i % 3 === 0 ? 6 : 3;
      g.moveTo(cx + Math.cos(a) * (R - 1.5 * k), cy + Math.sin(a) * (R - 1.5 * k));
      g.lineTo(cx + Math.cos(a) * (R - l * k), cy + Math.sin(a) * (R - l * k));
    }
    g.stroke();
    // player arrow
    g.fillStyle = CYAN; g.beginPath();
    g.moveTo(cx, cy - 6 * k); g.lineTo(cx + 4.5 * k, cy + 4.5 * k); g.lineTo(cx, cy + 2 * k); g.lineTo(cx - 4.5 * k, cy + 4.5 * k); g.closePath(); g.fill();
  }
  function segTrack(g, px, py) {
    g.fillStyle = 'rgba(255,255,255,0.1)';
    for (let i = 0; i < 10; i++) g.fillRect(px + i * (L.segW + L.segGap), py, L.segW, L.segH);
  }
  function paintWingL(g, w, h) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 10 * k, 'rgba(95,227,255,0.5)');
    gtext(g, 'SHIELD', 12 * k, 11 * k, 8, 800, 'rgba(170,215,255,0.75)', 'left', 1.6);
    gtext(g, 'HULL', 12 * k, 33 * k, 8, 800, 'rgba(190,255,205,0.7)', 'left', 1.6);
    segTrack(g, 12 * k, 17 * k); segTrack(g, 12 * k, 39 * k);
  }
  function paintWingR(g, w, h) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 10 * k, 'rgba(95,227,255,0.5)');
    gtext(g, 'SPD', 12 * k, 13 * k, 8, 800, 'rgba(255,255,255,0.55)', 'left', 1.6);
    gtext(g, 'm/s', 69 * k, 14 * k, 8, 700, 'rgba(255,255,255,0.45)', 'left', 0.5);
    gtext(g, 'BOOST', 12 * k, 30 * k, 8, 800, 'rgba(255,225,150,0.7)', 'left', 1.6);
    rr(g, 50 * k, 27 * k, w - 62 * k, 6 * k, 3 * k); g.fillStyle = 'rgba(255,255,255,0.1)'; g.fill();
  }
  function paintReticle(g, w, h) {
    const cx = w / 2, cy = h / 2, r = 10 * k;
    for (let pass = 0; pass < 2; pass++) {
      g.lineCap = 'round';
      g.strokeStyle = pass ? 'rgba(170,245,255,0.85)' : 'rgba(0,0,0,0.35)'; g.lineWidth = (pass ? 1.5 : 3.5) * k;
      g.beginPath(); g.arc(cx, cy, r, -Math.PI * 0.42, Math.PI * 0.42); g.stroke();
      g.beginPath(); g.arc(cx, cy, r, Math.PI * 0.58, Math.PI * 1.42); g.stroke();
      g.beginPath();
      g.moveTo(cx - r - 9 * k, cy); g.lineTo(cx - r - 3 * k, cy); g.moveTo(cx + r + 3 * k, cy); g.lineTo(cx + r + 9 * k, cy);
      g.moveTo(cx, cy + r + 3 * k); g.lineTo(cx, cy + r + 7 * k);
      g.stroke();
    }
    g.fillStyle = 'rgba(170,245,255,0.95)'; g.beginPath(); g.arc(cx, cy, 1.4 * k, 0, TAU); g.fill();
  }
  function paintStickBase(g, w, h, R) {
    const cx = w / 2, cy = h / 2;
    const gr = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
    gr.addColorStop(0, 'rgba(95,227,255,0.03)'); gr.addColorStop(1, 'rgba(95,227,255,0.13)');
    g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fillStyle = gr; g.fill();
    g.lineWidth = 1.6 * k; g.strokeStyle = 'rgba(160,240,255,0.55)'; g.stroke();
    g.fillStyle = 'rgba(160,240,255,0.55)';
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), q = R - 9 * k;
      g.beginPath();
      g.moveTo(cx + c * (q + 4 * k), cy + s * (q + 4 * k));
      g.lineTo(cx + c * q - s * 4 * k, cy + s * q + c * 4 * k);
      g.lineTo(cx + c * q + s * 4 * k, cy + s * q - c * 4 * k);
      g.closePath(); g.fill();
    }
  }
  function paintKnob(g, w, h, R) {
    const cx = w / 2, cy = h / 2, r = R * 0.42;
    const gr = g.createRadialGradient(cx, cy - r * 0.4, r * 0.1, cx, cy, r);
    gr.addColorStop(0, 'rgba(200,250,255,0.75)'); gr.addColorStop(1, 'rgba(95,227,255,0.38)');
    g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fillStyle = gr; g.fill();
    g.lineWidth = 1.5 * k; g.strokeStyle = 'rgba(255,255,255,0.8)'; g.stroke();
  }
  function paintRectBtn(g, w, h, label, kind, p) {
    const r = Math.min(h / 2, 14 * k);
    if (kind > 0) {
      const gr = g.createLinearGradient(0, 0, w, h);
      gr.addColorStop(0, p ? 'rgba(95,227,255,0.62)' : 'rgba(95,227,255,0.40)');
      gr.addColorStop(1, p ? 'rgba(130,95,255,0.52)' : 'rgba(120,80,255,0.30)');
      rr(g, 1, 1, w - 2, h - 2, r); g.fillStyle = gr; g.fill();
      g.strokeStyle = p ? '#c8f6ff' : 'rgba(95,227,255,0.9)'; g.lineWidth = 1.5 * k; g.stroke();
      g.save(); rr(g, 1, 1, w - 2, h - 2, r); g.clip();
      const sh = g.createLinearGradient(0, 0, 0, h * 0.55);
      sh.addColorStop(0, 'rgba(255,255,255,0.18)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = sh; g.fillRect(0, 0, w, h * 0.55);
      g.restore();
    } else {
      rr(g, 1, 1, w - 2, h - 2, r); g.fillStyle = p ? 'rgba(95,227,255,0.24)' : 'rgba(10,18,32,0.55)'; g.fill();
      g.strokeStyle = p ? 'rgba(170,240,255,0.95)' : 'rgba(255,255,255,0.26)'; g.lineWidth = 1; g.stroke();
    }
    if (kind === 2) gtext(g, label, w / 2, h / 2 + 1, 19, 900, '#ffffff', 'center', 6);
    else if (kind === 1) gtext(g, label, w / 2, h / 2 + 1, 16, 900, '#ffffff', 'center', 4);
    else gtext(g, label, w / 2, h / 2 + 1, 12.5, 800, 'rgba(240,248,255,0.95)', 'center', 2);
  }
  function paintSwitch(g, px, py, on) {
    const w = 42 * k, h = 22 * k;
    rr(g, px, py, w, h, h / 2);
    g.fillStyle = on ? 'rgba(95,227,255,0.35)' : 'rgba(255,255,255,0.07)'; g.fill();
    g.lineWidth = 1.2 * k; g.strokeStyle = on ? CYAN : 'rgba(255,255,255,0.28)'; g.stroke();
    g.beginPath(); g.arc(on ? px + w - h / 2 : px + h / 2, py + h / 2, h / 2 - 3.5 * k, 0, TAU);
    g.fillStyle = on ? '#ffffff' : 'rgba(255,255,255,0.45)'; g.fill();
    gtext(g, on ? 'ON' : 'OFF', px - 8 * k, py + h / 2, 9, 900, on ? CYAN : 'rgba(255,255,255,0.4)', 'right', 1.5);
  }
  function menuRowY(i) { return 36 * k + i * 42 * k; }
  function paintMenuCard(g, w, h, flags) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 16 * k, 'rgba(95,227,255,0.6)', true);
    gtext(g, 'PILOT SETTINGS', 18 * k, 20 * k, 9.5, 800, CYAN, 'left', 4);
    for (let i = 0; i < 3; i++) {
      const y0 = menuRowY(i), on = !!(flags & (1 << i));
      if (i) { g.fillStyle = 'rgba(255,255,255,0.07)'; g.fillRect(16 * k, y0 - 3 * k, w - 32 * k, 1); }
      gtext(g, TOGGLE_LABELS[i], 18 * k, y0 + 12 * k, 12, 800, '#ffffff', 'left', 1.5);
      gtext(g, TOGGLE_DESC[i], 18 * k, y0 + 27 * k, 9, 600, 'rgba(220,235,255,0.55)', 'left', 0.2);
      paintSwitch(g, w - 18 * k - 42 * k, y0 + 9 * k, on);
    }
    const cy = menuRowY(3) + 6 * k;
    g.fillStyle = 'rgba(95,227,255,0.22)'; g.fillRect(16 * k, cy - 8 * k, w - 32 * k, 1);
    gtext(g, 'CONTROLS', 18 * k, cy + 6 * k, 9.5, 800, CYAN, 'left', 4);
    const col2 = 112 * k;
    for (let i = 0; i < LEGEND.length; i++) {
      const yy = cy + 24 * k + i * 15 * k;
      if (yy > h - 8 * k) break;
      if (LEGEND[i][0]) gtext(g, LEGEND[i][0], 18 * k, yy, 8.5, 900, 'rgba(160,235,255,0.95)', 'left', 1.2);
      gtext(g, LEGEND[i][1], LEGEND[i][0] === 'KEYS' || !LEGEND[i][0] ? 54 * k : col2, yy, 9, 600, 'rgba(230,240,255,0.78)', 'left', 0.2);
    }
  }
  function paintTitle(g, w, h) {
    const cx = w / 2;
    g.save(); g.translate(cx, h * 0.5); g.scale(1, (h * 0.5) / (w * 0.5));      // elliptical glow that fades out inside the sprite
    const gl = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.5);
    gl.addColorStop(0, 'rgba(95,227,255,0.16)'); gl.addColorStop(0.6, 'rgba(95,227,255,0.06)'); gl.addColorStop(1, 'rgba(95,227,255,0)');
    g.fillStyle = gl; g.fillRect(-w * 0.5, -w * 0.5, w, w);
    g.restore();
    gtext(g, 'ORBIT DASH', cx, 12 * k, 10.5, 800, CYAN, 'center', 6);
    const lw2 = gmeasure(g, 'ORBIT DASH', 10.5, 800, 6) / 2 + 12 * k;
    g.fillStyle = 'rgba(95,227,255,0.5)';
    g.fillRect(cx - lw2 - 40 * k, 12 * k, 40 * k, 1); g.fillRect(cx + lw2, 12 * k, 40 * k, 1);
    gtext(g, 'FRONTIER', cx, 48 * k, 50, 900, '#ffffff', 'center', 11);
    gtext(g, 'DOGFIGHTS  ·  PLANETFALL  ·  HYPERSPACE', cx, 84 * k, 10, 700, 'rgba(230,242,255,0.75)', 'center', 2.6);
  }
  function paintWarn(g, w, h, s, red) {
    const col = red ? '#ff5a6e' : GOLD;
    rr(g, 1, 1, w - 2, h - 2, h / 2); g.fillStyle = red ? 'rgba(60,4,12,0.62)' : 'rgba(50,36,4,0.6)'; g.fill();
    g.lineWidth = 1.2 * k; g.strokeStyle = rgba(col, 0.85); g.stroke();
    const tx = 14 * k, ty = h / 2;
    g.fillStyle = col; g.beginPath(); g.moveTo(tx, ty - 6 * k); g.lineTo(tx + 7 * k, ty + 6 * k); g.lineTo(tx - 7 * k, ty + 6 * k); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.85)'; g.fillRect(tx - 0.9 * k, ty - 2.5 * k, 1.8 * k, 4.6 * k); g.fillRect(tx - 0.9 * k, ty + 3 * k, 1.8 * k, 1.6 * k);
    gtext(g, s, 26 * k, h / 2 + 0.5, 11.5, 900, col, 'left', 2.5);
  }
  function paintBanner(g, w, h, text, sub) {
    const cx = w / 2;
    if (sub) {
      gtext(g, sub, cx, 11 * k, 11, 800, CYAN, 'center', 6);
      const sw = gmeasure(g, sub, 11, 800, 6) / 2 + 14 * k;
      const lg = g.createLinearGradient(cx - sw - 70 * k, 0, cx - sw, 0);
      lg.addColorStop(0, 'rgba(95,227,255,0)'); lg.addColorStop(1, 'rgba(95,227,255,0.8)');
      g.fillStyle = lg; g.fillRect(cx - sw - 70 * k, 11 * k, 70 * k, 1.2 * k);
      const rg = g.createLinearGradient(cx + sw, 0, cx + sw + 70 * k, 0);
      rg.addColorStop(0, 'rgba(95,227,255,0.8)'); rg.addColorStop(1, 'rgba(95,227,255,0)');
      g.fillStyle = rg; g.fillRect(cx + sw, 11 * k, 70 * k, 1.2 * k);
    }
    g.font = '900 ' + (30 * k) + 'px ' + FONT;
    const spc = hasLS ? 8 * k : 0;
    if (hasLS) g.letterSpacing = spc + 'px';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = 4 * k; g.strokeStyle = 'rgba(0,0,0,0.45)'; g.strokeText(text, cx + spc / 2, 38 * k);
    g.fillStyle = '#ffffff'; g.fillText(text, cx + spc / 2, 38 * k);
    if (hasLS) g.letterSpacing = '0px';
    const ug = g.createLinearGradient(cx - 80 * k, 0, cx + 80 * k, 0);
    ug.addColorStop(0, 'rgba(95,227,255,0)'); ug.addColorStop(0.5, 'rgba(95,227,255,0.9)'); ug.addColorStop(1, 'rgba(95,227,255,0)');
    g.fillStyle = ug; g.fillRect(cx - 80 * k, 58 * k, 160 * k, 2 * k);
  }
  function paintTile(g, w, h, label) {
    glass(g, 0.5, 0.5, w - 1, h - 1, 10 * k, null, true);
    gtext(g, label, w / 2, 12 * k, 8, 800, 'rgba(255,255,255,0.55)', 'center', 2);
  }
  // upgrade cards
  function glyph(g, id, cx, cy, s, col) {
    g.save(); g.translate(cx, cy); g.scale(s, s);
    g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2.3; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath();
    switch (id) {
      case 'rapid': for (let i = -1; i <= 1; i++) { g.moveTo(i * 6 - 2.5, 9); g.lineTo(i * 6 + 2.5, -9); } g.stroke(); break;
      case 'power': g.moveTo(3, -12); g.lineTo(-6, 1); g.lineTo(0, 1); g.lineTo(-3, 12); g.lineTo(6, -1); g.lineTo(0, -1); g.closePath(); g.fill(); break;
      case 'twin': g.moveTo(-4.5, 10); g.lineTo(-4.5, -9); g.moveTo(4.5, 10); g.lineTo(4.5, -9); g.stroke();
        g.beginPath(); g.arc(-4.5, -11, 2.2, 0, TAU); g.arc(4.5, -11, 2.2, 0, TAU); g.fill(); break;
      case 'spread': for (let i = -1; i <= 1; i++) { g.moveTo(0, 10); g.lineTo(i * 9, -8); } g.stroke(); break;
      case 'plasma': g.arc(0, 0, 5.5, 0, TAU); g.fill(); g.beginPath(); g.lineWidth = 1.6; g.arc(0, 0, 10.5, 0, TAU); g.stroke(); break;
      case 'homing': g.moveTo(-10, 9); g.quadraticCurveTo(-8, -7, 8, -7); g.stroke();
        g.beginPath(); g.moveTo(3, -12); g.lineTo(9, -7); g.lineTo(3, -2); g.stroke(); break;
      case 'missiles': g.restore(); icon(g, 'rocket', cx, cy, s * 1.05, col); return;
      case 'shield': case 'regen':
        g.moveTo(0, -11); g.lineTo(9, -7); g.lineTo(8.5, 2); g.quadraticCurveTo(6, 9, 0, 12); g.quadraticCurveTo(-6, 9, -8.5, 2); g.lineTo(-9, -7); g.closePath(); g.stroke();
        if (id === 'regen') { g.beginPath(); g.moveTo(1.5, -6.5); g.lineTo(-3.5, 1); g.lineTo(0.5, 1); g.lineTo(-1.5, 7.5); g.lineTo(3.5, -0.5); g.lineTo(-0.5, -0.5); g.closePath(); g.fill(); }
        break;
      case 'hull': for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; if (i) g.lineTo(Math.cos(a) * 11, Math.sin(a) * 11); else g.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); }
        g.closePath(); g.stroke(); g.beginPath(); g.moveTo(0, -5); g.lineTo(0, 5); g.moveTo(-5, 0); g.lineTo(5, 0); g.stroke(); break;
      case 'engine': for (let i = 0; i < 3; i++) { const yy = 8 - i * 7; g.moveTo(-8, yy + 3); g.lineTo(0, yy - 4); g.lineTo(8, yy + 3); } g.stroke(); break;
      case 'magnet': g.lineWidth = 4; g.arc(0, 0, 7.5, Math.PI, 0); g.lineTo(7.5, 9); g.moveTo(-7.5, 0); g.lineTo(-7.5, 9); g.stroke(); break;
      case 'armor': g.moveTo(-10, -8); g.lineTo(10, -8); g.moveTo(-10, -1); g.lineTo(10, -1); g.moveTo(-8, 6); g.lineTo(8, 6); g.moveTo(-5, 12); g.lineTo(5, 12); g.stroke(); break;
      default: g.moveTo(0, -12); g.lineTo(3.5, -3.5); g.lineTo(12, 0); g.lineTo(3.5, 3.5); g.lineTo(0, 12); g.lineTo(-3.5, 3.5); g.lineTo(-12, 0); g.lineTo(-3.5, -3.5); g.closePath(); g.fill();
    }
    g.restore();
  }
  function wrap(g, s, maxW, out) {
    out.length = 0;
    const words = String(s || '').split(/\s+/);
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const tryL = line ? line + ' ' + words[i] : words[i];
      if (line && g.measureText(tryL).width > maxW) { out.push(line); line = words[i]; } else line = tryL;
    }
    if (line) out.push(line);
    return out;
  }
  const wrapOut = [];
  function paintCard(g, w, h, o) {
    const col = css(o.color, CYAN), r = 14 * k;
    glass(g, 0.5, 0.5, w - 1, h - 1, r, null, true);
    g.save(); rr(g, 0.5, 0.5, w - 1, h - 1, r); g.clip();
    const gr = g.createLinearGradient(0, 0, 0, h * 0.62);
    gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = 0.26; g.fillStyle = gr; g.fillRect(0, 0, w, h * 0.62);
    g.globalAlpha = 1; g.fillStyle = col; g.fillRect(0, 0, w, 4 * k);
    g.restore();
    g.globalAlpha = 0.5; g.strokeStyle = col; g.lineWidth = 1.2 * k; rr(g, 0.5, 0.5, w - 1, h - 1, r); g.stroke(); g.globalAlpha = 1;
    const bx = w / 2, by = 46 * k, br = 23 * k;
    g.beginPath(); g.arc(bx, by, br, 0, TAU); g.fillStyle = 'rgba(0,0,0,0.38)'; g.fill();
    g.lineWidth = 2 * k; g.strokeStyle = col; g.stroke();
    g.globalAlpha = 0.3; g.lineWidth = 1 * k; g.beginPath(); g.arc(bx, by, br + 5 * k, 0, TAU); g.stroke(); g.globalAlpha = 1;
    glyph(g, String(o.id || ''), bx, by, k * 1.05, col);
    const name = String(o.name || o.id || '').toUpperCase();
    let fs = 16.5;
    while (fs > 10 && gmeasure(g, name, fs, 900, 1.2) > w - 22 * k) fs -= 0.5;
    gtext(g, name, w / 2, 88 * k, fs, 900, '#ffffff', 'center', 1.2);
    g.font = '500 ' + (11.5 * k) + 'px ' + FONT; if (hasLS) g.letterSpacing = '0px';
    const lines = wrap(g, o.desc, w - 30 * k, wrapOut);
    for (let i = 0; i < lines.length && i < 4; i++) gtext(g, lines[i], w / 2, 110 * k + i * 15 * k, 11.5, 500, 'rgba(230,240,255,0.82)', 'center', 0);
    const lv = o.level | 0, ml = o.maxLevel | 0;
    const lvText = lv > 0 ? 'LEVEL ' + lv + '  →  ' + (lv + 1) : 'NEW SYSTEM';
    g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(18 * k, h - 52 * k, w - 36 * k, 1);
    gtext(g, lvText, w / 2, h - 37 * k, 9.5, 900, col, 'center', 2);
    if (ml > 0 && ml <= 10) {
      const pw = 14 * k, pg = 4 * k, tot = ml * pw + (ml - 1) * pg;
      for (let i = 0; i < ml; i++) {
        const px = w / 2 - tot / 2 + i * (pw + pg);
        g.globalAlpha = i < lv ? 1 : i === lv ? 0.9 : 0.25;
        g.fillStyle = i < lv ? col : i === lv ? '#ffffff' : 'rgba(255,255,255,0.6)';
        g.fillRect(px, h - 24 * k, pw, 4 * k);
      }
      g.globalAlpha = 1;
    } else gtext(g, 'TAP TO INSTALL', w / 2, h - 20 * k, 8, 800, 'rgba(255,255,255,0.42)', 'center', 2);
  }

  // ---------------------------------------------------------------- per-frame pieces
  let fpsN = -1, fpsS = '', bkN = null, qN = null, bkS = '', hudMsS = '', hudMsT = 0;
  let scN = NaN, scS = '0', crN = NaN, crS = '0', bestN = NaN, bestS = '';
  let secKey0 = NaN, secKey1 = null, secKey2 = null, secKey3 = null, secKey4 = null, secS = '';
  let rangeN = NaN, rangeS = '', pauseKey = null, pauseS = '';
  let banT = null, banS = null, banSpr = null, trT = null, trKind = 0;
  let stickR = -1, ghostR = -1;
  let curMode = '', modeT0 = 0, helpT0 = -1e9;
  let ovScN = NaN, ovScS = '', ovBestN = NaN, ovBestS = '';
  const warnCache = new Map();
  const btnCache = {};
  const cardC = [];
  for (let i = 0; i < 3; i++) cardC.push({ id: null, name: null, desc: null, color: null, level: -1, maxLevel: -1, w: 0, h: 0, gen: -1, s: null });

  function blit(s, px, py, a) { x.globalAlpha = a; x.drawImage(s.c, snap(px), snap(py), s.w, s.h); }

  function drawPerf(S) {
    if (S.perfLines === null) return;                 // hidden (Journal → OPTIONS → HIDE PERF PANEL)
    const lines = S.perfLines, n = lines ? Math.min(lines.length, 6) : 0;
    const s = sp(PERF_KEYS[n], L.perfW, (36 + n * 12) * k, paintPerf);
    blit(s, L.perfX, L.perfY, 1);
    const f = S.fps | 0;
    if (f !== fpsN) { fpsN = f; fpsS = f + ' FPS'; }
    const px = L.perfX + 9 * k;
    txt(fpsS, px, L.perfY + 13 * k, F.fps, f >= 55 ? GREEN : f >= 40 ? GOLD : RED, 'left');
    if (S.backend !== bkN || S.quality !== qN || hudMsT <= 0) {
      bkN = S.backend; qN = S.quality; hudMsT = 30;
      hudMsS = (S.backend || '—') + ' · ' + (S.quality || 1) + 'x · HUD ' + api.drawMs.toFixed(2) + ' ms';
    }
    hudMsT--;
    txt(hudMsS, px, L.perfY + 27 * k, F.perf, 'rgba(255,255,255,0.62)', 'left');
    for (let i = 0; i < n; i++) txt(lines[i], px, L.perfY + (40 + i * 12) * k, F.perfS, 'rgba(200,230,255,0.78)', 'left');
    return L.perfY + (36 + n * 12) * k;
  }

  function drawTopBar(S, t) {
    blit(sp('obj', L.obW, L.obH, paintObj), L.obX, L.obY, 1);
    // sector line
    if (S.sector !== secKey0 || S.sectorName !== secKey1 || S.envName !== secKey2 || S.mode !== secKey3 || S.sectorLine !== secKey4) {
      secKey0 = S.sector; secKey1 = S.sectorName; secKey2 = S.envName; secKey3 = S.mode; secKey4 = S.sectorLine;
      secS = S.sectorLine ? S.sectorLine
        : 'SECTOR ' + (S.sector || 1) + (S.sectorName ? '  ·  ' + S.sectorName : '') + (S.mode === 'surface' && S.envName ? '  ·  ' + S.envName : '');
    }
    Tfit(ST.sector, secS, L.obCx, L.obY + 13 * k, 0.5, 1, L.obW - 20 * k);
    const ob = S.objective, ot = ob && ob.text ? ob.text : '';
    if (ot) {
      const maxW = L.obW - 36 * k;
      const st = tsp(ST.obj, ot).tw > maxW ? ST.objS : ST.obj;
      const tw = Math.min(tsp(st, ot).tw, maxW), gx = L.obCx - (tw + 13 * k) / 2, gy = L.obY + 28 * k;
      x.globalAlpha = 1; fill(MAGENTA); x.beginPath();
      x.moveTo(gx + 4 * k, gy - 4.5 * k); x.lineTo(gx + 8.5 * k, gy); x.lineTo(gx + 4 * k, gy + 4.5 * k); x.lineTo(gx - 0.5 * k, gy); x.closePath(); x.fill();
      Tfit(st, ot, gx + 13 * k, gy, 0, 1, maxW);
      const p = clamp(ob.progress || 0, 0, 1);
      if (p > 0) { fill(L.obGrad); x.fillRect(L.obBarX, L.obY + L.obBarY, L.obBarW * p, 4 * k); }
    }
    if (S.hint) {
      const a = 0.78 + 0.22 * Math.sin(t * 3);
      const s = tsp(ST.hint, S.hint), tw = Math.min(s.tw, L.obW - 30 * k), hx = L.obCx - (tw + 10 * k) / 2, hy = L.obY + 56 * k;
      x.globalAlpha = a; lw(1.8 * k); strk(CYAN); x.beginPath();
      x.moveTo(hx, hy - 3.5 * k); x.lineTo(hx + 3.5 * k, hy); x.lineTo(hx, hy + 3.5 * k); x.stroke();
      Tfit(ST.hint, S.hint, hx + 10 * k, hy, 0, a, L.obW - 30 * k);
    }
    // score / credits
    blit(sp('score', L.scW, L.scH, paintScore), L.scX, L.scY, 1);
    if (S.score !== scN) { scN = S.score; scS = grp(S.score); }
    if (S.credits !== crN) { crN = S.credits; crS = grp(S.credits); }
    x.globalAlpha = 1;
    txt(scS, L.scR - 9 * k, L.scY + 13.5 * k, F.score, '#ffffff', 'right');
    txt(crS, L.scR - 9 * k, L.scY + 28 * k, F.credits, GOLD, 'right');
  }

  function topBtn(id, px, face) {
    const p = pressed[id] > 0 ? 1 : 0;
    blit(sp(FACEKEY[face][p], L.tb, L.tb, paintTop, face, p), px, L.tbY, 1);
    regRect(id, px, L.tbY, L.tb, L.tb);
  }
  function actBtn(id, face, cx, cy, r, isP) {
    const p = isP ? 1 : 0, size = 2 * r + 16 * k;
    const s = sp(FACEKEY[face][p], size, size, paintAct, face, p);
    blit(s, cx - s.w / 2, cy - s.h / 2, 1);
    regCircle(id, cx, cy, r);
  }
  function glow(col, cx, cy, size, a) {
    const s = sp(col === GOLD ? 'glowG' : col === RED ? 'glowR' : 'glowC', 96 * k, 96 * k, paintGlow, col);
    x.globalAlpha = a; x.drawImage(s.c, cx - size / 2, cy - size / 2, size, size);
  }
  function drawActions(S, t) {
    const sc = S.showControls || DEF_SC, st = S.settings || DEF_SET;
    if (pressed.fire > 0) glow(CYAN, L.fx, L.fy, L.fr * 3, 0.8);
    actBtn('fire', st.autoFire ? 'fireA' : 'fire', L.fx, L.fy, L.fr, pressed.fire > 0);
    if (S.heat != null && S.heat > 0.01) {                 // Open Reach: primary heat (red while venting)
      x.globalAlpha = 0.95; lw(4 * k); strk(S.venting ? (Math.sin(t * 16) > 0 ? '#ff4a5a' : '#ffb0a0') : S.heat > 0.75 ? '#ff7a4a' : '#ffd25a');
      x.beginPath(); x.arc(L.fx, L.fy, L.fr + 6 * k, Math.PI * 0.75, Math.PI * 0.75 + Math.PI * 1.5 * clamp(S.heat, 0, 1)); x.stroke();
      if (S.venting) T(ST.tag, 'VENTING', L.fx, L.fy - L.fr - 14 * k, 0.5, 1);
      x.globalAlpha = 1;
    }
    // BOOST + energy ring
    const e = clamp(S.energy || 0, 0, 1);
    const boosting = S.boosting !== undefined ? !!S.boosting : (pressed.boost > 0 && e > 0.02);
    const bx = L.boost.x, by = L.boost.y;
    if (boosting) glow(GOLD, bx, by, L.sr * 3.4, 0.6 + 0.4 * Math.sin(t * 14));
    actBtn('boost', S.throttleMode ? 'thrust' : 'boost', bx, by, L.sr, boosting || pressed.boost > 0);
    if (S.throttleMode) drawThrottle(S, bx, by);
    if (e > 0.005) {
      x.globalAlpha = 0.95; lw(3 * k); strk(e < 0.2 ? '#ff7a4a' : GOLD);
      x.beginPath(); x.arc(bx, by, L.sr + 4.5 * k, -Math.PI / 2, -Math.PI / 2 + TAU * e); x.stroke();
    }
    // MISSILE: ammo + lock state
    const m = S.missiles | 0, lk = S.lock, lp = lk ? clamp(lk.progress || 0, 0, 1) : 0, locked = lp >= 1 && m > 0;
    const mx = L.missile.x, my = L.missile.y;
    if (locked) glow(GOLD, mx, my, L.sr * 3.4, 0.55 + 0.35 * Math.sin(t * 10));
    actBtn('missile', m > 0 ? 'missile' : 'missileE', mx, my, L.sr, pressed.missile > 0);
    if (lp > 0 && m > 0) {
      x.globalAlpha = locked ? 1 : 0.9; lw(3 * k); strk(GOLD);
      x.beginPath(); x.arc(mx, my, L.sr + 4.5 * k, -Math.PI / 2, -Math.PI / 2 + TAU * lp); x.stroke();
    }
    x.globalAlpha = 1;
    txt(istr(m), mx, my + 13 * k, F.btnNum, m > 0 ? '#ffffff' : 'rgba(255,255,255,0.4)', 'center');
    if (locked) T(ST.tag, 'LOCK', mx, my - L.sr - 11 * k, 0.5, 1);
    // situational buttons
    const bf = S.throttleMode ? 'slow' : 'brake';
    if (sc.brake && sc.jump) {
      actBtn('brake', bf, L.sit.x, L.sit.y, L.sr, pressed.brake > 0);
      actBtn('jump', 'jump', L.sit2.x, L.sit2.y, L.sr, pressed.jump > 0);
    } else if (sc.jump) actBtn('jump', 'jump', L.sit.x, L.sit.y, L.sr, pressed.jump > 0);
    else if (sc.brake) actBtn('brake', bf, L.sit.x, L.sit.y, L.sr, pressed.brake > 0);
    // campaign context action (DOCK / BOARD / LAND / LAUNCH / EXIT …): a pill above the thumb cluster
    if (S.useLabel) {
      const topY = sc.brake && sc.jump && L.sit2 ? Math.min(L.sit.y, L.sit2.y) : L.sit.y;           // above whichever situational button is highest
      const w = Math.max(132, 34 + S.useLabel.length * 10.5) * k, h = 38 * k, ux = L.fx + L.fr - w, uy = Math.max(L.tbY + L.tb + 34 * k, topY - L.sr - h - 16 * k);
      glow(CYAN, ux + w / 2, uy + h / 2, w * 1.3, 0.35 + 0.2 * Math.sin(t * 5));
      rectBtn('use', ux, uy, w, h, S.useLabel, 1, 1, true);
    }
  }
  // ---- Open Reach cockpit instrument: one small panel that changes with what you are doing ----
  function bar(px, py, w, h, f, col) {
    x.globalAlpha = 0.85; fill('rgba(255,255,255,0.14)'); x.fillRect(px, py, w, h);
    x.globalAlpha = 1; fill(col); x.fillRect(px, py, w * clamp(f || 0, 0, 1), h);
  }
  function drawInstrument(S, t) {
    const I = S.instrument;
    if (!I) return;
    // above the dash and clear of the radar
    const w = 236 * k, h = 50 * k, px = W / 2 - w / 2, py = Math.min(H * 0.69, L.wY - h - 10 * k, L.radCy - L.radR - h - 6 * k);
    x.globalAlpha = 0.78; fill('rgba(4,10,22,0.82)'); x.fillRect(px, py, w, h);
    x.globalAlpha = 1; fill(CYAN); x.fillRect(px, py, 3 * k, h);
    const tx = px + 12 * k, ty = py + 13 * k, bw = w - 24 * k;
    switch (I.kind) {
      case 'survey': {
        T(ST.tag, 'SURVEY · ' + (I.label || ''), tx, ty, 0, 1);
        // waveform: amplitude follows signal strength, so the survey reads with the sound off
        x.globalAlpha = 0.9; lw(1.6 * k); strk(I.strength > 0.95 ? '#6dff9a' : '#9fd8ff'); x.beginPath();
        for (let i = 0; i <= 40; i++) { const xx = tx + bw * i / 40, yy = py + 28 * k + Math.sin(i * 0.8 + t * 9) * 7 * k * clamp(I.strength, 0.08, 1) * (0.6 + 0.4 * Math.sin(i * 0.31 + t * 3)); if (i) x.lineTo(xx, yy); else x.moveTo(xx, yy); }
        x.stroke();
        bar(tx, py + 40 * k, bw, 4 * k, I.progress, '#6dff9a');
        break;
      }
      case 'tow': {
        txt('TOW · ' + I.dist + ' m TO ZONE', tx, ty, F.tiny, GOLD, 'left');
        bar(tx, py + 24 * k, bw * 0.62, 6 * k, I.tension, I.tension > 0.8 ? '#ff7a4a' : '#ffd25a');
        T(ST.label, 'CABLE', tx, py + 38 * k, 0, 0.8);
        // swing arrow: which way the load will swing
        const ax = tx + bw * 0.82, ay = py + 30 * k, d = clamp(I.swing, -1, 1);
        lw(3 * k); strk(Math.abs(d) > 0.6 ? '#ff7a4a' : '#9fd8ff'); x.beginPath(); x.moveTo(ax - 18 * k, ay); x.lineTo(ax + 18 * k, ay); x.stroke();
        fill('#ffffff'); x.beginPath(); x.arc(ax + d * 18 * k, ay, 4.5 * k, 0, TAU); x.fill();
        break;
      }
      case 'rescue': {
        T(ST.tag, 'RESCUE · ABOARD ' + I.aboard + '/' + I.of, tx, ty, 0, 1);
        bar(tx, py + 26 * k, bw, 6 * k, 1 - I.shake, I.shake > 0.6 ? '#ff7a4a' : '#6dff9a');
        T(ST.label, I.shake > 0.6 ? 'CABIN SHAKING: GENTLER' : 'CABIN STEADY', tx, py + 41 * k, 0, 0.85);
        break;
      }
      case 'escort': {
        T(ST.tag, 'ESCORT' + (I.jammed ? ' · JAMMED' : ''), tx, ty, 0, 1);
        const n = I.ships.length, gw = (bw - (n - 1) * 6 * k) / Math.max(1, n);
        for (let i = 0; i < n; i++) bar(tx + i * (gw + 6 * k), py + 26 * k, gw, 8 * k, I.ships[i], I.ships[i] > 0.4 ? '#ffc857' : '#ff4a5a');
        break;
      }
      case 'race': {
        T(ST.tag, 'GATE ' + Math.min(I.gate + 1, I.of) + '/' + I.of + (I.par ? '  ·  PAR ' + I.par + ' s' : ''), tx, ty, 0, 1);
        txt(I.time.toFixed(1) + ' s', tx, py + 34 * k, F.btnNum, I.par && I.time > I.par ? '#ff9a3c' : '#ffffff', 'left');
        break;
      }
      case 'window': {
        T(ST.tag, I.open ? 'OPEN · GO NOW' : 'SHUT · WAIT', tx, ty, 0, 1);
        bar(tx, py + 26 * k, bw, 8 * k, clamp(I.left / 15, 0, 1), I.open ? '#6dff9a' : '#ff9a3c');
        txt(istr(Math.ceil(I.left)) + ' s', tx + bw, py + 42 * k, F.tiny, '#ffffff', 'right');
        break;
      }
      case 'glide': {
        T(ST.tag, (I.engine ? 'ENGINE ON: CUT THROTTLE' : 'ENGINE OFF') + (I.lift ? ' · LIFT' : ''), tx, ty, 0, 1);
        bar(tx, py + 26 * k, bw, 6 * k, I.progress, I.near ? '#6dff9a' : '#9fd8ff');
        T(ST.label, I.near ? 'BESIDE IT' : 'FLY CLOSER', tx, py + 41 * k, 0, 0.85);
        break;
      }
      case 'dock': {
        txt('MANUAL DOCKING · ' + Math.round(I.dist) + ' m', tx, ty, F.tiny, GOLD, 'left');
        const cs = I.closing, ok = cs < 10;
        txt('CLOSING ' + cs.toFixed(1) + ' m/s', tx, py + 32 * k, F.tiny, ok ? '#6dff9a' : '#ff9a3c', 'left');
        bar(tx + bw * 0.55, py + 26 * k, bw * 0.45, 6 * k, I.align, I.align > 0.85 ? '#6dff9a' : '#ffd25a');
        T(ST.label, 'ALIGN', tx + bw * 0.55, py + 41 * k, 0, 0.85);
        // alignment rings around the reticle
        const r0 = 26 * k, off = (1 - I.align) * 30 * k;
        x.globalAlpha = 0.8; lw(2 * k); strk(I.align > 0.85 ? '#6dff9a' : '#ffd25a');
        x.beginPath(); x.arc(W / 2, H / 2, r0, 0, TAU); x.stroke();
        x.beginPath(); x.arc(W / 2 + off * Math.cos(t), H / 2 + off * Math.sin(t), r0 * 0.6, 0, TAU); x.stroke();
        x.globalAlpha = 1;
        break;
      }
    }
    x.globalAlpha = 1;
  }
  // transfer cruise route bar (Open Reach)
  function drawCruise(S, t) {
    const c = S.cruise; if (!c) return;
    const w = 300 * k, px = W / 2 - w / 2, py = L.tbY + L.tb + 40 * k;
    x.globalAlpha = 0.78; fill('rgba(4,10,22,0.82)'); x.fillRect(px - 8 * k, py - 14 * k, w + 16 * k, 40 * k);
    bar(px, py + 6 * k, w, 4 * k, c.k, CYAN);
    x.globalAlpha = 1; fill('#ffffff'); x.beginPath(); x.arc(px + w * clamp(c.k, 0, 1), py + 8 * k, 4 * k, 0, TAU); x.fill();
    txt(c.from, px, py - 4 * k, F.tiny, '#cfe6ff', 'left');
    txt(c.to + '  ·  ' + Math.ceil(c.eta) + ' s', px + w, py - 4 * k, F.tiny, '#cfe6ff', 'right');
    if (c.signal) txt('SIGNAL: ' + c.signal, W / 2, py + 22 * k, F.tiny, Math.sin(t * 8) > 0 ? '#ffd25a' : '#ffffff', 'center');
  }
  // power preset pill under the top buttons (campaign)
  function drawPower(S) {
    if (!campaignMode || S.preset == null) return;
    const w = L.tb * 2 + 7 * k, h = 22 * k, px = L.hangarX, py = L.tbY + L.tb + 6 * k;
    rectBtn('pwr', px, py, w, h, 'PWR · ' + (S.presetName || 'BAL'), 0, 1, true);
  }
  // manual throttle gauge next to THRUST: −30 % (reverse) … 100 %, a tick at zero
  function drawThrottle(S, bx, by) {
    const h = L.sr * 3, w = 7 * k, gx = bx - L.sr - 16 * k, gy0 = by + L.sr, gy1 = gy0 - h;
    const thr = clamp(S.throttle || 0, -0.3, 1), z = gy0 - h * (0.3 / 1.3), yv = gy0 - h * ((thr + 0.3) / 1.3);
    x.globalAlpha = 0.8; fill('rgba(4,10,22,0.7)'); x.fillRect(gx - 2 * k, gy1 - 2 * k, w + 4 * k, h + 4 * k);
    x.globalAlpha = 1; fill(thr >= 0 ? (S.boosting ? '#fff0b8' : GOLD) : '#7fd0ff');
    x.fillRect(gx, Math.min(z, yv), w, Math.abs(z - yv));
    fill('#ffffff'); x.fillRect(gx - 3 * k, z - 0.75 * k, w + 6 * k, 1.5 * k);
    txt(istr(Math.round(thr * 100)) + '%', gx + w / 2, gy1 - 9 * k, F.tiny, '#ffffff', 'center');
  }

  function segBar(px, py, f, col, a) {
    if (!(f > 0)) return;
    x.globalAlpha = a; fill(col); x.beginPath();
    for (let i = 0; i < 10; i++) {
      const s0 = i / 10;
      if (f <= s0) break;
      x.rect(px + i * (L.segW + L.segGap), py, Math.min(1, (f - s0) * 10) * L.segW, L.segH);
    }
    x.fill();
  }
  function drawDash(S, t) {
    const wl = sp('wingL', L.wingW, L.wingH, paintWingL), wr = sp('wingR', L.wingW, L.wingH, paintWingR);
    blit(wl, L.lwX, L.wY, 1); blit(wr, L.rwX, L.wY, 1);
    // shield + hull
    const shF = S.maxShield > 0 ? clamp((S.shield || 0) / S.maxShield, 0, 1) : 0;
    const huF = S.maxHull > 0 ? clamp((S.hull || 0) / S.maxHull, 0, 1) : 0;
    segBar(L.lwX + 12 * k, L.wY + 17 * k, shF, BLUE, 1);
    const crit = huF <= 0.28;
    segBar(L.lwX + 12 * k, L.wY + 39 * k, huF, huF > 0.55 ? GREEN : crit ? RED : GOLD, crit ? 0.55 + 0.45 * Math.sin(t * 9) : 1);
    x.globalAlpha = 1;
    const vx = L.lwX + L.wingW - 12 * k;
    txt(istr(Math.ceil(S.shield || 0)), vx, L.wY + 11 * k, F.val, shF > 0 ? '#d6ebff' : 'rgba(255,120,130,0.9)', 'right');
    txt(istr(Math.ceil(S.hull || 0)), vx, L.wY + 33 * k, F.val, crit ? '#ff8a96' : '#e4ffe9', 'right');
    // speed / altitude
    const rx = L.rwX, ry = L.wY;
    txt(istr(S.speed || 0), rx + 66 * k, ry + 13.5 * k, F.num, '#ffffff', 'right');
    if (S.altitude != null) {
      T(ST.alt, 'ALT', rx + 94 * k, ry + 13 * k, 0, 1);
      x.globalAlpha = 1;
      txt(istr(Math.max(0, S.altitude)), rx + L.wingW - 12 * k, ry + 13.5 * k, F.val, '#ffffff', 'right');
      const ea = S.exitAltitude || 420, af = clamp(S.altitude / ea, 0, 1);
      fill('rgba(255,255,255,0.12)'); x.fillRect(rx + 94 * k, ry + 20 * k, L.wingW - 106 * k, 2 * k);
      fill(af >= 1 ? GREEN : CYAN); x.fillRect(rx + 94 * k, ry + 20 * k, (L.wingW - 106 * k) * af, 2 * k);
    }
    // boost energy
    const e = clamp(S.energy || 0, 0, 1);
    if (e > 0) {
      const boosting = S.boosting !== undefined ? !!S.boosting : (pressed.boost > 0 && e > 0.02);
      x.globalAlpha = 1; fill(boosting ? '#fff0b8' : e < 0.2 ? '#ff7a4a' : GOLD);
      x.fillRect(rx + 50 * k, ry + 27 * k, (L.wingW - 62 * k) * e, 6 * k);
    }
    // weapon + missile pips
    const mm = S.maxMissiles | 0, mcount = S.missiles | 0;
    let pipsW = 0;
    if (mm > 0 && mm <= 10) {
      const pw = 4 * k, pg = 2.5 * k, ex = rx + L.wingW - 12 * k;
      pipsW = mm * pw + (mm - 1) * pg;
      const x0 = ex - pipsW, py = ry + 41.5 * k;
      x.globalAlpha = 1; fill('rgba(255,255,255,0.15)'); x.beginPath();
      for (let i = mcount; i < mm; i++) x.rect(x0 + i * (pw + pg), py, pw, 9 * k);
      x.fill();
      if (mcount > 0) { fill(ORANGE); x.beginPath(); for (let i = 0; i < mcount && i < mm; i++) x.rect(x0 + i * (pw + pg), py, pw, 9 * k); x.fill(); }
    } else if (mm > 0) {
      x.globalAlpha = 1; txt(istr(mcount), rx + L.wingW - 12 * k, ry + 46 * k, F.val, ORANGE, 'right');
      pipsW = 20 * k;
    }
    if (S.weaponName) Tfit(ST.weapon, S.weaponName, rx + 12 * k, ry + 46 * k, 0, 1, L.wingW - 30 * k - pipsW);
    drawRadar(S);
  }
  function drawRadar(S) {
    const R = L.radR, cx = L.radCx, cy = L.radCy;
    const s = sp('radar', 2 * R + 4 * k, 2 * R + 4 * k, paintRadar);
    blit(s, cx - s.w / 2, cy - s.h / 2, 1);
    const rd = S.radar, bl = rd && rd.blips, n = bl ? bl.length : 0;
    if (n) {
      const rr2 = R - 6 * k, q1 = 1.6 * k, q2 = 2.2 * k, q3 = 4 * k;
      for (let pass = 0; pass < 6; pass++) {
        let any = false;
        x.beginPath();
        for (let i = 0; i < n; i++) {
          const b = bl[i];
          let kp = BLIP[b.kind]; if (kp === undefined) kp = 1;
          if (kp !== pass) continue;
          let bx = b.x || 0, by = b.y || 0;
          const m = bx * bx + by * by;
          if (m > 1) { const q = 1 / Math.sqrt(m); bx *= q; by *= q; }
          const px = cx + bx * rr2, py = cy - by * rr2;
          if (pass === 0) { x.moveTo(px + 5 * k, py); x.arc(px, py, 5 * k, 0, TAU); }
          else if (pass === 1) x.rect(px - q1, py - q1, 2 * q1, 2 * q1);
          else if (pass === 2) { x.moveTo(px + 3.5 * k, py); x.arc(px, py, 3.5 * k, 0, TAU); }
          else if (pass === 3) x.rect(px - q2, py - q2, 2 * q2, 2 * q2);
          else if (pass === 5) { x.moveTo(px, py - q2 * 1.3); x.lineTo(px + q2 * 1.3, py); x.lineTo(px, py + q2 * 1.3); x.lineTo(px - q2 * 1.3, py); x.closePath(); }
          else { x.moveTo(px, py - q3); x.lineTo(px + q3, py); x.lineTo(px, py + q3); x.lineTo(px - q3, py); x.closePath(); }
          any = true;
        }
        if (!any) continue;
        x.globalAlpha = 1;
        if (pass === 2) { lw(1.6 * k); strk(CYAN); x.stroke(); } else { fill(BLIP_COL[pass]); x.fill(); }
      }
    }
    if (rd && rd.range !== rangeN) { rangeN = rd.range; rangeS = dstr(rd.range); }
    if (rangeS) T(ST.label, rangeS, cx, cy + R - 11 * k, 0.5, 0.85);
  }

  function bracketH(g) { return clamp((g.size || 10) + 4 * k, 10 * k, 120 * k); }
  function drawTargets(S) {
    const ts = S.targets, n = ts ? ts.length : 0;
    if (!n) return;
    for (let pass = 0; pass < 3; pass++) {
      let any = false;
      x.beginPath();
      for (let i = 0; i < n; i++) {
        const g = ts[i];
        if (!g.onScreen) continue;
        const cls = g.locked ? 2 : g.isObjective ? 1 : 0;
        if (cls !== pass) continue;
        const h = bracketH(g), l = Math.max(4 * k, h * 0.36);
        const x0 = g.x - h, x1 = g.x + h, y0 = g.y - h, y1 = g.y + h;
        x.moveTo(x0, y0 + l); x.lineTo(x0, y0); x.lineTo(x0 + l, y0);
        x.moveTo(x1 - l, y0); x.lineTo(x1, y0); x.lineTo(x1, y0 + l);
        x.moveTo(x1, y1 - l); x.lineTo(x1, y1); x.lineTo(x1 - l, y1);
        x.moveTo(x0 + l, y1); x.lineTo(x0, y1); x.lineTo(x0, y1 - l);
        if (cls === 1) { const dy = y0 - 8 * k; x.moveTo(g.x, dy - 4 * k); x.lineTo(g.x + 4 * k, dy); x.lineTo(g.x, dy + 4 * k); x.lineTo(g.x - 4 * k, dy); x.closePath(); }
        any = true;
      }
      if (!any) continue;
      x.globalAlpha = 1; lw(3.6 * k); strk('rgba(0,0,0,0.38)'); x.stroke();
      lw((pass === 2 ? 2.2 : 1.6) * k); strk(TCOL[pass]); x.stroke();
      if (pass === 1) { fill(MAGENTA); x.fill(); }
    }
    // hp bars; distance labels are collected and drawn as direct text in two batched passes (shadow, then text)
    let labels = 0;
    for (let i = 0; i < n; i++) {
      const g = ts[i];
      if (!g.onScreen) continue;
      const h = bracketH(g), cls = g.locked ? 2 : g.isObjective ? 1 : 0;
      let y = g.y + h + 5 * k;
      const hp = g.hpFrac;
      if (hp >= 0 && hp < 0.999) {
        const bw = Math.max(20 * k, h * 1.3), bx = g.x - bw / 2;
        x.globalAlpha = 0.9; fill('rgba(0,0,0,0.55)'); x.fillRect(bx - 1, y - 1, bw + 2, 3.5 * k + 2);
        fill(cls === 0 ? '#ff6a78' : TCOL[cls]); x.fillRect(bx, y, bw * hp, 3.5 * k);
        y += 5 * k;
      }
      if (g.dist > 0 && labels < LBL_MAX && (h > 11 * k || cls > 0)) { lblX[labels] = g.x; lblY[labels] = y + 6 * k; lblS[labels] = dstr(g.dist); labels++; }
    }
    drawLabels(labels);
  }
  const LBL_MAX = 16, lblX = new Float32Array(LBL_MAX), lblY = new Float32Array(LBL_MAX), lblS = [];
  for (let i = 0; i < LBL_MAX; i++) lblS.push('');
  function drawLabels(n) {        // one batched path of dark pills, then one text pass (no per-label state changes)
    if (!n) return;
    const ph = 11 * k, cw = 5.1 * k, pad = 7 * k;
    x.globalAlpha = 1; x.beginPath();
    for (let i = 0; i < n; i++) {
      const w = lblS[i].length * cw + pad, px = lblX[i] - w / 2, py = lblY[i] - ph / 2;
      if (x.roundRect) x.roundRect(px, py, w, ph, ph / 2); else x.rect(px, py, w, ph);
    }
    fill('rgba(4,8,18,0.55)'); x.fill();
    for (let i = 0; i < n; i++) txt(lblS[i], lblX[i], lblY[i] + 0.5, F.tiny, 'rgba(255,240,250,0.95)', 'center');
  }
  function drawArrows(S) {
    const ts = S.targets, n = ts ? ts.length : 0;
    if (!n) return;
    const cx = W / 2, cy = H / 2;
    const tip = 10 * k, back = 4 * k, wing = 6.5 * k;
    for (let pass = 0; pass < 3; pass++) {
      let any = false;
      x.beginPath();
      for (let i = 0; i < n; i++) {
        const g = ts[i];
        if (g.onScreen) continue;
        const cls = g.locked ? 2 : g.isObjective ? 1 : 0;
        if (cls !== pass) continue;
        const a = g.angle || 0, c = Math.cos(a), s = Math.sin(a);
        const r = arrowR(c, s), px = cx + c * r, py = cy + s * r;
        x.moveTo(px + c * tip, py + s * tip);
        x.lineTo(px - c * back - s * wing, py - s * back + c * wing);
        x.lineTo(px - c * 1 * k, py - s * 1 * k);
        x.lineTo(px - c * back + s * wing, py - s * back - c * wing);
        x.closePath();
        any = true;
      }
      if (!any) continue;
      x.globalAlpha = 0.95; lw(3 * k); strk('rgba(0,0,0,0.4)'); x.stroke(); fill(TCOL[pass]); x.fill();
    }
    let labels = 0;
    for (let i = 0; i < n && labels < LBL_MAX; i++) {
      const g = ts[i];
      if (g.onScreen || !(g.isObjective || g.locked) || !(g.dist > 0)) continue;
      const a = g.angle || 0, c = Math.cos(a), s = Math.sin(a);
      const r = arrowR(c, s) - 18 * k;
      lblX[labels] = cx + c * r; lblY[labels] = cy + s * r; lblS[labels] = dstr(g.dist); labels++;
    }
    drawLabels(labels);
  }
  function arrowR(c, s) {      // distance from the screen centre to the (quadrant-wise) ellipse along (c, s)
    const ax = c >= 0 ? L.arrR : L.arrL, ay = s >= 0 ? L.arrD : L.arrU;
    return 1 / Math.sqrt((c * c) / (ax * ax) + (s * s) / (ay * ay));
  }
  function diamondPath(cx, cy, r, rot) {
    const c = Math.cos(rot) * r, s = Math.sin(rot) * r;
    x.beginPath(); x.moveTo(cx + s, cy - c); x.lineTo(cx + c, cy + s); x.lineTo(cx - s, cy + c); x.lineTo(cx - c, cy - s); x.closePath();
  }
  function drawLock(S, t) {
    const lk = S.lock;
    if (!lk) return;
    const p = clamp(lk.progress || 0, 0, 1), locked = p >= 1, cx = lk.x, cy = lk.y;
    const sz = locked ? (15 + 1.6 * Math.sin(t * 12)) * k : (42 - 25 * p) * k;
    const rot = locked ? 0 : (1 - p) * 2.6;
    diamondPath(cx, cy, sz, rot);
    x.globalAlpha = locked ? 1 : 0.5 + 0.5 * p;
    lw(4.2 * k); strk('rgba(0,0,0,0.35)'); x.stroke();
    lw((locked ? 2.4 : 1.7) * k); strk(GOLD); x.stroke();
    if (locked) {
      diamondPath(cx, cy, sz * 0.42, 0); x.globalAlpha = 0.45; fill(GOLD); x.fill();
      T(ST.locked, 'LOCKED', cx, cy - sz - 9 * k, 0.5, 1);
    } else {
      x.globalAlpha = 0.85; lw(2.2 * k); strk(GOLD); x.beginPath();
      x.arc(cx, cy, sz + 6 * k, -Math.PI / 2, -Math.PI / 2 + TAU * p); x.stroke();
    }
  }
  function drawDamage(S) {
    const dd = S.damageDirs, n = dd ? dd.length : 0;
    if (!n) return;
    const cx = W / 2, cy = H / 2, R = L.dmgR;
    x.lineCap = 'butt';
    for (let i = 0; i < n; i++) {
      const d = dd[i], a = clamp(d.alpha || 0, 0, 1);
      if (a <= 0.01) continue;
      const ang = (d.angle || 0) - Math.PI / 2;      // 0 = top, clockwise -> canvas angle
      x.beginPath(); x.arc(cx, cy, R, ang - 0.34, ang + 0.34);
      x.globalAlpha = a * 0.22; lw(9 * k); strk(RED); x.stroke();
      x.globalAlpha = a * 0.95; lw(2.6 * k); strk('#ff5a6e'); x.stroke();
      x.beginPath(); x.arc(cx, cy, R, ang - 0.15, ang + 0.15);
      lw(5 * k); x.stroke();
      x.beginPath(); x.arc(cx, cy, R - 5.5 * k, ang - 0.1, ang + 0.1);
      x.globalAlpha = a * 0.9; lw(1.4 * k); strk('#ffd6dc'); x.stroke();
    }
    x.lineCap = 'round';
  }
  function drawVignette(S, t) {
    const hf = S.maxHull > 0 ? (S.hull || 0) / S.maxHull : 1;
    let a = 0;
    if (hf > 0 && hf < 0.3) a = 0.2 + 0.6 * (0.3 - hf) + 0.14 * Math.sin(t * 6);
    const dd = S.damageDirs;
    if (dd) for (let i = 0; i < dd.length; i++) { const v = (dd[i].alpha || 0); const q = v * v * 0.45; if (q > a) a = q; }
    if (a > 0.01) { x.globalAlpha = clamp(a, 0, 1); fill(L.vig); x.fillRect(0, 0, W, H); }
  }
  function drawStick(S, t) {
    const j = S.joystick;
    if (j && j.radius > 0) {
      const R = j.radius;
      if (Math.abs(R - stickR) > 0.5) { stickR = R; sprites.delete('stickB'); sprites.delete('stickK'); }
      const b = sp('stickB', 2 * R + 8 * k, 2 * R + 8 * k, paintStickBase, R), kn = sp('stickK', R * 0.84 + 6 * k, R * 0.84 + 6 * k, paintKnob, R);
      blit(b, j.ox - b.w / 2, j.oy - b.h / 2, 0.95);
      let dx = j.x - j.ox, dy = j.y - j.oy;
      const m = Math.sqrt(dx * dx + dy * dy);
      if (m > R) { dx *= R / m; dy *= R / m; }
      if (m > 3) {
        const a = Math.atan2(dy, dx);
        x.globalAlpha = Math.min(1, m / R) * 0.9; lw(3 * k); strk(CYAN);
        x.beginPath(); x.arc(j.ox, j.oy, R, a - 0.45, a + 0.45); x.stroke();
      }
      blit(kn, j.ox + dx - kn.w / 2, j.oy + dy - kn.h / 2, 1);
      return;
    }
    const st = S.settings || DEF_SET, age = (S.t || 0) - helpT0;
    if (st.tilt || age > 8 || S.mode === 'transition') return;
    const a = age < 6.5 ? 1 : (8 - age) / 1.5;
    const R = Math.min(70, H * 0.16);
    if (Math.abs(R - ghostR) > 0.5) { ghostR = R; sprites.delete('stickG'); }
    const b = sp('stickG', 2 * R + 8 * k, 2 * R + 8 * k, paintStickBase, R);
    const pulse = 0.3 + 0.12 * Math.sin(t * 4);
    blit(b, L.ghostX - b.w / 2, L.ghostY - b.h / 2, pulse * a);
    T(ST.steer, 'DRAG TO STEER', L.ghostX, L.ghostY + R + 14 * k, 0.5, 0.85 * a);
  }
  function drawNotices(S, y0) {
    const ns = S.notices, n = ns ? Math.min(ns.length, 5) : 0;
    let y = y0;
    for (let i = 0; i < n; i++) {
      const no = ns[i], a = clamp(no.alpha == null ? 1 : no.alpha, 0, 1);
      if (a <= 0.01 || !no.text) continue;
      x.globalAlpha = a; fill(L.noteGrad); x.fillRect(L.noteX, y, L.noteW, L.noteH);
      fill(css(no.color, CYAN)); x.fillRect(L.noteX, y, 3 * k, L.noteH);
      Tfit(ST.notice, no.text, L.noteX + 11 * k, y + L.noteH / 2, 0, a, L.noteW - 24 * k);
      y += L.noteH + 4 * k;
    }
  }
  function warnSprite(str) {
    let s = warnCache.get(str);
    if (s === undefined) {
      const red = RX_RED.test(str);
      const tw = gmeasure(meas, str.toUpperCase(), 11.5, 900, 2.5);
      s = mk(tw + 40 * k, 24 * k);
      paintWarn(s.g, tw + 40 * k, 24 * k, str.toUpperCase(), red);
      if (warnCache.size >= 24) warnCache.clear();
      warnCache.set(str, s);
    }
    return s;
  }
  function drawWarnings(S, t) {
    const ws = S.warnings, b = S.banner;
    const n = ws ? Math.min(ws.length, b && b.alpha > 0.01 && b.text ? 1 : 3) : 0;   // a banner leaves room for one
    if (!n) return;
    const a = 0.62 + 0.38 * Math.sin(t * 7);
    for (let i = 0; i < n; i++) {
      if (!ws[i]) continue;
      const s = warnSprite(ws[i]);
      blit(s, W / 2 - s.w / 2, L.warnY + i * 27 * k - s.h / 2, a);
    }
  }
  function drawBanner(S) {
    const b = S.banner;
    if (!b || !(b.alpha > 0.01) || !b.text) return;
    if (b.text !== banT || (b.sub || '') !== banS || !banSpr) {
      banT = b.text; banS = b.sub || '';
      const T1 = String(banT).toUpperCase(), T2 = String(banS).toUpperCase();
      const w = Math.min(W - 20 * k, Math.max(gmeasure(meas, T1, 30, 900, 8) + 40 * k, gmeasure(meas, T2, 11, 800, 6) + 200 * k));
      banSpr = mk(w, 64 * k);
      paintBanner(banSpr.g, w, 64 * k, T1, T2);
    }
    const top = S.warnings && S.warnings.length ? L.warnY + 14 * k : L.warnY - 8 * k;
    blit(banSpr, W / 2 - banSpr.w / 2, top, clamp(b.alpha, 0, 1));
  }
  function drawReticle(S) {
    const s = sp('ret', 48 * k, 48 * k, paintReticle);
    const ax = S.aim && S.aim.x > 0 ? S.aim.x : W / 2, ay = S.aim && S.aim.y > 0 ? S.aim.y : H / 2;
    blit(s, ax - s.w / 2, ay - s.h / 2, 1);
  }
  function drawTransition(S) {
    const tr = S.transition, a = clamp(tr.alpha || 0, 0, 1), t = S.t || 0;
    if (a <= 0.003) return;
    if (tr.text !== trT) { trT = tr.text; trKind = !trT ? 0 : RX_HYPER.test(trT) ? 1 : RX_ATMOS.test(trT) ? 2 : 0; }
    x.globalAlpha = a * 0.9; fill('#02040b'); x.fillRect(0, 0, W, H);
    x.globalAlpha = a; fill(L.trGrad[trKind]); x.fillRect(0, 0, W, H);
    if (trKind === 1) {
      const cx = W / 2, cy = H / 2, R = Math.sqrt(cx * cx + cy * cy);
      x.beginPath();
      for (let i = 0; i < NSTREAK; i++) {
        const f = (t * stS[i] * 0.8 + stO[i]) % 1, r0 = R * (0.06 + f * f * 1.05), r1 = r0 + R * (0.04 + f * 0.32);
        const c = Math.cos(stA[i]), s = Math.sin(stA[i]);
        x.moveTo(cx + c * r0, cy + s * r0); x.lineTo(cx + c * r1, cy + s * r1);
      }
      x.globalAlpha = a * 0.75; lw(1.6 * k); strk('rgba(200,245,255,0.9)'); x.stroke();
    }
    if (tr.text) {
      const ty = H * 0.46;
      T(ST.trans, tr.text, W / 2, ty, 0.5, a);
      const w = 220 * k * (0.35 + 0.65 * a);
      x.globalAlpha = a * 0.85; fill(trKind === 2 ? ORANGE : CYAN); x.fillRect(W / 2 - w / 2, ty + 22 * k, w, 2 * k);
      const sub = trKind === 2 ? S.envName : trKind === 0 ? S.sectorName : '';
      if (sub) T(ST.transSub, sub, W / 2, ty + 38 * k, 0.5, a * 0.9);
    }
  }

  // ---------------------------------------------------------------- screens
  function rectBtn(id, px, py, w, h, label, kind, a, reg) {
    let c = btnCache[id];
    if (!c) c = btnCache[id] = { label: '', w: 0, h: 0, kind: -1, gen: -1, s0: null, s1: null };
    if (c.label !== label || c.w !== w || c.h !== h || c.kind !== kind || c.gen !== gen) {
      c.label = label; c.w = w; c.h = h; c.kind = kind; c.gen = gen; c.s0 = c.s1 = null;
    }
    const p = pressed[id] > 0;
    let s = p ? c.s1 : c.s0;
    if (!s) { s = mk(w, h); paintRectBtn(s.g, w, h, label, kind, p); if (p) c.s1 = s; else c.s0 = s; }
    blit(s, px, py, a);
    if (reg) regRect(id, px, py, w, h);
  }
  function drawMenu(S) {
    const st = S.settings || DEF_SET;
    x.globalAlpha = 1; fill(L.menuGrad); x.fillRect(0, 0, W, H);
    const lx = L.mLX;
    const tl = sp('title', 440 * k, 100 * k, paintTitle);
    blit(tl, lx - tl.w / 2, L.mY - 12 * k, 1);
    if (S.best > 0) {
      if (S.best !== bestN) { bestN = S.best; bestS = 'BEST  ' + grp(S.best); }
      T(ST.best, bestS, lx, L.mY + 94 * k, 0.5, 1);
    }
    // story campaign first, the classic endless run underneath (+ NEW CAMPAIGN when a save exists)
    rectBtn('campaign', lx - L.mStartW / 2, L.mStartY, L.mStartW, L.mStartH, S.campaignLabel || 'CAMPAIGN', 2, 1, true);
    const ry = L.mStartY + L.mStartH + 10 * k, rh = 38 * k;
    if (S.hasSave) {
      const hw = (L.mStartW - 10 * k) / 2;
      rectBtn('start', lx - L.mStartW / 2, ry, hw, rh, 'ENDLESS', 0, 1, true);
      rectBtn('newCampaign', lx - L.mStartW / 2 + hw + 10 * k, ry, hw, rh, 'NEW GAME', 0, 1, true);
    } else rectBtn('start', lx - L.mStartW / 2, ry, L.mStartW, rh, 'ENDLESS RUN', 0, 1, true);
    if (L.wide) {
      const ci = (st.tilt ? 1 : 0) | (st.invertY ? 2 : 0) | (st.autoFire ? 4 : 0);
      blit(sp(CARD_KEYS[ci], L.mCardW, L.mCardH, paintMenuCard, ci), L.mCardX, L.mCardY, 1);
      for (let i = 0; i < 3; i++) {
        const ry = L.mCardY + menuRowY(i) - 2 * k, rx = L.mCardX + 8 * k, rw = L.mCardW - 16 * k, rh = 40 * k;
        if (pressed[TOGGLE_IDS[i]] > 0) { x.globalAlpha = 1; fill('rgba(95,227,255,0.16)'); x.fillRect(rx, ry, rw, rh); }
        regRect(TOGGLE_IDS[i], rx, ry, rw, rh);
      }
    } else {
      const tw = Math.min(260 * k, W - 40 * k), th = 34 * k;
      for (let i = 0; i < 3; i++) {
        const on = i === 0 ? st.tilt : i === 1 ? st.invertY : st.autoFire;
        rectBtn(TOGGLE_IDS[i], W / 2 - tw / 2, L.mStartY + L.mStartH + 62 * k + i * (th + 8 * k), tw, th,
          TOGGLE_LABELS[i] + (on ? ':  ON' : ':  OFF'), 0, 1, true);
      }
    }
    rectBtn('home', 12 * k, H - 48 * k, 108 * k, 36 * k, '◀ MENU', 0, 1, true);
    topBtn('mute', W - 10 * k - L.tb, S.muted ? 'muted' : 'mute');
  }
  function drawPaused(S) {
    x.globalAlpha = 0.66; fill('#02040a'); x.fillRect(0, 0, W, H);
    T(ST.h1, 'PAUSED', W / 2, H * 0.27, 0.5, 1);
    if (S.sector !== pauseKey) {
      pauseKey = S.sector;
      pauseS = 'SECTOR ' + (S.sector || 1) + (S.sectorName ? '  ·  ' + S.sectorName : '');
    }
    T(ST.sub, pauseS, W / 2, H * 0.27 + 30 * k, 0.5, 1);
    const bw = 230 * k, by = H * 0.27 + 56 * k;
    rectBtn('resume', W / 2 - bw / 2, by, bw, 50 * k, 'RESUME', 1, 1, true);
    if (campaignMode) {
      const hw = (bw - 10 * k) / 2;
      rectBtn('map', W / 2 - bw / 2, by + 60 * k, hw, 40 * k, 'GALAXY MAP', 0, 1, true);
      rectBtn('hangar', W / 2 - bw / 2 + hw + 10 * k, by + 60 * k, hw, 40 * k, 'HANGAR', 0, 1, true);
      rectBtn('home', W / 2 - bw / 2, by + 110 * k, bw, 36 * k, 'SAVE & QUIT', 0, 1, true);
    } else rectBtn('home', W / 2 - bw / 2, by + 62 * k, bw, 40 * k, '◀ MENU', 0, 1, true);
    topBtn('mute', W - 10 * k - L.tb, S.muted ? 'muted' : 'mute');
  }
  function drawOver(S) {
    const o = S.over || S, t = S.t || 0, age = api.screenAge;
    const e = clamp(age / 0.5, 0, 1), ease = 1 - (1 - e) * (1 - e) * (1 - e), dy = (1 - ease) * 16 * k;
    x.globalAlpha = 0.64 * ease; fill('#02030a'); x.fillRect(0, 0, W, H);
    const y0 = Math.max(42 * k, H * 0.14);
    T(ST.h2red, 'SHIP DESTROYED', W / 2, y0 + dy, 0.5, ease);
    if (o.campaign) {                                  // campaign: no game over — respawn in orbit, keep your gear
      T(ST.sub, o.campaign, W / 2, y0 + 34 * k + dy, 0.5, ease);
      const bw = 200 * k, bh = 48 * k, bg = 14 * k, by = y0 + 70 * k + dy;
      const ready = age > 0.7, ba = ease * (ready ? 1 : 0.55);
      rectBtn('respawn', W / 2 - bw - bg / 2, by, bw, bh, 'RESPAWN', 1, ba, ready);
      rectBtn('home', W / 2 + bg / 2, by, bw, bh, 'SAVE & QUIT', 0, ba, ready);
      return;
    }
    if (o.score !== ovScN) { ovScN = o.score; ovScS = grp(o.score); }
    T(ST.big, ovScS, W / 2, y0 + 44 * k + dy, 0.5, ease);
    if (o.newBest) T(ST.newBest, 'NEW BEST!', W / 2, y0 + 82 * k + dy, 0.5, ease * (0.65 + 0.35 * Math.sin(t * 6)));
    else {
      if (o.best !== ovBestN) { ovBestN = o.best; ovBestS = 'BEST  ' + grp(o.best); }
      T(ST.best, ovBestS, W / 2, y0 + 82 * k + dy, 0.5, ease * 0.95);
    }
    const tw = 104 * k, th = 48 * k, gap = 10 * k, ty = y0 + 102 * k + dy;
    const labels = OVER_TILES;
    for (let i = 0; i < 3; i++) {
      const px = W / 2 - (3 * tw + 2 * gap) / 2 + i * (tw + gap);
      blit(sp(labels[i], tw, th, paintTile, labels[i]), px, ty, ease);
      const v = i === 0 ? (o.sector || S.sector || 1) : i === 1 ? (o.kills != null ? o.kills : S.kills || 0) : (S.credits || 0);
      T(ST.tileV, istr(v), px + tw / 2, ty + 31 * k, 0.5, ease);
    }
    const bw = 180 * k, bh = 48 * k, bg = 14 * k, by = Math.min(H - bh - 14 * k, ty + th + 22 * k);
    const ready = age > 0.7, ba = ease * (ready ? 1 : 0.55);
    rectBtn('retry', W / 2 - bw - bg / 2, by, bw, bh, 'RETRY', 1, ba, ready);
    rectBtn('home', W / 2 + bg / 2, by, bw, bh, '◀ MENU', 0, ba, ready);
  }
  const OVER_TILES = ['SECTOR', 'KILLS', 'CREDITS'];
  function drawUpgrade(S) {
    const age = api.screenAge;
    const e0 = clamp(age / 0.3, 0, 1);
    x.globalAlpha = 0.6 * e0; fill('#02040c'); x.fillRect(0, 0, W, H);
    T(ST.eyebrow, 'HYPERSPACE JUMP COMPLETE', W / 2, L.upY0, 0.5, e0);
    T(ST.h2, 'CHOOSE AN UPGRADE', W / 2, L.upY0 + 24 * k, 0.5, e0);
    const offers = S.upgrade && S.upgrade.offers, n = offers ? Math.min(3, offers.length) : 0;
    if (!n) return;
    const gap = 16 * k, cw = Math.min(232 * k, (W - 40 * k - gap * (n - 1)) / n), ch = Math.min(214 * k, H - L.upCardY - 34 * k);
    const total = n * cw + (n - 1) * gap, x0 = W / 2 - total / 2, ready = age > 0.55;
    for (let i = 0; i < n; i++) {
      const o = offers[i], c = cardC[i];
      if (c.id !== o.id || c.name !== o.name || c.desc !== o.desc || c.color !== o.color || c.level !== (o.level | 0) ||
        c.maxLevel !== (o.maxLevel | 0) || c.w !== cw || c.h !== ch || c.gen !== gen) {
        c.id = o.id; c.name = o.name; c.desc = o.desc; c.color = o.color; c.level = o.level | 0; c.maxLevel = o.maxLevel | 0;
        c.w = cw; c.h = ch; c.gen = gen;
        c.s = mk(cw, ch); paintCard(c.s.g, cw, ch, o);
      }
      const ei = clamp((age - 0.06 - i * 0.08) / 0.35, 0, 1), ease = 1 - (1 - ei) * (1 - ei) * (1 - ei);
      const px = x0 + i * (cw + gap), py = L.upCardY + (1 - ease) * 22 * k;
      const hot = pressed[UPG_IDS[i]] > 0 || api.focus === i;
      if (hot) glow(GOLD, px + cw / 2, py + ch / 2, ch * 1.5, 0.35 * ease);
      blit(c.s, px, py, ease);
      if (hot) {
        x.globalAlpha = ease; lw(2.2 * k); strk('#ffffff');
        x.beginPath();
        if (x.roundRect) x.roundRect(px - 2 * k, py - 2 * k, cw + 4 * k, ch + 4 * k, 16 * k); else x.rect(px - 2 * k, py - 2 * k, cw + 4 * k, ch + 4 * k);
        x.stroke();
      }
      if (ready) regRect(UPG_IDS[i], px, py, cw, ch);
    }
    T(ST.label, 'TAP A CARD TO INSTALL', W / 2, Math.min(H - 12 * k, L.upCardY + ch + 18 * k), 0.5, ready ? 0.85 : 0.4);
  }

  // active power-ups (S.powers: [{ name, color, frac, text }]) as pills under the top-right buttons
  const pwStyles = new Map();
  function pwStyle(color) {
    let s = pwStyles.get(color);
    if (!s) { s = sty(8.5, 900, color, 1.3, true, true); pwStyles.set(color, s); }
    return s;
  }
  function drawPowers(S) {
    const ps = S.powers, n = ps ? Math.min(ps.length, 4) : 0;
    if (!n) return;
    const w = 128 * k, h = 20 * k, x0 = W - 10 * k - w;
    let y = L.tbY + L.tb + 8 * k;
    for (let i = 0; i < n; i++) {
      const p = ps[i], c = css(p.color, CYAN);
      x.globalAlpha = 0.72; fill('rgba(4,10,22,0.78)'); x.fillRect(x0, y, w, h);
      x.globalAlpha = 0.35; fill(c); x.fillRect(x0, y, w * clamp(p.frac, 0, 1), h);
      x.globalAlpha = 1; fill(c); x.fillRect(x0, y, 3 * k, h);
      Tfit(pwStyle(c), p.name, x0 + 9 * k, y + h / 2, 0, 1, w - 52 * k);
      T(ST.notice, p.text, x0 + w - 6 * k, y + h / 2, 1, 1);
      y += h + 4 * k;
    }
  }
  // power-ups in view (S.items: [{ x, y, color, label, dist }]): a diamond and its name
  function drawItems(S) {
    const it = S.items, n = it ? it.length : 0;
    for (let i = 0; i < n; i++) {
      const o = it[i], c = css(o.color, GOLD), r = (o.dist < 300 ? 9 : 7) * k;
      x.globalAlpha = 0.9; lw(1.8 * k); strk(c);
      x.beginPath(); x.moveTo(o.x, o.y - r); x.lineTo(o.x + r, o.y); x.lineTo(o.x, o.y + r); x.lineTo(o.x - r, o.y); x.closePath(); x.stroke();
      if (o.dist < 900) T(pwStyle(c), o.label, o.x, o.y - r - 8 * k, 0.5, clamp(1.4 - o.dist / 900, 0.35, 1));
    }
  }

  // campaign derelicts (S.markers: [{ x, y, label, color, dist, progress, salvaging, onScreen, story }]):
  // a hexagon, the name + distance, and a salvage ring that fills while you hold position
  function drawMarkers(S, t) {
    const ms = S.markers, n = ms ? ms.length : 0;
    for (let i = 0; i < n; i++) {
      const o = ms[i], c = css(o.color, GREEN), r = (o.dist < 200 ? 11 : 8) * k;
      const a = o.onScreen ? 0.95 : 0.6 + 0.3 * Math.sin(t * 5);
      x.globalAlpha = a; lw(1.8 * k); strk(c);
      x.beginPath();
      for (let j = 0; j < 6; j++) { const an = j * Math.PI / 3; x[j ? 'lineTo' : 'moveTo'](o.x + Math.cos(an) * r, o.y + Math.sin(an) * r); }
      x.closePath(); x.stroke();
      if (o.progress > 0) {
        lw(3.2 * k); strk(o.salvaging ? '#ffffff' : c);
        x.beginPath(); x.arc(o.x, o.y, r + 5 * k, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(o.progress, 0, 1)); x.stroke();
      }
      if (o.dist < 650 || o.story || o.salvaging) {         // far wrecks: just the hexagon (labels would pile up)
        T(pwStyle(c), o.label, o.x, o.y - r - 9 * k, 0.5, a);
        if (o.salvaging) T(ST.locked, 'SALVAGING ' + istr(o.progress * 100) + '%', o.x, o.y + r + 13 * k, 0.5, 1);
        else T(ST.label, dstr(o.dist), o.x, o.y + r + 10 * k, 0.5, a * 0.9);
      }
    }
  }
  // boss health (S.boss: { name, frac })
  function drawBoss(S) {
    const b = S.boss;
    if (!b) return;
    const w = Math.min(420 * k, W * 0.5), h = 7 * k, bx = W / 2 - w / 2, by = L.obY + L.obH + 26 * k;
    T(pwStyle(GOLD), b.name, W / 2, by - 9 * k, 0.5, 1);
    x.globalAlpha = 0.8; fill('rgba(10,6,4,0.75)'); x.fillRect(bx - 2 * k, by - 2 * k, w + 4 * k, h + 4 * k);
    x.globalAlpha = 1; fill('#ff5a3c'); x.fillRect(bx, by, w * clamp(b.frac, 0, 1), h);
  }

  // on foot (campaign): crosshair, what you're looking at, USE / JUMP, suit + oxygen, the way back to the ship
  function drawFoot(S, t) {
    drawVignette(S, t);
    if (S.markers) drawMarkers(S, t);
    const sm = S.shipMarker;
    if (sm) {
      const a = sm.onScreen ? 0.9 : 0.55 + 0.3 * Math.sin(t * 4);
      x.globalAlpha = a; lw(2 * k); strk(CYAN);
      x.beginPath(); x.moveTo(sm.x, sm.y - 9 * k); x.lineTo(sm.x + 8 * k, sm.y + 6 * k); x.lineTo(sm.x - 8 * k, sm.y + 6 * k); x.closePath(); x.stroke();
      T(pwStyle(CYAN), 'YOUR SHIP', sm.x, sm.y - 18 * k, 0.5, a);
      T(ST.label, dstr(sm.dist), sm.x, sm.y + 16 * k, 0.5, a);
    }
    // crosshair
    const cx = W / 2, cy = H / 2, hot = !!S.focusLabel;
    x.globalAlpha = 0.9; lw(1.6 * k); strk(hot ? GOLD : 'rgba(220,245,255,0.8)');
    x.beginPath(); x.arc(cx, cy, hot ? 7 * k : 3 * k, 0, TAU); x.stroke();
    if (hot) T(pwStyle(GOLD), S.focusLabel, cx, cy + 22 * k, 0.5, 1);
    drawStick(S, t);
    // suit + oxygen
    const bw = 170 * k, bx = W / 2 - bw / 2, by = H - 34 * k;
    x.globalAlpha = 0.75; fill('rgba(4,10,22,0.7)'); x.fillRect(bx - 8 * k, by - 16 * k, bw + 16 * k, 42 * k);
    const suit = clamp((S.suit || 0) / 100, 0, 1), o2 = clamp(S.o2 || 0, 0, 1);
    x.globalAlpha = 1;
    T(ST.label, 'SUIT', bx, by - 8 * k, 0, 1); T(ST.label, 'OXYGEN', bx, by + 9 * k, 0, 1);
    fill('rgba(255,255,255,0.12)'); x.fillRect(bx + 52 * k, by - 11 * k, bw - 52 * k, 6 * k); x.fillRect(bx + 52 * k, by + 6 * k, bw - 52 * k, 6 * k);
    fill(suit < 0.3 ? RED : GREEN); x.fillRect(bx + 52 * k, by - 11 * k, (bw - 52 * k) * suit, 6 * k);
    fill(o2 < 0.25 ? (Math.sin(t * 8) > 0 ? RED : ORANGE) : CYAN); x.fillRect(bx + 52 * k, by + 6 * k, (bw - 52 * k) * o2, 6 * k);
    if (o2 < 0.25) T(ST.h2red, 'LOW OXYGEN', W / 2, H * 0.3, 0.5, 0.6 + 0.4 * Math.sin(t * 6));
    // buttons
    actBtn('jump', 'jump', L.sit.x, L.sit.y, L.sr, pressed.jump > 0);
    if (S.useLabel) {
      const w = 170 * k, h = 46 * k, ux = L.fx + L.fr - w, uy = L.fy - h / 2;
      glow(GOLD, ux + w / 2, uy + h / 2, w * 1.2, 0.35 + 0.2 * Math.sin(t * 5));
      rectBtn('use', ux, uy, w, h, S.useLabel, 1, 1, true);
    }
    topBtn('mute', L.muteX, S.muted ? 'muted' : 'mute');
    topBtn('pause', L.pauseX, 'pause');
    if (campaignMode) { topBtn('map', L.mapX, 'map'); topBtn('hangar', L.hangarX, 'hangar'); }
    drawTopBar(S, t);
    drawWarnings(S, t);
    drawBanner(S);
  }

  function drawPlay(S, t) {
    drawVignette(S, t);
    drawItems(S);
    if (S.markers) drawMarkers(S, t);
    drawTargets(S);
    drawLock(S, t);
    drawReticle(S);
    drawDamage(S);
    drawStick(S, t);
    drawDash(S, t);
    drawArrows(S);
    drawActions(S, t);
    drawInstrument(S, t);
    drawCruise(S, t);
    drawPower(S);
    topBtn('cam', L.camX, 'cam');
    topBtn('mute', L.muteX, S.muted ? 'muted' : 'mute');
    topBtn('pause', L.pauseX, 'pause');
    if (campaignMode) { topBtn('map', L.mapX, 'map'); topBtn('hangar', L.hangarX, 'hangar'); }
    drawTopBar(S, t);
    drawPowers(S);
    drawBoss(S);
    drawWarnings(S, t);
    drawBanner(S);
  }

  // ---------------------------------------------------------------- draw
  function track(S) {
    const t = S.t || 0, m = S.mode || 'menu';
    if (m !== curMode) {
      const prev = curMode;
      curMode = m; modeT0 = t;
      if (PLAY[m] && (prev === '' || prev === 'menu' || prev === 'over')) helpT0 = t;
      if (m === 'upgrade') api.focus = -1;
    }
    api.mode = curMode; api.screenAge = t - modeT0;
  }
  function draw(S) {
    const t0 = performance.now();
    frame++;
    track(S);
    nRects = 0;
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    resetCtx();
    const t = S.t || 0, m = curMode;
    if (m === 'menu') drawMenu(S);
    else if (m === 'paused') { drawPlay(S, t); nRects = 0; drawPaused(S); }
    else if (m === 'over') drawOver(S);
    else if (m === 'upgrade') drawUpgrade(S);
    else if (m === 'foot') drawFoot(S, t);
    else drawPlay(S, t);
    if (S.transition) drawTransition(S);
    const perfBottom = drawPerf(S);
    if (PLAY[m]) drawNotices(S, perfBottom + 8 * k);
    x.globalAlpha = 1;
    const dt = performance.now() - t0;
    api.drawMs = api.drawMs ? api.drawMs * 0.95 + dt * 0.05 : dt;
  }

  return api;
}
