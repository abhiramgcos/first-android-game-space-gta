// Arena network client: one WebSocket to the Orbit Dash server (see server/lib/game.js for the protocol).
// createNet(handlers) -> { connect(url), send(obj), close(), status, rtt, url }
//   handlers: onStatus(status, detail), onMessage(msg)
export function createNet(handlers) {
  let ws = null, status = 'offline', url = '', rtt = 0, pingTimer = 0, closedByUs = false;
  function setStatus(s, detail) { status = s; if (handlers.onStatus) handlers.onStatus(s, detail || ''); }
  function connect(u) {
    close();
    url = u; closedByUs = false;
    setStatus('connecting');
    try { ws = new WebSocket(u); } catch (e) { setStatus('error', 'Bad server address'); return; }
    const sock = ws;
    let opened = false;
    sock.onopen = () => {
      if (sock !== ws) return;
      opened = true;
      setStatus('online');
      pingTimer = setInterval(() => send({ t: 'ping', c: performance.now() }), 2000);
      send({ t: 'ping', c: performance.now() });
    };
    sock.onmessage = ev => {
      if (sock !== ws) return;
      let m; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.t === 'pong') rtt = Math.round(performance.now() - m.c);
      if (handlers.onMessage) handlers.onMessage(m);
    };
    sock.onerror = () => { if (sock === ws) setStatus('error', 'Cannot reach the server'); };
    sock.onclose = ev => {
      if (sock !== ws) return;
      clearInterval(pingTimer); ws = null;
      if (!closedByUs) setStatus('offline', !opened ? 'Server not reachable' : ev.code === 1006 ? 'Connection lost' : (ev.reason || 'Disconnected'));
    };
  }
  function send(obj) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); }
  function close() {
    closedByUs = true;
    clearInterval(pingTimer);
    if (ws) { try { ws.close(1000, 'bye'); } catch (e) { /* ignore */ } ws = null; }
    if (status !== 'offline') setStatus('offline');
  }
  return { connect, send, close, get status() { return status; }, get rtt() { return rtt; }, get url() { return url; } };
}
