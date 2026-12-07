# Orbit Dash — first Android space game

An Android game built with three.js (WebGPU, falling back to WebGL2) inside a lightweight WebView app.

| Mode | What it is |
|---|---|
| **Classic** | One-tap orbit switching around a star: dodge rocks, grab gems (3D, portrait). |
| **Voyage** | First-person run through the solar system: asteroid belts, planetary rings, comets, gravity wells (landscape). |
| **Frontier** | Free-flight space combat with enemy ships, enterable planets with their own environments, jump pads, battlefield objects, upgrades and hyperspace jumps between sectors. |
| **Arena** | Online multiplayer deathmatch (up to 8 pilots per room) against other players, through the server in [`server/`](server/README.md) (Raspberry Pi 5 + Cloudflare Tunnel at `wss://game1.abhiramg.in/ws`). |

**Multiplayer server.** Both options run the same game code (`server/lib/game.js`), and the app works with either:
- **Cloudflare Workers** (no hardware): see [worker/README.md](worker/README.md). Import this repo in the Cloudflare dashboard with root directory `worker`. It also serves the browser version at `https://game1.abhiramg.in/`.
- **Raspberry Pi 5**: see [server/README.md](server/README.md). Run `sudo ./server/scripts/install.sh` from a clone, or `sudo apt install ./server/dist/orbit-dash-server_1.0.0_all.deb`.

Both 3D modes show a live performance panel: FPS, GPU load, memory and CPU time.

## Build

Requirements: Node.js, a JDK (17+) and the Android SDK (`platforms;android-35`, `build-tools;35.0.0`).

```powershell
cd web; npm install; cd ..
.\build.ps1          # bundles the web code, then builds and signs OrbitDash.apk
adb install -r OrbitDash.apk
```

`build.ps1` uses the SDK tools directly (aapt2, javac, d8, zipalign, apksigner); no Gradle needed. It creates a debug keystore on first run.

## Layout

- `src/`, `res/`, `AndroidManifest.xml`: the Android shell (a WebView that serves the game over a secure in-app origin, plus an orientation bridge)
- `web/src/`: game code (`main.js` Classic, `voyage/`, `frontier/`, shared helpers)
- `web/pages/`: HTML templates and the launcher menu
- `assets/`: generated web bundle that goes into the APK
- `docs/`: architecture notes and screenshots

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the design.
