#!/usr/bin/env node
'use strict';
// Orbit Dash multiplayer server — HTTP health endpoint + WebSocket game endpoint (/ws). Node >= 18, no dependencies.
// Config (env or flags): PORT=6767 HOST=127.0.0.1 ALLOWED_ORIGINS=<comma list or *> MAX_CLIENTS=200 MAX_PER_IP=12
//   node server.js --port 6767 --host 0.0.0.0
const http = require('http');
const { upgrade, reject } = require('./lib/ws');
const { Game, PROTOCOL } = require('./lib/game');
const pkg = require('./package.json');

function arg(name) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : undefined; }
const PORT = parseInt(arg('port') || process.env.PORT || '6767', 10);
const HOST = arg('host') || process.env.HOST || '127.0.0.1';
const ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://appassets.androidplatform.net,http://localhost:8765,http://127.0.0.1:8765')
  .split(',').map(s => s.trim()).filter(Boolean);
const MAX_CLIENTS = parseInt(process.env.MAX_CLIENTS || '200', 10);
const MAX_PER_IP = parseInt(process.env.MAX_PER_IP || '12', 10);

const log = msg => console.log(`${new Date().toISOString()} ${msg}`);
const game = new Game(log);
const perIp = new Map();

function clientIp(req) {
  // Behind a Cloudflare Tunnel the real address arrives in CF-Connecting-IP.
  return String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '?').split(',')[0].trim();
}
function originAllowed(origin) {
  if (ORIGINS.includes('*')) return true;
  if (!origin) return true;              // native / non-browser clients (e.g. the test bot) send no Origin
  return ORIGINS.includes(origin);
}

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify({ ok: true, name: pkg.name, version: pkg.version, protocol: PROTOCOL,
      uptime: Math.round((Date.now() - game.started) / 1000), ...game.stats() }));
    return;
  }
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Orbit Dash multiplayer server ${pkg.version}\nConnect from the Orbit Dash app (Arena mode). WebSocket endpoint: /ws\n`);
    return;
  }
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('not found\n');
});

server.on('upgrade', (req, socket, head) => {
  socket.on('error', () => {});
  const url = (req.url || '/').split('?')[0];
  if (url !== '/ws') return reject(socket, 404, 'Not Found');
  if (!originAllowed(req.headers.origin)) { log(`rejected origin ${req.headers.origin}`); return reject(socket, 403, 'Forbidden'); }
  if (game.clients.size >= MAX_CLIENTS) return reject(socket, 503, 'Server Full');
  const ip = clientIp(req);
  const n = perIp.get(ip) || 0;
  if (n >= MAX_PER_IP) return reject(socket, 429, 'Too Many Connections');
  const conn = upgrade(req, socket, head);
  if (!conn) return;
  perIp.set(ip, n + 1);
  conn.on('close', () => { const k = (perIp.get(ip) || 1) - 1; if (k <= 0) perIp.delete(ip); else perIp.set(ip, k); });
  game.onConnect(conn, ip);
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') log(`port ${PORT} is already in use on ${HOST} — stop the other process or set PORT`);
  else log(`server error: ${err.message}`);
  process.exit(1);
});

server.listen(PORT, HOST, () => log(`${pkg.name} ${pkg.version} listening on ${HOST}:${PORT} (ws path /ws, health /health)`));

const sweep = setInterval(() => game.sweep(60000), 20000);
function shutdown(sig) {
  log(`${sig} received, shutting down`);
  clearInterval(sweep);
  for (const c of game.clients) c.conn.close(1001, 'server restarting');
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 2000).unref();
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
