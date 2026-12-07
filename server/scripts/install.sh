#!/usr/bin/env bash
# Install the Orbit Dash multiplayer server on a Raspberry Pi 5 (or any Debian/Ubuntu box) from a git clone.
#   git clone https://github.com/abhiramgcos/first-android-game-space-gta.git
#   cd first-android-game-space-gta/server
#   sudo ./scripts/install.sh            # options: --port 6767 --host 127.0.0.1 --yes
set -euo pipefail
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR=/opt/orbit-dash-server

if [ "$(id -u)" -ne 0 ]; then exec sudo -E bash "$0" "$@"; fi
say() { printf '\033[1;36m==>\033[0m %s\n' "$*"; }

# Node.js >= 18 (Raspberry Pi OS Bookworm ships 18.x in apt)
need_node=1
if command -v node >/dev/null 2>&1; then
  major="$(node -p 'process.versions.node.split(".")[0]')"
  [ "$major" -ge 18 ] && need_node=0
fi
if [ "$need_node" -eq 1 ]; then
  say "Installing Node.js from apt"
  apt-get update -qq
  apt-get install -y nodejs
fi
command -v curl >/dev/null 2>&1 || apt-get install -y curl
command -v ss >/dev/null 2>&1 || apt-get install -y iproute2
say "Node.js $(node -v)"

say "Installing files to $APP_DIR"
mkdir -p "$APP_DIR/lib" "$APP_DIR/scripts" "$APP_DIR/tools"
install -m 644 "$SRC/server.js" "$SRC/package.json" "$APP_DIR/"
install -m 644 "$SRC"/lib/*.js "$APP_DIR/lib/"
install -m 755 "$SRC"/scripts/*.sh "$APP_DIR/scripts/"
install -m 644 "$SRC"/tools/*.mjs "$APP_DIR/tools/"

APP_DIR="$APP_DIR" bash "$APP_DIR/scripts/configure.sh" "$@"
