// Orbit Dash Arena on Cloudflare Workers.
//   /ws      -> WebSocket into the Arena Durable Object (all rooms; same protocol + rules as the Pi server)
//   /health  -> server stats (JSON)
//   anything else -> the game's web build (static assets from ../assets), so you can also play in a browser
import { Game, PROTOCOL } from '../../server/lib/game.js';

const VERSION = '1.1.0-worker';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') {
        return new Response('Expected a WebSocket upgrade', { status: 426 });
      }
      const origin = request.headers.get('Origin');
      if (origin && origin !== url.origin && !allowedOrigins(env).includes(origin)) {
        return new Response('Forbidden origin', { status: 403 });
      }
      return arena(env).fetch(request);
    }
    if (url.pathname === '/health') return arena(env).fetch(new Request(url.origin + '/health'));
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Orbit Dash Arena server. WebSocket endpoint: /ws\n', { headers: { 'Content-Type': 'text/plain' } });
  }
};

function arena(env) { return env.ARENA.get(env.ARENA.idFromName('global')); }
function allowedOrigins(env) { return String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean); }

// ---------------------------------------------------------------------------------------------
// One Durable Object hosts the whole arena (every room) — a single instance easily handles
// dozens of pilots, and the game protocol stays exactly the same as on the Raspberry Pi server.
export class Arena {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.game = new Game(msg => console.log(msg));
    this.perIp = new Map();
    this.maxClients = parseInt(env.MAX_CLIENTS || '200', 10);
    this.maxPerIp = parseInt(env.MAX_PER_IP || '12', 10);
    this.sweepTimer = null;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return Response.json({ ok: true, name: 'orbit-dash-server', version: VERSION, protocol: PROTOCOL, platform: 'cloudflare-workers',
        uptime: Math.round((Date.now() - this.game.started) / 1000), ...this.game.stats() },
        { headers: { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' } });
    }
    if (this.game.clients.size >= this.maxClients) return new Response('Server full', { status: 503 });
    const ip = request.headers.get('CF-Connecting-IP') || '?';
    const n = this.perIp.get(ip) || 0;
    if (n >= this.maxPerIp) return new Response('Too many connections', { status: 429 });

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    server.accept();
    const conn = wrap(server);
    this.perIp.set(ip, n + 1);
    conn.on('close', () => {
      const k = (this.perIp.get(ip) || 1) - 1;
      if (k <= 0) this.perIp.delete(ip); else this.perIp.set(ip, k);
      if (this.game.clients.size === 0 && this.sweepTimer) { clearInterval(this.sweepTimer); this.sweepTimer = null; }
    });
    this.game.onConnect(conn, ip);
    if (!this.sweepTimer) this.sweepTimer = setInterval(() => this.game.sweep(60000), 20000);
    return new Response(null, { status: 101, webSocket: client });
  }
}

// Adapts a Workers WebSocket to the small connection interface lib/game.js expects
// (on('message'|'close'), send, close, ping, lastSeen) — the same shape as the Pi server's ws layer.
function wrap(ws) {
  const handlers = { message: [], close: [] };
  const conn = {
    lastSeen: Date.now(),
    closed: false,
    on(ev, fn) { (handlers[ev] || (handlers[ev] = [])).push(fn); },
    send(text) {
      if (conn.closed) return;
      try { ws.send(text); } catch (e) { finish(); }
    },
    close(code = 1000, reason = '') {
      if (conn.closed) return;
      try { ws.close(code, String(reason).slice(0, 100)); } catch (e) { /* already closing */ }
      finish();
    },
    ping() { /* Cloudflare keeps the socket alive; the app pings every 2 s */ }
  };
  function finish() {
    if (conn.closed) return;
    conn.closed = true;
    for (const f of handlers.close) f();
  }
  ws.addEventListener('message', ev => {
    conn.lastSeen = Date.now();
    if (typeof ev.data === 'string') for (const f of handlers.message) f(ev.data, true);
  });
  ws.addEventListener('close', finish);
  ws.addEventListener('error', finish);
  return conn;
}
