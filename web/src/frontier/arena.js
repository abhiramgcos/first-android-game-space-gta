// Orbit Dash: ARENA — online multiplayer deathmatch client.
// Reuses Frontier's ship, weapons, effects, HUD and space world. The server (server/) owns health, kills and respawns;
// this client sends its ship state + shots + hit claims at 20 Hz and renders the other pilots interpolated.
import * as THREE from 'three/webgpu';
import { pass } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { store, setOrientation, goHome } from '../shared.js';
import { createPerfStats, perfLines } from '../perfstats.js';
import { mulberry32, createEvents, clamp } from './core/util.js';
import { createSfx } from './fx/sfx.js';
import { createFX } from './fx/fx.js';
import { createWeapons } from './entities/weapons.js';
import { createPickups } from './entities/pickups.js';
import { createPlayer } from './entities/player.js';
import { createSpaceWorld } from './world/space.js';
import { ENV_IDS } from './world/environments.js';
import { createHUD } from './ui/hud.js';
import { createInput } from './ui/input.js';
import { createCameraRig } from './camera.js';
import { createCockpit } from '../voyage/cockpit.js';
import { createNet } from './net/client.js';
import { createRemotes } from './net/remotes.js';
import { createPowers } from './entities/powers.js';
import { POWERUP_BY_ID } from './game/powerups.js';

setOrientation('landscape');
const params = new URLSearchParams(location.search);
const STEP = 1 / 60, NET_DT = 0.05;
const DEFAULT_SERVER = 'wss://game1.abhiramg.in/ws';
const LOCAL_DEV = location.protocol === 'http:' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
// Played in a browser from the Worker (game1.abhiramg.in or a *.workers.dev preview)? Use that same host.
const SAME_HOST = location.hostname !== 'appassets.androidplatform.net' && !(LOCAL_DEV && location.port === '8765')
  ? `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws` : null;
const RED = new THREE.Color(3.2, 0.5, 0.45), ORANGE = new THREE.Color(3.2, 1.4, 0.4);
const $ = id => document.getElementById(id);

async function main() {
  // ================= renderer =================
  const isPhone = (window.devicePixelRatio || 1) >= 2 && matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGPURenderer({ antialias: !isPhone, reversedDepthBuffer: true, trackTimestamp: true, forceWebGL: params.has('webgl') });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0x010208);
  $('app').appendChild(renderer.domElement);
  await renderer.init();
  const backendName = renderer.backend && renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
  const perf = createPerfStats(renderer);
  const QUALITY = [2, 1.75, 1.5, 1.25, 1, 0.85, 0.7];
  let qi = 0;
  while (qi < QUALITY.length - 1 && QUALITY[qi] > Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2)) qi++;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(66, 1, 0.3, 30000);
  scene.add(camera);
  const pipeline = new THREE.RenderPipeline(renderer);
  const sceneColor = pass(scene, camera).getTextureNode('output');
  const bloomPass = bloom(sceneColor, 0.8, 0.45, 0.62);
  if (isPhone) { bloomPass.setResolutionScale(0.25); bloomPass._nMips = 2; }
  pipeline.outputNode = sceneColor.add(bloomPass);

  // ================= context + modules =================
  const settings = (() => { try { return Object.assign({ invertY: false, tilt: false, autoFire: true, cameraMode: 'chase' }, JSON.parse(store.get('fr_settings', '{}'))); } catch (e) { return { invertY: false, tilt: false, autoFire: true, cameraMode: 'chase' }; } })();
  const events = createEvents();
  const ctx = { THREE, renderer, scene, camera, isPhone, settings, time: { now: 0, dt: STEP }, rng: mulberry32(7), events,
    audio: null, fx: null, world: null, phase: 'space', player: null, weapons: null, enemies: null, pickups: null, director: null,
    difficulty: 0, stats: { score: 0, credits: 0, kills: 0 } };
  ctx.audio = createSfx(ctx);
  ctx.fx = createFX(ctx);
  ctx.weapons = createWeapons(ctx);
  ctx.pickups = createPickups(ctx);
  const remotes = createRemotes(ctx);
  ctx.enemies = remotes;
  ctx.netAuthority = true;               // health is the server's: no local nano repair
  const itemClaims = [], netClaims = [];
  ctx.onClaimItem = id => { if (itemClaims.length < 4 && !itemClaims.includes(id)) itemClaims.push(id); };
  const { audio, fx, weapons } = ctx;

  // capture our own shots for the server (wrap before the player exists; it looks weapons up at fire time)
  const outShots = [];
  const fireBolt0 = weapons.fireBolt, fireMissile0 = weapons.fireMissile;
  weapons.fireBolt = (owner, o, d, spec) => {
    if (owner === 'player' && outShots.length < 12) outShots.push([0, o.x, o.y, o.z, d.x, d.y, d.z, 0]);
    return fireBolt0(owner, o, d, spec);
  };
  weapons.fireMissile = (owner, o, d, target, spec) => {
    if (owner === 'player' && outShots.length < 12) outShots.push([1, o.x, o.y, o.z, d.x, d.y, d.z, target && target.id ? target.id : 0]);
    return fireMissile0(owner, o, d, target, spec);
  };

  ctx.player = createPlayer(ctx);
  const player = ctx.player;
  ctx.powers = createPowers(ctx, {
    arena: true,
    onBeam(o, d, len) { if (outShots.length < 12) outShots.push([2, o.x, o.y, o.z, d.x, d.y, d.z, Math.round(len)]); },
    onNetShot(o, d, tid) { if (outShots.length < 12) outShots.push([3, o.x, o.y, o.z, d.x, d.y, d.z, tid || 0]); },
    onNetHit(t) { if (t && t.id && netClaims.length < 3) netClaims.push(t.id); }
  });
  const powers = ctx.powers;
  // health is server-owned: shots from other pilots never hurt locally; crashes are reported to the server
  const damage0 = player.damage;
  let envDmg = 0;
  player.damage = (amount, from, source) => {
    if (source && source.isRemote) return;
    if (source === 'net') return damage0(amount, from, source);
    if (state === 'play' && player.alive !== false && amount > 0) envDmg += amount;
  };

  const cockpit = createCockpit();
  const rig = createCameraRig(ctx, cockpit);
  const hudCanvas = $('hud');
  const hud = createHUD(hudCanvas);
  const input = createInput(ctx, hud, hudCanvas);

  let W = 1, H = 1;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setPixelRatio(QUALITY[qi]); renderer.setSize(W, H);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    rig.setAspect(W / H);
    hud.resize(W, H, Math.min(window.devicePixelRatio || 1, 2));
  }
  window.addEventListener('resize', resize);
  resize();

  // ================= game / room state =================
  let state = 'lobby';                 // lobby | play | dead | paused
  let roomMode = store.get('ar_mode', 'pvp') === 'bots' ? 'bots' : 'pvp';
  let me = 0, roomCode = '', roomSeed = -1, killLimit = 10, timeLeft = 0, matchState = 'playing', interUntil = 0;
  let world = null, deadUntil = 0, killerName = '', winnerName = '';
  const players = new Map();           // id -> { name, kills, deaths, bot }
  const notices = [], damageDirs = [];
  let banner = null;
  const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q1 = new THREE.Quaternion();

  function buildWorld(seed, name) {
    if (world && roomSeed === seed) return;
    if (world) { scene.remove(world.group); world.dispose(); }
    const rng = mulberry32(seed >>> 0);
    const plan = { index: 0, seed, name, starColor: new THREE.Color().setHSL(0.08 + rng() * 0.55, 0.5, 0.7),
      envId: ENV_IDS[Math.floor(rng() * ENV_IDS.length)], planetName: 'ARENA PRIME', difficulty: 0, boss: false };
    world = createSpaceWorld(ctx, plan);
    scene.add(world.group);
    ctx.world = world;
    roomSeed = seed;
  }
  buildWorld(7, 'LOBBY');
  player.reset(); player.setMode('space');
  player.placeAt(world.spawn.position, world.spawn.forward);

  function notice(text, color) { if (notices.length >= 3) notices.shift(); notices.push({ text, color: color || '#fff', life: 3.2, alpha: 1 }); }
  function showBanner(text, sub) { banner = { text, sub, life: 3 }; }
  const nameOf = id => (id === me ? 'YOU' : (players.get(id) || {}).name || 'PILOT');

  // ================= lobby UI =================
  const nameEl = $('name'), statusEl = $('status'), codeEl = $('code'), serverEl = $('server');
  nameEl.value = store.get('ar_name', '') || 'PILOT-' + Math.floor(100 + Math.random() * 900);
  serverEl.value = store.get('ar_server', '') || SAME_HOST || (LOCAL_DEV ? 'ws://localhost:6767/ws' : DEFAULT_SERVER);
  const buttons = ['quick', 'create', 'join'].map($);
  function setButtons(on) { for (const b of buttons) b.disabled = !on; }
  function setStatus(text, cls) { statusEl.textContent = text; statusEl.className = cls; }
  function showLobby(on) {
    $('lobby').classList.toggle('hidden', !on);
    $('board').classList.toggle('hidden', on);
    hudCanvas.style.visibility = on ? 'hidden' : 'visible';
  }
  function cleanName() { const n = nameEl.value.replace(/[^A-Za-z0-9 _\-.]/g, '').trim().slice(0, 16) || 'PILOT'; store.set('ar_name', n); return n; }
  function joinWith(msg) { audio.init(); msg.rm = roomMode; net.send({ t: 'hello', name: cleanName(), v: 1 }); net.send(msg); setStatus('Joining…', 'wait'); }
  function setMode(m) {
    roomMode = m; store.set('ar_mode', m);
    $('m_pvp').classList.toggle('sel', m === 'pvp'); $('m_bots').classList.toggle('sel', m === 'bots');
    $('quick').textContent = m === 'bots' ? 'PLAY VS BOTS' : 'QUICK MATCH';
  }
  $('m_pvp').onclick = () => setMode('pvp');
  $('m_bots').onclick = () => setMode('bots');
  setMode(roomMode);
  $('quick').onclick = () => joinWith({ t: 'join', mode: 'quick' });
  $('create').onclick = () => joinWith({ t: 'join', mode: 'create' });
  $('join').onclick = () => { const c = codeEl.value.toUpperCase().trim(); if (c.length === 4) joinWith({ t: 'join', mode: 'code', code: c }); else setStatus('Enter the 4-letter room code', 'bad'); };
  $('back').onclick = () => { net.close(); goHome(); };
  $('reconnect').onclick = () => { store.set('ar_server', serverEl.value.trim()); net.connect(serverEl.value.trim()); };
  codeEl.addEventListener('input', () => { codeEl.value = codeEl.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });

  function renderBoard() {
    const rows = [...players.entries()].sort((a, b) => b[1].kills - a[1].kills || a[1].deaths - b[1].deaths);
    let html = `<div class="r h"><span>ROOM ${roomCode}</span><span>K / D</span></div>`;
    for (const [id, p] of rows) {
      const n = (id === me ? '▶ ' : '') + (p.bot ? '⚙ ' : '') + p.name.replace(/[<>&]/g, '');
      html += `<div class="r${id === me ? ' me' : ''}"><span>${n}</span><span>${p.kills} / ${p.deaths}</span></div>`;
    }
    $('board').innerHTML = html;
  }

  // ================= networking =================
  const net = createNet({
    onStatus(s, detail) {
      if (s === 'online') { setStatus('Online', 'ok'); setButtons(true); net.send({ t: 'hello', name: cleanName(), v: 1 }); }
      else if (s === 'connecting') { setStatus('Connecting to ' + serverEl.value + '…', 'wait'); setButtons(false); }
      else {
        setButtons(false);
        setStatus((detail || 'Offline') + ' — check the server, then tap CONNECT', 'bad');
        if (state !== 'lobby') {                  // dropped mid-match: back to the lobby, keep the room code handy
          leaveToLobby(false);
          codeEl.value = roomCode;
          setStatus('Connection lost. Reconnecting…', 'bad');
          setTimeout(() => { if (net.status === 'offline') net.connect(serverEl.value.trim()); }, 1500);
        }
      }
    },
    onMessage(m) {
      if (m.t === 'hi' || m.t === 'pong') {
        if (state === 'lobby' && m.rooms !== undefined) setStatus(`Online · ${net.rtt || '…'} ms · ${m.rooms} room${m.rooms === 1 ? '' : 's'} · ${m.players} pilot${m.players === 1 ? '' : 's'} playing`, 'ok');
      } else if (m.t === 'err') setStatus(m.msg, 'bad');
      else if (m.t === 'joined') onJoined(m);
      else if (m.t === 'sn') onSnapshot(m);
    }
  });
  net.connect(serverEl.value.trim());

  function onJoined(m) {
    me = m.you; roomCode = m.code; killLimit = m.kl || 10; roomMode = m.rm === 'bots' ? 'bots' : 'pvp';
    players.clear(); remotes.removeAll();
    for (const [id, name, kills, deaths, bot] of m.players) {
      players.set(id, { name, kills, deaths, bot: !!bot });
      if (id !== me) remotes.add(id, name);
    }
    buildWorld(m.seed, 'ARENA ' + m.code);
    weapons.clear(); fx.clear(); ctx.pickups.clear(); powers.clear(); itemClaims.length = 0; netClaims.length = 0;
    if (Array.isArray(m.items)) for (const it of m.items) spawnItem(it[0], it[1], it[2], it[3], it[4]);
    respawnMe(m.spawn);
    showLobby(false);
    renderBoard();
    const nb = m.players.filter(p => p[4]).length, nh = m.players.length - nb;
    showBanner(m.priv ? 'ROOM ' + m.code : (roomMode === 'bots' ? 'BOT BRAWL ' : 'ARENA ') + m.code,
      m.priv ? 'Share this code with friends' : `${nh} pilot${nh === 1 ? '' : 's'}${nb ? ' · ' + nb + ' bots' : ''} · grab the power-ups`);
    input.reset(); input.calibrateTilt();
  }
  function respawnMe(s) {
    player.reset(); player.setMode('space');
    _v1.set(s[0], s[1], s[2]); _q1.set(s[3], s[4], s[5], s[6]);
    _v2.set(0, 0, -1).applyQuaternion(_q1);
    player.placeAt(_v1, _v2);
    state = 'play'; rig.snap();
  }
  function spawnItem(id, kind, x, y, z) {
    _v1.set(x, y, z);
    ctx.pickups.spawn('power', _v1, { power: kind, netId: id });
  }
  function leaveToLobby(sendLeave) {
    if (sendLeave) net.send({ t: 'leave' });
    state = 'lobby'; me = 0;
    remotes.removeAll(); players.clear();
    weapons.clear(); fx.clear(); ctx.pickups.clear(); powers.clear();
    audio.engine(false, 0, false);
    player.reset(); player.placeAt(world.spawn.position, world.spawn.forward);
    showLobby(true);
  }

  function onSnapshot(m) {
    const now = performance.now();
    timeLeft = m.tl; matchState = m.st;
    for (const e of m.ev) handleEvent(e, now);
    for (const p of m.ps) {
      if (p[0] === me) {
        if (p[14] === 1 && state === 'play') { player.hull = p[12]; player.shield = p[13]; }
        continue;
      }
      if (!remotes.byId.has(p[0])) { remotes.add(p[0], (players.get(p[0]) || {}).name); if (!players.has(p[0])) players.set(p[0], { name: 'PILOT', kills: 0, deaths: 0 }); }
      remotes.ingest(p, now);
    }
  }

  function handleEvent(e, now) {
    switch (e[0]) {
      case 'join':
        if (!players.has(e[1])) players.set(e[1], { name: e[2], kills: 0, deaths: 0, bot: !!e[3] });
        if (e[1] !== me) { remotes.add(e[1], e[2]); notice(e[2] + ' joined', '#9fe6ff'); }
        renderBoard(); break;
      case 'leave':
        notice(nameOf(e[1]) + ' left', '#9aa');
        remotes.remove(e[1]); players.delete(e[1]); renderBoard(); break;
      case 'shot': {
        if (e[1] === me) break;
        const r = remotes.byId.get(e[1]); if (!r) break;
        _v1.set(e[3], e[4], e[5]); _v2.set(e[6], e[7], e[8]).normalize();
        if (e[2] === 2) { powers.remoteBeam(_v1, _v2, e[9] || 400); break; }
        if (e[2] === 3) {
          const tgt = e[9] === me ? player : remotes.byId.get(e[9]) || null;
          powers.launchNet(_v1, _v2, tgt, 0, true);
          if (e[9] === me) notice('NET INCOMING', '#9dff6a');
          break;
        }
        if (e[2] === 1) {
          const tgt = e[9] === me ? player : remotes.byId.get(e[9]) || null;
          fireMissile0(r, _v1, _v2, tgt, { damage: 0 });
          if (e[9] === me) notice('MISSILE INCOMING', '#ff9a3c');
        } else fireBolt0(r, _v1, _v2, { speed: 450, life: 1.6, damage: 0, color: RED });
        if (fx.muzzle) fx.muzzle(_v1, _v2, RED);
        const d = _v1.distanceTo(player.position);
        if (d < 900) audio.play('enemyLaser', { volume: clamp(1 - d / 900, 0.15, 1) });
        break;
      }
      case 'dmg': {
        const [, victim, by, amount, hp, sh] = e;
        if (victim === me) {
          player.hull = hp; player.shield = sh;
          const att = remotes.byId.get(by);
          if (att) {
            _v1.subVectors(att.position, player.position).normalize();
            const v = _v2.copy(_v1).applyQuaternion(_q1.copy(camera.quaternion).invert());
            if (damageDirs.length >= 6) damageDirs.shift();
            damageDirs.push({ angle: Math.atan2(v.x, v.y), alpha: 1 });
          }
          if (fx.shieldHit && sh > 0) fx.shieldHit(player.position, _v1);
          fx.shake(Math.min(0.7, 0.12 + amount * 0.02));
          audio.play(sh > 0 ? 'shieldHit' : 'hit');
        } else {
          const r = remotes.byId.get(victim);
          if (r && by === me) audio.play('hit', { volume: 0.35, pitch: 1.4 });
        }
        break;
      }
      case 'kill': {
        const [, victim, by] = e;
        const pv = players.get(victim), pk = players.get(by);
        if (pv) pv.deaths++;
        if (pk && by !== victim) pk.kills++;
        renderBoard();
        if (victim === me) {
          killerName = by ? nameOf(by) : 'THE ASTEROIDS';
          damage0(1e6, player.position, 'net');                 // explosion + hide our ship
          state = 'dead'; deadUntil = now + 3000;
          audio.play('explosionL');
          notice(`${killerName} destroyed you`, '#ff6a6a');
        } else {
          const r = remotes.byId.get(victim);
          if (r) { fx.explosion(r.position, 1.3); r.alive = false; r.object.visible = false; }
          if (by === me) { showBanner('PILOT DOWN', nameOf(victim)); audio.play('explosionL'); }
          notice(`${by ? nameOf(by) : 'Asteroids'} ⟶ ${nameOf(victim)}`, by === me ? '#ffd25a' : '#ffffff');
        }
        break;
      }
      case 'spawn':
        if (e[1] === me) { if (state === 'dead' || state === 'play') respawnMe(e.slice(2)); }
        else remotes.teleport(e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8]);
        break;
      case 'item': spawnItem(e[1], e[2], e[3], e[4], e[5]); break;
      case 'take': {
        ctx.pickups.removeNet(e[1]);
        const P = POWERUP_BY_ID[e[3]];
        if (!P) break;
        if (e[2] === me) { powers.activate(e[3]); notice(P.name + ' · ' + P.desc.toUpperCase(), P.color); }
        else {
          const r = remotes.byId.get(e[2]);
          if (r && r.position.distanceTo(player.position) < 1500) notice(nameOf(e[2]) + ' got ' + P.short, P.color);
        }
        break;
      }
      case 'net': {
        const [, victim, by, secs] = e;
        if (victim === me) { player.pw.netted = secs || 4; notice((secs < 3 ? 'EMP STUN · ' : 'NETTED BY ') + nameOf(by), '#ff6a6a'); audio.play('alarm'); }
        else if (by === me) notice('TRAPPED ' + nameOf(victim), '#9dff6a');
        break;
      }
      case 'emp':
        _v1.set(e[2], e[3], e[4]); powers.emp(_v1, false);
        if (e[1] !== me && _v1.distanceTo(player.position) < 1200) notice(nameOf(e[1]) + ' fired an EMP', '#b58cff');
        break;
      case 'match':
        if (e[1] === 'end') {
          winnerName = nameOf(e[2]);
          interUntil = now + 10000;
          showBanner('MATCH OVER', e[2] === me ? 'YOU WIN!' : winnerName + ' WINS');
          audio.play(e[2] === me ? 'upgrade' : 'warp');
        } else {
          for (const p of players.values()) { p.kills = 0; p.deaths = 0; }
          showBanner('NEW MATCH', 'First to ' + killLimit + ' kills');
        }
        if (Array.isArray(e[3])) for (const [id, k, d] of e[3]) { const p = players.get(id); if (p) { p.kills = k; p.deaths = d; } }
        renderBoard();
        break;
    }
  }

  // ================= buttons =================
  function onTap(id) {
    switch (id) {
      case 'pause': if (state === 'play' || state === 'dead') { state = state === 'dead' ? 'dead' : 'paused'; pausedMenu = true; } break;
      case 'resume': pausedMenu = false; if (state === 'paused') state = 'play'; break;
      case 'home': pausedMenu = false; leaveToLobby(true); break;
      case 'mute': audio.toggleMute(); break;
      case 'cam': settings.cameraMode = settings.cameraMode === 'chase' ? 'cockpit' : 'chase'; store.set('fr_settings', JSON.stringify(settings)); rig.snap(); break;
    }
  }
  let pausedMenu = false;
  window.onAppPause = () => { audio.suspend(); };
  hudCanvas.addEventListener('pointerdown', () => audio.init(), { capture: true });

  // ================= simulation =================
  let netAcc = 0;
  const hitsOut = [];
  function simStep(dt) {
    ctx.time.dt = dt; ctx.time.now += dt;
    const inp = input.read();
    if (inp.taps) for (let i = 0; i < inp.taps.length; i++) onTap(inp.taps[i]);
    if (inp.pause) onTap(pausedMenu ? 'resume' : 'pause');
    if (inp.cam) onTap('cam');
    const flying = state === 'play' || state === 'paused';
    if (flying) player.update(dt, pausedMenu ? NEUTRAL : inp, ctx);
    remotes.update(dt, ctx);
    weapons.update(dt, ctx);
    if (flying) ctx.pickups.update(dt, ctx);
    powers.update(dt);
    if (world) world.update(dt, ctx);
    fx.update(dt, ctx);
    // the arena planet is solid here: bounce off it (and report the crash damage)
    if (flying && world && world.planet) {
      const pl = world.planet, n = _v1.subVectors(player.position, pl.position), d = n.length(), rr = pl.radius * 1.03;
      if (d < rr) {
        n.divideScalar(d || 1);
        player.position.copy(pl.position).addScaledVector(n, rr);
        const vn = player.velocity.dot(n); if (vn < 0) player.velocity.addScaledVector(n, -1.6 * vn);
        envDmg += 8; fx.shake(0.5); audio.play('hit');
      }
    }
    if (state !== 'lobby') audio.engine(flying, player.throttle01 || 0.5, !!player.boosting);
    // 20 Hz state packet: pose + shots + hit claims + crash damage
    netAcc += dt;
    if (netAcc >= NET_DT && me && (state === 'play' || state === 'paused')) {
      netAcc = 0;
      const p = player.position, q = player.quaternion, v = player.velocity;
      const msg = { t: 'st', p: [p.x, p.y, p.z], q: [q.x, q.y, q.z, q.w], v: [v.x, v.y, v.z], f: player.boosting ? 1 : 0 };
      if (outShots.length) { msg.s = outShots.slice(); outShots.length = 0; }
      remotes.drainHits(hitsOut); if (hitsOut.length) msg.h = hitsOut.slice();
      if (itemClaims.length) { msg.k = itemClaims.slice(); itemClaims.length = 0; }
      if (netClaims.length) { msg.n = netClaims.slice(); netClaims.length = 0; }
      if (envDmg > 0) { msg.e = Math.round(envDmg); envDmg = 0; }
      net.send(msg);
    } else if (state === 'dead' || state === 'lobby') { outShots.length = 0; remotes.drainHits(hitsOut); envDmg = 0; itemClaims.length = 0; netClaims.length = 0; }
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    for (let i = notices.length - 1; i >= 0; i--) { notices[i].life -= dt; notices[i].alpha = Math.min(1, notices[i].life); if (notices[i].life <= 0) notices.splice(i, 1); }
    for (let i = damageDirs.length - 1; i >= 0; i--) { damageDirs[i].alpha -= dt * 0.9; if (damageDirs[i].alpha <= 0) damageDirs.splice(i, 1); }
  }
  const NEUTRAL = { steerX: 0, steerY: 0, fire: false, missile: false, boost: false, brake: false, jump: false, cam: false, pause: false, taps: [] };

  // ================= HUD state =================
  const S = { mode: 'space', t: 0, fps: 0, backend: backendName, quality: 1, perfLines: [], hull: 0, maxHull: 100, shield: 0, maxShield: 100,
    energy: 1, missiles: 0, maxMissiles: 6, weaponName: '', speed: 0, altitude: null, score: 0, best: 0, credits: 0, kills: 0, sector: 1,
    sectorName: '', envName: '', objective: { text: '', progress: 0 }, hint: '', aim: { x: 0, y: 0 }, targets: [], lock: null,
    radar: { range: 1400, blips: [] }, damageDirs, notices, banner: null, warnings: [], transition: null, joystick: null, settings,
    muted: false, showControls: { brake: true, jump: false }, upgrade: null, over: null };
  const targetPool = [], blipPool = [], scr = { x: 0, y: 0, behind: false };
  const lockObj = { progress: 0, x: 0, y: 0 }, transObj = { alpha: 0, text: '' }, bannerObj = { text: '', sub: '', alpha: 0 };
  const _p = new THREE.Vector3(), _f = new THREE.Vector3(), _rel = new THREE.Vector3(), _qi = new THREE.Quaternion();
  function project(v, out) {
    _p.copy(v).project(camera); out.behind = _p.z > 1;
    out.x = (_p.x + 1) / 2 * W; out.y = (1 - _p.y) / 2 * H;
    if (out.behind) { out.x = W - out.x; out.y = H - out.y; }
    return out;
  }
  function blip(pos, kind) {
    _rel.subVectors(pos, player.position).applyQuaternion(_qi);
    let x = _rel.x / S.radar.range, y = -_rel.z / S.radar.range; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    let b = blipPool[S.radar.blips.length]; if (!b) { b = { x: 0, y: 0, kind: '' }; blipPool.push(b); }
    b.x = x; b.y = y; b.kind = kind; S.radar.blips.push(b);
  }
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
  let fps = 0;
  function buildHUD(now) {
    S.mode = pausedMenu ? 'paused' : 'space';
    S.t = ctx.time.now; S.fps = fps; S.quality = QUALITY[qi];
    S.perfLines = perfLines(perf.stats); S.perfLines.push(`NET ${net.rtt} ms · ${net.status}`);
    S.hull = Math.max(0, player.hull || 0); S.maxHull = player.maxHull || 100;
    S.shield = Math.max(0, player.shield || 0); S.maxShield = player.maxShield || 100;
    S.energy = player.energy || 0; S.missiles = player.missiles || 0; S.maxMissiles = player.maxMissiles || 6;
    S.weaponName = player.weaponName || ''; S.speed = player.speed || 0;
    const mine = players.get(me) || { kills: 0, deaths: 0 };
    S.score = mine.kills; S.kills = mine.kills; S.sector = 1; S.sectorName = 'ARENA ' + roomCode;
    S.objective.text = matchState === 'playing' ? `${roomMode === 'bots' ? 'BOT BRAWL' : 'PVP'} · ${mine.kills}/${killLimit} KILLS · ${mmss(timeLeft)}` : 'MATCH OVER';
    S.objective.progress = clamp(mine.kills / killLimit, 0, 1);
    let lead = null; for (const [id, p] of players) if (!lead || p.kills > lead[1].kills) lead = [id, p];
    S.hint = `ROOM ${roomCode} · ${players.size} pilot${players.size === 1 ? '' : 's'}` + (lead && lead[1].kills > 0 ? ` · LEADER ${lead[0] === me ? 'YOU' : lead[1].name} (${lead[1].kills})` : players.size < 2 ? ' · waiting for opponents' : '');
    S.muted = audio.muted; S.joystick = input.joystick || null;
    S.banner = banner ? (bannerObj.text = banner.text, bannerObj.sub = banner.sub, bannerObj.alpha = Math.min(1, banner.life * 1.5, (3 - banner.life) * 3), bannerObj) : null;
    S.targets.length = 0; S.radar.blips.length = 0; S.lock = null; S.warnings.length = 0;
    player.forward(_f);
    project(_rel.copy(player.position).addScaledVector(_f, 300), scr); S.aim.x = scr.x; S.aim.y = scr.y;
    _qi.copy(player.quaternion).invert();
    const th = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    for (const r of remotes.list) {
      if (!r.alive) continue;
      blip(r.position, 'enemy');
      const dist = r.position.distanceTo(player.position);
      if (dist > 2600 || S.targets.length >= 12) continue;
      project(r.position, scr);
      let t = targetPool[S.targets.length]; if (!t) { t = {}; targetPool.push(t); }
      t.x = scr.x; t.y = scr.y; t.dist = dist; t.onScreen = !scr.behind && scr.x > 0 && scr.x < W && scr.y > 0 && scr.y < H;
      t.size = clamp(r.radius / Math.max(1, dist * th) * H * 0.5, 10, 120); t.hpFrac = clamp(r.hp / r.maxHp, 0, 1);
      t.locked = player.lockTarget === r; t.isObjective = false; t.angle = Math.atan2(scr.y - H / 2, scr.x - W / 2);
      S.targets.push(t);
    }
    if (world && world.planet) blip(world.planet.position, 'planet');
    const pk = ctx.pickups.list;
    for (let i = 0; i < pk.length && S.radar.blips.length < 40; i++) if (!(pk[i].claimT > 0)) blip(pk[i].position, 'pickup');
    if (state === 'play') powers.hud(S, project, W, H); else { S.powers = null; S.items = null; }
    if (player.lockTarget && player.lockTarget.position) { project(player.lockTarget.position, scr); lockObj.progress = player.lockProgress || 0; lockObj.x = scr.x; lockObj.y = scr.y; S.lock = lockObj; }
    if (S.hull / S.maxHull < 0.3 && state === 'play') S.warnings.push('HULL CRITICAL');
    if (net.status !== 'online') S.warnings.push('CONNECTION LOST');
    if (state === 'dead') { transObj.alpha = 0.55; transObj.text = `DESTROYED BY ${killerName} · RESPAWN IN ${Math.max(1, Math.ceil((deadUntil - now) / 1000))}`; S.transition = transObj; }
    else if (matchState !== 'playing') { transObj.alpha = 0.45; transObj.text = `${winnerName} WINS · NEXT MATCH IN ${Math.max(1, Math.ceil((interUntil - now) / 1000))}`; S.transition = transObj; }
    else S.transition = null;
    return S;
  }

  window.__ar = { ctx, net, remotes, powers, get mode() { return roomMode; }, get state() { return state; }, get me() { return me; }, get room() { return roomCode; }, get fps() { return fps; }, get perf() { return perf.stats; }, players };

  // ================= loop =================
  showLobby(true);
  let last = performance.now(), acc = 0, fpsFrames = 0, fpsTime = 0, lowTime = 0;
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const raw = Math.max(0, (now - last) / 1000); last = now;
    fpsFrames++; fpsTime += raw;
    if (fpsTime >= 0.5) {
      fps = Math.round(fpsFrames / fpsTime); perf.sample(fps);
      if (fps < 52 && state === 'play' && !document.hidden) lowTime += fpsTime; else lowTime = 0;
      if (lowTime >= 2.5 && qi < QUALITY.length - 1) { qi++; lowTime = 0; resize(); }
      fpsFrames = 0; fpsTime = 0;
    }
    perf.begin();
    acc += Math.min(raw, 0.1);
    let steps = 0;
    while (acc >= STEP && steps < 4) { simStep(STEP); acc -= STEP; steps++; }
    if (steps === 4) acc = 0;
    rig.update(raw, state === 'lobby' ? 'menu' : state === 'dead' ? 'over' : 'play');
    if (rig.cockpit) cockpit.update(raw, { boost: !!player.boosting, hull: Math.ceil(3 * (player.hull || 0) / (player.maxHull || 1)), speedFrac: clamp(((player.speed || 0) - 25) / 125, 0, 1), t: ctx.time.now, damageFlash: 0 });
    pipeline.render();
    if (state !== 'lobby') hud.draw(buildHUD(now));
    perf.end();
  });
}

main().catch(err => {
  console.error(err);
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 16px system-ui;text-align:center;padding:24px;background:#02030a;z-index:9';
  d.textContent = 'Could not start Arena: ' + (err && err.message ? err.message : err);
  document.body.appendChild(d);
});
