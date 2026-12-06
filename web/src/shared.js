// Shared helpers: storage, noise, synthesized audio, app bridge.

export const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

// ---------- value noise ----------
export function hash3(x, y, z) {
  let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
export function vnoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const a = hash3(xi, yi, zi), b = hash3(xi + 1, yi, zi), c = hash3(xi, yi + 1, zi), d = hash3(xi + 1, yi + 1, zi);
  const e = hash3(xi, yi, zi + 1), f = hash3(xi + 1, yi, zi + 1), g = hash3(xi, yi + 1, zi + 1), h = hash3(xi + 1, yi + 1, zi + 1);
  const x1 = a + (b - a) * u, x2 = c + (d - c) * u, x3 = e + (f - e) * u, x4 = g + (h - g) * u;
  const y1 = x1 + (x2 - x1) * v, y2 = x3 + (x4 - x3) * v;
  return y1 + (y2 - y1) * w;
}
export function fbm(x, y, z, oct) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, z * f); n += a; f *= 2.03; a *= 0.5; }
  return s / n;
}
export const sstep = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); };
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const rnd = (a, b) => a + Math.random() * (b - a);

// ---------- audio ----------
export function createAudio() {
  let ac = null, master = null, muted = store.get('od_muted', '0') === '1';
  let engOsc = null, engOsc2 = null, engFilter = null, engGain = null;
  const api = {
    get muted() { return muted; },
    get ctx() { return ac; },
    init() {
      if (!ac) {
        try {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          master = ac.createGain(); master.gain.value = muted ? 0 : 0.5; master.connect(ac.destination);
        } catch (e) { ac = null; }
      }
      if (ac && ac.state === 'suspended') ac.resume();
    },
    toggleMute() {
      muted = !muted; store.set('od_muted', muted ? '1' : '0');
      if (master) master.gain.value = muted ? 0 : 0.5;
      return muted;
    },
    suspend() { if (ac && ac.state === 'running') ac.suspend(); },
    tone(f1, f2, dur, type, vol, delay) {
      if (!ac || muted) return;
      const t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(Math.max(1, f2), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
    },
    noise(dur, vol, freq) {
      if (!ac || muted) return;
      const len = Math.floor(ac.sampleRate * dur), b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq || 1200; g.gain.value = vol;
      s.connect(f); f.connect(g); g.connect(master); s.start();
    },
    // continuous engine rumble whose pitch follows speed
    engine(on, speedFrac, boost) {
      if (!ac) return;
      if (on && !engOsc) {
        engOsc = ac.createOscillator(); engOsc.type = 'sawtooth';
        engOsc2 = ac.createOscillator(); engOsc2.type = 'triangle';
        engFilter = ac.createBiquadFilter(); engFilter.type = 'lowpass'; engFilter.Q.value = 4;
        engGain = ac.createGain(); engGain.gain.value = 0;
        engOsc.connect(engFilter); engOsc2.connect(engFilter); engFilter.connect(engGain); engGain.connect(master);
        engOsc.start(); engOsc2.start();
      }
      if (!engOsc) return;
      const t = ac.currentTime;
      if (!on) { engGain.gain.setTargetAtTime(0, t, 0.15); return; }
      engOsc.frequency.setTargetAtTime(38 + speedFrac * 50 + (boost ? 25 : 0), t, 0.2);
      engOsc2.frequency.setTargetAtTime(76 + speedFrac * 100 + (boost ? 50 : 0), t, 0.2);
      engFilter.frequency.setTargetAtTime(260 + speedFrac * 700 + (boost ? 900 : 0), t, 0.2);
      engGain.gain.setTargetAtTime(0.07 + (boost ? 0.05 : 0), t, 0.2);
    }
  };
  return api;
}

export function vib(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} }

// ---------- Android app bridge (no-ops in a normal browser) ----------
export function setOrientation(o) { try { if (window.OrbitApp) window.OrbitApp.setOrientation(o); } catch (e) {} }
export function goHome() {
  if (history.length > 1) history.back();
  else location.replace('index.html');
}
