/**
 * Vite copies public/ → dist/, but WeWeb multi-page builds can miss git-only
 * wwj-* assets on some hosts. Belt-and-suspenders before postbuild prerender.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pub = path.join(root, 'public');
const dist = path.join(root, 'dist');

if (!fs.existsSync(dist)) {
  console.warn('[wwj-static] dist/ missing — skip copy');
  process.exit(0);
}
if (!fs.existsSync(pub)) {
  console.warn('[wwj-static] public/ missing — skip copy');
  process.exit(0);
}

function shouldCopyRuntime(name) {
  return (
    name.startsWith('wwj-') ||
    name.startsWith('ww-tour-') ||
    name === 'ww-journal-bridge.js' ||
    name === 'ww-journal-site-config.js'
  );
}

let copied = 0;
for (const name of fs.readdirSync(pub)) {
  if (!shouldCopyRuntime(name)) continue;
  const from = path.join(pub, name);
  const to = path.join(dist, name);
  const isDir = fs.statSync(from).isDirectory();
  fs.cpSync(from, to, { recursive: isDir, force: true });
  copied += 1;
}

const staticNames = [
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'site.webmanifest',
  'favicon.ico',
  'favicon.svg',
  'apple-touch-icon.png',
];

const dirCopies = ['images', 'agent'];
for (const dir of dirCopies) {
  const from = path.join(pub, dir);
  if (!fs.existsSync(from)) continue;
  fs.cpSync(from, path.join(dist, dir), { recursive: true, force: true });
  copied += 1;
}
for (const name of staticNames) {
  const from = path.join(pub, name);
  const to = path.join(dist, name);
  if (fs.existsSync(from)) {
    fs.cpSync(from, to, { force: true });
    copied += 1;
  }
}

const heronGif = path.join(dist, 'images', 'Heron.gif');
if (!fs.existsSync(heronGif)) {
  console.error('[wwj-static] missing dist/images/Heron.gif — commit public/images/Heron.gif');
  process.exit(1);
}

const ogShare = path.join(dist, 'images', 'og-share-home.jpg');
if (!fs.existsSync(ogShare)) {
  console.error('[wwj-static] missing dist/images/og-share-home.jpg — run brand:assets before build');
  process.exit(1);
}

console.log('[wwj-static] ensured wwj pack in dist/', { copied, ogShareBytes: fs.statSync(ogShare).size });
