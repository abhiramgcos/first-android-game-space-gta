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
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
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
import { ITEM, TIERS, CAT } from './game/items.js';
import { createPanels } from './ui/panels.js';
import { createAstronaut, O2_MAX } from './entities/astronaut.js';
import { createInterior } from './world/interior.js';
import { STATIONS, PRICE_MOD } from './game/trade.js';
import { createOpenReach } from './game/openreach.js';
import { createTugMesh } from './entities/smallfavor.js';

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
  ctx.astronaut = createAstronaut(ctx);           // campaign: the pilot on foot
  ctx.gear = null; ctx.campaign = null;          // campaign only
  const { player, director, audio, fx } = ctx;
  const inv = createInventory(store);
  let mode = 'endless', campaign = null, gearRt = null, hasSave = inv.exists();
  let openReach = null;          // Open Reach slice: jobs, the Small Favor encounter, flags (game/openreach.js)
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
    if (openReach) openReach.onLeave();
    player.gearName = ''; player.setGear(null); player.throttleMode = false; player.parked = false;
    player.heatOn = false; player.heat = 0; player.venting = false; if (player.preset) player.setPreset(0);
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
    player.throttleMode = true; player.throttle = 0.5; player.parked = false;     // you fly it: the ship holds the throttle you set
    player.heatOn = true; player.heat = 0; player.venting = false;
    if (isNew) { settings.cameraMode = 'cockpit'; saveSettings(); }                // pilot's-eye view by default
    if (isNew) inv.reset(); else inv.load();
    hasSave = true;
    if (!openReach) {
      openReach = createOpenReach(ctx, inv, {
        travel: (id, direct) => travelTo(id, direct),
        location: () => campaign.location,
        parkedOnSurface: () => state === 'play' && ctx.phase === 'surface' && !!player.parked,
        repairFree: () => { player.hull = player.maxHull; player.shield = player.maxShield; },
        choice: (o, cb) => panels.choice(o, cb),
        state: () => state,
        openInterior: o => openLandmarkInterior(o),
        giveItem: id => { inv.add(id); campaign.applyGear(); const it = ITEM[id]; if (it) ctx.events.emit('loot', { kind: 'item', id, name: it.name, tier: TIERS[it.tier].name, color: TIERS[it.tier].color, cat: CAT[it.cat].name, isNew: true }); }
      });
      PRICE_MOD.fn = sid => (openReach && mode === 'campaign' ? openReach.priceMod(sid) : 1);
    }
    ctx.openReach = openReach;
    const id = isNew ? campaign.startNew() : campaign.resume();
    inv.state.sessions = (inv.state.sessions | 0) + 1; inv.save();          // Open Reach: callbacks wait for a later session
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
    // whatever you were doing (walking, docked, docking) ends with the jump
    if (ctx.astronaut.active) ctx.astronaut.leave();
    if (interior) { scene.remove(interior.group); interior.dispose(); interior = null; }
    surfaceInterior = null; berthMode = null;
    board = null; footEnv = null; dock = null; docked = null; ctx.forceCockpit = false; player.parked = false;
    if (openReach) openReach.onLeave();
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
    if (openReach) openReach.onArrive(id, spaceWorld);
    buildLanes();
    audio.ambience(null);
    rig.snap();
    const L = LOC[id];
    showBanner(L.name, SYS[L.sys].name + (L.kind === 'belt' ? '  ·  ASTEROID BELT' : '  ·  ' + L.title.toUpperCase()));
  }
  function travelTo(id, direct) {
    if (mode !== 'campaign' || !campaign) return;
    const r = campaign.canTravel(id);
    if (!r.ok) { notice(r.reason, '#ff9a3c'); return; }
    cruise = null; if (state === 'cruise') state = 'play';
    // Open Reach: a job's route can be interrupted on the way (a stand-in for transfer cruise)
    const via = !direct && openReach ? openReach.routeVia(campaign.location, id) : null;
    if (via) id = via;
    if (openReach) {
      const fee = openReach.jumpFee(campaign.location, id);
      if (openReach.express(campaign.location, id)) notice('Express route: no jump fuel needed', '#6dff9a');
      else if (fee > 0) {
        if (inv.state.credits >= fee) { inv.state.credits -= fee; notice('Jump fuel: ' + fee + ' credits', '#ffd24a'); }
        else notice('Jump fuel on the Guild\'s tab (you are short of credits)', '#ff9a3c');
      }
    }
    audio.init();
    if (state === 'panel' && panelFrom === 'foot') state = 'foot';
    if (state === 'foot') leaveFoot(true);
    player.parked = false; dock = null; docked = null; ctx.forceCockpit = false;
    if (state === 'paused' || state === 'panel') state = 'play';
    trans = null; cruise = null;
    if (openReach && LOC[id] && LOC[campaign.location] && LOC[id].sys === LOC[campaign.location].sys) openReach.tickClock(openReach.cruiseTime(campaign.location, id));
    beginTransition('warp', id);
  }
  // ---- transfer cruise (Open Reach): body to body inside a system, 30–90 s, signals along the route ----
  let cruise = null;          // { from, to, t, dur, sigs: [{ at, sig, shown }], offer, paused, left }
  function startCruise(id) {
    if (mode !== 'campaign' || !campaign || !openReach || ctx.phase !== 'space') return travelTo(id);
    const r = campaign.canTravel(id);
    if (!r.ok) { notice(r.reason, '#ff9a3c'); return; }
    const from = campaign.location;
    const via = openReach.routeVia(from, id);
    const to = via || id;
    if (state === 'panel' && panelFrom === 'foot') state = 'foot';
    if (state === 'foot') leaveFoot(true);
    player.parked = false; dock = null; docked = null; ctx.forceCockpit = false;
    if (state === 'paused' || state === 'panel') state = 'play';
    const dur = openReach.cruiseTime(from, to);
    cruise = { from, to, t: 0, dur, sigs: via ? [] : openReach.cruiseSignals(to), offer: null, paused: false, left: 0 };
    state = 'cruise'; stateT = 0;
    if (spaceWorld && spaceWorld.planet) { _af.subVectors(player.position, spaceWorld.planet.position).normalize(); lookQ(_af, player.quaternion); }   // not _dv: lookQ uses it internally
    player.velocity.set(0, 0, 0); player.throttle = 1; ctx.forceCockpit = false; rig.snap();
    audio.init(); audio.play('warp', { volume: 0.6 });
    notice('Transfer cruise: ' + LOC[from].name + ' → ' + LOC[to].name + ' · ' + Math.round(dur) + ' s', '#5fe3ff');   // the route bar shows the rest (a banner would cover it)
    input.reset();
  }
  function updateCruise(dt) {
    const c = cruise;
    c.t += dt;
    fx.hyperspace(0.3 + 0.04 * Math.sin(c.t * 2.3));
    player.forward(_af); player.position.addScaledVector(_af, 70 * dt);           // the planet you left shrinks behind you
    audio.engine(true, 0.9, true);
    if (openReach) openReach.tickClock(dt);
    for (const sgn of c.sigs) if (!sgn.shown && c.t / c.dur >= sgn.at) {
      sgn.shown = true; c.offer = { sig: sgn.sig, until: c.t + 10 };
      ctx.events.emit('dialogue', { speaker: 'ECHO', text: 'Signal on the route: ' + sgn.sig.line + ' Drop out to look, or keep cruising.' });
      audio.play('lock', { pitch: 0.8 });
    }
    if (c.offer && c.t > c.offer.until) c.offer = null;
    if (c.t >= c.dur) arriveCruise();
  }
  function arriveCruise() {
    const c = cruise; cruise = null;
    fx.hyperspace(0);
    if (c.paused) {                         // already in the destination sector (we dropped out earlier)
      player.placeAt(spaceWorld.spawn.position, spaceWorld.spawn.forward);
      state = 'play'; rig.snap();
      showBanner(LOC[c.to].name, 'Arrived');
      return;
    }
    buildLocation(c.to);
    state = 'play'; rig.snap(); input.reset();
  }
  function dropOutOfCruise() {
    const c = cruise;
    if (!c || !c.offer) return;
    const sig = c.offer.sig;
    c.offer = null; c.paused = true; c.left = Math.max(4, c.dur - c.t);
    fx.hyperspace(0);
    buildLocation(c.to);
    state = 'play'; rig.snap(); input.reset();
    openReach.startSignal(sig);
    showBanner('DROPPED OUT', sig.title + ' · RESUME CRUISE when done');
  }
  function resumeCruise() {
    const c = cruise;
    if (!c || !c.paused) return;
    c.t = c.dur - c.left; c.sigs.length = 0;
    state = 'cruise'; audio.play('warp', { volume: 0.5 });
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
    if (state === 'play' || state === 'paused' || state === 'transition' || state === 'foot') {
      panelFrom = state; state = 'panel';
      audio.engine(false, 0, false);
    }
  }
  function onPanelClose(kind) {
    if (state !== 'panel') return;
    state = panelFrom;
    input.reset(); input.calibrateTilt();
    if (berthPending) { berthPending = false; enterBerth(); return; }
    if (kind === 'station' && docked && !berthMode) undock();
  }

  // ================= campaign: piloting actions, docking, boarding, landing, walking =================
  let dock = null;            // docking flight in progress { t, dur, p0, q0, p1, q1, then }
  let docked = null;          // { stationId } while sitting at a station port
  let interior = null, board = null;   // the derelict interior you're walking and the derelict it belongs to
  let action = null;          // what the USE button does right now { id, label, ... }
  let footEnv = null, shipMarker = { x: 0, y: 0, dist: 0, onScreen: false };
  const _dv = new THREE.Vector3(), _dq = new THREE.Quaternion(), _dm = new THREE.Matrix4(), UPV = new THREE.Vector3(0, 1, 0);
  function lookQ(dirv, out) {               // ship faces −Z: quaternion pointing it along dirv
    _dm.lookAt(_dv.set(0, 0, 0), dirv, Math.abs(dirv.y) > 0.98 ? new THREE.Vector3(0, 0, 1) : UPV);
    return out.setFromRotationMatrix(_dm);
  }
  let assistTug = null;
  const _af = new THREE.Vector3();
  function beginDock(target, faceDir, then, dur) {
    player.parked = true; player.throttle = 0;
    ctx.forceCockpit = true;
    dock = { t: 0, dur: dur || 3.2, p0: player.position.clone(), q0: player.quaternion.clone(), p1: target.clone(), q1: lookQ(faceDir, new THREE.Quaternion()), then };
    audio.play('lock', { pitch: 0.7 });
  }
  function updateDock(dt) {
    dock.t += dt;
    const k = clamp(dock.t / dock.dur, 0, 1), e = k * k * (3 - 2 * k);
    player.position.lerpVectors(dock.p0, dock.p1, e);
    player.quaternion.slerpQuaternions(dock.q0, dock.q1, Math.min(1, e * 1.5));
    if (assistTug) {                         // Juno leads you in, just ahead and to the right of the canopy
      player.right(_dv); player.forward(_af);
      assistTug.position.copy(player.position).addScaledVector(_af, 12 + 18 * (1 - e)).addScaledVector(_dv, 8).addScaledVector(UPV, -2);
      assistTug.quaternion.copy(player.quaternion);
    }
    if (k >= 1) { const f = dock.then; dock = null; audio.play('locked'); if (f) f(); }
  }
  function nearestPort() {
    const st = spaceWorld && spaceWorld.station;
    if (!st || ctx.phase !== 'space' || !campaign.stationHere()) return null;
    let best = -1, bd = 1e9;
    for (let i = 0; i < st.ports.length; i++) { const d = st.ports[i].distanceTo(player.position); if (d < bd) { bd = d; best = i; } }
    return best >= 0 ? { i: best, d: bd, pos: st.ports[best], face: st.faces[best] } : null;
  }
  let laneMesh = null, manualDock = null, missCd = 0;
  function buildLanes() {
    if (laneMesh) { scene.remove(laneMesh); laneMesh.geometry.dispose(); laneMesh = null; }
    const st = spaceWorld && spaceWorld.station;
    if (!st || mode !== 'campaign' || !campaign.stationHere()) return;
    const geos = [];
    for (let i = 0; i < st.ports.length; i++) for (let kk = 1; kk <= 10; kk++) {
      const g = new THREE.BoxGeometry(0.7, 0.7, 0.7), q = _dv.copy(st.ports[i]).addScaledVector(st.faces[i], -kk * 34);
      for (const sx of [-1, 1]) { const g2 = g.clone(); g2.translate(q.x + sx * 9, q.y + 6, q.z); geos.push(g2); }
    }
    const merged = mergeGeometries(geos);
    laneMesh = new THREE.Mesh(merged, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 1.25, 0.6) }));
    laneMesh.visible = false;
    scene.add(laneMesh);
  }
  function updateManualDock(dt) {
    manualDock = null;
    if (missCd > 0) missCd -= dt;
    if (laneMesh) laneMesh.visible = false;
    if (mode !== 'campaign' || state !== 'play' || ctx.phase !== 'space' || dock || docked || player.parked) return;
    const pt = nearestPort();
    if (!pt || pt.d > 900) return;
    if (laneMesh) laneMesh.visible = true;
    if (pt.d > 420) return;
    _dv.subVectors(pt.pos, player.position); const dist = _dv.length(); _dv.normalize();
    const closing = Math.max(0, player.velocity.dot(_dv));
    player.forward(_af);
    const align = clamp(_af.dot(pt.face), 0, 1);
    manualDock = { kind: 'dock', dist, closing, align };
    if (openReach && !openReach.flag('dock_tutorial')) {
      openReach.setFlag('dock_tutorial');
      ctx.events.emit('dialogue', { speaker: 'ECHO', text: 'The tower has lit your lane. Fly in under 10 m/s, nose lined up with the rings, and we dock ourselves. Or tap DOCK and the station brings us in.' });
    }
    if (dist < 18 && missCd <= 0) {
      const easy = settings.easyDock;
      if ((player.speed || 0) < (easy ? 22 : 10) && align > (easy ? 0.5 : 0.85)) {
        player.parked = true; player.throttle = 0; player.velocity.set(0, 0, 0);
        player.position.copy(pt.pos); lookQ(pt.face, player.quaternion);
        ctx.forceCockpit = true;
        finishDock(false);
        inv.state.credits += 60;
        notice('Clean manual docking: +60 credits', '#6dff9a');
      } else if (closing > 2) {
        missCd = 3;
        player.velocity.addScaledVector(_dv, -Math.max(20, closing * 1.2));
        player.throttle = Math.min(player.throttle, 0);
        fx.shake(0.5); audio.play('hit', { pitch: 0.6 });
        notice('Missed approach: go around and try again', '#ff9a3c');
      }
    }
  }
  function finishDock(assist) {
    docked = { stationId: campaign.stationHere() };
    showBanner('DOCKED', STATIONS[docked.stationId].name);
    if (assist) { scene.remove(assistTug); openReach.afterAssist(); }
    if (openReach) openReach.onDocked(campaign.location);
    panels.openStation(docked.stationId);
  }
  // ---- the walkable berth at a station, and the Kestrel's cabin (Open Reach) ----
  let berthMode = null, berthPending = false;
  function berthInterior(opts) {
    if (interior) { scene.remove(interior.group); interior.dispose(); interior = null; }
    const a = ctx.astronaut; if (a.active) a.leave();
    interior = createInterior(ctx, opts);
    detach(spaceWorld);
    scene.add(interior.group);
    a.o2 = O2_MAX; a.suit = 100;
    a.enter(interior, interior.spawn.position, interior.spawn.yaw);
    footEnv = interior; state = 'foot';
    input.reset(); rig.snap();
    audio.engine(false, 0, false);
  }
  function enterBerth() {
    const sid = docked && docked.stationId;
    if (!sid) return;
    berthMode = 'berth';
    berthInterior({ seed: 7, layout: 'berth', exitLabel: 'AIRLOCK', exitVerb: 'BACK TO COCKPIT', onExit: () => leaveBerth(),
      fixtures: [
        { at: 'counter', label: STATIONS[sid].name + ' COUNTER', verb: 'TRADE', use: () => panels.openStation(sid, 'trade') },
        { at: 'board', label: 'JOB BOARD', verb: 'READ', use: () => panels.openStation(sid, 'jobs') },
        { at: 'door', label: 'THE KESTREL', verb: 'GO TO CABIN', color: 'gold', use: () => enterCabin() }
      ] });
    showBanner(STATIONS[sid].name, 'Your berth · counter, job board, your ship');
  }
  function enterCabin() {
    berthMode = 'cabin';
    const fav = inv.state.equipped.cannon && ITEM[inv.state.equipped.cannon];
    const shelf = openReach ? openReach.souvenirs().slice(0, 8) : [];
    const fixtures = [
      { at: 'locker', label: 'LOCKER', verb: 'OPEN', use: () => notice(fav ? 'Hanging in your locker: ' + fav.name : 'An empty locker', '#5fe3ff') },
      { at: 'terminal', label: 'SHIP\'S TERMINAL', verb: 'READ', use: () => panels.openHangar('cabin') }
    ];
    shelf.forEach((sv, i) => fixtures.push({ at: 'shelf', i, label: sv.name.toUpperCase(), verb: 'LOOK', color: 'gold', use: () => notice(sv.name + ': ' + sv.desc, '#ffd25a') }));
    berthInterior({ seed: 11, layout: 'cabin', exitLabel: 'HATCH', exitVerb: 'BACK TO THE BERTH', onExit: () => enterBerth(), fixtures });
    showBanner('THE KESTREL', shelf.length ? shelf.length + ' keepsakes on the shelf' : 'Locker, shelf, terminal');
  }
  function leaveBerth() {
    const sid = docked && docked.stationId;
    berthMode = null;
    if (interior) { scene.remove(interior.group); interior.dispose(); interior = null; }
    ctx.astronaut.leave();
    attach(spaceWorld);
    footEnv = null; state = 'play'; ctx.forceCockpit = true; player.parked = true;
    input.reset(); rig.snap();
    if (sid) panels.openStation(sid);
  }
  function dockAtStation() {
    const pt = nearestPort();
    if (!pt) return;
    const assist = openReach ? openReach.dockAssist(player.hull / (player.maxHull || 1)) : false;
    if (assist) { if (!assistTug) assistTug = createTugMesh(); scene.add(assistTug); }
    beginDock(pt.pos, pt.face, () => finishDock(assist), assist ? 5.5 : 0);
  }
  function undock() {
    const pt = nearestPort();
    docked = null; ctx.forceCockpit = false; missCd = 5;
    if (pt) player.placeAt(_dv.copy(pt.pos).addScaledVector(pt.face, -12), pt.face.clone().negate());
    player.parked = false; player.throttle = 0.25;
    rig.snap();
    notice('Undocked. Fly safe.', '#5fe3ff');
  }
  function boardDerelict(d) {
    // fly alongside the hull, then suit up: the space world is swapped for the derelict's interior
    _dv.subVectors(player.position, d.position); if (_dv.lengthSq() < 1) _dv.set(1, 0, 0);
    _dv.normalize();
    const target = d.position.clone().addScaledVector(_dv, d.radius + 7);
    beginDock(target, _dv.clone().negate(), () => enterInterior(d));
  }
  function enterInterior(d) {
    board = d;
    const size = d.story ? 3 : d.kind === 'freighter' ? 3 : 2;
    interior = createInterior(ctx, {
      seed: (Math.random() * 1e9) >>> 0, size, story: d.or ? { name: d.or.clue, verb: d.or.verb } : d.story ? { name: d.name } : null,
      onLoot: it => campaign.searchLoot(it.size, it.label === 'SUPPLY CRATE' ? 'Crate' : 'Locker'),
      onStory: () => { if (!(d.or && openReach && openReach.onClue(d))) campaign.onStoryTaken(d); },
      onExit: () => leaveFoot(false)
    });
    detach(spaceWorld);
    scene.add(interior.group);
    ctx.astronaut.o2 = O2_MAX; ctx.astronaut.suit = 100;
    ctx.astronaut.enter(interior, interior.spawn.position, interior.spawn.yaw);
    footEnv = interior; state = 'foot'; ctx.forceCockpit = false;
    input.reset(); rig.snap();
    showBanner(d.name, 'Suit sealed · oxygen ' + O2_MAX + ' s · find the lockers');
    audio.engine(false, 0, false);
  }
  function openLandmarkInterior(o) {
    const a = ctx.astronaut;
    if (!a.active || interior) return;
    const back = a.position.clone(), yaw = a.yaw;
    a.leave();
    interior = createInterior(ctx, {
      seed: (Math.random() * 1e9) >>> 0, size: o.size || 2, story: { name: o.name || 'RECORDER', verb: o.verb || 'TAKE' },
      onLoot: it => campaign.searchLoot(it.size, it.label === 'SUPPLY CRATE' ? 'Crate' : 'Locker'),
      onStory: () => { if (o.onClue) o.onClue(); },
      onExit: () => {
        scene.remove(interior.group); interior.dispose(); interior = null; surfaceInterior = null;
        attach(surfaceWorld);
        a.leave();
        exitShip(back, yaw);
        showBanner('OUTSIDE', 'Back on the surface');
      }
    });
    surfaceInterior = true;
    detach(surfaceWorld);
    scene.add(interior.group);
    a.o2 = Math.max(a.o2, O2_MAX * 0.6);
    a.enter(interior, interior.spawn.position, interior.spawn.yaw);
    footEnv = interior; state = 'foot';
    input.reset(); rig.snap();
    showBanner(o.name ? 'INSIDE' : 'INSIDE', 'Find the ' + (o.name || 'objective').toLowerCase());
  }
  function landShip() {
    const g = groundUnder(player.position.x, player.position.z);
    player.position.y = g + 2.2; player.parked = true; player.throttle = 0;
    showBanner('LANDED', 'EXIT SHIP to explore on foot');
    audio.play('jumpPad', { pitch: 0.6 });
  }
  function groundUnder(x, z) {
    const w = ctx.world;
    let g = w && w.heightAt ? w.heightAt(x, z) : 0;
    if (w && w.hazardLevel != null && g < w.hazardLevel) g = w.hazardLevel;
    return g;
  }
  let footBase = null, footRefreshT = 0, surfaceInterior = null;
  function exitShip(at, yaw) {
    // step out next to the ship onto the surface (or back out of a landmark's interior at `at`)
    const w = surfaceWorld;
    player.right(_dv); _dv.y = 0; _dv.normalize();
    const p = at ? at.clone() : player.position.clone().addScaledVector(_dv, 5.5);
    p.y = groundUnder(p.x, p.z);
    const shipIt = { position: player.position, radius: 2.8, label: 'YOUR SHIP', verb: 'BOARD SHIP', done: false, ship: true, use() { leaveFoot(false); } };
    const list = [shipIt];
    for (const d of ctx.derelicts.list) {
      if (d.done || !d.foot) continue;
      const it = { position: d.position, radius: d.radius, label: d.story ? d.name : d.kind === 'cache' ? 'SUPPLY CACHE' : 'CRASHED ' + d.name.replace('DERELICT ', ''),
        verb: d.story ? 'TAKE' : 'SEARCH', done: false, d,
        use() {
          it.done = true;
          if (d.or && openReach && openReach.onClue(d)) campaign.searchLoot(1.2, 'Wreck');
          else if (d.story) { campaign.onStoryTaken(d); campaign.searchLoot(1.5, 'Wreck'); }
          else { campaign.searchLoot(d.kind === 'cache' ? (d.vault ? 2.2 : 1.1) : d.kind === 'freighter' ? 1.8 : 1.3, d.kind === 'cache' ? 'Cache' : 'Wreck'); campaign.onExplored(d); }
        } };
      list.push(it);
    }
    footBase = list.slice();
    if (openReach) for (const it of openReach.footItems()) list.push(it);
    const breathable = w && (w.envId === 'jungle' || w.envId === 'ocean');
    footEnv = {
      kind: 'surface', gravity: w ? w.gravity || 9 : 9, interactables: list, o2Drain: breathable ? 0.25 : 0.7, speedK: 1, jumpK: 1,
      floorAt: (x, z) => groundUnder(x, z),
      collide(pos, r) {
        if (!w || !w.collideSphere) return;
        _dv.set(pos.x, pos.y + 0.9, pos.z);
        const depth = w.collideSphere(_dv, r, _cn);
        if (depth > 0 && Math.abs(_cn.y) < 0.7) { pos.x += _cn.x * depth; pos.z += _cn.z * depth; }
        const dx = pos.x - player.position.x, dz = pos.z - player.position.z, dd = Math.hypot(dx, dz), R = 3.2;   // the parked ship is solid
        if (dd < R && dd > 1e-3) { pos.x += dx / dd * (R - dd); pos.z += dz / dd * (R - dd); }
      },
      hazardAt(pos) { const hz = w && w.hazardAt ? w.hazardAt(pos) : null; return hz ? hz.damagePerSec || 0 : 0; }
    };
    if (!at) ctx.astronaut.o2 = O2_MAX;
    ctx.astronaut.enter(footEnv, p, yaw != null ? yaw : Math.atan2(-_dv.x, -_dv.z) + Math.PI / 2);
    state = 'foot'; input.reset(); rig.snap();
    audio.engine(false, 0, false);
  }
  const _cn = new THREE.Vector3();
  // back to the cockpit (from an interior: the space world comes back and you're still docked to the wreck)
  function leaveFoot(silent) {
    const a = ctx.astronaut;
    if (!a.active) return;
    a.leave();
    if (interior && surfaceInterior) {               // suit failure inside a landmark: out onto the surface, then aboard
      scene.remove(interior.group); interior.dispose(); interior = null; surfaceInterior = null;
      attach(surfaceWorld);
    } else if (interior) {
      scene.remove(interior.group); interior.dispose(); interior = null;
      attach(spaceWorld);
      if (board) { if (!board.story) campaign.onExplored(board); board = null; }
      ctx.forceCockpit = true;
      if (!silent) showBanner('BACK ABOARD', 'Hold THRUST to fly off');
    } else if (!silent) showBanner('BACK ABOARD', 'Hold THRUST to take off');
    if (openReach && !interior) openReach.onBoardShip();
    footEnv = null; state = 'play'; input.reset(); rig.snap();
  }
  // the USE button's meaning, re-evaluated every step
  function updateAction() {
    action = null;
    if (mode !== 'campaign' || !campaign) return;
    if (state === 'cruise' && cruise) { if (cruise.offer) action = { id: 'cruise', label: 'DROP OUT' }; return; }
    if (state === 'play' && cruise && cruise.paused && ctx.phase === 'space' && !dock && !docked && !(openReach && openReach.signalActive)) { action = { id: 'cruise', label: 'RESUME CRUISE' }; return; }
    if (state === 'foot') {
      const f = ctx.astronaut.focus;
      if (f) action = { id: 'interact', label: f.verb || 'USE', target: f };
      return;
    }
    if (state !== 'play' || dock || trans) return;
    const oa = openReach ? openReach.action() : null;
    if (oa) { action = oa; return; }
    const sp = player.speed || 0;
    if (ctx.phase === 'space') {
      if (player.parked) return;                     // alongside a wreck: hold THRUST to fly off
      const pt = nearestPort();
      if (pt && pt.d < 260 && sp < 75) { action = { id: 'dock', label: 'DOCK' }; return; }
      for (const d of ctx.derelicts.list) {
        if (d.done || !d.boardable) continue;
        if (d.position.distanceTo(player.position) < d.radius + 55 && sp < 45) { action = { id: 'board', label: 'BOARD', d }; return; }
      }
    } else if (ctx.phase === 'surface') {
      if (player.parked) action = { id: 'exit', label: 'EXIT SHIP' };
      else if ((player.altitude || 99) < 14 && sp < 16) action = { id: 'land', label: 'LAND' };
    }
  }
  function doAction() {
    const a = action;
    if (!a) return;
    if (a.id === 'cruise') { audio.play('click'); if (state === 'cruise') dropOutOfCruise(); else resumeCruise(); return; }
    audio.play('click');
    switch (a.id) {
      case 'dock': dockAtStation(); break;
      case 'board': boardDerelict(a.d); break;
      case 'land': landShip(); break;
      case 'exit': exitShip(); break;
      case 'interact': a.target.use(); break;
      case 'or': openReach.doAction(a); break;
    }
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
      if (openReach && mode === 'campaign') openReach.onPhase('surface', surfaceWorld);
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
      if (openReach && mode === 'campaign') openReach.onPhase('space', spaceWorld);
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
      case 'use': doAction(); break;
      case 'pwr': if (mode === 'campaign') { player.setPreset(player.preset + 1); audio.play('click'); const PN = ['Balanced', 'Acceleration', 'Weapon cooling', 'Shield recovery']; notice('Power: ' + PN[player.preset], '#5fe3ff'); } break;
      case 'campaign': audio.play('click'); enterCampaign(!inv.exists()); break;
      case 'newCampaign':
        audio.play('click');
        panels.confirm('Start a new campaign? Your story progress, gear and credits will be erased.', () => enterCampaign(true), { yes: 'START OVER' });
        break;
      case 'map': if (mode === 'campaign' && (state === 'play' || state === 'paused' || state === 'foot')) { audio.play('click'); panels.openMap(); } break;
      case 'hangar': if (mode === 'campaign' && (state === 'play' || state === 'paused' || state === 'foot')) { audio.play('click'); panels.openHangar(); } break;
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
    if (state === 'play' || state === 'transition' || state === 'foot' || state === 'cruise') { pausedFrom = state; state = 'paused'; audio.engine(false, 0, false); audio.suspend(); }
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
    onOpen: onPanelOpen, onClose: onPanelClose, onTravel: travelTo, onCruise: id => startCruise(id),
    onBerth: () => { berthPending = true; panels.closeAll(); },
    saveSettings: () => saveSettings(),
    inBerth: () => !!berthMode,
    isPlaying: () => state === 'play' || state === 'transition' || state === 'foot'
  });

  // ================= simulation step =================
  function simStep(dt) {
    ctx.time.dt = dt; ctx.time.now += dt; stateT += dt;
    const inp = input.read();
    if (inp.taps) for (let i = 0; i < inp.taps.length; i++) onTap(inp.taps[i]);
    if (inp.pause) { if (state === 'paused') onTap('resume'); else pause(); }
    if (inp.cam && (state === 'play' || state === 'transition')) toggleCam();

    if (state === 'play') {
      // campaign: parked (landed / alongside a wreck) → THRUST takes off again
      if (player.parked && !dock && !docked && inp.boost) {
        player.parked = false; ctx.forceCockpit = false; player.throttle = 0.15;
        if (ctx.phase === 'surface') player.velocity.y = 6;
      }
      player.update(dt, inp, ctx);
      if (dock) updateDock(dt);
      ctx.enemies.update(dt, ctx);
      ctx.weapons.update(dt, ctx);
      ctx.pickups.update(dt, ctx);
      ctx.powers.update(dt);
      ctx.derelicts.update(dt);
      if (openReach && mode === 'campaign') openReach.update(dt);
      if (mode === 'campaign') updateManualDock(dt);
      if (ctx.gear) ctx.gear.update(dt);
      if (ctx.world) ctx.world.update(dt, ctx);
      dir().update(dt, ctx);
      audio.engine(true, player.throttle01 != null ? player.throttle01 : 0.5, !!player.boosting);
    } else if (state === 'cruise') {
      if (cruise) updateCruise(dt); else { state = 'play'; fx.hyperspace(0); }
    } else if (state === 'foot') {
      // the pilot walking: an interior freezes the sector outside; on a planet the world keeps living around you
      const a = ctx.astronaut;
      a.update(dt, inp);
      if (inp.missile) doAction();                  // E / MISSILE = use
      if (interior) interior.update(dt);
      else {
        footRefreshT -= dt;
        if (footRefreshT <= 0 && footEnv && footBase && openReach) {
          footRefreshT = 0.5;
          const L = footEnv.interactables; L.length = 0;
          for (const it of footBase) L.push(it);
          for (const it of openReach.footItems()) L.push(it);
        }
        if (openReach && mode === 'campaign') openReach.update(dt);
        player.update(dt, inp, ctx);
        ctx.enemies.update(dt, ctx); ctx.weapons.update(dt, ctx); ctx.pickups.update(dt, ctx);
        ctx.derelicts.update(dt);
        if (ctx.world) ctx.world.update(dt, ctx);
      }
      dir().update(dt, ctx);
      if (a.suit <= 0) { leaveFoot(true); a.suit = 25; notice('Suit failure: emergency recall to the ship', '#ff4a5a'); showBanner('EMERGENCY RECALL', 'Your suit gave out'); }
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
    updateAction();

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
  const cruiseObj = { from: '', to: '', k: 0, eta: 0, signal: '' };
  const stationMarker = { x: 0, y: 0, label: '', color: '#ffd24a', dist: 0, progress: 0, salvaging: false, onScreen: true, story: true };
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
    S.mode = state === 'play' || state === 'dying' ? ctx.phase : state === 'cruise' ? 'space' : state;
    if (cruise && state === 'cruise') { cruiseObj.from = LOC[cruise.from].name; cruiseObj.to = LOC[cruise.to].name; cruiseObj.k = cruise.t / cruise.dur; cruiseObj.eta = Math.max(0, cruise.dur - cruise.t); cruiseObj.signal = cruise.offer ? cruise.offer.sig.title : ''; S.cruise = cruiseObj; } else S.cruise = null;
    S.t = ctx.time.now; S.fps = fps; S.quality = QUALITY[qi]; S.perfLines = settings.hidePerf ? null : perfLines(perf.stats);
    S.hull = Math.max(0, player.hull || 0); S.maxHull = player.maxHull || 1;
    S.shield = Math.max(0, player.shield || 0); S.maxShield = player.maxShield || 1;
    S.energy = player.energy || 0; S.missiles = player.missiles || 0; S.maxMissiles = player.maxMissiles || 0;
    S.weaponName = player.weaponName || ''; S.speed = player.speed || 0;
    S.altitude = ctx.phase === 'surface' && ctx.world ? Math.round(player.position.y) : null;
    const camp = mode === 'campaign' && campaign ? campaign : null;
    S.score = Math.round(ctx.stats.score); S.best = best; S.credits = camp ? Math.round(inv.state.credits) : ctx.stats.credits; S.kills = ctx.stats.kills;
    S.sector = sector + 1; S.sectorName = plan ? plan.name : ''; S.envName = envName();
    S.sectorLine = camp ? camp.sectorLine + (ctx.phase === 'surface' ? '  ·  SURFACE' : '') : '';
    const ob = (mode === 'campaign' && openReach && openReach.objective) || dir().objective || null;
    S.objective.text = ob ? ob.text : ''; S.objective.progress = ob ? ob.progress || 0 : 0;
    S.hint = (mode === 'campaign' && openReach && openReach.hint) || dir().hint || '';
    S.muted = audio.muted;
    S.joystick = input.joystick || null;
    S.showControls.brake = ctx.phase === 'space' || !!camp; S.showControls.jump = ctx.phase === 'surface';
    S.throttleMode = !!player.throttleMode; S.throttle = player.throttle;
    S.instrument = mode === 'campaign' && (state === 'play' || state === 'foot') ? (manualDock || (openReach && openReach.instrument)) : null;
    S.heat = mode === 'campaign' ? player.heat / 100 : null; S.venting = !!player.venting;
    S.preset = mode === 'campaign' ? player.preset : null; S.presetName = player.PRESETS ? player.PRESETS[player.preset].id : 'BAL';
    if (state === 'play' || state === 'dying') { ctx.powers.hud(S, project, W, H); if (camp) ctx.derelicts.hud(S, project, W, H); else S.markers = null; }
    else { S.powers = null; S.items = null; S.markers = null; }
    const bs = camp && camp.boss && camp.boss.enemy && camp.boss.enemy.alive ? camp.boss.enemy : null;
    if (bs) { bossObj.name = bs.bossName || 'BOSS'; bossObj.frac = bs.maxHp > 0 ? bs.hp / bs.maxHp : 0; S.boss = bossObj; } else S.boss = null;
    S.campaignLabel = hasSave ? 'CONTINUE' : 'CAMPAIGN'; S.hasSave = hasSave;
    // campaign: the USE button, on-foot status, station marker
    S.useLabel = action && (state === 'play' || state === 'foot' || state === 'cruise') ? action.label : '';
    const astro = ctx.astronaut;
    if (state === 'foot' && astro.active) {
      S.focusLabel = astro.focus ? astro.focus.label : '';
      S.suit = astro.suit; S.o2 = astro.o2 / O2_MAX;
      if (!interior) {
        ctx.derelicts.hud(S, project, W, H);
        project(_v1.copy(player.position).setY(player.position.y + 3), scr);
        shipMarker.dist = player.position.distanceTo(astro.position);
        shipMarker.onScreen = !scr.behind && scr.x > 0 && scr.x < W && scr.y > 0 && scr.y < H;
        shipMarker.x = clamp(scr.x, 30, W - 30); shipMarker.y = clamp(scr.y, 80, H - 90);
        S.shipMarker = shipMarker;
      } else { S.shipMarker = null; S.markers = null; }
    } else S.shipMarker = null;
    if (camp && state === 'play' && ctx.phase === 'space' && spaceWorld && spaceWorld.station && campaign.stationHere() && S.markers) {
      const st = spaceWorld.station, dd = st.position.distanceTo(player.position);
      project(st.position, scr);
      if (!scr.behind || dd < 3000) {
        stationMarker.x = clamp(scr.x, 24, W - 24); stationMarker.y = clamp(scr.y, 70, H - 90); stationMarker.dist = dd;
        stationMarker.onScreen = !scr.behind; stationMarker.label = STATIONS[campaign.stationHere()].name;
        stationMarker.progress = 0; stationMarker.salvaging = false;
        S.markers.push(stationMarker);
      }
    }
    if (camp && state === 'play' && openReach) openReach.hud(S, project, W, H);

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
        const e = list[i]; if ((!e.alive && e.alive !== undefined) || (e.calm && !e.aggro)) continue;     // calm wildlife: no enemy brackets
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
      if (mode === 'campaign' && openReach && openReach.jammed) S.warnings.push('JAMMED: NO MISSILE LOCK');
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
    ctx, get state() { return state; }, get or() { return openReach; }, cruise: id => startCruise(id), get cruiseState() { return cruise; }, get sector() { return sector; }, get fps() { return fps; }, get perf() { return perf.stats; },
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
    get action() { return action; }, get interior() { return interior; },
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
