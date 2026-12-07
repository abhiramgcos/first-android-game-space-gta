# Orbit Dash multiplayer server (Raspberry Pi 5)

WebSocket deathmatch server for the app's **ARENA** mode.
- Plain Node.js ≥ 18 with **no npm dependencies**.
- Runs as a systemd service on port **6767** by default.
- Players connect through your Cloudflare Tunnel at `wss://game1.abhiramg.in/ws`.

## Install: option A, from a git clone

```bash
git clone https://github.com/abhiramgcos/first-android-game-space-gta.git
cd first-android-game-space-gta/server
sudo ./scripts/install.sh
```

## Install: option B, the .deb package

```bash
sudo apt install ./server/dist/orbit-dash-server_1.1.0_all.deb
```

You can also download the `.deb` from the repo's Releases page.

Both routes do the same thing:
- Install Node.js if it's missing (Raspberry Pi OS Bookworm ships 18.x).
- Copy the server to `/opt/orbit-dash-server`.
- Write `/etc/orbit-dash-server/server.env`.
- Create and start the `orbit-dash-server` service (it starts on boot).
- Check `/health`.

**If port 6767 is taken,** the installer shows which program uses it and asks:

| Key | What happens |
|---|---|
| `k` | Stop that program (or its systemd service) and use 6767 |
| `p` | Use another port; the next free one is suggested |
| `q` | Quit without changing anything |

Without a terminal (`--yes`), it picks the next free port automatically. Options: `--port 7000`, `--host 0.0.0.0`, `--yes`.

## Connect the Cloudflare Tunnel

The server listens on `127.0.0.1` only, so the outside world reaches it only through the tunnel.

- **Dashboard-managed tunnel:** go to Zero Trust → Networks → Tunnels → your tunnel → Public Hostname → Add.
  - Hostname: `game1.abhiramg.in`
  - Service: `HTTP` → `localhost:6767`
- **Config-file tunnel (`/etc/cloudflared/config.yml`):** add this above the catch-all rule:

  ```yaml
  - hostname: game1.abhiramg.in
    service: http://localhost:6767
  ```

  Then run:

  ```bash
  cloudflared tunnel route dns <tunnel-name> game1.abhiramg.in
  sudo systemctl restart cloudflared
  ```

Check it from anywhere: `curl https://game1.abhiramg.in/health`. WebSockets work through Cloudflare Tunnels with no extra setting.

## Everyday commands

```bash
systemctl status orbit-dash-server          # running?
journalctl -u orbit-dash-server -f          # live log (joins, rooms, matches)
sudo nano /etc/orbit-dash-server/server.env # change PORT / HOST / ALLOWED_ORIGINS
sudo systemctl restart orbit-dash-server
sudo bash /opt/orbit-dash-server/scripts/configure.sh --port 7000   # pick a new port (re-checks conflicts)
```

**Update after a `git pull`:** run `sudo ./scripts/install.sh` again (it keeps your port).

**Remove:**
- If you used the script: `sudo ./scripts/uninstall.sh`
- If you used the .deb: `sudo apt remove orbit-dash-server` (or `apt purge` to also delete the settings)

## Test without phones

The test bot needs Node 22 or newer. It joins a room, flies around, shoots, and claims hits on real players:

```bash
node tools/bot.mjs ws://127.0.0.1:6767/ws quick BOT1 60     # quick match, 60 seconds
node tools/bot.mjs ws://127.0.0.1:6767/ws ABCD BOT2         # join room code ABCD
```

## Game rules and security

**Rules:**
- **Rooms:** up to 8 pilots. Quick match fills public rooms, and private rooms use a 4-letter code.
- **Matches:** a match ends at 10 kills or after 5 minutes, followed by 10 seconds of scoreboard, then a new round starts.
- **Damage:** the server is authoritative for health. Each ship has 100 hull and 100 shield, and the shield regenerates after 3 s without damage.
- **Respawn:** 3 s after death, with 2 s of spawn protection.

**Anti-cheat:** teleports are rejected, damage per pilot is capped (260/s), hits beyond 1700 units are ignored, and message rate and size are limited.

**Connections:** only the app's origin (`https://appassets.androidplatform.net`) and local test pages may connect from a browser. You can change this with `ALLOWED_ORIGINS`.

## Protocol

JSON over WebSocket at `/ws`. The full protocol is documented at the top of [lib/game.js](lib/game.js).
