'use strict';
// Minimal RFC 6455 WebSocket server connection (no dependencies). Text/binary messages, fragmentation,
// ping/pong, close handshake, size limits, back-pressure guard. No extensions (no permessage-deflate).
const crypto = require('crypto');
const { EventEmitter } = require('events');

const GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_MESSAGE = 64 * 1024;          // bytes
const MAX_BUFFERED = 1024 * 1024;       // close clients that stop reading

function acceptKey(key) {
  return crypto.createHash('sha1').update(key + GUID).digest('base64');
}

// Completes the HTTP upgrade. Returns a WsConnection, or null after rejecting the request.
function upgrade(req, socket, head) {
  const key = req.headers['sec-websocket-key'];
  const ok = req.method === 'GET' &&
    String(req.headers.upgrade || '').toLowerCase() === 'websocket' &&
    String(req.headers['sec-websocket-version'] || '') === '13' &&
    typeof key === 'string' && key.length >= 16;
  if (!ok) { reject(socket, 400, 'Bad Request'); return null; }
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    'Sec-WebSocket-Accept: ' + acceptKey(key) + '\r\n\r\n');
  return new WsConnection(socket, head);
}

function reject(socket, code, text) {
  try { socket.write(`HTTP/1.1 ${code} ${text}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`); } catch (e) { /* ignore */ }
  socket.destroy();
}

class WsConnection extends EventEmitter {
  constructor(socket, head) {
    super();
    this.socket = socket;
    this.closed = false;
    this.buf = null;
    this.frag = null;
    this.lastSeen = Date.now();
    socket.setNoDelay(true);
    socket.setTimeout(0);
    socket.on('data', d => this._onData(d));
    socket.on('close', () => this._onClose());
    socket.on('error', () => this._onClose());
    if (head && head.length) this._onData(head);
  }

  _onData(chunk) {
    if (this.closed) return;
    this.lastSeen = Date.now();
    this.buf = this.buf && this.buf.length ? Buffer.concat([this.buf, chunk]) : chunk;
    for (;;) {
      const b = this.buf;
      if (!b || b.length < 2) return;
      const fin = (b[0] & 0x80) !== 0, op = b[0] & 0x0f, masked = (b[1] & 0x80) !== 0;
      if (b[0] & 0x70) return this.close(1002, 'reserved bits');
      let len = b[1] & 0x7f, off = 2;
      if (len === 126) { if (b.length < 4) return; len = b.readUInt16BE(2); off = 4; }
      else if (len === 127) {
        if (b.length < 10) return;
        if (b.readUInt32BE(2) !== 0) return this.close(1009, 'too big');
        len = b.readUInt32BE(6); off = 10;
      }
      if (len > MAX_MESSAGE) return this.close(1009, 'too big');
      if (!masked) return this.close(1002, 'client frames must be masked');
      if (b.length < off + 4 + len) return;
      const mask = b.subarray(off, off + 4);
      off += 4;
      const payload = Buffer.allocUnsafe(len);
      for (let i = 0; i < len; i++) payload[i] = b[off + i] ^ mask[i & 3];
      this.buf = b.length > off + len ? b.subarray(off + len) : null;
      this._frame(fin, op, payload);
      if (this.closed) return;
    }
  }

  _frame(fin, op, data) {
    if (op === 0x8) {                                  // close
      if (!this.closed) { this._write(0x8, data.length >= 2 ? data.subarray(0, 2) : Buffer.alloc(0)); this._shutdown(); }
      return;
    }
    if (op === 0x9) { this._write(0xA, data); return; }           // ping -> pong
    if (op === 0xA) return;                                         // pong (lastSeen already updated)
    if (op === 0x1 || op === 0x2) {
      if (this.frag) return this.close(1002, 'interleaved message');
      if (fin) this.emit('message', data, op === 0x1);
      else this.frag = { op, parts: [data], size: data.length };
      return;
    }
    if (op === 0x0 && this.frag) {
      this.frag.parts.push(data); this.frag.size += data.length;
      if (this.frag.size > MAX_MESSAGE) return this.close(1009, 'too big');
      if (fin) { const f = this.frag; this.frag = null; this.emit('message', Buffer.concat(f.parts), f.op === 0x1); }
      return;
    }
    this.close(1002, 'bad opcode');
  }

  _write(op, payload) {
    if (this.closed || this.socket.destroyed) return;
    const len = payload.length;
    let header;
    if (len < 126) header = Buffer.from([0x80 | op, len]);
    else if (len < 65536) { header = Buffer.alloc(4); header[0] = 0x80 | op; header[1] = 126; header.writeUInt16BE(len, 2); }
    else { header = Buffer.alloc(10); header[0] = 0x80 | op; header[1] = 127; header.writeUInt32BE(0, 2); header.writeUInt32BE(len, 6); }
    this.socket.write(Buffer.concat([header, payload]));
    if (this.socket.writableLength > MAX_BUFFERED) this.close(1008, 'too slow');
  }

  send(text) { this._write(0x1, Buffer.from(text, 'utf8')); }
  ping() { this._write(0x9, Buffer.alloc(0)); }

  close(code = 1000, reason = '') {
    if (this.closed) return;
    const r = Buffer.from(String(reason).slice(0, 100), 'utf8');
    const p = Buffer.alloc(2 + r.length); p.writeUInt16BE(code, 0); r.copy(p, 2);
    this._write(0x8, p);
    this._shutdown();
  }

  _shutdown() {
    if (this.closed) return;
    this.closed = true;
    try { this.socket.end(); } catch (e) { /* ignore */ }
    setTimeout(() => { try { this.socket.destroy(); } catch (e) { /* ignore */ } }, 1000).unref();
    this.emit('close');
  }

  _onClose() {
    if (this.closed) return;
    this.closed = true;
    try { this.socket.destroy(); } catch (e) { /* ignore */ }
    this.emit('close');
  }
}

module.exports = { upgrade, reject, WsConnection, acceptKey };
