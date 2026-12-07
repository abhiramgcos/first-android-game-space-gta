'use strict';
// Orbit Dash Arena — rooms (PvP or vs bots), deathmatch rules, authoritative health, hit validation, server-run bots,
// power-ups placed by the server, 20 Hz snapshots. Shared by the Raspberry Pi server (server.js) and the Cloudflare Worker.
//
// Protocol (JSON text frames). Client -> server:
//   {t:'hello', name, v}                                    -> {t:'hi', id, v, rooms, players, motd}
//   {t:'join', mode:'quick'|'create'|'code', code, rm:'pvp'|'bots'}
//        -> {t:'joined', code, seed, you, kl, ml, rm, priv, players:[[id,name,kills,deaths,bot]], items:[[id,kind,x,y,z]], spawn} | {t:'err', msg}
//   {t:'leave'}
//   {t:'st', p:[3], q:[4], v:[3], f, s:[[kind,ox,oy,oz,dx,dy,dz,x]], h:[[tgt,dmg]], e, k:[itemId], n:[targetId]}   (20 Hz; s/h/e/k/n optional)
//        shot kind: 0 bolt, 1 missile (x = target id), 2 laser beam (x = length), 3 net (x = target id)
//   {t:'ping', c}                                            -> {t:'pong', c}
// Server -> room (20 Hz): {t:'sn', tl, st, ps:[[id,x,y,z,qx,qy,qz,qw,vx,vy,vz,f,hp,sh,alive]], ev:[...]}
//   f bits: 1 boosting, 4 aegis shield, 8 caught in a net
//   events: ['join',id,name,bot] ['leave',id] ['shot',id,kind,ox,oy,oz,dx,dy,dz,x] ['dmg',victim,by,amount,hp,sh]
//           ['kill',victim,by] ['spawn',id,x,y,z,qx,qy,qz,qw] ['match','start'|'end',winnerId,[[id,kills,deaths]]]
//           ['item',id,kind,x,y,z] ['take',itemId,playerId,kind] ['net',victim,by,seconds] ['emp',id,x,y,z]

const PROTOCOL = 1;
const TICK_HZ = 20;
const MAX_PLAYERS = 8;
const KILL_LIMIT = 10;
const MATCH_SECONDS = 300;
const INTERMISSION = 10;
const HULL = 100, SHIELD = 100, REGEN = 14, REGEN_DELAY = 3;
const RESPAWN_SECONDS = 3, SPAWN_PROTECT = 2;
const ARENA_LIMIT = 4200;            // positions beyond this are rejected
const MAX_SPEED = 650;               // u/s allowed between two state packets (boost is 150-185; generous for lag)
const DMG_RATE = 260, DMG_BURST = 520;   // per-shooter damage budget (token bucket); x2.5 / x1.6 with an attack power-up
const MAX_HIT_RANGE = 1700;
const MAX_ROOMS = 64;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// bots
const BOT_FILL = 5, MIN_BOTS = 2;    // a bots room keeps at least BOT_FILL pilots and at least MIN_BOTS bots
const BOT_NAMES = ['VIPER', 'ORION', 'NOVA', 'RAZOR', 'GHOST', 'COMET', 'TITAN', 'HAWK', 'BLAZE', 'ECHO', 'FANG', 'ZERO', 'RAVEN', 'ONYX'];
const BOT_BOLT_DMG = 7, BOT_MISSILE_DMG = 28;

// power-ups (keep in sync with web/src/frontier/game/powerups.js)
const ITEM_COUNT = 9, ITEM_RESPAWN_MIN = 6, ITEM_RESPAWN_MAX = 12, CLAIM_R = 70;
const PW_BASE = { laser: 8, aegis: 8, net: 8, infinity: 6, overdrive: 9, damage: 7, emp: 6, storm: 7, nano: 8 };
const PW_THEMES = {
  desert: { infinity: 3, storm: 2, overdrive: 1.4 }, ice: { aegis: 2.2, net: 2, laser: 1.5 }, lava: { damage: 3, overdrive: 2, storm: 1.4 },
  jungle: { net: 3, nano: 2.2 }, ocean: { aegis: 3, nano: 2, infinity: 1.4 }, crystal: { laser: 3, emp: 2.2 }
};
const AEGIS_MS = 8000, NANO_MS = 12000, NANO_RATE = 9, NETS_MS = 45000, NET_CHARGES = 3, NET_MS = 4500, NET_RANGE = 950;
const ATTACK_MS = 15000, EMP_R = 460, EMP_DMG = 85, EMP_STUN_MS = 2200;
const ENV_IDS = ['desert', 'ice', 'lava', 'jungle', 'ocean', 'crystal'];   // order of web/src/frontier/world/environments.js
const PLANET_R = 700, PLANET_D = 1800;

const r2 = x => Math.round(x * 100) / 100;
const fin = x => typeof x === 'number' && Number.isFinite(x);
const vec = (a, n) => Array.isArray(a) && a.length === n && a.every(fin);
const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function sanitizeName(s) {
  const n = String(s || '').replace(/[^A-Za-z0-9 _\-.]/g, '').trim().slice(0, 16);
  return n || 'PILOT';
}
function quatFromTo(ax, ay, az, bx, by, bz) {   // unit vectors a -> b (same as three.js setFromUnitVectors)
  let r = ax * bx + ay * by + az * bz + 1, x, y, z, w;
  if (r < 1e-6) { r = 0; if (Math.abs(ax) > Math.abs(az)) { x = -ay; y = ax; z = 0; w = r; } else { x = 0; y = -az; z = ay; w = r; } }
  else { x = ay * bz - az * by; y = az * bx - ax * bz; z = ax * by - ay * bx; w = r; }
  const l = Math.hypot(x, y, z, w);
  return [x / l, y / l, z / l, w / l];
}
// same generators as web/src/frontier/core/util.js
function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
// The client builds the arena with createSpaceWorld(seed): replicate where its planet and moon end up (and the planet type),
// so bots and spawns keep clear of them. Mirrors web/src/frontier/arena.js buildWorld + world/space.js layout.
function roomLayout(seed) {
  const r0 = mulberry32(seed >>> 0); r0();
  const envId = ENV_IDS[Math.floor(r0() * ENV_IDS.length)];
  const R = mulberry32((((seed | 0) >>> 0) ^ hashString('space:0')) >>> 0);
  const yaw = R() * Math.PI * 2, c = Math.cos(yaw), s = Math.sin(yaw);
  const rot = (x, y, z) => [x * c + z * s, y, -x * s + z * c];
  const pl = Math.hypot(0, -160, -1790), planet = rot(0, -160 / pl * PLANET_D, -1790 / pl * PLANET_D);
  R(); R(); R();                                  // sun direction
  const moonR = 80 + R() * 40;
  const my = 0.48 + (R() - 0.5) * 0.3, ml = Math.hypot(0.85, my, 0.25), md = PLANET_R + 560;
  const m = rot(0.85 / ml * md, my / ml * md, 0.25 / ml * md);
  return { envId, planet, planetR: PLANET_R, moon: [m[0] + planet[0], m[1] + planet[1], m[2] + planet[2]], moonR };
}
function pickPower(envId) {
  const th = PW_THEMES[envId] || {};
  const w = Object.keys(PW_BASE).map(k => [k, PW_BASE[k] * (th[k] || 1)]);
  let tot = 0; for (const e of w) tot += e[1];
  let r = Math.random() * tot;
  for (const e of w) { r -= e[1]; if (r <= 0) return e[0]; }
  return w[w.length - 1][0];
}

class Game {
  constructor(log) {
    this.log = log;
    this.rooms = new Map();
    this.clients = new Set();
    this.nextId = 1;
    this.started = Date.now();
    this.timer = null;            // the 20 Hz tick only runs while someone is connected (Workers bill active time)
    this.lastTick = Date.now();
  }

  stats() {
    let players = 0, bots = 0;
    for (const r of this.rooms.values()) for (const p of r.players.values()) { if (p.bot) bots++; else players++; }
    return { rooms: this.rooms.size, players, bots, clients: this.clients.size };
  }

  onConnect(conn, ip) {
    const c = { conn, id: this.nextId++, ip, name: 'PILOT', room: null, win: Date.now(), count: 0 };
    this.clients.add(c);
    conn.on('message', (buf, isText) => this.onMessage(c, buf, isText));
    conn.on('close', () => {
      this.leave(c); this.clients.delete(c);
      if (this.clients.size === 0 && this.timer) { clearInterval(this.timer); this.timer = null; }
    });
    if (!this.timer) { this.lastTick = Date.now(); this.timer = setInterval(() => this.tick(), 1000 / TICK_HZ); }
    return c;
  }

  send(c, obj) { c.conn.send(JSON.stringify(obj)); }

  onMessage(c, buf, isText) {
    const now = Date.now();
    if (now - c.win > 1000) { c.win = now; c.count = 0; }
    if (++c.count > 120) { if (c.count > 400) c.conn.close(1008, 'flood'); return; }
    if (!isText) return;
    const text = typeof buf === 'string' ? buf : buf.toString('utf8');   // Workers give strings, the Node ws layer Buffers
    if (text.length > 16384) return;
    let m;
    try { m = JSON.parse(text); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    switch (m.t) {
      case 'hello':
        c.name = sanitizeName(m.name);
        this.send(c, { t: 'hi', id: c.id, v: PROTOCOL, ...this.stats(), motd: 'Welcome to the Orbit Dash arena' });
        break;
      case 'join': this.join(c, m); break;
      case 'leave': this.leave(c); break;
      case 'st': if (c.room) this.onState(c, m, now); break;
      case 'ping': this.send(c, { t: 'pong', c: fin(m.c) ? m.c : 0, ...this.stats() }); break;
    }
  }

  // ---------- rooms ----------
  humans(room) { let n = 0; for (const p of room.players.values()) if (!p.bot) n++; return n; }
  newCode() {
    for (let k = 0; k < 100; k++) {
      let s = '';
      for (let i = 0; i < 4; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
      if (!this.rooms.has(s)) return s;
    }
    return null;
  }
  createRoom(isPrivate, mode) {
    if (this.rooms.size >= MAX_ROOMS) return null;
    const code = this.newCode(); if (!code) return null;
    const seed = (Math.random() * 2147483647) | 0;
    const room = { code, private: isPrivate, mode: mode === 'bots' ? 'bots' : 'pvp', seed, layout: roomLayout(seed),
      players: new Map(), events: [], state: 'playing', timeLeft: MATCH_SECONDS, interUntil: 0,
      items: new Map(), nextItem: 1, itemQueue: [], pending: [] };
    for (let i = 0; i < ITEM_COUNT; i++) this.spawnItem(room, false);
    this.rooms.set(code, room);
    this.log(`room ${code} created (${isPrivate ? 'private' : 'public'}, ${room.mode})`);
    return room;
  }
  join(c, m) {
    // Resolve the target first: a failed join must not kick the player out of their current room.
    const mode = m.rm === 'bots' ? 'bots' : 'pvp';
    let room = null;
    if (m.mode === 'code') {
      room = this.rooms.get(String(m.code || '').toUpperCase().trim());
      if (!room) return this.send(c, { t: 'err', msg: 'Room not found' });
      if (room === c.room) return;
      if (this.humans(room) >= MAX_PLAYERS) return this.send(c, { t: 'err', msg: 'Room is full' });
    } else if (m.mode === 'create') {
      room = this.createRoom(true, mode);
    } else {
      let best = null;
      for (const r of this.rooms.values()) {
        if (r === c.room || r.private || r.mode !== mode) continue;
        const h = this.humans(r);
        if (h < MAX_PLAYERS && (!best || h > this.humans(best))) best = r;
      }
      room = best || this.createRoom(false, mode);
    }
    if (!room) return this.send(c, { t: 'err', msg: 'Server is full, try again later' });
    if (c.room) this.leave(c);
    const p = this.newPilot(c.id, c.name, c);
    room.players.set(c.id, p);
    c.room = room;
    this.spawn(room, p);
    room.events.push(['join', p.id, p.name, 0]);
    this.syncBots(room);
    this.send(c, { t: 'joined', code: room.code, seed: room.seed, you: p.id, kl: KILL_LIMIT, ml: MATCH_SECONDS, priv: room.private, rm: room.mode,
      players: [...room.players.values()].map(o => [o.id, o.name, o.kills, o.deaths, o.bot ? 1 : 0]),
      items: [...room.items.values()].map(it => [it.id, it.k, ...it.p]),
      spawn: [p.p[0], p.p[1], p.p[2], p.q[0], p.q[1], p.q[2], p.q[3]] });
    this.log(`${p.name}#${p.id} joined ${room.code} (${this.humans(room)} pilots, ${room.players.size - this.humans(room)} bots)`);
  }
  newPilot(id, name, c) {
    return { c, id, name, bot: false, p: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], f: 0, hp: HULL, sh: SHIELD, alive: false,
      respawnAt: 0, lastDmgAt: 0, protectUntil: 0, kills: 0, deaths: 0, lastStateAt: 0, lockUntil: 0, budget: DMG_BURST, budgetAt: Date.now(),
      aegisUntil: 0, nanoUntil: 0, netUntil: 0, nets: 0, netsUntil: 0, atkUntil: 0, ai: null };
  }
  leave(c) {
    const room = c.room; if (!room) return;
    room.players.delete(c.id);
    c.room = null;
    room.events.push(['leave', c.id]);
    this.log(`${c.name}#${c.id} left ${room.code}`);
    if (this.humans(room) === 0) { this.rooms.delete(room.code); this.log(`room ${room.code} closed`); return; }
    this.syncBots(room);
  }
  spawn(room, p) {
    const L = room.layout;
    for (let t = 0; t < 40; t++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const dx = s * Math.cos(th), dy = u * 0.45, dz = s * Math.sin(th), dl = Math.hypot(dx, dy, dz);
      const R = 700 + Math.random() * 600;
      p.p = [r2(dx / dl * R), r2(dy / dl * R), r2(dz / dl * R)];
      p.q = quatFromTo(0, 0, -1, -dx / dl, -dy / dl, -dz / dl).map(r2);   // face the arena centre
      if (dist3(p.p, L.planet) > L.planetR + 220 && dist3(p.p, L.moon) > L.moonR + 120) break;
    }
    p.v = [0, 0, 0];
    p.hp = HULL; p.sh = SHIELD; p.alive = true;
    p.protectUntil = Date.now() + SPAWN_PROTECT * 1000;
    p.lastStateAt = 0;
    p.lockUntil = Date.now() + 1500;   // ignore stale pre-spawn positions still in flight from the client
    p.aegisUntil = 0; p.nanoUntil = 0; p.netUntil = 0; p.nets = 0; p.netsUntil = 0; p.atkUntil = 0;
    if (p.ai) { const f = [-p.p[0], -p.p[1], -p.p[2]], l = Math.hypot(...f) || 1; p.ai.fwd = f.map(v => v / l); p.ai.spd = 60; p.ai.tgt = 0; p.ai.breakT = 0; }
    room.events.push(['spawn', p.id, ...p.p, ...p.q]);
  }

  // ---------- power-ups ----------
  spawnItem(room, announce) {
    const L = room.layout;
    let pos = null;
    for (let t = 0; t < 40 && !pos; t++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u), R = 250 + Math.random() * 1450;
      const p = [r2(s * Math.cos(th) * R), r2(u * 0.5 * R), r2(s * Math.sin(th) * R)];
      if (dist3(p, L.planet) < L.planetR + 160 || dist3(p, L.moon) < L.moonR + 80) continue;
      pos = p;
    }
    if (!pos) return;
    const it = { id: room.nextItem++, k: pickPower(L.envId), p: pos };
    room.items.set(it.id, it);
    if (announce) room.events.push(['item', it.id, it.k, ...it.p]);
  }
  take(room, p, itemId, now) {
    const it = room.items.get(itemId);
    if (!it || !p.alive || dist3(p.p, it.p) > CLAIM_R) return;
    room.items.delete(itemId);
    room.itemQueue.push(now + (ITEM_RESPAWN_MIN + Math.random() * (ITEM_RESPAWN_MAX - ITEM_RESPAWN_MIN)) * 1000);
    room.events.push(['take', it.id, p.id, it.k]);
    switch (it.k) {
      case 'aegis': p.aegisUntil = now + AEGIS_MS; break;
      case 'nano': p.nanoUntil = now + NANO_MS; break;
      case 'net': p.nets = Math.min(6, p.nets + NET_CHARGES); p.netsUntil = now + NETS_MS; break;
      case 'emp': this.emp(room, p, now); break;
      case 'laser': case 'overdrive': case 'damage': case 'storm': p.atkUntil = Math.max(p.atkUntil, now + ATTACK_MS); break;
      // infinity boost is client-side movement only
    }
  }
  emp(room, p, now) {
    room.events.push(['emp', p.id, ...p.p]);
    for (const o of room.players.values()) {
      if (o === p || !o.alive) continue;
      const d = dist3(o.p, p.p);
      if (d > EMP_R || now < o.aegisUntil) continue;
      o.netUntil = Math.max(o.netUntil, now + EMP_STUN_MS);
      room.events.push(['net', o.id, p.id, EMP_STUN_MS / 1000]);
      this.damage(room, o, EMP_DMG * (1 - 0.5 * d / EMP_R), p.id, now);
    }
  }
  netHit(room, p, targetId, now) {
    const t = room.players.get(targetId);
    if (!t || t === p || !t.alive || !p.alive || p.nets <= 0 || now > p.netsUntil) return;
    if (dist3(t.p, p.p) > NET_RANGE) return;
    p.nets--;
    if (now < t.aegisUntil) return;
    t.netUntil = now + NET_MS;
    room.events.push(['net', t.id, p.id, NET_MS / 1000]);
  }

  // ---------- gameplay ----------
  onState(c, m, now) {
    const room = c.room, p = room.players.get(c.id);
    if (!p) return;
    if (p.alive && vec(m.p, 3) && vec(m.q, 4) && vec(m.v, 3)) {
      const [x, y, z] = m.p;
      const dist = Math.hypot(x - p.p[0], y - p.p[1], z - p.p[2]);
      const dt = p.lastStateAt ? (now - p.lastStateAt) / 1000 : 1;
      const ok = Math.hypot(x, y, z) < ARENA_LIMIT &&
        (now < p.lockUntil ? dist < 200 : (p.lastStateAt === 0 || dist <= MAX_SPEED * Math.max(dt, 0.05) + 30));
      if (ok) { p.p = m.p.map(r2); p.q = m.q.map(v => Math.round(v * 1e4) / 1e4); p.v = m.v.map(r2); p.lastStateAt = now; }
      p.f = fin(m.f) ? m.f & 3 : 0;
    }
    if (room.state !== 'playing' || !p.alive) return;
    if (Array.isArray(m.s)) {
      for (let i = 0; i < m.s.length && i < 12; i++) {
        const s = m.s[i];
        if (!Array.isArray(s) || s.length < 7 || !s.slice(0, 7).every(fin)) continue;
        const kind = s[0] === 1 || s[0] === 2 || s[0] === 3 ? s[0] : 0;
        room.events.push(['shot', p.id, kind, r2(s[1]), r2(s[2]), r2(s[3]), r2(s[4]), r2(s[5]), r2(s[6]), fin(s[7]) ? r2(s[7]) : 0]);
      }
    }
    if (Array.isArray(m.k)) for (let i = 0; i < m.k.length && i < 4; i++) if (fin(m.k[i])) this.take(room, p, m.k[i], now);
    if (Array.isArray(m.n)) for (let i = 0; i < m.n.length && i < 3; i++) if (fin(m.n[i])) this.netHit(room, p, m.n[i], now);
    if (Array.isArray(m.h)) {
      for (let i = 0; i < m.h.length && i < 8; i++) {
        const h = m.h[i];
        if (Array.isArray(h) && fin(h[0]) && fin(h[1])) this.hit(room, p, h[0], h[1], now);
      }
    }
    if (fin(m.e) && m.e > 0) this.damage(room, p, Math.min(m.e, 80), 0, now);
  }

  hit(room, shooter, targetId, dmg, now) {
    const t = room.players.get(targetId);
    if (!t || t === shooter || !t.alive || dmg <= 0) return;
    if (now < t.protectUntil) return;
    if (Math.hypot(t.p[0] - shooter.p[0], t.p[1] - shooter.p[1], t.p[2] - shooter.p[2]) > MAX_HIT_RANGE) return;
    const atk = now < shooter.atkUntil;
    shooter.budget = Math.min(DMG_BURST * (atk ? 1.6 : 1), shooter.budget + (now - shooter.budgetAt) / 1000 * DMG_RATE * (atk ? 2.5 : 1));
    shooter.budgetAt = now;
    const d = Math.min(dmg, 150, shooter.budget);
    if (d <= 0) return;
    shooter.budget -= d;
    this.damage(room, t, d, shooter.id, now);
  }

  damage(room, t, d, byId, now) {
    if (!t.alive || room.state !== 'playing') return;
    if (byId && now < t.protectUntil) return;
    if (now < t.aegisUntil) return;
    const fromShield = Math.min(t.sh, d);
    t.sh -= fromShield;
    t.hp -= d - fromShield;
    t.lastDmgAt = now;
    room.events.push(['dmg', t.id, byId, Math.round(d), Math.max(0, Math.round(t.hp)), Math.round(t.sh)]);
    if (t.hp <= 0) {
      t.hp = 0; t.alive = false; t.deaths++;
      t.respawnAt = now + RESPAWN_SECONDS * 1000;
      const killer = byId ? room.players.get(byId) : null;
      if (killer && killer !== t) killer.kills++;
      room.events.push(['kill', t.id, byId || 0]);
      if (killer && killer.kills >= KILL_LIMIT) this.endMatch(room, killer.id, now);
    }
  }

  board(room) { return [...room.players.values()].map(o => [o.id, o.kills, o.deaths]); }

  endMatch(room, winnerId, now) {
    room.state = 'intermission';
    room.interUntil = now + INTERMISSION * 1000;
    room.pending.length = 0;
    if (!winnerId) {
      let best = null;
      for (const o of room.players.values()) if (!best || o.kills > best.kills) best = o;
      winnerId = best ? best.id : 0;
    }
    room.events.push(['match', 'end', winnerId, this.board(room)]);
    this.log(`room ${room.code}: match over, winner #${winnerId}`);
  }

  startMatch(room) {
    room.state = 'playing';
    room.timeLeft = MATCH_SECONDS;
    for (const o of room.players.values()) { o.kills = 0; o.deaths = 0; this.spawn(room, o); }
    room.events.push(['match', 'start', 0, this.board(room)]);
  }

  // ---------- bots ----------
  syncBots(room) {
    const humans = this.humans(room);
    let bots = [...room.players.values()].filter(p => p.bot);
    const want = room.mode === 'bots' ? Math.max(MIN_BOTS, Math.min(BOT_FILL - humans, MAX_PLAYERS - humans)) : 0;
    while (bots.length > want) {
      const b = bots.pop();
      room.players.delete(b.id);
      room.events.push(['leave', b.id]);
    }
    while (bots.length < want) {
      const used = new Set(bots.map(b => b.name));
      const free = BOT_NAMES.filter(n => !used.has('BOT ' + n));
      const b = this.newPilot(this.nextId++, 'BOT ' + free[Math.floor(Math.random() * free.length)], null);
      b.bot = true;
      const skill = 0.7 + Math.random() * 0.3;
      b.ai = { fwd: [0, 0, -1], spd: 60, tgt: 0, retarget: 0, breakT: 0, brk: [0, 0, 0], wp: null, fireCd: 1 + Math.random(), burst: 4, misCd: 5 + Math.random() * 5,
        skill, turn: 1.5 + skill * 0.7 };
      room.players.set(b.id, b);
      this.spawn(room, b);
      room.events.push(['join', b.id, b.name, 1]);
      bots.push(b);
    }
  }

  botThink(room, b, dt, now) {
    if (!b.alive) return;
    const ai = b.ai, L = room.layout, P = b.p, F = ai.fwd;
    const netted = now < b.netUntil;
    // target: nearest pilot in reach (humans count as a bit closer), re-picked every few seconds
    ai.retarget -= dt;
    let t = ai.tgt ? room.players.get(ai.tgt) : null;
    if (!t || !t.alive || ai.retarget <= 0) {
      let best = null, bd = 2600;
      for (const o of room.players.values()) {
        if (o === b || !o.alive) continue;
        const d = dist3(o.p, P) * (o.bot ? 1 : 0.75) * (now < o.protectUntil ? 2 : 1);
        if (d < bd) { bd = d; best = o; }
      }
      t = best; ai.tgt = best ? best.id : 0; ai.retarget = 2 + Math.random() * 2;
    }
    let des = [0, 0, 0], speed = 80, aim = null, dist = 0;
    if (t) {
      dist = dist3(t.p, P);
      const lead = dist / 450;
      aim = [t.p[0] + t.v[0] * lead, t.p[1] + t.v[1] * lead, t.p[2] + t.v[2] * lead];
      const ax = aim[0] - P[0], ay = aim[1] - P[1], az = aim[2] - P[2], al = Math.hypot(ax, ay, az) || 1;
      if (ai.breakT > 0) { ai.breakT -= dt; des = ai.brk.slice(); speed = 140; }
      else if (dist < 120) {                 // too close: break off, come back for another pass
        ai.breakT = 1.2 + Math.random();
        const rx = Math.random() - 0.5, ry = (Math.random() - 0.5) * 0.6, rz = Math.random() - 0.5;
        const bx = F[0] + rx - ax / al * 0.4, by = F[1] + ry - ay / al * 0.4, bz = F[2] + rz - az / al * 0.4, bl = Math.hypot(bx, by, bz) || 1;
        ai.brk = [bx / bl, by / bl, bz / bl]; des = ai.brk.slice(); speed = 140;
      } else { des = [ax / al, ay / al, az / al]; speed = dist > 650 ? 140 : 95; }
      // grab a nearby power-up on the way when hurt or bored
      if (room.items.size && (b.hp < 50 || dist > 900)) {
        for (const it of room.items.values()) if (dist3(it.p, P) < 380) { const ix = it.p[0] - P[0], iy = it.p[1] - P[1], iz = it.p[2] - P[2], il = Math.hypot(ix, iy, iz) || 1; des = [ix / il, iy / il, iz / il]; break; }
      }
    } else {
      if (!ai.wp || dist3(ai.wp, P) < 120) { const a = Math.random() * Math.PI * 2, r = 300 + Math.random() * 1200; ai.wp = [Math.cos(a) * r, (Math.random() - 0.5) * 500, Math.sin(a) * r]; }
      const wx = ai.wp[0] - P[0], wy = ai.wp[1] - P[1], wz = ai.wp[2] - P[2], wl = Math.hypot(wx, wy, wz) || 1;
      des = [wx / wl, wy / wl, wz / wl];
    }
    // keep clear of the planet, its moon and the arena edge
    const avoid = (c, r, margin) => {
      const ox = P[0] - c[0], oy = P[1] - c[1], oz = P[2] - c[2], d = Math.hypot(ox, oy, oz) || 1;
      if (d < r + margin) { const k = (r + margin - d) / margin * 3; des[0] += ox / d * k; des[1] += oy / d * k; des[2] += oz / d * k; }
    };
    avoid(L.planet, L.planetR, 280); avoid(L.moon, L.moonR, 130);
    const pl = Math.hypot(P[0], P[1], P[2]);
    if (pl > 2100) { const k = (pl - 2100) / 150; des[0] -= P[0] / pl * k; des[1] -= P[1] / pl * k; des[2] -= P[2] / pl * k; }
    const dl = Math.hypot(des[0], des[1], des[2]) || 1;
    des = [des[0] / dl, des[1] / dl, des[2] / dl];
    // turn (rate-limited) and fly
    if (!netted) {
      const dot = Math.max(-1, Math.min(1, F[0] * des[0] + F[1] * des[1] + F[2] * des[2])), ang = Math.acos(dot);
      const step = ai.turn * dt;
      const k = ang > 1e-4 ? Math.min(1, step / ang) : 1;
      let fx = F[0] + (des[0] - F[0]) * k, fy = F[1] + (des[1] - F[1]) * k, fz = F[2] + (des[2] - F[2]) * k;
      if (dot < -0.95) { fx += 0.2; fz += 0.1; }
      const fl = Math.hypot(fx, fy, fz) || 1;
      ai.fwd = [fx / fl, fy / fl, fz / fl];
    }
    ai.spd += ((netted ? 0 : speed) - ai.spd) * Math.min(1, dt * (netted ? 3 : 1.5));
    const G = ai.fwd;
    b.v = [r2(G[0] * ai.spd), r2(G[1] * ai.spd), r2(G[2] * ai.spd)];
    b.p = [r2(P[0] + b.v[0] * dt), r2(P[1] + b.v[1] * dt), r2(P[2] + b.v[2] * dt)];
    b.q = quatFromTo(0, 0, -1, G[0], G[1], G[2]).map(v => Math.round(v * 1e4) / 1e4);
    b.f = ai.spd > 120 ? 1 : 0;
    // power-ups: fly through to take them
    for (const it of room.items.values()) if (dist3(it.p, b.p) < 30) { this.take(room, b, it.id, now); break; }
    // weapons
    ai.fireCd -= dt; ai.misCd -= dt;
    if (!t || netted || room.state !== 'playing' || !aim) return;
    const tx = t.p[0] - b.p[0], ty = t.p[1] - b.p[1], tz = t.p[2] - b.p[2], tl = Math.hypot(tx, ty, tz) || 1;
    const cos = (G[0] * tx + G[1] * ty + G[2] * tz) / tl;
    const atk = now < b.atkUntil ? 1.6 : 1;
    const o = [r2(b.p[0] + G[0] * 4), r2(b.p[1] + G[1] * 4), r2(b.p[2] + G[2] * 4)];
    if (b.nets > 0 && now < b.netsUntil && tl < 520 && cos > 0.95 && Math.random() < 0.05) {
      room.events.push(['shot', b.id, 3, ...o, r2(tx / tl), r2(ty / tl), r2(tz / tl), t.id]);
      if (Math.random() < 0.7) this.netHit(room, b, t.id, now); else b.nets--;
    }
    if (tl < 900 && cos > 0.982 && ai.fireCd <= 0) {
      const err = 0.012 + (1 - ai.skill) * 0.04;
      let dx = aim[0] - o[0] + (Math.random() - 0.5) * err * tl, dy = aim[1] - o[1] + (Math.random() - 0.5) * err * tl, dz = aim[2] - o[2] + (Math.random() - 0.5) * err * tl;
      const dl2 = Math.hypot(dx, dy, dz) || 1; dx /= dl2; dy /= dl2; dz /= dl2;
      room.events.push(['shot', b.id, 0, ...o, r2(dx), r2(dy), r2(dz), 0]);
      const hitP = 0.62 * ai.skill * Math.max(0, 1 - tl / 1300) * ((t.f & 1) ? 0.6 : 1) * (0.5 + 0.5 * Math.min(1, (cos - 0.982) / 0.018));
      if (Math.random() < hitP) room.pending.push({ at: now + tl / 450 * 1000, t: t.id, by: b.id, d: BOT_BOLT_DMG * atk });
      if (--ai.burst > 0) ai.fireCd = now < b.atkUntil ? 0.09 : 0.16;
      else { ai.burst = 3 + Math.floor(Math.random() * 4); ai.fireCd = 0.6 + Math.random() * 0.7; }
    }
    if (ai.misCd <= 0 && tl > 180 && tl < 850 && cos > 0.9) {
      room.events.push(['shot', b.id, 1, ...o, r2(G[0]), r2(G[1]), r2(G[2]), t.id]);
      if (Math.random() < 0.55) room.pending.push({ at: now + tl / 260 * 1000, t: t.id, by: b.id, d: BOT_MISSILE_DMG * atk });
      ai.misCd = now < b.atkUntil ? 2 : 7 + Math.random() * 5;
    }
  }

  tick() {
    const now = Date.now();
    const dt = Math.min(0.25, (now - this.lastTick) / 1000);
    this.lastTick = now;
    for (const room of this.rooms.values()) {
      if (room.state === 'playing') {
        room.timeLeft -= dt;
        if (room.timeLeft <= 0) { room.timeLeft = 0; this.endMatch(room, 0, now); }
      } else if (now >= room.interUntil) this.startMatch(room);
      // power-ups come back a few seconds after being taken
      for (let i = room.itemQueue.length - 1; i >= 0; i--) if (now >= room.itemQueue[i]) { room.itemQueue.splice(i, 1); this.spawnItem(room, true); }
      // bot shots land after their flight time
      for (let i = room.pending.length - 1; i >= 0; i--) {
        const h = room.pending[i];
        if (now < h.at) continue;
        room.pending.splice(i, 1);
        const t = room.players.get(h.t), by = room.players.get(h.by);
        if (t && by && t.alive) this.damage(room, t, h.d, h.by, now);
      }
      const ps = [];
      for (const p of room.players.values()) {
        if (p.bot) this.botThink(room, p, dt, now);
        if (p.alive && p.sh < SHIELD && now - p.lastDmgAt > REGEN_DELAY * 1000) p.sh = Math.min(SHIELD, p.sh + REGEN * dt);
        if (p.alive && now < p.nanoUntil && p.hp < HULL) p.hp = Math.min(HULL, p.hp + NANO_RATE * dt);
        if (!p.alive && room.state === 'playing' && now >= p.respawnAt) this.spawn(room, p);
        const f = (p.f & 3) | (now < p.aegisUntil ? 4 : 0) | (now < p.netUntil ? 8 : 0);
        ps.push([p.id, ...p.p, ...p.q, ...p.v, f, Math.round(p.hp), Math.round(p.sh), p.alive ? 1 : 0]);
      }
      const msg = JSON.stringify({ t: 'sn', tl: Math.ceil(room.timeLeft), st: room.state, ps, ev: room.events });
      room.events = [];
      for (const p of room.players.values()) if (!p.bot) p.c.conn.send(msg);
    }
  }

  // keep-alive: ping idle sockets, drop dead ones
  sweep(timeoutMs) {
    const now = Date.now();
    for (const c of this.clients) {
      if (now - c.conn.lastSeen > timeoutMs) c.conn.close(1001, 'timeout');
      else c.conn.ping();
    }
  }
}

module.exports = { Game, sanitizeName, quatFromTo, roomLayout, PROTOCOL };
