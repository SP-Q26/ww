#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadOgRoutes, patchHtmlIcons } from './lib/discovery.mjs';

const root = process.cwd();
const pub = path.join(root, 'public');
const srcSvg = path.join(root, 'public/whispering-woods-luxe/assets/favicon.svg');

if (!fs.existsSync(srcSvg)) {
  console.error('FAIL icons:sync — missing', srcSvg);
  process.exit(1);
}

fs.mkdirSync(pub, { recursive: true });
fs.copyFileSync(srcSvg, path.join(pub, 'favicon.svg'));

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn('WARN icons:sync — sharp unavailable; favicon.ico / apple-touch may be stale');
}

if (sharp) {
  const svg = fs.readFileSync(srcSvg);
  await sharp(svg).resize(48, 48).png().toFile(path.join(pub, 'favicon.ico'));
  await sharp(svg).resize(180, 180).png().toFile(path.join(pub, 'apple-touch-icon.png'));

  const hubSvg = path.join(pub, 'og-image.svg');
  const ogJpg = path.join(pub, 'og-image.jpg');
  const ogPng = path.join(pub, 'og-image.png');
  if (!fs.existsSync(hubSvg)) {
    console.error('FAIL icons:sync — missing og-image.svg (run npm run og:hub first)');
    process.exit(1);
  }
  const hubBuf = fs.readFileSync(hubSvg);
  await sharp(hubBuf, { density: 144 })
    .resize(1200, 630)
    .jpeg({ quality: 90 })
    .toFile(ogJpg);
  await sharp(hubBuf, { density: 144 }).resize(1200, 630).png().toFile(ogPng);
  console.log(
    'PASS icons:sync · favicon.svg · favicon.ico · apple-touch-icon.png · og-image.jpg (from hub card)',
  );
} else {
  fs.copyFileSync(srcSvg, path.join(pub, 'favicon.ico'));
  fs.copyFileSync(srcSvg, path.join(pub, 'apple-touch-icon.png'));
}

const manifest = {
  name: 'Whispering Woods Luxe',
  short_name: 'WW Luxe',
  start_url: '/',
  display: 'standalone',
  background_color: '#141F19',
  theme_color: '#141F19',
  icons: [
    { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  ],
};
fs.writeFileSync(path.join(pub, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');

const og = loadOgRoutes();
for (const route of og.routes) {
  patchHtmlIcons(route.html);
}

console.log('PASS icons:sync · site.webmanifest · static HTML icon blocks');