// Orbit Dash: FRONTIER — integration layer.
// Renderer + bloom, fixed 60 Hz simulation, state machine, world transitions, event wiring, HUD state.
// Two modes share everything here:
//   ENDLESS   menu → space ⇄ planet → hyperspace → upgrade → next sector (game/director.js), game over on death
//   CAMPAIGN  the story (game/campaign.js): 24 planets + 6 belts (game/galaxy.js), warp travel from the galaxy map,
//             derelicts, monsters, 200 upgrades fitted in the hangar (ui/panels.js), respawn on death. docs/STORY.md
// Modules and their contracts: docs/ARCHITECTURE.md.
import * as THREE from 'three/webgpu';
import { pass } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { store, setOrientation, goHome } from '../shared.js';
import { createPerfStats, perfLines } from '../perfstats.js';
import { mulberry32, createEvents, clamp, smoothstep } from './core/util.js';
import { createSfx } from './fx/sfx.js';
import { createFX } from './fx/fx.js';
import { createWeapons } from './entities/weapons.js';
import { createEnemies } from './entities/enemies.js';
import { createPickups } from './entities/pickups.js';
import { createPlayer } from './entities/player.js';
import { createDirector } from './game/director.js';
import { UPGRADES } from './game/upgrades.js';
import { createSpaceWorld } from './world/space.js';
import { createSurfaceWorld } from './world/surface.js';
import { createPowers } from './entities/powers.js';
import { ENVIRONMENTS } from './world/environments.js';
import { createHUD } from './ui/hud.js';
import { createInput } from './ui/input.js';
import { createCameraRig } from './camera.js';
import { createCockpit } from '../voyage/cockpit.js';
import { createGear } from './entities/gear.js';
import { createDerelicts } from './entities/derelicts.js';
import { createInventory } from './game/inventory.js';
import { createCampaign } from './game/campaign.js';
import { LOC, SYS } from './game/galaxy.js';
import { ITEM } from './game/items.js';
import { createPanels } from './ui/panels.js';

setOrientation('landscape');
const params = new URLSearchParams(location.search);
const STEP = 1 / 60;
const BEST_KEY = 'fr_best', SETTINGS_KEY = 'fr_settings';

function loadSettings() {
  const def = { invertY: false, tilt: false, autoFire: true, cameraMode: 'chase' };
  try { return Object.assign(def, JSON.parse(store.get(SETTINGS_KEY, '{}'))); } catch (e) { return def; }
}

async function main() {
  // ================= renderer =================
  const isPhone = (window.devicePixelRatio || 1) >= 2 && matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGPURenderer({ antialias: !isPhone, reversedDepthBuffer: true, trackTimestamp: true, forceWebGL: params.has('webgl') });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0x010208);
  document.getElementById('app').appendChild(renderer.domElement);
  await renderer.init();
  const backendName = renderer.backend && renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
  console.log('Frontier renderer backend: ' + backendName);
  const perf = createPerfStats(renderer);

  const QUALITY = [2, 1.75, 1.5, 1.25, 1, 0.85, 0.7];
  let qi = 0;
  while (qi < QUALITY.length - 1 && QUALITY[qi] > Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2)) qi++;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(66, 1, 0.3, 30000);
  scene.add(camera);

  const pipeline = new THREE.RenderPipeline(renderer);
  const scenePass = pass(scene, camera);
  const sceneColor = scenePass.getTextureNode('output');
  const bloomPass = bloom(sceneColor, 0.8, 0.45, 0.62);
  if (isPhone) {
    bloomPass.setResolutionScale(0.25);
    // Each blur level costs 2 render calls of CPU-side WebGPU overhead. Measured on a Redmi Note 9 Pro Max:
    // 5 levels 49–54 FPS / 15 ms CPU, 2 levels 58 FPS / 12 ms. (Private field; the unused levels stay black.)
    bloomPass._nMips = 2;
  }
  pipeline.outputNode = sceneColor.add(bloomPass);

  // ================= context + modules =================
  const settings = loadSettings();
  const events = createEvents();
  const ctx = {
    THREE, renderer, scene, camera, isPhone, settings,
    time: { now: 0, dt: STEP }, rng: mulberry32(1), events,
    audio: null, fx: null, world: null, phase: 'space',
    player: null, weapons: null, enemies: null, pickups: null, director: null,
    difficulty: 0, stats: { score: 0, credits: 0, kills: 0 }
  };
  ctx.audio = createSfx(ctx);
  ctx.fx = createFX(ctx);
  ctx.weapons = createWeapons(ctx);
  ctx.enemies = createEnemies(ctx);
  ctx.pickups = createPickups(ctx);
  ctx.player = createPlayer(ctx);
  ctx.director = createDirector(ctx);
  ctx.powers = createPowers(ctx);
  ctx.derelicts = createDerelicts(ctx);
  ctx.gear = null; ctx.campaign = null;          // campaign only
  const { player, director, audio, fx } = ctx;
  const inv = createInventory(store);
  let mode = 'endless', campaign = null, gearRt = null, hasSave = inv.exists();
  const dir = () => (mode === 'campaign' && campaign ? campaign : director);

  const cockpit = createCockpit();
  const rig = createCameraRig(ctx, cockpit);
  const hudCanvas = document.getElementById('hud');
  const hud = createHUD(hudCanvas);
  const input = createInput(ctx, hud, hudCanvas);

  let W = 1, H = 1;
  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    renderer.setPixelRatio(QUALITY[qi]);
    renderer.setSize(W, H);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    rig.setAspect(W / H);
    hud.resize(W, H, Math.min(window.devicePixelRatio || 1, 2));
  }
  window.addEventListener('resize', resize);
  resize();

  // ================= game state =================
  let state = 'menu';          // menu | play | transition | dying | upgrade | paused | over | panel (campaign screens)
  let pausedFrom = 'play', stateT = 0, panelFrom = 'play', lostCredits = 0;
  let best = +store.get(BEST_KEY, 0) || 0, newBest = false;
  let spaceWorld = null, surfaceWorld = null, plan = null, sector = 0, runSeed = 0, runStarted = false;
  let trans = null;            // { kind: 'down'|'up'|'jump'|'warp', t, dur, swapped, target, text }
  let panels = null;           // ui/panels.js (created after the input wiring below)
  let offers = null;
  let banner = null;
  const notices = [], damageDirs = [];
  let godMode = params.has('god');
  const _v1 = new THREE.Vector3(), _q1 = new THREE.Quaternion();

  // ---------- worlds ----------
  function attach(w) { if (w && !w.group.parent) scene.add(w.group); ctx.world = w; }
  function detach(w) { if (w && w.group.parent) w.group.parent.remove(w.group); }
  function disposeWorlds() {
    if (surfaceWorld) { detach(surfaceWorld); surfaceWorld.dispose(); surfaceWorld = null; }
    if (spaceWorld) { detach(spaceWorld); spaceWorld.dispose(); spaceWorld = null; }
    ctx.world = null;
  }
  function clearEntities() {
    ctx.enemies.clear(); ctx.weapons.clear(); ctx.pickups.clear(); ctx.powers.clear(); ctx.derelicts.clear(); fx.clear();
    if (ctx.gear) ctx.gear.clear();
  }
  function buildSector(i) {
    disposeWorlds();
    sector = i;
    plan = director.planSector(i);
    ctx.difficulty = plan.difficulty != null ? plan.difficulty : i * 0.6;
    spaceWorld = createSpaceWorld(ctx, plan);
    attach(spaceWorld);
    ctx.phase = 'space';
  }
  function envName() {
    if (plan && plan.env && plan.env.name) return plan.env.name;          // campaign planets carry their own title
    const id = ctx.phase === 'surface' && surfaceWorld ? surfaceWorld.envId : plan && plan.envId;
    return id && ENVIRONMENTS[id] ? ENVIRONMENTS[id].name : '';
  }

  // ---------- run control ----------
  function newRunSeed() { runSeed = (Math.random() * 2147483647) | 0; ctx.rng = mulberry32(runSeed); director.startRun(runSeed); }
  function prepareMenu() {
    newRunSeed();
    clearEntities();
    buildSector(0);
    player.reset(); player.setMode('space');
    player.placeAt(spaceWorld.spawn.position, spaceWorld.spawn.forward);
    state = 'menu'; stateT = 0; runStarted = false;
    audio.ambience(null);
  }
  function leaveCampaign() {
    if (mode !== 'campaign') return;
    if (campaign) { campaign.active = false; inv.save(); }
    mode = 'endless'; ctx.campaign = null; ctx.gear = null;
    player.gearName = ''; player.setGear(null);
    hud.setCampaign(false);
    if (panels) { panels.closeAll(); panels.clearComms(); }
  }
  function startRun() {
    audio.init();
    if (mode === 'campaign') { leaveCampaign(); runStarted = true; }
    if (runStarted || !spaceWorld) { newRunSeed(); clearEntities(); buildSector(0); }
    runStarted = true;
    ctx.stats.score = 0; ctx.stats.credits = 0; ctx.stats.kills = 0; newBest = false;
    player.reset(); player.setMode('space');
    player.placeAt(spaceWorld.spawn.position, spaceWorld.spawn.forward);
    director.enterPhase('space', spaceWorld);
    state = 'play'; stateT = 0; trans = null; offers = null;
    notices.length = 0; damageDirs.length = 0;
    input.reset(); input.calibrateTilt(); rig.snap();
    showBanner(plan.name, 'SECTOR ' + (sector + 1));
    audio.ambience(null);
  }
  function showBanner(text, sub) { banner = { text, sub, life: 3.2 }; }
  function notice(text, color) {
    if (notices.length >= 4) notices.shift();
    notices.push({ text, color: color || '#ffffff', life: 2.6 });
  }
  function saveSettings() { store.set(SETTINGS_KEY, JSON.stringify(settings)); }

  // ---------- campaign ----------
  function enterCampaign(isNew) {
    audio.init();
    if (!campaign) { gearRt = createGear(ctx); campaign = createCampaign(ctx, inv); }
    mode = 'campaign'; ctx.gear = gearRt; ctx.campaign = campaign; campaign.active = true;
    hud.setCampaign(true);
    if (isNew) inv.reset(); else inv.load();
    hasSave = true;
    const id = isNew ? campaign.startNew() : campaign.resume();
    ctx.stats.score = 0; ctx.stats.credits = 0; ctx.stats.kills = 0; newBest = false;
    player.reset();
    campaign.applyGear();
    notices.length = 0; damageDirs.length = 0; trans = null; offers = null;
    panels.clearComms();
    buildLocation(id);
    state = 'play'; stateT = 0; runStarted = true;
    input.reset(); input.calibrateTilt(); rig.snap();
    campaign.begin();
  }
  function buildLocation(id) {
    clearEntities();
    disposeWorlds();
    campaign.arrive(id);
    plan = campaign.planLocation(id);
    sector = plan.index;
    ctx.difficulty = plan.difficulty;
    spaceWorld = createSpaceWorld(ctx, plan);
    attach(spaceWorld);
    ctx.phase = 'space';
    player.setMode('space');
    player.placeAt(spaceWorld.spawn.position, spaceWorld.spawn.forward);
    campaign.enterPhase('space', spaceWorld);
    audio.ambience(null);
    rig.snap();
    const L = LOC[id];
    showBanner(L.name, SYS[L.sys].name + (L.kind === 'belt' ? '  ·  ASTEROID BELT' : '  ·  ' + L.title.toUpperCase()));
  }
  function travelTo(id) {
    if (mode !== 'campaign' || !campaign) return;
    const r = campaign.canTravel(id);
    if (!r.ok) { notice(r.reason, '#ff9a3c'); return; }
    audio.init();
    if (state === 'paused' || state === 'panel') state = 'play';
    trans = null;
    beginTransition('warp', id);
  }
  function respawn() {
    if (mode !== 'campaign' || !campaign || (state !== 'over' && state !== 'dying')) return;
    audio.init();
    player.reset();
    campaign.applyGear();
    notices.length = 0; damageDirs.length = 0;
    buildLocation(campaign.location);
    state = 'play'; stateT = 0; trans = null;
    input.reset(); rig.snap();
  }
  // full-screen campaign panels pause the game
  function onPanelOpen() {
    if (state === 'play' || state === 'paused' || state === 'transition') {
      panelFrom = state; state = 'panel';
      audio.engine(false, 0, false);
    }
  }
  function onPanelClose() {
    if (state !== 'panel') return;
    state = panelFrom;
    input.reset(); input.calibrateTilt();
  }

  // ---------- transitions ----------
  function beginTransition(kind, target) {
    if (trans) return;
    const hyper = kind === 'jump' || kind === 'warp';
    trans = { kind, t: 0, dur: hyper ? 2.4 : 1.8, swapped: false, target: target || null,
      text: kind === 'warp' ? (LOC[target] && campaign && LOC[target].sys !== LOC[campaign.location].sys ? 'HYPERSPACE JUMP' : 'WARP DRIVE') : '' };
    state = 'transition';
    audio.play(hyper ? 'warp' : 'reentry');
    if (!hyper) fx.shake(0.5);
  }
  function swapForTransition() {
    if (trans.kind === 'down') {
      clearEntities();
      detach(spaceWorld);
      if (!surfaceWorld) surfaceWorld = createSurfaceWorld(ctx, Object.assign({}, plan, { envId: spaceWorld.planet.envId }));
      attach(surfaceWorld);
      ctx.phase = 'surface';
      ctx.difficulty = (plan.difficulty != null ? plan.difficulty : sector * 0.6) + 0.2;
      if (mode === 'campaign') ctx.derelicts.clear();
      player.setMode('hover');
      player.placeAt(surfaceWorld.spawn.position, surfaceWorld.spawn.forward);
      dir().enterPhase('surface', surfaceWorld);
      audio.ambience(surfaceWorld.envId);
      rig.snap();
    } else if (trans.kind === 'up') {
      clearEntities();
      detach(surfaceWorld);
      attach(spaceWorld);
      ctx.phase = 'space';
      ctx.difficulty = plan.difficulty != null ? plan.difficulty : sector * 0.6;
      const pl = spaceWorld.planet, away = new THREE.Vector3().subVectors(spaceWorld.spawn.position, pl.position).normalize();
      player.setMode('space');
      player.placeAt(away.clone().multiplyScalar(pl.radius * 1.25).add(pl.position), away);
      dir().enterPhase('space', spaceWorld);
      audio.ambience(null);
      rig.snap();
    }
  }
  function updateTransition(dt) {
    trans.t += dt;
    const k = trans.t / trans.dur;
    if (trans.kind === 'warp') {                      // campaign travel: spool up, rebuild the world behind the flash, arrive
      fx.hyperspace(clamp(k < 0.5 ? k / 0.4 : 1 - (k - 0.5) / 0.5, 0, 1));
      if (!trans.swapped && k >= 0.5) { trans.swapped = true; buildLocation(trans.target); }
      if (k >= 1) { fx.hyperspace(0); trans = null; if (state === 'transition') state = 'play'; }
      return;
    }
    if (trans.kind === 'jump') fx.hyperspace(clamp(k * 1.25, 0, 1));
    else fx.reentry(k < 0.55 ? k / 0.55 : Math.max(0, 1 - (k - 0.55) / 0.45));
    if (!trans.swapped && k >= 0.55 && trans.kind !== 'jump') { trans.swapped = true; swapForTransition(); }
    if (k >= 1) {
      if (trans.kind === 'jump') {
        fx.hyperspace(0);
        const ids = director.upgradeOffers ? director.upgradeOffers() : [];
        offers = ids.map(id => {
          const u = UPGRADES.find(x => x.id === id) || { id, name: id, desc: '', color: '#ffd25a' };
          return { id: u.id, name: u.name, desc: u.desc, color: u.color, level: (player.upgrades && player.upgrades[u.id]) || 0 };
        });
        trans = null;
        if (offers.length) { state = 'upgrade'; stateT = 0; } else nextSector();
      } else {
        fx.reentry(0);
        trans = null; state = 'play';
        showBanner(ctx.phase === 'surface' ? (envName() || 'SURFACE') : 'ORBIT', ctx.phase === 'surface' ? (plan.planetName || '') : (plan.name || ''));
      }
    }
  }
  function chooseUpgrade(i) {
    if (!offers || !offers[i]) return;
    player.applyUpgrade(offers[i].id);
    audio.play('upgrade');
    notice(offers[i].name + ' installed', offers[i].color);
    offers = null;
    nextSector();
  }
  function nextSector() {
    clearEntities();
    buildSector(sector + 1);
    player.setMode('space');
    player.placeAt(spaceWorld.spawn.position, spaceWorld.spawn.forward);
    director.enterPhase('space', spaceWorld);
    state = 'play'; stateT = 0; rig.snap();
    showBanner(plan.name, 'SECTOR ' + (sector + 1));
  }

  // ---------- events ----------
  events.on('enemyKilled', e => { ctx.stats.kills++; ctx.stats.score += e.score || 0; ctx.stats.credits += e.credits || 0; });
  events.on('obstacleDestroyed', e => { ctx.stats.score += Math.round(5 + (e.size || 1)); });
  events.on('pickupCollected', e => { ctx.stats.score += 20; if (e.label) notice(e.label, e.color); });
  events.on('notice', e => notice(e.text, e.color));
  events.on('banner', e => showBanner(e.text, e.sub));
  events.on('playerHit', e => {
    if (e.dir) {
      const v = _v1.copy(e.dir).applyQuaternion(_q1.copy(camera.quaternion).invert());
      if (damageDirs.length >= 6) damageDirs.shift();
      damageDirs.push({ angle: Math.atan2(v.x, v.y), alpha: 1 });
    }
    fx.shake(Math.min(0.8, 0.15 + (e.amount || 0) * 0.02));
  });
  events.on('playerDied', () => {
    if (state !== 'play') return;
    state = 'dying'; stateT = 0;
    audio.engine(false, 0, false);
    if (mode === 'campaign' && campaign) { lostCredits = campaign.onDeath(); return; }
    const s = Math.round(ctx.stats.score);
    if (s > best) { best = s; newBest = true; store.set(BEST_KEY, best); }
  });
  events.on('enterAtmosphere', () => { if (state === 'play' && ctx.phase === 'space') beginTransition('down'); });
  events.on('exitAtmosphere', () => { if (state === 'play' && ctx.phase === 'surface') beginTransition('up'); });
  events.on('jumpGate', () => { if (state === 'play' && ctx.phase === 'space') beginTransition('jump'); });

  // test god mode
  const origDamage = player.damage.bind(player);
  player.damage = (...a) => (godMode ? undefined : origDamage(...a));

  // ---------- buttons / taps ----------
  function onTap(id) {
    switch (id) {
      case 'start': audio.play('click'); startRun(); break;
      case 'retry': audio.play('click'); if (mode === 'campaign') respawn(); else startRun(); break;
      case 'respawn': audio.play('click'); respawn(); break;
      case 'campaign': audio.play('click'); enterCampaign(!inv.exists()); break;
      case 'newCampaign':
        audio.play('click');
        panels.confirm('Start a new campaign? Your story progress, gear and credits will be erased.', () => enterCampaign(true), { yes: 'START OVER' });
        break;
      case 'map': if (mode === 'campaign' && (state === 'play' || state === 'paused')) { audio.play('click'); panels.openMap(); } break;
      case 'hangar': if (mode === 'campaign' && (state === 'play' || state === 'paused')) { audio.play('click'); panels.openHangar(); } break;
      case 'home': audio.play('click'); if (mode === 'campaign') inv.save(); goHome(); break;
      case 'resume': state = pausedFrom; audio.init(); input.calibrateTilt(); break;
      case 'mute': audio.toggleMute(); break;
      case 'toggleTilt': settings.tilt = !settings.tilt; saveSettings(); input.calibrateTilt(); break;
      case 'toggleInvert': settings.invertY = !settings.invertY; saveSettings(); break;
      case 'toggleAutoFire': settings.autoFire = !settings.autoFire; saveSettings(); break;
      case 'upgrade0': chooseUpgrade(0); break;
      case 'upgrade1': chooseUpgrade(1); break;
      case 'upgrade2': chooseUpgrade(2); break;
      case 'pause': pause(); break;
      case 'cam': toggleCam(); break;
    }
  }
  function toggleCam() { settings.cameraMode = settings.cameraMode === 'chase' ? 'cockpit' : 'chase'; saveSettings(); rig.snap(); }
  function pause() {
    if (state === 'play' || state === 'transition') { pausedFrom = state; state = 'paused'; audio.engine(false, 0, false); audio.suspend(); }
  }
  window.onAppPause = pause;
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  // Browsers only let audio start inside a real user gesture: unlock it directly in the event handlers
  // (taps are otherwise processed later, in the simulation step). Not while deliberately paused.
  const unlockAudio = () => { if (state !== 'paused') audio.init(); };
  hudCanvas.addEventListener('pointerdown', unlockAudio, { capture: true });
  window.addEventListener('keydown', unlockAudio, { capture: true });
  window.addEventListener('pagehide', () => { if (mode === 'campaign') inv.save(); });

  // campaign screens (DOM overlay): galaxy map, hangar, comms, briefings, loot toasts
  panels = createPanels(ctx, {
    inv, campaign: () => (mode === 'campaign' ? campaign : null),
    onOpen: onPanelOpen, onClose: onPanelClose, onTravel: travelTo,
    isPlaying: () => state === 'play' || state === 'transition'
  });

  // ================= simulation step =================
  function simStep(dt) {
    ctx.time.dt = dt; ctx.time.now += dt; stateT += dt;
    const inp = input.read();
    if (inp.taps) for (let i = 0; i < inp.taps.length; i++) onTap(inp.taps[i]);
    if (inp.pause) { if (state === 'paused') onTap('resume'); else pause(); }
    if (inp.cam && (state === 'play' || state === 'transition')) toggleCam();

    if (state === 'play') {
      player.update(dt, inp, ctx);
      ctx.enemies.update(dt, ctx);
      ctx.weapons.update(dt, ctx);
      ctx.pickups.update(dt, ctx);
      ctx.powers.update(dt);
      ctx.derelicts.update(dt);
      if (ctx.gear) ctx.gear.update(dt);
      if (ctx.world) ctx.world.update(dt, ctx);
      dir().update(dt, ctx);
      audio.engine(true, player.throttle01 != null ? player.throttle01 : 0.5, !!player.boosting);
    } else if (state === 'dying') {
      ctx.enemies.update(dt, ctx); ctx.weapons.update(dt, ctx); ctx.powers.update(dt);
      ctx.derelicts.update(dt);
      if (ctx.world) ctx.world.update(dt, ctx);
      if (stateT > 1.8) { state = 'over'; stateT = 0; }
    } else if (state === 'transition') {
      if (ctx.world) ctx.world.update(dt, ctx);
      updateTransition(dt);
    } else if (state === 'menu' || state === 'upgrade' || state === 'over') {
      if (ctx.world) ctx.world.update(dt, ctx);
    }
    if (state !== 'paused' && state !== 'panel') fx.update(dt, ctx);
    panels.update(dt);

    // HUD timers
    if (banner) { banner.life -= dt; if (banner.life <= 0) banner = null; }
    for (let i = notices.length - 1; i >= 0; i--) { notices[i].life -= dt; if (notices[i].life <= 0) notices.splice(i, 1); }
    for (let i = damageDirs.length - 1; i >= 0; i--) { damageDirs[i].alpha -= dt * 0.9; if (damageDirs[i].alpha <= 0) damageDirs.splice(i, 1); }
  }

  // ================= HUD state =================
  const S = {
    mode: 'menu', t: 0, fps: 0, backend: backendName, quality: 1, perfLines: [],
    hull: 0, maxHull: 1, shield: 0, maxShield: 1, energy: 0, missiles: 0, maxMissiles: 0, weaponName: '', speed: 0, altitude: null,
    score: 0, best: 0, credits: 0, kills: 0, sector: 1, sectorName: '', envName: '',
    objective: { text: '', progress: 0 }, hint: '',
    aim: { x: 0, y: 0 }, targets: [], lock: null, radar: { range: 1200, blips: [] },
    damageDirs, notices: [], banner: null, warnings: [], transition: null,
    joystick: null, settings, muted: false, showControls: { brake: true, jump: false },
    upgrade: null, over: null
  };
  const targetPool = [], blipPool = [], noticeOut = [];
  const lockObj = { progress: 0, x: 0, y: 0 }, transObj = { alpha: 0, text: '' }, bannerObj = { text: '', sub: '', alpha: 0 };
  const upgradeObj = { offers: null }, overObj = { score: 0, best: 0, newBest: false, sector: 1, kills: 0, campaign: '' };
  const bossObj = { name: '', frac: 1 };
  const _p = new THREE.Vector3(), _f = new THREE.Vector3(), _rel = new THREE.Vector3(), _qi = new THREE.Quaternion();
  const scr = { x: 0, y: 0, behind: false };
  function project(v, out) {
    _p.copy(v).project(camera);
    out.behind = _p.z > 1;
    out.x = (_p.x + 1) / 2 * W; out.y = (1 - _p.y) / 2 * H;
    if (out.behind) { out.x = W - out.x; out.y = H - out.y; }
    return out;
  }
  function addBlip(pos, kind, range) {
    _rel.subVectors(pos, player.position).applyQuaternion(_qi);
    let x = _rel.x / range, y = -_rel.z / range;
    const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
    let b = blipPool[S.radar.blips.length]; if (!b) { b = { x: 0, y: 0, kind: '' }; blipPool.push(b); }
    b.x = x; b.y = y; b.kind = kind; S.radar.blips.push(b);
  }
  const tanHalf = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  let fps = 0;
  function buildHUD() {
    const playing = state === 'play' || state === 'dying' || state === 'transition';
    S.mode = state === 'play' || state === 'dying' ? ctx.phase : state;
    S.t = ctx.time.now; S.fps = fps; S.quality = QUALITY[qi]; S.perfLines = perfLines(perf.stats);
    S.hull = Math.max(0, player.hull || 0); S.maxHull = player.maxHull || 1;
    S.shield = Math.max(0, player.shield || 0); S.maxShield = player.maxShield || 1;
    S.energy = player.energy || 0; S.missiles = player.missiles || 0; S.maxMissiles = player.maxMissiles || 0;
    S.weaponName = player.weaponName || ''; S.speed = player.speed || 0;
    S.altitude = ctx.phase === 'surface' && ctx.world ? Math.round(player.position.y) : null;
    const camp = mode === 'campaign' && campaign ? campaign : null;
    S.score = Math.round(ctx.stats.score); S.best = best; S.credits = camp ? Math.round(inv.state.credits) : ctx.stats.credits; S.kills = ctx.stats.kills;
    S.sector = sector + 1; S.sectorName = plan ? plan.name : ''; S.envName = envName();
    S.sectorLine = camp ? camp.sectorLine + (ctx.phase === 'surface' ? '  ·  SURFACE' : '') : '';
    const ob = dir().objective || null;
    S.objective.text = ob ? ob.text : ''; S.objective.progress = ob ? ob.progress || 0 : 0;
    S.hint = dir().hint || '';
    S.muted = audio.muted;
    S.joystick = input.joystick || null;
    S.showControls.brake = ctx.phase === 'space'; S.showControls.jump = ctx.phase === 'surface';
    if (state === 'play' || state === 'dying') { ctx.powers.hud(S, project, W, H); if (camp) ctx.derelicts.hud(S, project, W, H); else S.markers = null; }
    else { S.powers = null; S.items = null; S.markers = null; }
    const bs = camp && camp.boss && camp.boss.enemy && camp.boss.enemy.alive ? camp.boss.enemy : null;
    if (bs) { bossObj.name = bs.bossName || 'BOSS'; bossObj.frac = bs.maxHp > 0 ? bs.hp / bs.maxHp : 0; S.boss = bossObj; } else S.boss = null;
    S.campaignLabel = hasSave ? 'CONTINUE' : 'CAMPAIGN'; S.hasSave = hasSave;

    // targets, radar, aim, lock
    S.targets.length = 0; S.radar.blips.length = 0; S.lock = null;
    if (playing && player) {
      player.forward(_f);
      project(_rel.copy(player.position).addScaledVector(_f, 300), scr);
      S.aim.x = scr.x; S.aim.y = scr.y;
      const range = (ctx.phase === 'surface' ? 700 : 1300) * (ctx.gear && ctx.gear.K && ctx.gear.K.radar ? 1 + ctx.gear.K.radar : 1);
      S.radar.range = range;
      if (ctx.phase === 'surface') { const yaw = Math.atan2(-_f.x, -_f.z); _qi.setFromAxisAngle(_rel.set(0, 1, 0), -yaw); }
      else _qi.copy(player.quaternion).invert();
      const th = tanHalf();
      const list = ctx.enemies.list || [];
      for (let i = 0; i < list.length; i++) {
        const e = list[i]; if (!e.alive && e.alive !== undefined) continue;
        const dist = e.position.distanceTo(player.position);
        addBlip(e.position, e.isObjective ? 'objective' : 'enemy', range);
        if (dist > 2600 || S.targets.length >= 18) continue;
        project(e.position, scr);
        let t = targetPool[S.targets.length]; if (!t) { t = {}; targetPool.push(t); }
        t.x = scr.x; t.y = scr.y; t.dist = dist;
        t.onScreen = !scr.behind && scr.x > 0 && scr.x < W && scr.y > 0 && scr.y < H;
        t.size = clamp((e.radius || 3) / Math.max(1, dist * th) * H * 0.5, 9, 140);
        t.hpFrac = e.maxHp ? clamp(e.hp / e.maxHp, 0, 1) : 1;
        t.locked = player.lockTarget === e; t.isObjective = !!e.isObjective;
        t.angle = Math.atan2(scr.y - H / 2, scr.x - W / 2);
        S.targets.push(t);
      }
      const pk = ctx.pickups.list || [];
      for (let i = 0; i < pk.length && S.radar.blips.length < 40; i++) addBlip(pk[i].position, pk[i].kind === 'core' ? 'objective' : 'pickup', range);
      const dl = ctx.derelicts.list;
      for (let i = 0; i < dl.length && S.radar.blips.length < 56; i++) if (!dl[i].done) addBlip(dl[i].position, dl[i].story ? 'story' : 'derelict', range);
      if (ctx.phase === 'space' && spaceWorld) {
        if (spaceWorld.planet) addBlip(spaceWorld.planet.position, 'planet', range);
        if (spaceWorld.jumpGatePosition) addBlip(spaceWorld.jumpGatePosition, 'gate', range);
      }
      if (player.lockTarget && player.lockTarget.position) {
        project(player.lockTarget.position, scr);
        lockObj.progress = player.lockProgress || 0; lockObj.x = scr.x; lockObj.y = scr.y; S.lock = lockObj;
      }
    }
    // notices / banner / warnings
    noticeOut.length = 0;
    for (let i = 0; i < notices.length; i++) { const n = notices[i]; n.alpha = Math.min(1, n.life * 1.5); noticeOut.push(n); }
    S.notices = noticeOut;
    if (banner) { bannerObj.text = banner.text; bannerObj.sub = banner.sub; bannerObj.alpha = Math.min(1, banner.life * 1.4, (3.2 - banner.life) * 3); S.banner = bannerObj; } else S.banner = null;
    S.warnings.length = 0;
    if (playing) {
      if (player.hull / (player.maxHull || 1) < 0.3) S.warnings.push('HULL CRITICAL');
      if (ctx.world && ctx.world.bounds && ctx.phase === 'space' && player.position.distanceTo(ctx.world.bounds.center) > ctx.world.bounds.radius * 0.92) S.warnings.push('LEAVING COMBAT ZONE');
      if (ctx.world && ctx.world.hazardAt && ctx.world.hazardAt(player.position)) S.warnings.push('HAZARD');
    }
    // transition overlay
    if (trans) {
      const k = trans.t / trans.dur;
      transObj.alpha = trans.kind === 'jump' ? smoothstep(0.6, 1, k) : trans.kind === 'warp' ? clamp(1 - Math.abs(k - 0.5) / 0.3, 0, 1) : clamp(1 - Math.abs(k - 0.55) / 0.32, 0, 1);
      transObj.text = trans.kind === 'down' ? 'ENTERING ATMOSPHERE' : trans.kind === 'up' ? 'RETURNING TO ORBIT' : trans.text || 'HYPERSPACE JUMP';
      S.transition = transObj;
    } else S.transition = null;
    if (state === 'upgrade') { upgradeObj.offers = offers; S.upgrade = upgradeObj; } else S.upgrade = null;
    if (state === 'over') {
      overObj.score = Math.round(ctx.stats.score); overObj.best = best; overObj.newBest = newBest; overObj.sector = sector + 1; overObj.kills = ctx.stats.kills;
      overObj.campaign = camp ? 'Lost ' + lostCredits + ' credits  ·  respawn in orbit of ' + LOC[camp.location].name : '';
      S.over = overObj;
    } else S.over = null;
    return S;
  }

  // ================= test hooks =================
  window.__fr = {
    ctx, get state() { return state; }, get sector() { return sector; }, get fps() { return fps; }, get perf() { return perf.stats; },
    start: startRun, tap: onTap,
    god(on = true) { godMode = on; },
    get hudMs() { return hud.drawMs; },
    setBloom(on) { pipeline.outputNode = on ? sceneColor.add(bloomPass) : sceneColor; pipeline.needsUpdate = true; },
    setBloomMips(n) { bloomPass._nMips = Math.max(1, Math.min(5, n)); },
    enterSurface() { if (state === 'play' && ctx.phase === 'space') beginTransition('down'); },
    exitSurface() { if (state === 'play' && ctx.phase === 'surface') beginTransition('up'); },
    jump() { if (state === 'play' && ctx.phase === 'space') beginTransition('jump'); },
    openGate() { return spaceWorld && spaceWorld.activateJumpGate(); },
    power(id) { return ctx.powers.activate(id); },
    killAll() { const l = ctx.enemies.list.slice(); for (const e of l) ctx.enemies.damage(e, 1e6, e.position, 'player'); },
    // campaign test hooks
    get mode() { return mode; }, get camp() { return campaign; }, inv, panels,
    campaign(isNew) { enterCampaign(!!isNew); },
    travel(id) { travelTo(id); },
    warpNow(id) { if (campaign) { trans = null; buildLocation(id); state = 'play'; } },
    give(id, n = 1) { for (let i = 0; i < n; i++) inv.add(id); if (campaign) campaign.applyGear(); return ITEM[id] ? ITEM[id].name : null; },
    mat(id, n = 1) { inv.addMat(id, n); },
    credits(n) { inv.state.credits += n; },
    equip(id) { return campaign && campaign.equip(id); },
    spawn(type, dist = 260, opts) {
      const p = player.position.clone().add(player.forward(new THREE.Vector3()).multiplyScalar(dist));
      return ctx.enemies.spawn(type, p, Object.assign({ aggro: true }, opts || {}));
    },
    derelictAhead(kind = 'shuttle', dist = 60) {
      const p = player.position.clone().add(player.forward(new THREE.Vector3()).multiplyScalar(dist));
      return ctx.derelicts.spawn(kind, p, {});
    },
    mission(i) { const s = inv.state; s.mission = i; s.step = 0; s.prog = 0; s.started = true; },
    // freeze the simulation without any overlay (screenshots); entities can then be posed and refreshed with pose()
    freeze(on = true) { if (on && state !== 'panel') { panelFrom = state; state = 'panel'; } else if (!on && state === 'panel') state = panelFrom; },
    pose() { ctx.enemies.update(1e-6, ctx); ctx.derelicts.update(1e-6); player.update(1e-6, null, ctx); },
    // advance the fixed-step simulation by `sec` seconds right now (tests in a throttled / background tab)
    sim(sec, inp) {
      const n = Math.round(sec / STEP);
      if (inp) { const r = input.read; input.read = () => Object.assign(r(), inp); try { for (let i = 0; i < n; i++) simStep(STEP); } finally { input.read = r; } }
      else for (let i = 0; i < n; i++) simStep(STEP);
      return state;
    }
  };

  // ================= loop =================
  prepareMenu();
  let last = performance.now(), acc = 0, fpsFrames = 0, fpsTime = 0, lowTime = 0;
  renderer.setAnimationLoop(() => {
    const now = performance.now();
    const raw = Math.max(0, (now - last) / 1000); last = now;
    fpsFrames++; fpsTime += raw;
    if (fpsTime >= 0.5) {
      fps = Math.round(fpsFrames / fpsTime);
      perf.sample(fps);
      if (fps < 52 && ctx.time.now > 5 && !document.hidden && state === 'play') lowTime += fpsTime; else lowTime = 0;
      if (lowTime >= 2.5 && qi < QUALITY.length - 1) { qi++; lowTime = 0; resize(); }
      fpsFrames = 0; fpsTime = 0;
    }
    perf.begin();
    acc += Math.min(raw, 0.1);
    let steps = 0;
    while (acc >= STEP && steps < 4) { simStep(STEP); acc -= STEP; steps++; }
    if (steps === 4) acc = 0;
    rig.update(raw, state === 'menu' ? 'menu' : state === 'over' ? 'over' : 'play');
    if (rig.cockpit) cockpit.update(raw, { boost: !!player.boosting, hull: Math.ceil(3 * (player.hull || 0) / (player.maxHull || 1)), speedFrac: clamp(((player.speed || 0) - 25) / 125, 0, 1), t: ctx.time.now, damageFlash: damageDirs.length ? damageDirs[damageDirs.length - 1].alpha : 0 });
    pipeline.render();
    hud.draw(buildHUD());
    perf.end();
  });
}

main().catch(err => {
  console.error(err);
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:600 16px system-ui;text-align:center;padding:24px;background:#02030a;z-index:9';
  d.textContent = 'Could not start Frontier: ' + (err && err.message ? err.message : err);
  document.body.appendChild(d);
});
