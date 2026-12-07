#!/usr/bin/env bash
# Orbit Dash server: choose a port (default 6767), write the config + systemd service, start it, check health.
# Used by install.sh (git clone install) and by the .deb package's postinst.
#   sudo bash configure.sh [--port N] [--host 127.0.0.1|0.0.0.0] [--yes]
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/orbit-dash-server}"
CONF_DIR="${CONF_DIR:-/etc/orbit-dash-server}"
ENV_FILE="$CONF_DIR/server.env"
UNIT=orbit-dash-server.service
UNIT_FILE="${UNIT_FILE:-/etc/systemd/system/$UNIT}"
DOMAIN="${DOMAIN:-game1.abhiramg.in}"

CLI_PORT="" CLI_HOST="" ASSUME_YES=0
while [ $# -gt 0 ]; do
  case "$1" in
    --port) CLI_PORT="$2"; shift 2 ;;
    --host) CLI_HOST="$2"; shift 2 ;;
    --yes|-y) ASSUME_YES=1; shift ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done

[ "$(id -u)" -eq 0 ] || [ "${ORBIT_TEST:-0}" = 1 ] || { echo "Please run as root (sudo)." >&2; exit 1; }

# keep previous settings on re-install; command-line flags win
PORT="" HOST=""
if [ -f "$ENV_FILE" ]; then
  # shellcheck disable=SC1090
  . "$ENV_FILE"
fi
PORT="${CLI_PORT:-${PORT:-6767}}"
HOST="${CLI_HOST:-${HOST:-127.0.0.1}}"
ALLOWED_ORIGINS="${ALLOWED_ORIGINS:-https://appassets.androidplatform.net,http://localhost:8765,http://127.0.0.1:8765}"

say()  { printf '\033[1;36m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m!!\033[0m %s\n' "$*"; }

# --- interactive input works even when stdin is a pipe (dpkg/apt), as long as a terminal exists
TTY=""
if [ "$ASSUME_YES" -eq 0 ] && { true </dev/tty; } 2>/dev/null; then TTY=/dev/tty; fi
ask() {  # ask "prompt" default -> echoes answer
  local reply=""
  if [ -n "$TTY" ]; then printf '%s ' "$1" >"$TTY"; read -r reply <"$TTY" || true; fi
  echo "${reply:-$2}"
}

valid_port() { [[ "$1" =~ ^[0-9]+$ ]] && [ "$1" -ge 1024 ] && [ "$1" -le 65535 ]; }
listener() {  # prints "name pid" of whatever listens on TCP port $1 (empty if free)
  ss -Hltnp "sport = :$1" 2>/dev/null | sed -n 's/.*users:(("\([^"]*\)",pid=\([0-9]*\).*/\1 \2/p' | head -n1
}
in_use() { [ -n "$(ss -Hltn "sport = :$1" 2>/dev/null)" ]; }
next_free() { local p=$(( $1 + 1 )); while in_use "$p" && [ "$p" -lt 65535 ]; do p=$((p + 1)); done; echo "$p"; }
our_pid() { systemctl show -p MainPID --value "$UNIT" 2>/dev/null || echo 0; }

valid_port "$PORT" || { warn "Invalid port '$PORT', using 6767"; PORT=6767; }

# --- port selection -------------------------------------------------------------------------
while in_use "$PORT"; do
  read -r PNAME PPID_ <<<"$(listener "$PORT") "
  if [ -n "${PPID_:-}" ] && [ "${PPID_}" = "$(our_pid)" ]; then
    say "Port $PORT is used by the Orbit Dash server itself — it will be restarted."
    break
  fi
  FREE="$(next_free "$PORT")"
  warn "Port $PORT is already in use by: ${PNAME:-unknown process} (pid ${PPID_:-?})"
  if [ -z "$TTY" ]; then
    warn "No terminal to ask on — using the next free port $FREE instead."
    PORT="$FREE"; continue
  fi
  UNIT_OF=""
  if [ -n "${PPID_:-}" ]; then UNIT_OF="$(ps -o unit= -p "$PPID_" 2>/dev/null | tr -d ' ' || true)"; fi
  case "$UNIT_OF" in *.service) [[ "$UNIT_OF" == user@* ]] && UNIT_OF="" ;; *) UNIT_OF="" ;; esac
  echo "  [k] Kill that process and use port $PORT${UNIT_OF:+ (it is the systemd service $UNIT_OF, which will be stopped)}" >"$TTY"
  echo "  [p] Use another port (suggested: $FREE)" >"$TTY"
  echo "  [q] Quit without changing anything" >"$TTY"
  CHOICE="$(ask 'Your choice [k/p/q]:' p)"
  case "$CHOICE" in
    k|K)
      if [ -n "$UNIT_OF" ]; then
        say "Stopping $UNIT_OF"; systemctl stop "$UNIT_OF" || true
      elif [ -n "${PPID_:-}" ]; then
        say "Stopping pid $PPID_"; kill "$PPID_" 2>/dev/null || true; sleep 1
        kill -0 "$PPID_" 2>/dev/null && { warn "Still running, forcing"; kill -9 "$PPID_" 2>/dev/null || true; sleep 1; }
      else
        warn "Could not identify the process; choose another port instead."
      fi ;;
    p|P)
      NEWP="$(ask "Port to use [$FREE]:" "$FREE")"
      if valid_port "$NEWP"; then PORT="$NEWP"; else warn "'$NEWP' is not a valid port (1024-65535)"; fi ;;
    *) echo "Aborted. Nothing was changed."; exit 1 ;;
  esac
done
say "Using port $PORT on $HOST"

# --- config + service ------------------------------------------------------------------------
NODE_BIN="$(command -v node || true)"
[ -n "$NODE_BIN" ] || { warn "Node.js not found (install nodejs >= 18)"; exit 1; }
NODE_MAJOR="$("$NODE_BIN" -p 'process.versions.node.split(".")[0]')"
[ "$NODE_MAJOR" -ge 18 ] || { warn "Node.js $NODE_MAJOR is too old (need >= 18)"; exit 1; }

mkdir -p "$CONF_DIR"
cat >"$ENV_FILE" <<EOF
# Orbit Dash server settings — edit, then: sudo systemctl restart $UNIT
PORT=$PORT
# 127.0.0.1 = only reachable through the Cloudflare Tunnel on this Pi (recommended). 0.0.0.0 = whole LAN too.
HOST=$HOST
ALLOWED_ORIGINS=$ALLOWED_ORIGINS
MAX_CLIENTS=${MAX_CLIENTS:-200}
MAX_PER_IP=${MAX_PER_IP:-12}
EOF
chmod 644 "$ENV_FILE"

PROTECT_HOME=yes
case "$NODE_BIN" in /home/*|/root/*) PROTECT_HOME=read-only ;; esac   # node installed via nvm
cat >"$UNIT_FILE" <<EOF
[Unit]
Description=Orbit Dash multiplayer server (Arena)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
EnvironmentFile=$ENV_FILE
ExecStart=$NODE_BIN $APP_DIR/server.js
Restart=always
RestartSec=2
DynamicUser=yes
NoNewPrivileges=yes
ProtectSystem=strict
ProtectHome=$PROTECT_HOME
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_INET AF_INET6 AF_UNIX
MemoryMax=256M

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable "$UNIT" >/dev/null 2>&1
systemctl restart "$UNIT"

# --- health check --------------------------------------------------------------------------
CHECK_HOST="$HOST"; [ "$CHECK_HOST" = "0.0.0.0" ] && CHECK_HOST=127.0.0.1
OK=0
for _ in $(seq 1 20); do
  if curl -fsS "http://$CHECK_HOST:$PORT/health" >/dev/null 2>&1; then OK=1; break; fi
  sleep 0.5
done
if [ "$OK" -eq 1 ]; then
  say "Server is running: $(curl -fsS "http://$CHECK_HOST:$PORT/health")"
else
  warn "The server did not answer on port $PORT. Logs: journalctl -u $UNIT -n 50 --no-pager"
  exit 1
fi

cat <<EOF

────────────────────────────────────────────────────────────────────────────
 Orbit Dash server is installed as a service (starts on boot).
   status : systemctl status $UNIT
   logs   : journalctl -u $UNIT -f
   config : $ENV_FILE

 Point your Cloudflare Tunnel at it:
   • Tunnel managed in the Cloudflare dashboard (Zero Trust → Networks → Tunnels):
       add a Public Hostname  $DOMAIN  →  Service: HTTP  →  URL: localhost:$PORT
   • Tunnel managed by a config file (e.g. /etc/cloudflared/config.yml), add above the catch-all rule:
         - hostname: $DOMAIN
           service: http://localhost:$PORT
       then: cloudflared tunnel route dns <tunnel-name> $DOMAIN
             sudo systemctl restart cloudflared
 Test from anywhere:  curl https://$DOMAIN/health
 The app connects to:  wss://$DOMAIN/ws
────────────────────────────────────────────────────────────────────────────
EOF
