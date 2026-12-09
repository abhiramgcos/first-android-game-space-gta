# Orbit Dash

A 3D space game for Android and the browser: dogfights, enterable planets, a run through the solar system, and online deathmatch against friends or bots. Built with [three.js](https://threejs.org/) (WebGPU, falling back to WebGL2) inside a small WebView app.

<p align="center">
  <img src="docs/screenshots/redmi-powerups.jpg" width="720" alt="Frontier on a phone: laser, aegis shield, nets and infinity boost active, with distant planets in the sky">
</p>

## Play

| | |
|---|---|
| **Android app** | [**Download the APK**](https://github.com/abhiramgcos/first-android-game-space-gta/releases/latest/download/OrbitDash.apk) from the [latest release](https://github.com/abhiramgcos/first-android-game-space-gta/releases/latest). Android 8.0 or newer. Your browser will ask to allow installing apps from it: that is normal for apps outside the Play Store. |
| **Browser** | <https://game1.abhiramg.in/>: the same game, no install. On a phone it offers the Android app. |

The app is smoother and full screen, and Frontier, Voyage and Classic work offline. Arena needs an internet connection.

## Game modes

| Mode | What it is |
|---|---|
| **Arena** | Online deathmatch, up to 8 pilots per room. **PvP** rooms are players only. **VS BOTS** rooms are filled with AI pilots run by the server, who make way as friends join. Quick match, or create a room and share its 4-letter code. First to 10 kills or 5 minutes wins. |
| **Frontier** | Space combat and exploration in two flavours. **Story campaign** (*The Golden Wyrm*): 6 star systems with 24 planets and 6 asteroid belts, warp travel from a galaxy map, abandoned ships to salvage, monsters (dragons, void leviathans, swarms, stalkers, crystal sentinels), 200 upgrades in 20 categories fitted in a hangar, and a Workshop that forges mythic gear such as the Hyper Booster from the Golden Dragon Bone of planet L4332. **Endless run**: the classic sector-by-sector fight with upgrade cards. |
| **Voyage** | First-person run through the solar system: asteroid belts, planetary rings, comets, gravity wells. |
| **Classic** | The original: one tap to switch orbits around a star, dodge rocks, grab gems. |

**Controls (touch):** steer with your left thumb (or tilt), hold **FIRE**, lock on and tap **MISSILE**, **BOOST** and **BRAKE** on the right. Auto-fire and tilt steering are in the Frontier menu. With a keyboard: WASD or arrows steer, Space fires, E missile, Shift boost, X brake, Q jump, C camera, P pause (campaign: G galaxy map, H hangar).

### The story campaign

The campaign has 24 missions in 6 chapters. It follows a salvage pilot, an AI found in a dead beacon, the Red Corsair pirates, and the dragons of L4332, whose golden bones can punch a ship through the Veil. You fly with a throttle from the cockpit, dock at trading stations to sell cargo and upgrade the ship, board derelicts and walk their decks in your suit, and land on planets to explore them on foot. Progress, gear and credits are saved on the device. If your ship is destroyed you respawn in orbit and keep your gear.

- [docs/STORY.md](docs/STORY.md): the story, cast and chapters
- [docs/GALAXY.md](docs/GALAXY.md): all 24 planets and 6 asteroid belts
- [docs/UPGRADES.md](docs/UPGRADES.md): all 200 upgrades, materials, monster drops and Workshop recipes

Tap **DOCK**, **BOARD**, **LAND** and **EXIT SHIP** when they appear. On foot: left thumb walks, drag the right side to look, **USE** searches. Fit loot in the **HANGAR** (one item per category). Forge mythic gear in the **WORKSHOP**, and travel from the **MAP**.

### Power-ups

Power-ups float around space and planet surfaces in Frontier and Arena. Each planet type favours its own tech, more strongly on the surface:

| Power-up | Effect | Common on |
|---|---|---|
| Laser beam | Hold FIRE for a continuous beam (14 s) | crystal, ice |
| Aegis shield | Invulnerable bubble (8 s) | ocean, ice |
| Net launcher | MISSILE fires 3 nets that trap ships for 4.5 s | jungle, ice |
| Infinity boost | Unlimited, faster boost for 5 minutes | desert, ocean |
| Overdrive | Double fire rate (15 s) | lava, desert |
| Double damage | Every weapon hits twice as hard (15 s) | lava |
| EMP nova | Shockwave that damages and stuns everything nearby | crystal |
| Missile storm | Unlimited rapid missiles (12 s) | desert, lava |
| Nano repair | Hull repairs itself (12 s) | jungle, ocean |

In Arena the server places the power-ups, decides who got each one, and applies the shield, nets, EMP and repair itself.

<p align="center">
  <img src="docs/screenshots/redmi-frontier-surface.png" width="400" alt="Frontier: flying low over a planet surface">
  <img src="docs/screenshots/redmi-voyage.png" width="400" alt="Voyage: first-person flight through the solar system">
</p>

Both 3D modes show a live performance panel: FPS, GPU load, memory and CPU time. Resolution adapts automatically to keep 60 FPS on phones.

## Multiplayer server

The Arena server is plain Node.js with no dependencies ([`server/lib/game.js`](server/lib/game.js)): rooms, health and kills checked by the server, hit validation, bots and power-ups. It runs in either of two places:

- **Cloudflare Workers** (no hardware, free plan works): see [worker/README.md](worker/README.md). Import the repo in the Cloudflare dashboard with root directory `worker`; every push redeploys. It also serves the browser version.
- **Raspberry Pi 5** or any Linux box: see [server/README.md](server/README.md). Run `sudo ./server/scripts/install.sh` from a clone, or `sudo apt install ./server/dist/orbit-dash-server_1.1.0_all.deb`, then expose it with a Cloudflare Tunnel.

**Running your own server:** the app and the web build connect to `wss://game1.abhiramg.in/ws` by default. Point a fork at your own server by changing `DEFAULT_SERVER` in [`web/src/frontier/arena.js`](web/src/frontier/arena.js) and `GAME_HOST` in [`MainActivity.java`](src/com/orbitdash/game/MainActivity.java), plus the route in [`worker/wrangler.jsonc`](worker/wrangler.jsonc). Players can also type any server address in the Arena lobby under **Server**.

## Build from source

Requirements: Node.js 18+, a JDK (17+) and the Android SDK (`platforms;android-35`, `build-tools;35.0.0`).

```powershell
cd web; npm install; cd ..
.\build.ps1          # bundles the web code, then builds and signs OrbitDash.apk
adb install -r OrbitDash.apk
```

`build.ps1` uses the SDK tools directly (aapt2, javac, d8, zipalign, apksigner), with no Gradle. On first run it creates a debug keystore, which is not part of the repo.

To play the web build locally: `node web/build.mjs`, then serve `assets/` (for example `python -m http.server 8765 --directory assets`) and open <http://localhost:8765/>. For Arena, also run `node server/server.js` (it listens on port 6767).

## Project layout

- `src/`, `res/`, `AndroidManifest.xml`: the Android shell (a WebView that serves the game over a secure in-app origin, plus an orientation bridge)
- `web/src/`: game code (`main.js` Classic, `voyage/`, `frontier/` for Frontier and Arena, shared helpers). Campaign data lives in `frontier/game/` (`galaxy.js`, `items.js`, `story.js`); `node web/tools/gen-docs.mjs` regenerates the GALAXY and UPGRADES docs from it
- `web/pages/`: HTML templates, the launcher menu and the "get the app" prompt
- `assets/`: generated web bundle that goes into the APK and the Worker
- `server/`: Arena server for a Pi or Linux box, with install scripts and a .deb
- `worker/`: the same server as a Cloudflare Worker + Durable Object
- `docs/`: architecture notes and screenshots

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design.

## License

Copyright (C) 2026 abhiramgcos

Orbit Dash is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY. See [LICENSE](LICENSE) for the full text.

## Credits

- [three.js](https://github.com/mrdoob/three.js) (MIT license), bundled into `assets/js` with its license notice.
- Sound effects are synthesized in code with the Web Audio API; there are no external audio or texture files.
