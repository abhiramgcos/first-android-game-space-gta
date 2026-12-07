// Builds dist/orbit-dash-server_<version>_all.deb without dpkg-deb (works on Windows/macOS/Linux).
// A .deb is an `ar` archive of: debian-binary, control.tar.gz, data.tar.gz.   usage: node packaging/build-deb.mjs
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const NAME = pkg.name, VERSION = pkg.version;
const MTIME = Math.floor(Date.now() / 1000);
const lf = s => s.replace(/\r\n/g, '\n');

// ---------- files that go into the package ----------
const APP = 'opt/orbit-dash-server';
const data = [];       // { path, mode, content(Buffer) | dir:true }
const dirs = new Set();
function addDir(p) { const parts = p.split('/'); for (let i = 1; i <= parts.length; i++) dirs.add(parts.slice(0, i).join('/')); }
function addFile(dest, src, mode) {
  let buf = fs.readFileSync(path.join(root, src));
  if (/\.(js|mjs|sh|json|md|service)$/.test(src)) buf = Buffer.from(lf(buf.toString('utf8')), 'utf8');
  addDir(path.posix.dirname(dest));
  data.push({ path: dest, mode, content: buf });
}
addFile(`${APP}/server.js`, 'server.js', 0o644);
addFile(`${APP}/package.json`, 'package.json', 0o644);
for (const f of fs.readdirSync(path.join(root, 'lib'))) addFile(`${APP}/lib/${f}`, `lib/${f}`, 0o644);
for (const f of fs.readdirSync(path.join(root, 'scripts'))) addFile(`${APP}/scripts/${f}`, `scripts/${f}`, 0o755);
addFile(`${APP}/tools/bot.mjs`, 'tools/bot.mjs', 0o644);
addFile(`usr/share/doc/${NAME}/README.md`, 'README.md', 0o644);

const installedKb = Math.ceil(data.reduce((s, f) => s + f.content.length, 0) / 1024);
const control = {
  control: lf(`Package: ${NAME}
Version: ${VERSION}
Section: games
Priority: optional
Architecture: all
Depends: nodejs (>= 18), curl, iproute2, systemd
Installed-Size: ${installedKb}
Maintainer: abhiramgcos <abhiramgcos@users.noreply.github.com>
Homepage: https://github.com/abhiramgcos/first-android-game-space-gta
Description: Orbit Dash Arena multiplayer server
 WebSocket deathmatch server for the Orbit Dash Android game (Arena mode).
 Runs as the systemd service orbit-dash-server on port 6767 by default;
 the installer asks what to do if that port is already taken.
`),
  postinst: lf(`#!/bin/sh
set -e
if [ "$1" = "configure" ]; then
  if ! APP_DIR=/opt/orbit-dash-server bash /opt/orbit-dash-server/scripts/configure.sh; then
    echo "Orbit Dash server was installed but not started."
    echo "Run again when ready:  sudo bash /opt/orbit-dash-server/scripts/configure.sh"
  fi
fi
exit 0
`),
  prerm: lf(`#!/bin/sh
set -e
if [ "$1" = "remove" ] || [ "$1" = "deconfigure" ]; then
  systemctl disable --now orbit-dash-server.service >/dev/null 2>&1 || true
fi
exit 0
`),
  postrm: lf(`#!/bin/sh
set -e
if [ "$1" = "remove" ] || [ "$1" = "purge" ]; then
  rm -f /etc/systemd/system/orbit-dash-server.service
  systemctl daemon-reload >/dev/null 2>&1 || true
fi
if [ "$1" = "purge" ]; then rm -rf /etc/orbit-dash-server; fi
exit 0
`)
};

// ---------- tar (ustar) writer ----------
function octal(n, len) { return n.toString(8).padStart(len - 1, '0') + '\0'; }
function tarHeader(name, mode, size, type) {
  const h = Buffer.alloc(512, 0);
  h.write(name, 0, 100, 'utf8');
  h.write(octal(mode, 8), 100, 8, 'ascii');
  h.write(octal(0, 8), 108, 8, 'ascii');           // uid root
  h.write(octal(0, 8), 116, 8, 'ascii');           // gid root
  h.write(octal(size, 12), 124, 12, 'ascii');
  h.write(octal(MTIME, 12), 136, 12, 'ascii');
  h.fill(0x20, 148, 156);                          // checksum placeholder (spaces)
  h.write(type, 156, 1, 'ascii');
  h.write('ustar\0', 257, 6, 'ascii');
  h.write('00', 263, 2, 'ascii');
  h.write('root', 265, 32, 'ascii');
  h.write('root', 297, 32, 'ascii');
  let sum = 0; for (let i = 0; i < 512; i++) sum += h[i];
  h.write(sum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii');
  return h;
}
function tar(entries) {   // entries: { name, mode, content?, dir? }
  const out = [];
  for (const e of entries) {
    if (Buffer.byteLength(e.name) > 100) throw new Error('path too long for ustar: ' + e.name);
    if (e.dir) { out.push(tarHeader(e.name, e.mode, 0, '5')); continue; }
    out.push(tarHeader(e.name, e.mode, e.content.length, '0'), e.content);
    const pad = (512 - (e.content.length % 512)) % 512;
    if (pad) out.push(Buffer.alloc(pad, 0));
  }
  out.push(Buffer.alloc(1024, 0));
  return Buffer.concat(out);
}

// ---------- ar writer ----------
function arMember(name, content) {
  const h = Buffer.alloc(60, 0x20);
  h.write(name, 0, 16, 'ascii');
  h.write(String(MTIME), 16, 12, 'ascii');
  h.write('0', 28, 6, 'ascii');
  h.write('0', 34, 6, 'ascii');
  h.write('100644', 40, 8, 'ascii');
  h.write(String(content.length), 48, 10, 'ascii');
  h.write('`\n', 58, 2, 'ascii');
  return content.length % 2 ? [h, content, Buffer.from('\n')] : [h, content];
}

const controlTar = tar([
  { name: './', mode: 0o755, dir: true },
  { name: './control', mode: 0o644, content: Buffer.from(control.control) },
  { name: './postinst', mode: 0o755, content: Buffer.from(control.postinst) },
  { name: './prerm', mode: 0o755, content: Buffer.from(control.prerm) },
  { name: './postrm', mode: 0o755, content: Buffer.from(control.postrm) }
]);
const dataEntries = [{ name: './', mode: 0o755, dir: true }];
for (const d of [...dirs].sort()) dataEntries.push({ name: `./${d}/`, mode: 0o755, dir: true });
for (const f of data) dataEntries.push({ name: `./${f.path}`, mode: f.mode, content: f.content });
const dataTar = tar(dataEntries);

const deb = Buffer.concat([
  Buffer.from('!<arch>\n'),
  ...arMember('debian-binary', Buffer.from('2.0\n')),
  ...arMember('control.tar.gz', zlib.gzipSync(controlTar, { level: 9 })),
  ...arMember('data.tar.gz', zlib.gzipSync(dataTar, { level: 9 }))
]);
const outDir = path.join(root, 'dist');
fs.mkdirSync(outDir, { recursive: true });
const out = path.join(outDir, `${NAME}_${VERSION}_all.deb`);
fs.writeFileSync(out, deb);
console.log(`wrote ${out} (${(deb.length / 1024).toFixed(1)} KB, ${data.length} files)`);
