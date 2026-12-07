'use strict';
// Orbit Dash Arena — rooms, deathmatch rules, authoritative health, hit validation, 20 Hz snapshots.
//
// Protocol (JSON text frames). Client -> server:
//   {t:'hello', name, v}                          -> {t:'hi', id, v, rooms, players, motd}
//   {t:'join', mode:'quick'|'create'|'code', code} -> {t:'joined', code, seed, you, kl, ml, players:[[id,name,kills,deaths]]} | {t:'err', msg}
//   {t:'leave'}
//   {t:'st', p:[3], q:[4], v:[3], f, s:[[kind,ox,oy,oz,dx,dy,dz,tgt]], h:[[tgt,dmg]], e}   (20 Hz; s/h/e optional)
//   {t:'ping', c}                                   -> {t:'pong', c}
// Server -> room (20 Hz): {t:'sn', tl, st, ps:[[id,x,y,z,qx,qy,qz,qw,vx,vy,vz,f,hp,sh,alive]], ev:[...]}
//   events: ['join',id,name] ['leave',id] ['shot',id,kind,ox,oy,oz,dx,dy,dz,tgt] ['dmg',victim,by,amount,hp,sh]
//           ['kill',victim,by] ['spawn',id,x,y,z,qx,qy,qz,qw] ['match','start'|'end',winnerId,[[id,kills,deaths]]]

const PROTOCOL = 1;
const TICK_HZ = 20;
const MAX_PLAYERS = 8;
const KILL_LIMIT = 10;
const MATCH_SECONDS = 300;
const INTERMISSION = 10;
const HULL = 100, SHIELD = 100, REGEN = 14, REGEN_DELAY = 3;
const RESPAWN_SECONDS = 3, SPAWN_PROTECT = 2;
const ARENA_LIMIT = 4200;            // positions beyond this are rejected
const MAX_SPEED = 650;               // u/s allowed between two state packets (boost is 150; generous for lag)
const DMG_RATE = 260, DMG_BURST = 520;   // per-shooter damage budget (token bucket)
const MAX_HIT_RANGE = 1700;
const MAX_ROOMS = 64;
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const r2 = x => Math.round(x * 100) / 100;
const fin = x => typeof x === 'number' && Number.isFinite(x);
const vec = (a, n) => Array.isArray(a) && a.length === n && a.every(fin);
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
    let players = 0;
    for (const r of this.rooms.values()) players += r.players.size;
    return { rooms: this.rooms.size, players, clients: this.clients.size };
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
  newCode() {
    for (let k = 0; k < 100; k++) {
      let s = '';
      for (let i = 0; i < 4; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
      if (!this.rooms.has(s)) return s;
    }
    return null;
  }
  createRoom(isPrivate) {
    if (this.rooms.size >= MAX_ROOMS) return null;
    const code = this.newCode(); if (!code) return null;
    const room = { code, private: isPrivate, seed: (Math.random() * 2147483647) | 0, players: new Map(), events: [],
      state: 'playing', timeLeft: MATCH_SECONDS, interUntil: 0 };
    this.rooms.set(code, room);
    this.log(`room ${code} created (${isPrivate ? 'private' : 'public'})`);
    return room;
  }
  join(c, m) {
    // Resolve the target first: a failed join must not kick the player out of their current room.
    let room = null;
    if (m.mode === 'code') {
      room = this.rooms.get(String(m.code || '').toUpperCase().trim());
      if (!room) return this.send(c, { t: 'err', msg: 'Room not found' });
      if (room === c.room) return;
      if (room.players.size >= MAX_PLAYERS) return this.send(c, { t: 'err', msg: 'Room is full' });
    } else if (m.mode === 'create') {
      room = this.createRoom(true);
    } else {
      let best = null;
      for (const r of this.rooms.values()) if (r !== c.room && !r.private && r.players.size < MAX_PLAYERS && (!best || r.players.size > best.players.size)) best = r;
      room = best || this.createRoom(false);
    }
    if (!room) return this.send(c, { t: 'err', msg: 'Server is full, try again later' });
    if (c.room) this.leave(c);
    const p = { c, id: c.id, name: c.name, p: [0, 0, 0], q: [0, 0, 0, 1], v: [0, 0, 0], f: 0, hp: HULL, sh: SHIELD, alive: false,
      respawnAt: 0, lastDmgAt: 0, protectUntil: 0, kills: 0, deaths: 0, lastStateAt: 0, budget: DMG_BURST, budgetAt: Date.now() };
    room.players.set(c.id, p);
    c.room = room;
    this.spawn(room, p);
    room.events.push(['join', p.id, p.name]);
    this.send(c, { t: 'joined', code: room.code, seed: room.seed, you: p.id, kl: KILL_LIMIT, ml: MATCH_SECONDS, priv: room.private,
      players: [...room.players.values()].map(o => [o.id, o.name, o.kills, o.deaths]),
      spawn: [p.p[0], p.p[1], p.p[2], p.q[0], p.q[1], p.q[2], p.q[3]] });
    this.log(`${p.name}#${p.id} joined ${room.code} (${room.players.size}/${MAX_PLAYERS})`);
  }
  leave(c) {
    const room = c.room; if (!room) return;
    room.players.delete(c.id);
    c.room = null;
    room.events.push(['leave', c.id]);
    this.log(`${c.name}#${c.id} left ${room.code}`);
    if (room.players.size === 0) { this.rooms.delete(room.code); this.log(`room ${room.code} closed`); }
  }
  spawn(room, p) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    const dx = s * Math.cos(th), dy = u * 0.45, dz = s * Math.sin(th), dl = Math.hypot(dx, dy, dz);
    const R = 700 + Math.random() * 600;
    p.p = [r2(dx / dl * R), r2(dy / dl * R), r2(dz / dl * R)];
    p.q = quatFromTo(0, 0, -1, -dx / dl, -dy / dl, -dz / dl).map(r2);   // face the arena centre
    p.v = [0, 0, 0];
    p.hp = HULL; p.sh = SHIELD; p.alive = true;
    p.protectUntil = Date.now() + SPAWN_PROTECT * 1000;
    p.lastStateAt = 0;
    p.lockUntil = Date.now() + 1500;   // ignore stale pre-spawn positions still in flight from the client
    room.events.push(['spawn', p.id, ...p.p, ...p.q]);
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
      p.f = fin(m.f) ? m.f & 0xff : 0;
    }
    if (room.state !== 'playing' || !p.alive) return;
    if (Array.isArray(m.s)) {
      for (let i = 0; i < m.s.length && i < 12; i++) {
        const s = m.s[i];
        if (!Array.isArray(s) || s.length < 7 || !s.slice(0, 7).every(fin)) continue;
        room.events.push(['shot', p.id, s[0] === 1 ? 1 : 0, r2(s[1]), r2(s[2]), r2(s[3]), r2(s[4]), r2(s[5]), r2(s[6]), fin(s[7]) ? s[7] : 0]);
      }
    }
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
    shooter.budget = Math.min(DMG_BURST, shooter.budget + (now - shooter.budgetAt) / 1000 * DMG_RATE);
    shooter.budgetAt = now;
    const d = Math.min(dmg, 150, shooter.budget);
    if (d <= 0) return;
    shooter.budget -= d;
    this.damage(room, t, d, shooter.id, now);
  }

  damage(room, t, d, byId, now) {
    if (!t.alive || room.state !== 'playing') return;
    if (byId && now < t.protectUntil) return;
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

  tick() {
    const now = Date.now();
    const dt = Math.min(0.25, (now - this.lastTick) / 1000);
    this.lastTick = now;
    for (const room of this.rooms.values()) {
      if (room.state === 'playing') {
        room.timeLeft -= dt;
        if (room.timeLeft <= 0) { room.timeLeft = 0; this.endMatch(room, 0, now); }
      } else if (now >= room.interUntil) this.startMatch(room);
      const ps = [];
      for (const p of room.players.values()) {
        if (p.alive && p.sh < SHIELD && now - p.lastDmgAt > REGEN_DELAY * 1000) p.sh = Math.min(SHIELD, p.sh + REGEN * dt);
        if (!p.alive && room.state === 'playing' && now >= p.respawnAt) this.spawn(room, p);
        ps.push([p.id, ...p.p, ...p.q, ...p.v, p.f, Math.round(p.hp), Math.round(p.sh), p.alive ? 1 : 0]);
      }
      const msg = JSON.stringify({ t: 'sn', tl: Math.ceil(room.timeLeft), st: room.state, ps, ev: room.events });
      room.events = [];
      for (const p of room.players.values()) p.c.conn.send(msg);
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

module.exports = { Game, sanitizeName, quatFromTo, PROTOCOL };
