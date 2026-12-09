# Orbit Dash — Architecture

## 1. The app

An Android APK made of a thin Java WebView shell plus web game pages written with three.js r187 (WebGPU renderer, automatic WebGL2 fallback).

| Page | Source entry | Mode | Orientation |
|---|---|---|---|
| `index.html` | `web/pages/index.html` (static) | Launcher menu | portrait |
| `orbit.html` | `web/src/main.js` | Classic | portrait |
| `voyage.html` | `web/src/voyage/main.js` | Voyage runner | landscape |
| `frontier.html` | `web/src/frontier/main.js` | Frontier combat & exploration | landscape |

```mermaid
flowchart LR
  subgraph APK
    A[MainActivity<br/>WebView] -- "https://appassets.androidplatform.net/*" --> B[assets/]
    A -- "window.OrbitApp.setOrientation" --> P[pages]
  end
  B --> L[index.html launcher] --> C[orbit.html] & V[voyage.html] & F[frontier.html]
  C & V & F --> T[js/chunks: three.js shared chunk]
```

**Build pipeline:** `web/build.mjs` (esbuild, ESM with code splitting, so three.js is one shared chunk) → `assets/` → `build.ps1` (aapt2 → javac → d8 → zip assets with forward slashes → zipalign → apksigner) → `OrbitDash.apk`. Assets are zipped by `build.ps1`, not `aapt2 -A`, because aapt2 on Windows writes nested asset paths with backslashes, which Android can't find.

**Android shell (`src/com/orbitdash/game/MainActivity.java`):**
- Serves the assets at `https://appassets.androidplatform.net/` via `shouldInterceptRequest`. This gives the pages a secure context, which WebGPU requires.
- Exposes the JS bridge `window.OrbitApp.setOrientation('landscape'|'portrait')`.
- Runs immersive fullscreen with notch padding; the back button goes back in history.
- Dev hooks: `adb shell am start -n com.orbitdash.game/.MainActivity -e page frontier.html` opens a page directly, and WebView remote debugging is on.

**Shared web modules:** `web/src/shared.js` (storage, value noise and fbm, synthesized audio, Android bridge, `goHome`), `web/src/perfstats.js` (FPS / GPU load via WebGPU timestamp queries / JS and GPU memory / CPU frame time / draws / triangles).

---

## 2. Frontier — game design

A **run** is a series of **sectors** connected by **hyperspace jumps**. Each sector has three phases:

1. **SPACE.** Free flight around a star-system sector: asteroid fields, a station or wreck, an enterable planet. Enemy fighters, drones and gunships chase you and shoot. Objective: clear the enemy waves.
2. **PLANET.** Fly into the planet's atmosphere (re-entry effect) to reach its surface, which has its own environment: desert, ice, lava, jungle, ocean or crystal. Each has its own terrain, sky, fog, gravity and hazards. On the surface the ship flies as a hover-jet: gravity pulls it down, a hover field keeps it above the ground, and it can boost-jump. Surfaces have **jump pads**, **battlefield objects** (bunkers, barricades, tank wrecks, crashed hulls, comm towers, explosive fuel tanks), **upgrade crates** and data cores lying around. Objective: destroy the shield generators, which are guarded by turrets, hover tanks and fighters.
3. **RETURN & JUMP.** Climb above the exit altitude to return to orbit. A jump gate opens; fly through it to make the hyperspace jump, choose 1 of 3 upgrades, and arrive in the next sector, which has a new star, a new planet environment and is harder. Every third sector has a boss carrier.

**Combat:**
- **Primary blaster:** hold FIRE, with optional auto-fire when an enemy is in the aim cone. Mild aim assist.
- **Homing missiles:** keep a target in the cone to lock on, then tap MISSILE.
- **Defences:** shields regenerate; the hull doesn't (use repair pickups).
- **Rewards:** score and credits from kills, objectives and pickups. The best score is saved.

**Camera:** chase cam by default, or cockpit view (the CAM button).

**Controls (landscape phone):**
- Left half: a floating virtual stick steers (pitch and yaw). The ship banks automatically.
- Right half: FIRE (hold), MISSILE, BOOST (hold), and BRAKE (in space) or JUMP (on planets).
- Top right: CAM, PAUSE, MUTE.
- Settings: tilt steering, invert Y, auto-fire.
- Keyboard: WASD or arrows steer, Space fire, E missile, Shift boost, X brake, Q jump, C camera, P or Esc pause.

---

## 3. Frontier — code layout and ownership

```
web/src/frontier/
  main.js              bootstrap, renderer, fixed-step loop, state machine, transitions, event wiring   [integrator]
  camera.js            chase / cockpit camera rig                                                       [integrator]
  core/util.js         seeded RNG, event bus, math helpers                                              [integrator — done]
  core/pool.js         InstancedPool (pooled InstancedMesh instances)                                   [integrator — done]
  world/space.js       space sector: sky, star light, enterable planet, asteroid fields, station, jump gate   [World]
  world/surface.js     planet surface: terrain, sky dome, fog, water/lava, props, jump pads, hazards          [World]
  world/environments.js  environment presets (desert, ice, lava, jungle, ocean, crystal)                [World]
  world/props.js       battlefield/prop/asteroid/station/gate geometry builders                         [World]
  entities/player.js   player ship model + flight model (space & hover), damage, lock-on, upgrades      [Combat]
  entities/weapons.js  bolts & missiles for everyone: pooling, homing, collisions, damage routing       [Combat]
  entities/pickups.js  repair / shield / missiles / energy / credits / cores / upgrade crates            [Combat]
  game/upgrades.js     upgrade catalogue + offer picking                                                [Combat]
  entities/enemies.js  enemy types, models, AI, firing, deaths                                          [Enemies]
  game/director.js     sector plans, objectives, waves, difficulty, jump-gate unlock                    [Enemies]
  ui/hud.js            combat HUD + menus + upgrade cards (2D canvas)                                   [UI]
  ui/input.js          touch stick, hold buttons, tilt, keyboard, gamepad                               [UI]
  fx/fx.js             explosions, sparks, muzzle, smoke, debris, shockwaves, shield hits, re-entry, hyperspace, shake   [FX]
  fx/sfx.js            synthesized sound effects + engine + ambience                                    [FX]
```

Never edit a file owned by someone else. Code against the contracts below. If you need something a contract doesn't give you, write the smallest local workaround and put it in your report.

---

## 4. Conventions

- **three.js:** use `import * as THREE from 'three/webgpu'`, TSL from `'three/tsl'`, addons from `'three/addons/...'` (e.g. `three/addons/utils/BufferGeometryUtils.js`). Classic materials (`MeshStandardMaterial`, `MeshBasicMaterial`, `vertexColors`, `flatShading`) are fine. Custom shading must use **TSL node materials**, never GLSL `ShaderMaterial`. Fog: `scene.fog` / `THREE.Fog` works.
- **Units ≈ metres, Y up.** Every ship and vehicle model faces **−Z**, with +Y up and +X right.
- **Space sector:** origin at the sector centre; playable radius 2500 (soft boundary: warning, then the ship is steered back). The planet has radius ~700 at ~1800 from the origin; atmosphere entry happens when the distance to the planet centre is below `radius * 1.06`.
- **Surface:** terrain centred at the origin, 2000 × 2000, heights about −40 … 180. The hazard/sea plane is at y = 0 when the environment has one. Playable radius 900. Exit altitude 420.
- **Speeds:** player cruise 70 u/s, boost 150, brake 25. Player bolts 450 u/s; enemy bolts 260–320.
- **Sizes (collision radius in brackets):** player length 6 (2.6), drone 2.5 (1.6), fighter 5 (2.8), gunship 14 (7), tank 7 (3.5), turret 5 (3.5), generator 8 (5), carrier 60 (30).
- **Colours:**
  - Player and friendly: cyan `#5fe3ff`.
  - Enemies: red and orange (`#ff4a5a`, `#ff9a3c`) with HDR emissive markers so they read at a distance.
  - Objectives: magenta `#ff4fd8`.
  - Pickups: repair green, shield blue, missiles orange, energy cyan, credits yellow, upgrades gold.
- **HDR:** colour values above 1 bloom (threshold ~0.6). Don't make large surfaces brighter than 1.
- **Time:** modules get `dt` in seconds from a fixed 60 Hz step (dt = 1/60).

## 5. Performance rules (target: Redmi Note 9 Pro Max — Snapdragon 720G / Adreno 618 — 60 FPS)

Measured in Voyage, the GPU sits at about 50% load at 1.75x resolution, but the **CPU takes 13 ms per frame, so the CPU is the bottleneck**. On the phone the whole JS frame must stay ≤ 9 ms.

- **No allocations in per-frame code:**
  - No `new Vector3`, array or object literals, closures, `.filter`, `.map` or `forEach` with a fresh lambda in update loops.
  - Reuse module-level scratch objects.
  - Remove from arrays with swap-and-pop.
- **Many similar meshes → `InstancedPool`** (core/pool.js). Draw-call budgets: world ≤ 30, enemies ≤ 12, weapons ≤ 4, pickups ≤ 8, fx ≤ 6, player ≤ 12.
- **Geometry budgets:** total triangles ≤ 300k; terrain ≤ 80k.
- **Shaders and textures:** no per-pixel noise in shaders. Bake textures on the CPU (incrementally if a bake takes more than 5 ms), or use vertex colours.
- **Collision:**
  - Use spheres.
  - Use a spatial hash once there are more than about 50 static obstacles.
  - Test fast projectiles as segments, from previous to current position.
- **Distant work:** throttle AI for enemies far from the player (update every 2nd–4th step), and skip effects that can't be seen.
- **HUD canvas:** dpr ≤ 1.5 on phones, static elements pre-rendered, no `shadowBlur`, ≤ 2 ms per frame.

---

## 6. Runtime context `ctx`

`main.js` creates one `ctx` and passes it to every factory, `update` and query:

```js
ctx = {
  THREE, renderer, scene, camera,          // modules add their own groups/meshes to ctx.scene
  isPhone,                                  // true on touch phones
  settings: { invertY, tilt, autoFire, cameraMode: 'chase' | 'cockpit' },
  time: { now, dt },                        // seconds; updated every simulation step
  rng,                                      // () => [0,1)   seeded per run (core/util.js mulberry32)
  events,                                   // core/util.js createEvents(): on(type, fn) -> unsubscribe, off(type, fn), emit(type, payload)
  audio,                                    // fx/sfx.js   createSfx(ctx)
  fx,                                       // fx/fx.js    createFX(ctx)
  world,                                    // the active World (§7), swapped by main on transitions
  phase,                                    // 'space' | 'surface' | 'transition'
  player, weapons, enemies, pickups,        // §8
  director,                                 // §9
  difficulty,                               // number ≥ 0, set by the director
  stats: { score, credits, kills }          // owned by main (updated from events)
}
```

Modules created in this order (later ones may use earlier ones lazily, inside `update`, never at construction):
`audio → fx → weapons → enemies → pickups → player → director → world (per phase)`.

**Simulation step order** (main.js, fixed 1/60 s, max 4 steps per rendered frame):
`input.read → player.update → enemies.update → weapons.update → pickups.update → world.update → director.update → fx.update`, then once per rendered frame: camera rig → HUD state → render.

### Events (payload shapes)

| Event | Emitted by | Payload |
|---|---|---|
| `playerHit` | player | `{ amount, dir: Vector3 (world, from player toward attacker), shieldOnly }` |
| `playerDied` | player | `{ position }` |
| `enemyKilled` | enemies | `{ enemy, type, position, score, credits, isObjective }` |
| `pickupCollected` | pickups | `{ kind, position, label, color }` |
| `obstacleDestroyed` | world | `{ position, size, kind }` |
| `jumpPad` | world (surface) | `{ position, strength, dir: Vector3 }` — the player applies the impulse |
| `enterAtmosphere` | world (space) | `{ planet }` |
| `exitAtmosphere` | world (surface) | `{}` |
| `jumpGate` | world (space) | `{}` |
| `objectiveComplete` | director | `{ phase, text }` |
| `notice` | anyone | `{ text, color }` — short HUD toast |

---

## 7. World API — `world/space.js`, `world/surface.js`

```js
createSpaceWorld(ctx, plan)   -> World     // plan from director.planSector()
createSurfaceWorld(ctx, plan) -> World     // plan.envId picks a preset from environments.js

World = {
  kind: 'space' | 'surface',
  group: THREE.Group,            // EVERYTHING the world draws, incl. its own lights and sky; main adds/removes it
  sunDir: THREE.Vector3,         // world-space unit vector toward the sun
  envId, name,
  bounds: { center: THREE.Vector3, radius },
  spawn: { position: THREE.Vector3, forward: THREE.Vector3 },
  update(dt, ctx),               // animation, entry/exit/jump-pad/jump-gate detection (reads ctx.player)
  gravityAt(pos, out) -> out,    // surface: (0, -g, 0); space: (0,0,0)
  heightAt(x, z) -> number,      // surface: terrain height (bilinear); space: -Infinity
  groundNormalAt(x, z, out) -> out,
  hazardLevel: number | null,    // surface: y of water/lava/toxic plane (or null)
  hazardAt(pos) -> null | { type, damagePerSec },
  collideSphere(pos, radius, outNormal) -> depth,     // > 0 when overlapping terrain/asteroid/prop; outNormal = push-out direction
  raycast(origin, dir, maxDist, out) -> boolean,      // segment test vs terrain/asteroids/props; fills out { dist, point: Vector3, normal: Vector3, ref }
  obstaclesNear(pos, radius, outArray) -> count,      // fills outArray[i] = { position, radius } (reused objects) for AI avoidance
  hitObstacle(ref, damage, point),                    // destructible asteroids / fuel tanks / barricades; emits 'obstacleDestroyed'
  spawnPoints(kind, count, out) -> out,               // kind: 'air' | 'ground' | 'turret' | 'generator' | 'crate' | 'core'; fills out[] with Vector3s spread over the level, away from the spawn
  // space only
  planet: { position: Vector3, radius, name, envId },
  activateJumpGate() -> Vector3,  // shows the gate (placed away from the planet); emits 'jumpGate' when the player passes through
  // surface only
  exitAltitude: number,           // world emits 'exitAtmosphere' once ctx.player.position.y > exitAltitude
  dispose()
}
```

**Environment presets** (`environments.js` exports `ENVIRONMENTS` keyed by id, plus `ENV_IDS`). Each preset has: `name`, `skyTop`, `skyHorizon`, `fogColor`, `fogNear`, `fogFar`, `sunColor`, `sunElevation`, `gravity`, `terrain { scale, height, roughness, ridges, plateaus }`, `palette` (height/slope colour ramps), `hazard { type, damagePerSec } | null`, `props` (weights of battlefield and nature props), `planetLook` (how the planet looks from space). The planet seen from space should match the surface you land on; reuse the painters in `web/src/voyage/bodies.js` where you can.

| id | Look | Gravity | Hazard / feature |
|---|---|---|---|
| desert | red dunes, mesas, dusty orange sky | 9 | dust storms reduce visibility |
| ice | white/cyan glaciers, frozen lakes | 8 | slippery (lower hover friction), blizzard |
| lava | black basalt, glowing lava rivers, red fog | 11 | lava plane damages |
| jungle | green hills, giant alien trees | 10 | toxic swamp plane damages |
| ocean | islands, wide sea | 9 | water plane (no damage, slows) |
| crystal | purple crystal spires, low gravity | 5 | huge jumps |

---

## 8. Entities

### Player — `entities/player.js`

```js
createPlayer(ctx) -> Player
Player = {
  object: THREE.Group,           // ship model (−Z forward), added to ctx.scene by the module; object.userData.engines = glow meshes
  position, velocity: Vector3, quaternion: Quaternion,
  forward(out), up(out), right(out),
  radius: 2.6, alive,
  hull, maxHull, shield, maxShield, energy /*0..1 boost*/, missiles, maxMissiles,
  speed, mode: 'space' | 'hover', altitude /*hover: above ground*/,
  weaponName, lockTarget /*Enemy|null*/, lockProgress /*0..1*/,
  stats: { cruise, boostSpeed, turnRate, fireRate, damage, boltSpeed, spread, twin, plasma, shieldRegen, magnetRadius, missileDamage, ... },
  upgrades: { [id]: level },
  update(dt, input, ctx),        // flight model + firing (ctx.weapons) + lock-on (ctx.enemies.nearestInCone) + collisions (ctx.world.collideSphere) + hazards
  setMode(mode), placeAt(position, forward),
  damage(amount, fromPoint, source),   // shield first, then hull; emits 'playerHit'; at 0 → alive=false, emits 'playerDied'
  applyPickup(kind), applyUpgrade(id),
  setVisible(bool), reset()
}
```

- **Space flight:** throttle sits at cruise. BOOST (uses energy) and BRAKE change the target speed. Steering sets pitch and yaw rates, with automatic visual banking. Velocity eases toward forward × speed, with a little drift for feel.
- **Hover flight:** stick X yaws, stick Y pitches. Gravity comes from `world.gravityAt`, and a hover spring holds the ship about 3–5 units above `world.heightAt`, so it can skim the terrain. JUMP gives a vertical impulse on a cooldown; the `jumpPad` event gives a big launch. The ship can fly up freely; climbing above `exitAltitude` returns it to orbit.
- **Collisions:** push out of the obstacle. Impacts above about 25 u/s cause damage and a bounce.

### Input (from `ui/input.js`)

`{ steerX, steerY /* −1..1, +Y = nose up, invert already applied */, fire /*held*/, missile /*pressed this step*/, boost /*held*/, brake /*held*/, jump /*pressed this step*/, cam /*pressed*/, pause /*pressed*/ }`

### Weapons — `entities/weapons.js`

```js
createWeapons(ctx) -> Weapons
Weapons = {
  fireBolt(owner, origin, dir, spec),   // owner: 'player' | Enemy; spec { speed, damage, life, color: THREE.Color (HDR), size, homing: 0..1, target }
  fireMissile(owner, origin, dir, target, spec),
  update(dt, ctx),   // move; collide as segments vs ctx.world.raycast, vs ctx.player (enemy shots), vs ctx.enemies.list (player shots);
                     // on hit: ctx.player.damage / ctx.enemies.damage / ctx.world.hitObstacle, ctx.fx.sparks, ctx.audio.play
  clear(), count
}
```

### Enemies — `entities/enemies.js`

```js
createEnemies(ctx) -> Enemies
Enemies = {
  list,                                  // active Enemy objects: { type, position, velocity, quaternion, radius, hp, maxHp, alive, isObjective, static, score, credits }
  spawn(type, position, opts) -> Enemy,  // 'drone' | 'fighter' | 'gunship' | 'tank' | 'turret' | 'generator' | 'carrier'
  damage(enemy, amount, point, source),  // hit flash; at 0 → ctx.fx.explosion, emits 'enemyKilled', may call ctx.pickups.drop(position)
  update(dt, ctx),                       // AI + movement + firing (ctx.weapons.fireBolt with lead aim, accuracy from ctx.difficulty) + body contact with the player
  nearestInCone(origin, dir, cosAngle, maxDist) -> Enemy | null,
  clear()
}
```

AI uses steering behaviours: pursue with lead, attack runs, break off when closer than about 60, evade, separate from allies, and avoid obstacles via `world.obstaclesNear` / `world.heightAt`. On planets, air units keep at least 15 above the ground, tanks follow the terrain, and turrets track targets and need line of sight (`world.raycast`). Generators are static objectives with no attack. The carrier is a boss that launches drones and fighters and carries turrets.

### Pickups — `entities/pickups.js`

```js
createPickups(ctx) -> Pickups
Pickups = {
  spawn(kind, position), drop(position),   // drop = weighted random from kills
  update(dt, ctx),                         // bob/spin; magnet toward the player within player.stats.magnetRadius; collect radius 5
  list, clear()
}
// kinds: 'repair' | 'shield' | 'missiles' | 'energy' | 'credits' | 'core' | 'upgrade'
```

Collecting calls `ctx.player.applyPickup(kind)` (an upgrade crate applies a random upgrade), plays a sound, and emits `pickupCollected`.

### Upgrades — `game/upgrades.js`

`export const UPGRADES = [{ id, name, desc, maxLevel, color }]` (for example rapid, spread, plasma, twin, homing, missiles, shield, hull, engine, regen, magnet) and `export function upgradeOffers(rng, owned, n = 3)`. `Player.applyUpgrade(id)` implements their effects.

---

## 9. Director — `game/director.js`

```js
createDirector(ctx) -> Director
Director = {
  startRun(seed),
  planSector(index) -> { index, seed, name, starColor: THREE.Color, envId, planetName, difficulty, boss: bool },
  enterPhase(phase, world),     // 'space' | 'surface': spawns waves / turrets / tanks / generators / crates / cores via ctx.enemies / ctx.pickups at world.spawnPoints
  update(dt, ctx),              // waves; objective tracking via events; when the surface objective is done and the player is back in space → ctx.world.activateJumpGate()
  objective: { text, progress /*0..1*/, done },
  hint: string,                 // next step, e.g. "Descend to KEPLER-3", "Climb above the clouds to return to orbit", "Jump gate open"
  sectorIndex, sectorComplete, upgradeOffers() -> ids
}
```

- **Space phase:** waves until `8 + 3 × sector` kills. On every third sector, a boss carrier comes last.
- **Surface phase:** `3 + ⌊sector / 2⌋` generators, guarded by turrets, tanks and fighters, with crates and cores scattered around.
- **Difficulty:** `ctx.difficulty = sector × 0.6 (+0.2 on surfaces)`. It scales enemy count, accuracy, fire rate, speed and HP.

---

## 10. UI — `ui/hud.js`, `ui/input.js`

```js
createHUD(canvas) -> { resize(W, H, dpr), draw(S), hit(x, y) -> buttonId | null }
createInput(ctx, hud, canvas) -> { read() -> Input, joystick /* {ox,oy,x,y,radius}|null */, calibrateTilt(), reset() }
```

**HUD state `S`,** built by main.js every frame:

```
{ mode: 'menu'|'space'|'surface'|'transition'|'paused'|'over'|'upgrade', t,
  fps, backend, quality, perfLines[],
  hull, maxHull, shield, maxShield, energy, missiles, maxMissiles, weaponName, speed, altitude,
  score, best, credits, kills, sector, sectorName, envName,
  objective: { text, progress }, hint,
  aim: { x, y },                                  // projected aim point (screen px)
  targets: [{ x, y, size, hpFrac, locked, isObjective, onScreen, angle, dist }],
  lock: { progress, x, y } | null,
  radar: { range, blips: [{ x, y, kind }] },      // x, y in −1..1, top = forward
  damageDirs: [{ angle, alpha }],
  notices: [{ text, color, alpha }],
  banner: { text, sub, alpha } | null,
  warnings: [string],
  transition: { alpha, text } | null,
  joystick, settings: { tilt, invertY, autoFire, cameraMode }, muted,
  showControls: { brake, jump },                  // which situational buttons to show
  upgrade: { offers: [{ id, name, desc, color, level }] } | null,
  over: { score, best, newBest, sector, kills } | null }
```

**Button ids:**

| Screen | Buttons |
|---|---|
| menu | `start`, `toggleTilt`, `toggleInvert`, `toggleAutoFire`, `home`, `mute` |
| play | `fire` (hold), `missile`, `boost` (hold), `brake` (hold), `jump`, `cam`, `pause`, `mute` |
| paused | `resume`, `home` |
| over | `retry`, `home` |
| upgrade | `upgrade0`, `upgrade1`, `upgrade2` |

---

## 11. FX & audio — `fx/fx.js`, `fx/sfx.js`

```js
createFX(ctx) -> {
  explosion(pos, scale, color?), sparks(pos, normal, color?, count?), muzzle(pos, dir, color),
  smoke(pos, scale), debris(pos, count, color?), shockwave(pos, scale, color?), shieldHit(pos, normal),
  engineGlow(object, intensity),          // optional engine flare/trail for any ship object
  reentry(intensity01), hyperspace(intensity01),   // full-view effects around the camera
  shake(amount), shakeOffset: Vector3,    // camera reads shakeOffset
  update(dt, ctx), clear()
}
createSfx(ctx) -> {
  init(), muted, toggleMute(), suspend(),
  play(name, opts),   // 'laser' 'enemyLaser' 'missile' 'lock' 'locked' 'explosionS' 'explosionL' 'hit' 'shieldHit'
                      // 'pickup' 'upgrade' 'jumpPad' 'jump' 'warp' 'reentry' 'alarm' 'click'
  engine(on, throttle01, boost), ambience(envId | null)
}
```

---

## 12. Integration (`main.js`)

```mermaid
stateDiagram-v2
  [*] --> menu
  menu --> space: start (director.startRun, planSector 0)
  space --> transition: enterAtmosphere
  transition --> surface: 1.6 s re-entry
  surface --> transition: exitAtmosphere
  transition --> space: back in orbit
  space --> transition: jumpGate (hyperspace 2 s)
  transition --> upgrade: choose 1 of 3
  upgrade --> space: next sector
  space --> over: playerDied
  surface --> over: playerDied
  over --> space: retry
```

- **Entering the atmosphere:** the space world is detached and kept, then the surface world is created. The player switches to hover mode and is placed at `world.spawn`.
- **Campaign mode** (§13) adds the states `panel` (a DOM screen is open, the game is paused) and the transition kind `warp` (travel between campaign locations: the world is rebuilt behind the flash). On death the campaign goes to `over` with a RESPAWN button instead of a game over.
- **Back in orbit:** the space world is reattached, and the player is placed just outside the atmosphere, heading away from the planet.
- **Next sector:** a new space world is created from `planSector(index + 1)`.
- **Persistence:** best score and settings are saved in `localStorage` (`fr_best`, `fr_settings`).

---

## 13. Frontier story campaign

The campaign reuses every Frontier module and adds a data layer, a different director and a few entities. Endless runs and the Arena don't create any of it: each hook checks `ctx.gear` / `ctx.campaign` first.

```
web/src/frontier/
  game/galaxy.js       6 systems × (4 planets + 1 belt): environment + colour variant, danger ★1–6, Hollow presence, monsters, derelicts   [data]
  game/items.js        200 upgrades in 20 categories (tiers Common → Mythic), materials, Workshop recipes, loot rolls, descriptions    [data]
  game/story.js        6 chapters, 24 missions (steps + dialogue + rewards), bosses, world bosses, monster drop tables                 [data]
  game/inventory.js    the save (localStorage fr_campaign_v1): location, mission progress, credits, owned + fitted gear, materials
  game/campaign.js     the campaign director: plans, content per location and phase, missions, loot, salvage, bosses, travel rules
  entities/gear.js     fitted gear at runtime: stats (player.setGear) + abilities (crit, burn, freeze, chain, pierce, splash, lifesteal,
                       dodge, thorns, point defense, ram, auras, clusters, stuns, missile reload, phoenix, companion drones)
  entities/derelicts.js abandoned ships: 4 hull kinds, beacons, salvage ring, solid hulls, HUD markers
  ui/panels.js         DOM overlay: galaxy map, hangar (loadout / workshop / cargo / story log), comms, chapter briefings, loot toasts
  world/environments.js  envVariant(): recoloured copies of the six presets (one look per planet)
docs/STORY.md, GALAXY.md, UPGRADES.md   (the last two are generated: node web/tools/gen-docs.mjs)
```

**Monsters** live in `entities/enemies.js` like every other enemy (so targeting, radar, weapons and power-ups work on them unchanged):
`drake` (attack runs + fire breath), `goldDrake` (Golden Drake / Aurelion boss: breath sweeps, homing solar orbs, calls drakes),
`leviathan` (circles, lunges, homing acid; 14 trailing body segments, only the head can be hit; a sea serpent on ocean worlds),
`swarmer` (packs that bite and dart away), `stalker` (ground predator: acid spit + ballistic pounce), `sentinel` (hovering crystal:
prism bursts, blinks away when hurt). They share one creature material whose vertex `flap` weight animates wings and legs.
All enemy pools trim their instance count to the live instances, so absent types cost no GPU work.

**World plan extras** (`createSpaceWorld(ctx, plan)`): `env` (recoloured environment), `key` (texture cache key), `belt` (an asteroid-belt
sector: a band of eight rock fields, a gas giant far outside the sector, no landing), `tint`, `backdrops` (the other planets of the
system in the sky). Without them the layout is exactly the same as before, RNG call order included; the Arena server's copy relies on that.

**Flow:** menu → `campaign` (continue / new) → `campaign.arrive(id)` + space world → `enterPhase('space')` spawns derelicts, Hollow patrols,
monsters, mission content (story derelicts, outposts, bosses) → missions advance on events (`enemyKilled`, salvage, loot, travel, craft,
equip). Travel: galaxy map → `warp` transition → new location. Systems unlock chapter by chapter; systems 4–6 also need the Hyper Booster
(forged from the Golden Dragon Bone that Aurelion drops on L4332).

**Test hooks** (`window.__fr`): `campaign(isNew)`, `travel(id)`, `warpNow(id)`, `give(id)`, `mat(id, n)`, `equip(id)`, `spawn(type)`,
`derelictAhead(kind)`, `mission(i)`, `sim(seconds, input)` (advance the fixed-step simulation synchronously: handy in a throttled tab),
`freeze()` / `pose()` (pause without an overlay, for screenshots).

### 13.1 Flying, stations and walking (campaign)

- **Throttle flight** (`player.throttleMode`): BOOST/BRAKE become THRUST/SLOW and move `player.throttle` (−0.3 … 1, stops at 0 first); holding THRUST at full lights the afterburner. `player.parked` (docked, landed, pilot on foot) switches the engines off, and enemies ignore a parked ship.
- **Pirates**: the enemy faction is the Red Corsairs (text only: same ship types and ids, `hollow*` names stay internal).
- **Trade** (`game/trade.js`): 9 cargo goods, 6 stations (one per system, at a planet location: the space world builds a dockable station there and exposes `world.station.ports`), station prices, shipyard upgrades (summed into `inventory.gearMods`), outfitter stock. Cargo lives in `inventory.goods` with a capacity.
- **Context action** (`main.js updateAction`; tap `use`, keyboard F, gamepad Back): the USE pill offers DOCK (near a station port), BOARD (big derelicts), LAND (slow and low on a planet), EXIT SHIP (landed), or the on-foot interaction. Docking is a scripted flight (`beginDock`) shown from the cockpit (`ctx.forceCockpit`).
- **On foot** (`entities/astronaut.js`, state `foot`, HUD mode `foot`): first-person walker with look-drag on the right half of the screen (input `lookX/lookY`), jump, suit and oxygen, helmet light, interactables picked by facing + reach.
- **Open Reach** (design and status in [OPEN_REACH.md](OPEN_REACH.md)). Modules:
  - `game/openreach.js` — the director: regional campaigns opening with the original story, job boards + careers, cruise signals, landmarks (placed per phase, folded into `world.collideSphere`), traffic, consequences (arrival lines, traffic, `trade.PRICE_MOD`), orbital clock, pins, journal/cabin data, jump fuel and express routes, the test range.
  - `game/orrunner.js` — plays a task as steps: goto land dock deliver talk board enter walk carry survey collect tow escort kill shoot defend race thread glide choice (a choice inserts its option's steps; `rs.branch` persists it). Each step builds its own props/enemies at its location and phase and reports HUD markers, an instrument, the USE action.
  - `game/ordata.js` — content: people, 6 regions, 30 missions, job templates, bonus jobs, signals, careers, consequences, souvenirs, 8 regional reward items (registered into `items.js` tables at import).
  - `game/orbits.js` — orbital positions from active play time, close approaches, haul pay factor.
  - `game/orbehave.js` — behaviour overlays for enemies spawned with `opts.role`: interceptor (flash, dash), jammer (dish + painted line, blocks lock), tender (cycling projector shield).
  - `game/orsmallfavor.js`, `entities/smallfavor.js` — the Small Favor encounter and Coolant Run (milestone M1).
  - `entities/oractors.js` — merged low-poly props (ships, pods, gates, beacons, thermals, loads) and the 30 landmarks.
  - Engine hooks: `enemies.spawn(opts.calm | opts.role)`, `e.dashT/dashV`; `ctx.shootables` tested by player bolts; `ctx.stats.shots/hits`; player `heatOn/heat/venting/preset/setPreset`; interior layouts `'berth' | 'cabin'` with fixtures; HUD `S.instrument`, `S.heat`, `S.preset`, the PWR pill.
- **Open Reach slice** (`game/openreach.js`, `entities/smallfavor.js`; design in [OPEN_REACH.md](OPEN_REACH.md)): station jobs (JOBS tab), the *Small Favor* encounter in the Ashen Drift (a warp to Hask with the coolant job is rerouted there once: `routeVia`), world flags and relationship points saved in `inventory.state` (`job`, `flags { id: session }`, `people`, `sessions`), and callbacks (`dockAssist`: Juno brings you in when you dock damaged in a later session). Mission parts that bullets can hit go in `ctx.shootables` (`{ position, radius, alive, hit(dmg, point) }`), tested by player bolts in `weapons.js`. Every hook returns early outside the campaign.
- **Derelict interiors** (`world/interior.js`): a procedural deck built at y = 40000 while the space world is detached; lockers and crates give loot through `campaign.searchLoot`; story ships always hold the mission item. Planets: `exitShip()` builds a surface walking env from the surface world (terrain, props, hazards) with the planet's wrecks and supply caches as interactables.
