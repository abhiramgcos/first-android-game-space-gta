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
| **Frontier** | Space combat and exploration in two flavours. **Story campaign** (*The Golden Wyrm*): fly your own ship through 6 star systems, trade at stations, board abandoned ships and walk planets on foot, fight the Red Corsair pirates and hunt the dragons of L4332 (see below). **Endless run**: the classic sector-by-sector fight with upgrade cards. |
| **Voyage** | First-person run through the solar system: asteroid belts, planetary rings, comets, gravity wells. |
| **Classic** | The original: one tap to switch orbits around a star, dodge rocks, grab gems. |

**Controls (touch):** steer with your left thumb (or tilt), hold **FIRE**, lock on and tap **MISSILE**, **BOOST** and **BRAKE** on the right (in the campaign they are **THRUST** and **SLOW**). Auto-fire and tilt steering are in the Frontier menu. With a keyboard: WASD or arrows steer, Space fires, E missile, Shift boost, X brake, Q jump, C camera, P pause. A gamepad works too.

### The story campaign

The campaign has 24 missions in 6 chapters. It follows a salvage pilot, an AI found in a dead beacon, the Red Corsair pirates, and the dragons of L4332, whose golden bones can punch a ship through the Veil. Progress, gear, cargo and credits are saved on the device.

**What's in it**

- **Your own ship:** a throttle instead of an always-on engine. It holds the speed you set, stops, reverses and has an afterburner. You fly from the cockpit by default.
- **24 planets and 6 asteroid belts** in 6 star systems, with warp travel from a galaxy map.
- **Trading stations,** one per system, including a pirate Black Market. Dock (an automatic docking flight from the cockpit), sell the cargo you find (9 goods, different prices at each station), buy and sell gear, repair, and buy permanent ship upgrades: hull, shields, engine, weapons, missiles, cargo bay, reactor.
- **Abandoned ships to explore:** salvage small wrecks by flying close; board big ones and walk their decks in first person, with a suit, oxygen, a helmet light and lockers and crates to search.
- **Planets on foot:** land anywhere on the surface, step out, and walk to supply caches and crashed ships.
- **Red Corsair pirates:** fighters, gunships, carriers, hover tanks and fortified camps, carrying stolen cargo. The final boss is their flagship, the *Iron Crown*.
- **Monsters and special drops:** dragons, void leviathans, swarms, stalkers and crystal sentinels. The drakes of planet L4332 drop the Golden Dragon Bone for the Hyper Booster.
- **200 upgrades in 20 categories,** fitted in a hangar, and a Workshop that forges mythic gear.
- **The Open Reach:** six regional stories (30 more missions) that open as the main story moves on, with decisions that change each system for good; one recognisable landmark at every destination.
- **Work and careers:** job boards at every station (hauls, tows, rescues, surveys, races, escorts), six career ranks, and planets that move on their orbits so some runs pay more at the right moment.
- **Transfer cruise:** fly between planets in 30–90 s, drop out for signals on the route (pods, cargo, flocks, races, checkpoints, carrier tenders) and resume.
- **A ship you live in:** manual docking along lit lanes, a walkable station berth, the Kestrel's own cabin with a shelf of keepsakes, power presets, weapon heat, a cockpit instrument for every job, and a test range for your build.
- **New pirate tricks:** real attacks on the ships you escort, interceptors that flash before they dash, jammers that pin convoys and block your lock, carrier tenders behind cycling shields.
- **18 new pieces of regional gear**, one from each of eighteen regional missions.

**How to play, in short**

1. Fly with **THRUST** and **SLOW**; fight with **FIRE** and **MISSILE**. Follow the mission marker, and open the **MAP** to warp between planets.
2. When a **USE** pill appears, tap it: **DOCK** at a station, **BOARD** a big wreck, **LAND** on a planet, **EXIT SHIP** to walk. Keyboard: F.
3. On foot: left thumb walks, drag the right side to look, **USE** searches and **JUMP** jumps. Watch your oxygen and get back to the ship in time.
4. Sell cargo at stations, upgrade the ship in the **SHIPYARD**, and fit gear in the **HANGAR** (keyboard: G map, H hangar).

**Full guide:** [docs/HOW_TO_PLAY.md](docs/HOW_TO_PLAY.md), with every control, the stations and what they buy, ship upgrades, boarding, oxygen and tips.

- [docs/STORY.md](docs/STORY.md): the story, cast and chapters
- [docs/OPEN_REACH.md](docs/OPEN_REACH.md): the Open Reach expansion (design and what is built)
- [docs/GALAXY.md](docs/GALAXY.md): all 24 planets and 6 asteroid belts
- [docs/UPGRADES.md](docs/UPGRADES.md): all 200 upgrades, materials, monster drops and Workshop recipes

### The Open Reach in pictures

<table>
<tr><td width="50%"><img src="docs/screenshots/or-small-favor.jpg" alt="Small Favor"><br><b>Small Favor</b>: A distress call in the Ashen Drift: Juno's tug is tied to a spinning ore drum. Hold it, shoot the coupling, or tag it for the Guild.</td><td width="50%"><img src="docs/screenshots/or-shortcut.jpg" alt="The shortcut"><br><b>The shortcut</b>: Help in person and the drum becomes a shortcut: fly through when the bulkhead slot comes round.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-cruise.jpg" alt="Transfer cruise"><br><b>Transfer cruise</b>: 30–90 s between planets, longer when they are far apart. Signals on the route: drop out, look, resume.</td><td width="50%"><img src="docs/screenshots/or-map.jpg" alt="Moving planets"><br><b>Moving planets</b>: The map shows each system's orbits right now, your pins (lead and job) and close approaches.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-docking.jpg" alt="Manual docking"><br><b>Manual docking</b>: Lit lanes, closing speed, alignment rings. Or tap DOCK and the station brings you in.</td><td width="50%"><img src="docs/screenshots/or-jobs.jpg" alt="Job boards"><br><b>Job boards</b>: Hauls, tows, rescues, surveys, races and escorts at every station, with career ranks and orbit-timed sprints.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-berth.jpg" alt="Walk the berth"><br><b>Walk the berth</b>: Leave the cockpit at any station: the counter, the job board, the observation window.</td><td width="50%"><img src="docs/screenshots/or-cabin.jpg" alt="The Kestrel's cabin"><br><b>The Kestrel's cabin</b>: A locker, the ship's terminal and a shelf with a keepsake from every regional story.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-escort.jpg" alt="Real escorts"><br><b>Real escorts</b>: Pirates attack the convoy for real. A jammer (magenta line) pins it until you break the link.</td><td width="50%"><img src="docs/screenshots/or-tow.jpg" alt="Towing"><br><b>Towing</b>: Hook a load on a cable and bring it in; the instrument shows tension and which way it will swing.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-survey.jpg" alt="Wildlife surveys"><br><b>Wildlife surveys</b>: Keep inside the observation band and the waveform fills. Works with the sound off.</td><td width="50%"><img src="docs/screenshots/or-glide.jpg" alt="Thermal glides"><br><b>Thermal glides</b>: Engine off inside the thermals, beside a young drake until it trusts you.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-race.jpg" alt="Races"><br><b>Races</b>: Gate courses around the Reach, with par times and an instant restart.</td><td width="50%"><img src="docs/screenshots/or-choice.jpg" alt="Decisions"><br><b>Decisions</b>: Every regional story ends in a choice that changes the system for good.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-journal.jpg" alt="Journal and pins"><br><b>Journal and pins</b>: Thirty regional missions, a pinned lead, a personal goal, the people you know.</td><td width="50%"><img src="docs/screenshots/or-landmark-ironcrown.jpg" alt="Landmarks: the Iron Crown"><br><b>Landmarks: the Iron Crown</b>: Every destination has a silhouette you can recognise from far away.</td></tr>
<tr><td width="50%"><img src="docs/screenshots/or-landmark-rustmoor.jpg" alt="Landmarks: Rustmoor"><br><b>Landmarks: Rustmoor</b>: The war carrier lying on its side, seen on foot.</td><td width="50%"><img src="docs/screenshots/or-heat.jpg" alt="Heat and power"><br><b>Heat and power</b>: The ring around FIRE is weapon heat; PWR switches between balanced, acceleration, cooling and shields.</td></tr>
</table>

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
