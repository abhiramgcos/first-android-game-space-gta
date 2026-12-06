// Voyage — 2D HUD drawn on a canvas over the 3D view (CSS px coordinates).
const CYAN = '#5fe3ff', GOLD = '#ffd25a', RED = '#ff5a6e', GREEN = '#6dff9a';
const FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';

export function createHUD(canvas) {
  const x = canvas.getContext('2d');
  let W = 1, H = 1, DPR = 1, k = 1;
  let buttons = [];
  const hasLS = 'letterSpacing' in x;

  function resize(w, h, dpr) {
    W = Math.max(1, w); H = Math.max(1, h); DPR = Math.min(dpr || 1, 2);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    k = Math.max(0.8, Math.min(1.7, Math.min(W, H) / 393));
  }

  // ---------- primitives ----------
  function txt(s, px, py, size, color, weight, align, alpha, spacing) {
    x.globalAlpha = alpha === undefined ? 1 : alpha;
    x.font = `${weight || 700} ${Math.round(size)}px ${FONT}`;
    x.fillStyle = color; x.textAlign = align || 'center'; x.textBaseline = 'middle';
    if (hasLS) x.letterSpacing = spacing ? `${spacing}px` : '0px';
    x.fillText(s, px, py);
    if (hasLS) x.letterSpacing = '0px';
    x.globalAlpha = 1;
  }
  function rr(px, py, w, h, r) {
    x.beginPath();
    if (x.roundRect) x.roundRect(px, py, w, h, r);
    else {
      x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r);
      x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath();
    }
  }
  function panel(px, py, w, h, r, fill, stroke) {
    rr(px, py, w, h, r);
    x.fillStyle = fill || 'rgba(8,14,26,0.55)'; x.fill();
    if (stroke !== false) { x.strokeStyle = stroke || 'rgba(255,255,255,0.16)'; x.lineWidth = 1; x.stroke(); }
  }
  function button(id, px, py, w, h, label, opt) {
    opt = opt || {};
    const r = Math.min(h / 2, 14 * k);
    if (opt.primary) {
      const g = x.createLinearGradient(px, py, px + w, py + h);
      g.addColorStop(0, 'rgba(95,227,255,0.38)'); g.addColorStop(1, 'rgba(120,80,255,0.28)');
      rr(px, py, w, h, r); x.fillStyle = g; x.fill();
      x.strokeStyle = 'rgba(95,227,255,0.85)'; x.lineWidth = 1.5; x.stroke();
    } else panel(px, py, w, h, r, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.22)');
    if (label) txt(label, px + w / 2, py + h / 2 + 1, opt.size || 15 * k, '#fff', opt.primary ? 900 : 700, 'center', 1, opt.primary ? 3 : 1);
    buttons.push({ id, x: px, y: py, w, h });
  }
  function speaker(cxp, cyp, s, muted) {
    x.save(); x.translate(cxp, cyp); x.scale(s, s);
    x.fillStyle = 'rgba(255,255,255,0.8)'; x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 2 / s; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-9, -4); x.lineTo(-4, -4); x.lineTo(2, -9); x.lineTo(2, 9); x.lineTo(-4, 4); x.lineTo(-9, 4); x.closePath(); x.fill();
    x.lineWidth = 2;
    if (muted) { x.beginPath(); x.moveTo(5, -5); x.lineTo(12, 5); x.moveTo(12, -5); x.lineTo(5, 5); x.stroke(); }
    else { x.beginPath(); x.arc(3, 0, 6, -0.8, 0.8); x.stroke(); x.beginPath(); x.arc(3, 0, 11, -0.8, 0.8); x.stroke(); }
    x.restore();
  }
  function iconButton(id, px, py, s, drawIcon) {
    panel(px, py, s, s, s * 0.3, 'rgba(255,255,255,0.08)', 'rgba(255,255,255,0.2)');
    drawIcon(px + s / 2, py + s / 2);
    buttons.push({ id, x: px, y: py, w: s, h: s });
  }
  function arrow(cxp, cyp, dx, dy, size, color, alpha) {
    const a = Math.atan2(dy, dx);
    x.save(); x.translate(cxp, cyp); x.rotate(a); x.globalAlpha = alpha;
    x.fillStyle = color; x.beginPath();
    x.moveTo(size, 0); x.lineTo(-size * 0.6, size * 0.7); x.lineTo(-size * 0.25, 0); x.lineTo(-size * 0.6, -size * 0.7); x.closePath(); x.fill();
    x.restore(); x.globalAlpha = 1;
  }
  const fmt = n => Math.round(n || 0).toLocaleString('en-US');

  // ---------- pieces ----------
  function fpsCounter(S) {
    const f = S.fps || 0, c = f >= 55 ? GREEN : f >= 40 ? GOLD : RED;
    const lines = S.perfLines || [];
    panel(6 * k, 6 * k, 168 * k, (40 + lines.length * 13) * k, 8 * k, 'rgba(4,8,16,0.45)', false);
    txt(f + ' FPS', 14 * k, 18 * k, 16 * k, c, 800, 'left');
    txt(`${S.backend || '—'} · ${S.quality || 1}x`, 14 * k, 36 * k, 11 * k, 'rgba(255,255,255,0.55)', 600, 'left');
    lines.forEach((l, i) => txt(l, 14 * k, (50 + i * 13) * k, 10 * k, 'rgba(200,230,255,0.7)', 600, 'left'));
  }
  function topRight(S, withPause) {
    const s = 40 * k, pad = 10 * k;
    let px = W - pad - s;
    if (withPause) {
      iconButton('pause', px, pad, s, (a, b) => {
        x.fillStyle = 'rgba(255,255,255,0.85)';
        x.fillRect(a - 7 * k, b - 9 * k, 5 * k, 18 * k); x.fillRect(a + 2 * k, b - 9 * k, 5 * k, 18 * k);
      });
      px -= s + 8 * k;
    }
    iconButton('mute', px, pad, s, (a, b) => speaker(a, b, k, S.muted));
  }
  function flashAndEdge(S) {
    if (S.edge > 0.02) {
      const g = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.6);
      g.addColorStop(0, 'rgba(255,60,80,0)'); g.addColorStop(1, `rgba(255,60,80,${Math.min(0.55, S.edge * 0.55)})`);
      x.fillStyle = g; x.fillRect(0, 0, W, H);
    }
    if (S.flash && S.flash.a > 0) {
      const f = S.flash;
      x.fillStyle = `rgba(${f.r | 0},${f.g | 0},${f.b | 0},${Math.min(1, f.a)})`; x.fillRect(0, 0, W, H);
    }
  }
  function reticle() {
    const cxp = W / 2, cyp = H / 2, r = 11 * k;
    x.strokeStyle = 'rgba(160,240,255,0.55)'; x.lineWidth = 1.5;
    x.beginPath(); x.arc(cxp, cyp, r, 0, Math.PI * 2); x.stroke();
    x.beginPath();
    x.moveTo(cxp - r - 9 * k, cyp); x.lineTo(cxp - r - 3 * k, cyp);
    x.moveTo(cxp + r + 3 * k, cyp); x.lineTo(cxp + r + 9 * k, cyp);
    x.moveTo(cxp, cyp + r + 3 * k); x.lineTo(cxp, cyp + r + 7 * k);
    x.stroke();
    x.fillStyle = 'rgba(160,240,255,0.8)'; x.fillRect(cxp - 1, cyp - 1, 2, 2);
  }
  function scoreBlock(S) {
    const y0 = 24 * k;
    txt(fmt(S.score), W / 2, y0, 30 * k, '#fff', 900);
    let tag = '';
    if (S.mult > 1) tag = `x${S.mult} BOOST`;
    if (S.combo > 1) tag = (tag ? tag + '  ·  ' : '') + `COMBO x${S.combo}`;
    if (tag) txt(tag, W / 2, y0 + 23 * k, 12 * k, S.mult > 1 ? GOLD : '#9dffc6', 800, 'center', 1, 1);
    // next destination + progress
    const y1 = y0 + (tag ? 42 : 30) * k;
    if (S.nextName) {
      const d = S.nextDistKm > 0 ? ` · ${fmt(S.nextDistKm)} km` : '';
      txt(`NEXT ▸ ${S.nextName}${d}`, W / 2, y1, 12 * k, 'rgba(255,255,255,0.8)', 700, 'center', 1, 1.5);
    }
    const bw = 200 * k, bh = 3 * k, bx = W / 2 - bw / 2, by = y1 + 11 * k;
    x.fillStyle = 'rgba(255,255,255,0.15)'; x.fillRect(bx, by, bw, bh);
    x.fillStyle = CYAN; x.fillRect(bx, by, bw * Math.max(0, Math.min(1, S.zoneProgress || 0)), bh);
    if (S.zoneName) txt(S.zoneName, bx, by + 10 * k, 9 * k, 'rgba(255,255,255,0.45)', 700, 'left', 1, 1);
  }
  function cluster(S) {
    const w = Math.min(W - 24 * k, 330 * k), h = 46 * k, px = W / 2 - w / 2, py = H - h - 8 * k;
    panel(px, py, w, h, 12 * k, 'rgba(4,10,20,0.62)', 'rgba(95,227,255,0.3)');
    const col = w / 3;
    // speed
    txt('SPD', px + 12 * k, py + 14 * k, 9 * k, 'rgba(255,255,255,0.5)', 800, 'left', 1, 1.5);
    txt(`${(S.speedKmS || 0).toFixed(1)} km/s`, px + 12 * k, py + 31 * k, 15 * k, '#fff', 800, 'left');
    // hull segments
    const maxH = S.maxHull || 3, hull = Math.max(0, S.hull || 0);
    txt('HULL', px + col + col / 2, py + 14 * k, 9 * k, 'rgba(255,255,255,0.5)', 800, 'center', 1, 1.5);
    const sw = 22 * k, sg = 5 * k, total = maxH * sw + (maxH - 1) * sg;
    for (let i = 0; i < maxH; i++) {
      const sx = px + col + col / 2 - total / 2 + i * (sw + sg);
      x.fillStyle = i < hull ? (hull <= 1 ? RED : hull === 2 ? GOLD : GREEN) : 'rgba(255,255,255,0.12)';
      if (i < hull && hull <= 1) x.globalAlpha = 0.6 + 0.4 * Math.sin(S.t * 10);
      x.fillRect(sx, py + 25 * k, sw, 10 * k);
      x.globalAlpha = 1;
    }
    // boost energy
    const bx = px + col * 2 + 4 * k, bw = col - 16 * k;
    txt(S.boosting ? 'BOOST ▲' : 'BOOST', bx, py + 14 * k, 9 * k, S.boosting ? GOLD : 'rgba(255,255,255,0.5)', 800, 'left', 1, 1.5);
    x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(bx, py + 26 * k, bw, 8 * k);
    const e = Math.max(0, Math.min(1, S.boost || 0));
    x.fillStyle = S.boosting ? GOLD : (e > 0.25 ? '#ffb347' : '#a0623a');
    x.fillRect(bx, py + 26 * k, bw * e, 8 * k);
    if (S.boosting) { x.strokeStyle = 'rgba(255,210,90,0.9)'; x.lineWidth = 1.5; x.strokeRect(bx - 1, py + 25 * k, bw + 2, 10 * k); }
    // magnet timer
    if (S.magnet > 0) {
      const mw = 110 * k;
      panel(W / 2 - mw / 2, py - 24 * k, mw, 18 * k, 9 * k, 'rgba(120,60,200,0.5)', 'rgba(210,150,255,0.7)');
      txt(`MAGNET ${S.magnet.toFixed(1)}s`, W / 2, py - 15 * k, 10 * k, '#f0dcff', 800, 'center', 1, 1);
    }
  }
  function help(S) {
    const a = 0.55 + 0.35 * Math.sin(S.t * 3);
    txt(S.tiltMode ? 'TILT TO STEER' : 'LEFT THUMB: STEER', Math.max(90 * k, W * 0.16), H - 78 * k, 12 * k, '#fff', 800, 'center', a, 2);
    txt('HOLD RIGHT SIDE: BOOST', Math.min(W - 90 * k, W * 0.84), H - 78 * k, 12 * k, '#fff', 800, 'center', a, 2);
  }
  function boostCircle(S) {
    const r = 34 * k, cxp = W - 64 * k, cyp = H - 120 * k;
    x.globalAlpha = S.boosting ? 0.5 : 0.22;
    x.strokeStyle = S.boosting ? GOLD : '#fff'; x.lineWidth = 2;
    x.beginPath(); x.arc(cxp, cyp, r, 0, Math.PI * 2); x.stroke();
    x.globalAlpha = 1;
    txt('BOOST', cxp, cyp, 10 * k, S.boosting ? GOLD : '#fff', 800, 'center', S.boosting ? 0.9 : 0.45, 1.5);
  }
  function joystick(j) {
    x.globalAlpha = 0.5;
    x.strokeStyle = 'rgba(160,240,255,0.8)'; x.lineWidth = 2;
    x.fillStyle = 'rgba(95,227,255,0.08)';
    x.beginPath(); x.arc(j.ox, j.oy, j.radius, 0, Math.PI * 2); x.fill(); x.stroke();
    x.globalAlpha = 0.85; x.fillStyle = 'rgba(95,227,255,0.55)';
    x.beginPath(); x.arc(j.x, j.y, j.radius * 0.42, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 1;
  }
  function warnings(S) {
    if (!S.warnings || !S.warnings.length) return;
    const a = 0.55 + 0.45 * Math.sin(S.t * 8);
    S.warnings.forEach((w, i) => {
      const wy = H * 0.64 + i * 24 * k;   // below the reticle so it never collides with banner title cards
      const red = /HULL|COMET|RING/.test(w.text);
      txt('⚠ ' + w.text, W / 2, wy, 14 * k, red ? RED : GOLD, 900, 'center', a, 2);
      if (w.dir && (w.dir.x || w.dir.y)) {
        const len = Math.hypot(w.dir.x, w.dir.y) || 1, dx = w.dir.x / len, dy = w.dir.y / len;
        const rad = Math.min(W, H) * 0.32;
        arrow(W / 2 + dx * rad, H / 2 + dy * rad, dx, dy, 14 * k, red ? RED : GOLD, a);
      }
    });
  }
  function popups(S) {
    if (!S.popups) return;
    for (const p of S.popups) txt(p.text, p.x, p.y, (p.size || 16) * (p.size ? 1 : k), p.color || '#fff', 900, 'center', p.alpha === undefined ? 1 : p.alpha);
  }
  function banner(S) {
    const b = S.banner;
    if (!b || !(b.alpha > 0)) return;
    const cyp = H * 0.36;
    if (b.sub) txt(b.sub, W / 2, cyp - 26 * k, 12 * k, CYAN, 800, 'center', b.alpha, 6);
    txt(b.text, W / 2, cyp + 4 * k, 34 * k, '#fff', 900, 'center', b.alpha, 8);
    x.globalAlpha = b.alpha * 0.6;
    x.fillStyle = CYAN; x.fillRect(W / 2 - 60 * k, cyp + 28 * k, 120 * k, 2);
    x.globalAlpha = 1;
  }

  // ---------- screens ----------
  function menu(S) {
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, 'rgba(2,3,10,0.55)'); g.addColorStop(0.6, 'rgba(2,3,10,0.15)'); g.addColorStop(1, 'rgba(2,3,10,0.6)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const ty = H * 0.2;
    txt('VOYAGE', W / 2, ty, 52 * k, '#fff', 900, 'center', 1, 10);
    txt('A HIGH-SPEED RUN THROUGH THE SOLAR SYSTEM', W / 2, ty + 36 * k, 11 * k, CYAN, 700, 'center', 0.9, 3);
    if (S.best > 0) txt('BEST ' + fmt(S.best), W / 2, ty + 58 * k, 14 * k, GOLD, 800, 'center', 1, 2);
    const bw = 230 * k, bh = 54 * k, by = Math.max(ty + 76 * k, H * 0.5 - bh / 2);
    button('start', W / 2 - bw / 2, by, bw, bh, 'LAUNCH', { primary: true, size: 20 * k });
    const tw = 190 * k, th = 38 * k, gap = 10 * k, ty2 = by + bh + 14 * k;
    const twoRow = W < tw * 2 + gap + 40 * k;
    if (twoRow) {
      button('toggleControls', W / 2 - tw / 2, ty2, tw, th, 'CONTROLS: ' + (S.tiltMode ? 'TILT' : 'JOYSTICK'), { size: 12 * k });
      button('toggleInvert', W / 2 - tw / 2, ty2 + th + gap, tw, th, 'INVERT Y: ' + (S.invertY ? 'ON' : 'OFF'), { size: 12 * k });
    } else {
      button('toggleControls', W / 2 - tw - gap / 2, ty2, tw, th, 'CONTROLS: ' + (S.tiltMode ? 'TILT' : 'JOYSTICK'), { size: 12 * k });
      button('toggleInvert', W / 2 + gap / 2, ty2, tw, th, 'INVERT Y: ' + (S.invertY ? 'ON' : 'OFF'), { size: 12 * k });
    }
    button('home', 12 * k, H - 50 * k, 110 * k, 38 * k, '◀ MENU', { size: 13 * k });
    topRight(S, false);
    fpsCounter(S);
  }
  function play(S) {
    reticle();
    if (S.joystick) joystick(S.joystick);
    if (S.showHelp) { help(S); boostCircle(S); } else if (S.boosting) boostCircle(S);
    popups(S);
    warnings(S);
    scoreBlock(S);
    cluster(S);
    banner(S);
    if (S.hull === 1) {
      x.strokeStyle = `rgba(255,60,80,${0.35 + 0.3 * Math.sin(S.t * 8)})`; x.lineWidth = 6 * k;
      x.strokeRect(3 * k, 3 * k, W - 6 * k, H - 6 * k);
    }
    fpsCounter(S);
    topRight(S, true);
  }
  function paused(S) {
    x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillRect(0, 0, W, H);
    txt('PAUSED', W / 2, H * 0.34, 40 * k, '#fff', 900, 'center', 1, 8);
    const bw = 200 * k, bh = 50 * k;
    button('resume', W / 2 - bw / 2, H * 0.48, bw, bh, 'RESUME', { primary: true, size: 18 * k });
    button('home', W / 2 - bw / 2, H * 0.48 + bh + 12 * k, bw, 40 * k, '◀ MENU', { size: 14 * k });
    fpsCounter(S);
  }
  function over(S) {
    x.fillStyle = 'rgba(2,3,10,0.62)'; x.fillRect(0, 0, W, H);
    const y0 = H * 0.17;
    txt('HULL DESTROYED', W / 2, y0, 22 * k, RED, 900, 'center', 1, 6);
    txt(fmt(S.score), W / 2, y0 + 44 * k, 46 * k, '#fff', 900);
    if (S.newBest) txt('NEW BEST!', W / 2, y0 + 80 * k, 16 * k, GOLD, 900, 'center', 0.6 + 0.4 * Math.sin(S.t * 6), 3);
    else txt('BEST ' + fmt(S.best), W / 2, y0 + 80 * k, 14 * k, GOLD, 800, 'center', 0.9, 2);
    if (S.reachedName) txt(`Reached ${S.reachedName} · ${fmt(S.distanceKm)} km`, W / 2, y0 + 104 * k, 13 * k, 'rgba(255,255,255,0.75)', 600);
    const bw = 170 * k, bh = 48 * k, gap = 14 * k, by = Math.min(H - bh - 16 * k, y0 + 126 * k);
    button('retry', W / 2 - bw - gap / 2, by, bw, bh, 'RETRY', { primary: true, size: 17 * k });
    button('home', W / 2 + gap / 2, by, bw, bh, '◀ MENU', { size: 14 * k });
    fpsCounter(S);
  }

  function draw(S) {
    buttons = [];
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    flashAndEdge(S);
    if (S.mode === 'menu') menu(S);
    else if (S.mode === 'paused') { play(S); buttons = []; paused(S); }
    else if (S.mode === 'over') over(S);
    else play(S);
  }

  function hit(px, py) {
    for (let i = buttons.length - 1; i >= 0; i--) {
      const b = buttons[i];
      if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) return b.id;
    }
    return null;
  }

  return { resize, draw, hit };
}
