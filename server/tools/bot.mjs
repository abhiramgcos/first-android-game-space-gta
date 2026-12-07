// Test bot for the Orbit Dash arena server (needs Node 22+ for the built-in WebSocket client).
//   node tools/bot.mjs [url=ws://127.0.0.1:6767/ws] [room code | quick] [name] [seconds=0 (forever)]
// Flies circles around the arena centre, shoots at the nearest pilot and claims modest hits when close.
const url = process.argv[2] || 'ws://127.0.0.1:6767/ws';
const room = (process.argv[3] || 'quick').toUpperCase();
const name = process.argv[4] || 'BOT-' + Math.floor(Math.random() * 900 + 100);
const seconds = +(process.argv[5] || 0);
if (typeof WebSocket === 'undefined') { console.error('This bot needs Node 22 or newer (built-in WebSocket).'); process.exit(1); }

const ws = new WebSocket(url);
let me = 0, alive = false, pos = [0, 0, 0], ang = Math.random() * 6.28, radius = 500 + Math.random() * 300, height = 0;
const others = new Map();
const stats = { snaps: 0, shots: 0, hitsClaimed: 0, dmgTaken: 0, kills: 0, deaths: 0, events: {} };
const send = o => ws.readyState === 1 && ws.send(JSON.stringify(o));

ws.onopen = () => { send({ t: 'hello', name, v: 1 }); };
ws.onerror = e => console.error('ws error', e.message || e);
ws.onclose = e => { console.log(`${name}: closed (${e.code}) ${JSON.stringify(stats)}`); process.exit(0); };
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.t === 'hi') { me = m.id; send(room === 'QUICK' ? { t: 'join', mode: 'quick' } : room === 'NEW' ? { t: 'join', mode: 'create' } : { t: 'join', mode: 'code', code: room }); }
  else if (m.t === 'joined') { console.log(`${name}#${me}: joined room ${m.code} with ${m.players.length} pilot(s)`); pos = m.spawn.slice(0, 3); height = pos[1]; alive = true; }
  else if (m.t === 'err') { console.log(`${name}: server error: ${m.msg}`); process.exit(1); }
  else if (m.t === 'sn') {
    stats.snaps++;
    for (const p of m.ps) { if (p[0] !== me) others.set(p[0], { p: [p[1], p[2], p[3]], alive: !!p[14] }); else alive = !!p[14]; }
    for (const e of m.ev) {
      stats.events[e[0]] = (stats.events[e[0]] || 0) + 1;
      if (e[0] === 'leave') others.delete(e[1]);
      if (e[0] === 'dmg' && e[1] === me) stats.dmgTaken += e[3];
      if (e[0] === 'kill') { if (e[1] === me) stats.deaths++; if (e[2] === me) stats.kills++; }
      if (e[0] === 'spawn' && e[1] === me) { pos = [e[2], e[3], e[4]]; height = pos[1]; ang = Math.atan2(pos[2], pos[0]); }
    }
  }
};

let tick = 0;
setInterval(() => {
  if (!me || !alive) return;
  tick++;
  ang += 0.05 * 70 / radius * 1.0;                              // ~70 u/s around the centre
  const np = [Math.cos(ang) * radius, height + Math.sin(tick * 0.03) * 40, Math.sin(ang) * radius];
  const v = [(np[0] - pos[0]) * 20, (np[1] - pos[1]) * 20, (np[2] - pos[2]) * 20];
  pos = np;
  const msg = { t: 'st', p: pos, q: [0, 0, 0, 1], v, f: 0 };
  // every 0.5 s shoot at the nearest live pilot; claim a hit if within 700 (a fair-ish bot)
  if (tick % 10 === 0) {
    let best = null, bd = 1e9;
    for (const [id, o] of others) { if (!o.alive) continue; const d = Math.hypot(o.p[0] - pos[0], o.p[1] - pos[1], o.p[2] - pos[2]); if (d < bd) { bd = d; best = [id, o]; } }
    if (best) {
      const o = best[1], dir = [o.p[0] - pos[0], o.p[1] - pos[1], o.p[2] - pos[2]].map(x => x / bd);
      msg.s = [[0, ...pos, ...dir, 0]]; stats.shots++;
      if (bd < 700 && Math.random() < 0.6) { msg.h = [[best[0], 8]]; stats.hitsClaimed++; }
    }
  }
  send(msg);
}, 50);

if (seconds > 0) setTimeout(() => { console.log(`${name}: done ${JSON.stringify(stats)}`); ws.close(); }, seconds * 1000);
