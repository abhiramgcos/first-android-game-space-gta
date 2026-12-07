#!/usr/bin/env bash
# Remove the Orbit Dash server that install.sh set up. (If you installed the .deb, use: sudo apt remove orbit-dash-server)
set -euo pipefail
if [ "$(id -u)" -ne 0 ]; then exec sudo bash "$0" "$@"; fi
systemctl disable --now orbit-dash-server.service 2>/dev/null || true
rm -f /etc/systemd/system/orbit-dash-server.service
systemctl daemon-reload
rm -rf /opt/orbit-dash-server
echo "Removed. Settings kept in /etc/orbit-dash-server (delete that folder to forget them)."
