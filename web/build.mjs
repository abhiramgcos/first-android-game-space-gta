// Multi-page build: launcher (index.html), Classic (orbit.html), Voyage (voyage.html), Frontier (frontier.html), Arena multiplayer (arena.html).
// Game code is bundled as ES modules into ../assets/js; three.js lands in a shared chunk.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const assets = path.join(here, '../assets');
const outdir = path.join(assets, 'js');

const pages = [
  { name: 'orbit', entry: 'src/main.js', template: 'pages/orbit.template.html' },
  { name: 'voyage', entry: 'src/voyage/main.js', template: 'pages/voyage.template.html' },
  { name: 'frontier', entry: 'src/frontier/main.js', template: 'pages/frontier.template.html' },
  { name: 'arena', entry: 'src/frontier/arena.js', template: 'pages/arena.template.html' }
];

fs.rmSync(outdir, { recursive: true, force: true });
fs.mkdirSync(outdir, { recursive: true });

const entryPoints = {};
const built = [];
for (const p of pages) {
  const file = path.join(here, p.entry);
  if (fs.existsSync(file)) { entryPoints[p.name] = file; built.push(p); }
  else console.warn(`warning: ${p.entry} not found - skipping ${p.name}.html`);
}

if (built.length) {
  await esbuild.build({
    entryPoints, bundle: true, minify: true, format: 'esm', splitting: true,
    target: ['chrome110'], outdir, chunkNames: 'chunks/[name]-[hash]',
    legalComments: 'eof', logLevel: 'warning'
  });
}

for (const p of built) {
  fs.copyFileSync(path.join(here, p.template), path.join(assets, p.name + '.html'));
}
fs.copyFileSync(path.join(here, 'pages/index.html'), path.join(assets, 'index.html'));
fs.copyFileSync(path.join(here, 'pages/install-banner.js'), path.join(assets, 'install-banner.js'));   // 'get the Android app' prompt (browser on phones only)

const kb = f => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
const list = (dir, rel = '') => fs.readdirSync(dir, { withFileTypes: true }).flatMap(d =>
  d.isDirectory() ? list(path.join(dir, d.name), rel + d.name + '/') : [[rel + d.name, path.join(dir, d.name)]]);
for (const [rel, f] of [...list(outdir, 'js/'), ...['index.html', ...built.map(p => p.name + '.html')].map(n => [n, path.join(assets, n)])]) {
  console.log(`${rel.padEnd(40)} ${kb(f)}`);
}
