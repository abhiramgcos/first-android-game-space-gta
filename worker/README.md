# Orbit Dash Arena on Cloudflare Workers

The multiplayer server running as a **Cloudflare Worker + Durable Object**, with no machine of your own. It's the same game code as the Raspberry Pi server: [`../server/lib/game.js`](../server/lib/game.js). One Durable Object hosts the whole arena (every room), so the app's protocol is identical.

The same Worker also serves the game's web build from [`../assets`](../assets), so you can play in a browser too.

| URL | What |
|---|---|
| `wss://game1.abhiramg.in/ws` | Game WebSocket (the Android app's default) |
| `https://game1.abhiramg.in/health` | Server stats |
| `https://game1.abhiramg.in/` | The game in a browser: launcher → **ARENA** |

Rooms are **PvP** (players only) or **VS BOTS** (AI pilots run by the server keep at least 5 pilots in the room and leave as players join). The server also places the power-ups and judges who picked each one up. Bots only run while a player is in their room.

## Deploy: import from GitHub (recommended, no CLI)

1. In the Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Workers** → **Import a repository**.
2. Connect GitHub and allow access to `abhiramgcos/first-android-game-space-gta` (it's private, so grant that repo).
3. Pick the repo. Under **Build settings**:
   - **Root directory:** `worker`
   - **Build command:** *(leave empty)*
   - **Deploy command:** `npx wrangler deploy` (the default)
4. Click **Deploy**.

From then on, **every push to `main` redeploys automatically.**

The custom domain comes from `wrangler.jsonc` (`routes` → `game1.abhiramg.in`, `custom_domain: true`). Cloudflare creates the DNS record and certificate. If `game1.abhiramg.in` **already has a DNS record**, delete it first (DNS → Records), along with any tunnel Public Hostname for it. Otherwise the deploy reports the hostname as taken.

## Deploy: from your PC (CLI)

```powershell
cd worker
npm install
npx wrangler login      # opens the browser once
npx wrangler deploy
```

## Check it

```powershell
curl https://game1.abhiramg.in/health
```

It should print `{"ok":true,...,"platform":"cloudflare-workers"}`. Then open the app → **ARENA**. The status should read "Online". The test bot (Node 22+) can fight you through it:

```powershell
node ..\server\tools\bot.mjs wss://game1.abhiramg.in/ws quick BOT1 120
```

**Logs:** dashboard → Workers → `orbit-dash-arena` → Logs. Room creation, joins and match ends are logged.

## Local test (no Cloudflare account needed)

```powershell
cd worker
npm install
npm run dev                                        # http://127.0.0.1:8787  (Worker + Durable Object + game files)
node ..\server\tools\bot.mjs ws://127.0.0.1:8787/ws quick BOT1 60
```

Then open <http://127.0.0.1:8787/arena.html>. In a browser, the page uses the server it was loaded from.

**Windows path-length note:** if `wrangler dev` fails with `workerd.exe ENOENT` or `SQLITE_CANTOPEN`, the project path is longer than Windows allows for launching programs. Either clone to a short path such as `C:\od\`, or set `MINIFLARE_WORKERD_PATH` to a copy of `workerd.exe` and add `--persist-to C:\od-state`.

## Free plan, limits and cost

- **Plan:** Durable Objects with SQLite storage work on the **Workers Free** plan, which is enough for testing and playing with friends.
- **What costs:** usage is mostly **WebSocket messages** (each pilot sends 20 per second) and **active time** while players are connected.
  - The game's 20 Hz tick only runs while someone is connected, so an empty arena costs nothing.
  - Check Cloudflare's current Durable Objects pricing before opening it to many players.
- **Capacity:** one Durable Object handles the entire arena (rooms of up to 8 pilots). It runs in a Cloudflare data centre near the first player to connect.
- **Public access:** the browser version at `https://game1.abhiramg.in/` is public. Anyone with the link can play.

## Configuration

These are the `vars` in `wrangler.jsonc`:

| Variable | Meaning |
|---|---|
| `ALLOWED_ORIGINS` | Browser origins allowed to open a WebSocket. The app, the domain and local test pages are pre-set; the Worker's own pages are always allowed. |
| `MAX_CLIENTS` / `MAX_PER_IP` | Connection limits |

The Raspberry Pi setup is still available in [`../server`](../server/README.md). Both servers speak the same protocol, so the app works with either.
