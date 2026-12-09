// Power-up effects (Frontier + Arena): LASER beam, NET launcher (nets trap ships), EMP nova, AEGIS bubbles,
// net cages on trapped ships, the random power-up spawner, and the HUD lists (active timers + item markers).
// Timers live in player.pw (entities/player.js reads them for aegis / infinity boost / overdrive / 2x damage / storm / nano).
//   createPowers(ctx, { arena, onBeam(o, d, len), onNetShot(o, d, targetId), onNetHit(target) })
//   activate(id) -> catalogue entry      laser(dt, origin|null, dir, dmgK)      launchNet(o, d, target, baseSpeed, visualOnly)
//   remoteBeam(o, d, len)   emp(pos, local)   update(dt)   hud(S, project, W, H)   clear()
// In Arena (opts.arena) the server owns health: hits on other pilots become claims (via the Enemies API / onNetHit),
// EMP damage is applied by the server, and the spawner is off (the server places the power-ups).
import * as THREE from 'three/webgpu';
import { float, vec3, normalView, positionViewDirection } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { POWERUPS, POWERUP_BY_ID, pickPowerup } from '../game/powerups.js';
import { clamp } from '../core/util.js';

const DEG = Math.PI / 180;
const LASER_RANGE = 1100, LASER_DPS = 120, COS_BEAM = Math.cos(1.6 * DEG);
const NET_SPEED = 230, NET_TURN = 3.4, NET_LIFE = 3.4, NET_TRAP = 4.5;
const EMP_R = 460, EMP_DMG = 85, EMP_STUN = 2.2;
const BEAMS = 6, NETS = 8, CAGES = 10, BUBBLES = 10;
const Z = new THREE.Vector3(0, 0, 1);

function colored(geo, r, g, b) {
  const out = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(out.attributes)) if (k !== 'position') out.deleteAttribute(k);
  const n = out.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { c[i * 3] = r; c[i * 3 + 1] = g; c[i * 3 + 2] = b; }
  out.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return out;
}
function beamGeometry() {           // unit-length beam along +Z: soft outer glow + bright core
  const outer = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); outer.rotateX(Math.PI / 2); outer.translate(0, 0, 0.5);
  const core = new THREE.CylinderGeometry(0.32, 0.32, 1, 6, 1, true); core.rotateX(Math.PI / 2); core.translate(0, 0, 0.5);
  return mergeGeometries([colored(outer, 0.35, 0.35, 0.35), colored(core, 2.2, 2.2, 2.2)]);
}
function netGeometry() {            // a ring with chords and an inner ring, in the XY plane (faces +Z)
  const parts = [colored(new THREE.TorusGeometry(1, 0.07, 4, 20), 1, 1, 1), colored(new THREE.TorusGeometry(0.55, 0.05, 4, 16), 0.8, 0.8, 0.8)];
  for (let i = 0; i < 4; i++) { const b = new THREE.BoxGeometry(2, 0.05, 0.05); b.rotateZ(i * Math.PI / 4); parts.push(colored(b, 0.75, 0.75, 0.75)); }
  return mergeGeometries(parts);
}
function cageGeometry() {           // three crossed rings + diagonals: a net wrapped around a ship
  const parts = [];
  const r1 = new THREE.TorusGeometry(1, 0.045, 4, 24);
  const r2 = new THREE.TorusGeometry(1, 0.045, 4, 24); r2.rotateX(Math.PI / 2);
  const r3 = new THREE.TorusGeometry(1, 0.045, 4, 24); r3.rotateY(Math.PI / 2);
  const r4 = new THREE.TorusGeometry(1, 0.035, 4, 24); r4.rotateY(Math.PI / 4);
  const r5 = new THREE.TorusGeometry(1, 0.035, 4, 24); r5.rotateY(-Math.PI / 4);
  for (const g of [r1, r2, r3, r4, r5]) parts.push(colored(g, 1, 1, 1));
  return mergeGeometries(parts);
}

export function createPowers(ctx, opts) {
  opts = opts || {};
  const arena = !!opts.arena;
  const scene = ctx.scene;
  const add = m => { m.visible = false; m.frustumCulled = false; scene.add(m); return m; };
  const additive = color => new THREE.MeshBasicMaterial({ vertexColors: true, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });

  // ---- meshes ----
  const beamGeo = beamGeometry(), netGeo = netGeometry(), cageGeo = cageGeometry();
  const beams = [];
  for (let i = 0; i < BEAMS; i++) beams.push({ mesh: add(new THREE.Mesh(beamGeo, additive(i === 0 ? new THREE.Color(3.4, 0.7, 1.4) : new THREE.Color(3.6, 0.45, 0.4)))), life: 0 });
  const netMat = additive(new THREE.Color(1.3, 3.4, 0.8));
  const nets = [];
  for (let i = 0; i < NETS; i++) nets.push({ mesh: add(new THREE.Mesh(netGeo, netMat)), alive: false, pos: new THREE.Vector3(), dir: new THREE.Vector3(), target: null, speed: 0, life: 0, visual: false, spin: 0 });
  const cageMat = additive(new THREE.Color(1.0, 2.8, 0.6));
  const cages = [];
  for (let i = 0; i < CAGES; i++) cages.push(add(new THREE.Mesh(cageGeo, cageMat)));
  const bubbleMat = new THREE.MeshBasicNodeMaterial({ transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  {
    const rim = float(1).sub(normalView.dot(positionViewDirection).abs().clamp(0, 1));
    bubbleMat.colorNode = vec3(0.22, 0.75, 1.6).mul(rim.pow(3.2).mul(0.85).add(0.012));
  }
  const bubbleGeo = new THREE.SphereGeometry(1, 24, 16);
  const bubbles = [];
  for (let i = 0; i < BUBBLES; i++) bubbles.push(add(new THREE.Mesh(bubbleGeo, bubbleMat)));

  // ---- scratch ----
  const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _hit = { dist: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), ref: null };
  const PINK = new THREE.Color(3.4, 0.7, 1.4), PURPLE = new THREE.Color(2.0, 1.2, 4.0), GREEN = new THREE.Color(1.3, 3.4, 0.8);
  const rand = () => (typeof ctx.rng === 'function' ? ctx.rng() : Math.random());
  const play = (n, o) => { if (ctx.audio && ctx.audio.play) ctx.audio.play(n, o); };

  // ================= activation =================
  function activate(id) {
    const P = POWERUP_BY_ID[id], pl = ctx.player;
    if (!P || !pl || !pl.pw) return null;
    const pw = pl.pw;
    const k = !arena && ctx.gear ? ctx.gear.pwdurK || 1 : 1;         // campaign reactors / relics stretch power-ups
    switch (id) {
      case 'net': pw.net = P.dur * k; pw.nets = Math.min(6, (pw.nets || 0) + P.charges); break;
      case 'infinity': pw.infinity = P.dur * k; pl.energy = 1; break;
      case 'emp': if (!arena) emp(pl.position, true); break;          // Arena: the server applies it and broadcasts the blast
      case 'nano': pw.nano = P.dur * k; break;
      default: pw[id] = Math.max(pw[id] || 0, P.dur * k);
    }
    play('upgrade');
    if (ctx.fx && ctx.fx.shockwave) ctx.fx.shockwave(pl.position, 0.7, _c.set(P.glow[0], P.glow[1], P.glow[2]));
    return P;
  }
  const _c = new THREE.Color();

  // ================= LASER =================
  let laserFed = false, laserSfx = 0, laserNet = 0, sparkT = 0;
  function placeBeam(b, o, d, len, width) {
    const m = b.mesh;
    m.position.copy(o);
    m.quaternion.setFromUnitVectors(Z, d);
    m.scale.set(width, width, Math.max(1, len));
    m.visible = true;
  }
  function laser(dt, o, d, dmgK) {
    if (!o) return;
    laserFed = true;
    const E = ctx.enemies, W = ctx.world;
    let len = LASER_RANGE, ref = null;
    if (W && W.raycast && W.raycast(o, d, LASER_RANGE, _hit)) { len = _hit.dist; ref = _hit.ref; }
    const tgt = E && E.nearestInCone ? E.nearestInCone(o, d, COS_BEAM, len) : null;
    const dmg = LASER_DPS * (dmgK || 1) * dt;
    if (tgt && tgt.alive !== false) {
      len = Math.max(1, o.distanceTo(tgt.position) - (tgt.radius || 2) * 0.5);
      if (E.damage) E.damage(tgt, dmg, tgt.position, 'player');
    } else if (ref && W.hitObstacle) W.hitObstacle(ref, dmg, _hit.point);
    placeBeam(beams[0], o, d, len, 0.55 + 0.12 * Math.sin(ctx.time.now * 60));
    beams[0].life = 0.05;
    sparkT -= dt;
    if (sparkT <= 0 && len < LASER_RANGE - 1 && ctx.fx && ctx.fx.sparks) {
      sparkT = 0.06;
      _v.copy(o).addScaledVector(d, len);
      ctx.fx.sparks(_v, _w.copy(d).negate(), PINK, 5);
    }
    laserSfx -= dt;
    if (laserSfx <= 0) { laserSfx = 0.11; play('laser', { volume: 0.45, pitch: 0.55 }); }
    laserNet -= dt;
    if (laserNet <= 0 && opts.onBeam) { laserNet = 0.1; opts.onBeam(o, d, len); }
  }
  let beamRR = 1;
  function remoteBeam(o, d, len) {
    const b = beams[beamRR]; beamRR = beamRR + 1 >= BEAMS ? 1 : beamRR + 1;
    placeBeam(b, o, d, len, 0.6); b.life = 0.14;
  }

  // ================= NETS =================
  function launchNet(o, d, target, baseSpeed, visualOnly) {
    let n = null;
    for (const x of nets) if (!x.alive) { n = x; break; }
    if (!n) return;
    n.alive = true; n.visual = !!visualOnly; n.pos.copy(o); n.dir.copy(d).normalize(); n.target = target || null;
    n.speed = NET_SPEED + (baseSpeed || 0); n.life = NET_LIFE; n.spin = rand() * 6;
    n.mesh.visible = true;
    if (!visualOnly) {
      play('missile', { pitch: 1.5 });
      if (opts.onNetShot) opts.onNetShot(o, n.dir, target && target.id ? target.id : 0);
    }
  }
  function trap(target) {
    if (!target || target.alive === false) return;
    if (target.isRemote) { if (opts.onNetHit) opts.onNetHit(target); }
    else target.netT = Math.max(target.netT || 0, target.type === 'carrier' || target.type === 'generator' ? 1.5 : NET_TRAP);
    if (ctx.fx && ctx.fx.sparks) ctx.fx.sparks(target.position, _w.set(0, 1, 0), GREEN, 16);
    play('lock', { pitch: 0.7 });
  }
  function updateNets(dt) {
    const E = ctx.enemies, list = E && E.list ? E.list : [];
    for (const n of nets) {
      if (!n.alive) continue;
      n.life -= dt;
      const t = n.target && n.target.alive !== false && n.target.position ? n.target : null;
      if (t) {                                                   // home in
        _v.subVectors(t.position, n.pos).normalize();
        const ang = Math.acos(clamp(_v.dot(n.dir), -1, 1));
        if (ang > 1e-4) { const k = Math.min(1, NET_TURN * dt / ang); n.dir.lerp(_v, k).normalize(); }
      }
      n.pos.addScaledVector(n.dir, n.speed * dt);
      let hit = null;
      if (t && n.pos.distanceTo(t.position) < (t.radius || 3) + 3.5) hit = t;
      else if (!n.visual) {
        for (let i = 0; i < list.length; i++) {
          const e = list[i]; if (e.alive === false) continue;
          if (n.pos.distanceToSquared(e.position) < ((e.radius || 3) + 3) ** 2) { hit = e; break; }
        }
      }
      if (hit || n.life <= 0) {
        n.alive = false; n.mesh.visible = false;
        if (hit && !n.visual) trap(hit);
        continue;
      }
      n.spin += dt * 7;
      const grow = 0.9 + 1.6 * clamp(1 - n.life / NET_LIFE, 0, 1) * 1.5;
      n.mesh.position.copy(n.pos);
      n.mesh.quaternion.setFromUnitVectors(Z, n.dir);
      n.mesh.rotateZ(n.spin);
      n.mesh.scale.setScalar(Math.min(3.2, grow));
    }
  }

  // ================= EMP =================
  function emp(pos, local) {
    const fx = ctx.fx;
    if (fx) {
      if (fx.shockwave) { fx.shockwave(pos, 6, PURPLE); fx.shockwave(pos, 3.2, PURPLE); }
      if (fx.explosion) fx.explosion(pos, 1.4, PURPLE);
      if (fx.shake && ctx.player && ctx.player.position.distanceTo(pos) < 600) fx.shake(0.6);
    }
    play('explosionL', { pitch: 0.6 });
    if (!local || arena) return;
    const E = ctx.enemies, list = E && E.list ? E.list.slice() : [];
    for (const e of list) {
      if (!e.alive) continue;
      const d = e.position.distanceTo(pos);
      if (d > EMP_R) continue;
      e.netT = Math.max(e.netT || 0, EMP_STUN);
      if (E.damage) E.damage(e, EMP_DMG * (1 - 0.5 * d / EMP_R) * (ctx.player.pw.damage > 0 ? 2 : 1), pos, 'player');
    }
  }

  // ================= cages + bubbles =================
  function updateStatusFx() {
    const t = ctx.time.now, pl = ctx.player;
    let nc = 0, nb = 0;
    const cage = (pos, r) => {
      if (nc >= CAGES) return;
      const m = cages[nc++]; m.visible = true; m.position.copy(pos);
      m.rotation.set(t * 0.7, t * 1.1, 0); m.scale.setScalar(r * 1.55);
    };
    const bubble = (pos, r) => {
      if (nb >= BUBBLES) return;
      const m = bubbles[nb++]; m.visible = true; m.position.copy(pos);
      m.scale.setScalar(r * (1.75 + 0.06 * Math.sin(t * 6)));
    };
    if (pl && pl.alive !== false && pl.pw) {
      if (pl.pw.aegis > 0 && (pl.pw.aegis > 1.5 || Math.sin(t * 20) > 0)) bubble(pl.position, pl.radius || 2.6);
      if (pl.pw.netted > 0) cage(pl.position, pl.radius || 2.6);
    }
    const list = ctx.enemies && ctx.enemies.list ? ctx.enemies.list : [];
    for (let i = 0; i < list.length; i++) {
      const e = list[i]; if (e.alive === false) continue;
      if (e.netT > 0 || (e.flags & 8)) cage(e.position, e.radius || 3);
      if (e.flags & 4) bubble(e.position, e.radius || 2.8);
    }
    for (let i = nc; i < CAGES; i++) cages[i].visible = false;
    for (let i = nb; i < BUBBLES; i++) bubbles[i].visible = false;
  }

  // ================= spawner (single player) =================
  let spawnT = 0.5, lastWorld = null;
  const pts = [];
  function spawner(dt) {
    const w = ctx.world, pk = ctx.pickups;
    if (arena || !w || !pk || !w.spawnPoints || !ctx.player || ctx.player.alive === false) return;
    if (w !== lastWorld) { lastWorld = w; spawnT = 0.6; }
    spawnT -= dt;
    if (spawnT > 0) return;
    let n = 0;
    for (let i = 0; i < pk.list.length; i++) if (pk.list[i].kind === 'power') n++;
    const surface = w.kind === 'surface', cap = surface ? 5 : 7;
    if (n >= cap) { spawnT = 2; return; }
    const kind = surface || rand() < 0.5 ? 'crate' : 'air';
    w.spawnPoints(kind, 1, pts);
    if (pts.length) {
      const id = pickPowerup(rand, w.envId, surface ? 'surface' : 'space');
      pk.spawn('power', pts[0], { power: id, life: 90 });
    }
    spawnT = n < 3 ? 0.5 : 5 + rand() * 4;
  }

  // ================= update =================
  function update(dt) {
    if (!laserFed && beams[0].life <= 0) beams[0].mesh.visible = false;
    laserFed = false;
    for (const b of beams) {
      if (b.life > 0) { b.life -= dt; if (b.life <= 0) b.mesh.visible = false; }
    }
    updateNets(dt);
    updateStatusFx();
    spawner(dt);
  }

  // ================= HUD =================
  const pwOut = [], pwPool = [], itemOut = [], itemPool = [];
  const scr = { x: 0, y: 0, behind: false };
  function hud(S, project, W, H) {
    pwOut.length = 0; itemOut.length = 0;
    const pl = ctx.player;
    if (pl && pl.pw && pl.alive !== false) {
      for (const P of POWERUPS) {
        const v = P.id === 'net' ? pl.pw.nets : pl.pw[P.id];
        if (!(v > 0) || P.id === 'emp') continue;
        let o = pwPool[pwOut.length]; if (!o) { o = { name: '', color: '', frac: 0, text: '' }; pwPool.push(o); }
        o.name = P.short; o.color = P.color;
        if (P.id === 'net') { o.text = '×' + v; o.frac = clamp(pl.pw.net / P.dur, 0, 1); }
        else { o.text = v >= 60 ? Math.floor(v / 60) + ':' + String(Math.floor(v % 60)).padStart(2, '0') : Math.ceil(v) + 's'; o.frac = clamp(v / P.dur, 0, 1); }
        pwOut.push(o);
      }
      if (pl.pw.netted > 0) {
        let o = pwPool[pwOut.length]; if (!o) { o = { name: '', color: '', frac: 0, text: '' }; pwPool.push(o); }
        o.name = 'NETTED'; o.color = '#ff6a6a'; o.text = Math.ceil(pl.pw.netted) + 's'; o.frac = clamp(pl.pw.netted / NET_TRAP, 0, 1);
        pwOut.push(o);
      }
      const pk = ctx.pickups ? ctx.pickups.list : [];
      for (let i = 0; i < pk.length && itemOut.length < 10; i++) {
        const p = pk[i]; if (p.kind !== 'power' || p.claimT > 0) continue;
        const d = p.position.distanceTo(pl.position);
        if (d > 1600) continue;
        project(p.position, scr);
        if (scr.behind || scr.x < 0 || scr.x > W || scr.y < 0 || scr.y > H) continue;
        const P = POWERUP_BY_ID[p.power]; if (!P) continue;
        let o = itemPool[itemOut.length]; if (!o) { o = { x: 0, y: 0, color: '', label: '', dist: 0 }; itemPool.push(o); }
        o.x = scr.x; o.y = scr.y; o.color = P.color; o.label = P.short; o.dist = d;
        itemOut.push(o);
      }
    }
    S.powers = pwOut; S.items = itemOut;
    let wn = pl ? pl.weaponName || '' : '';
    if (pl && pl.pw) {
      if (pl.pw.laser > 0) wn = 'LASER BEAM';
      if (pl.pw.nets > 0) wn += ' · NETS ×' + pl.pw.nets;
      else if (pl.pw.storm > 0) wn += ' · MISSILE STORM';
    }
    S.weaponName = wn;
  }

  function clear() {
    for (const b of beams) { b.life = 0; b.mesh.visible = false; }
    for (const n of nets) { n.alive = false; n.mesh.visible = false; }
    for (const m of cages) m.visible = false;
    for (const m of bubbles) m.visible = false;
    lastWorld = null;
  }

  return { activate, laser, remoteBeam, launchNet, emp, update, hud, clear };
}
