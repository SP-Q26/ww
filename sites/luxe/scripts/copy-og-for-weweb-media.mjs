#!/usr/bin/env node
/** Copy hub OG JPG for WeWeb Media Library upload (if Vercel /og-image.jpg not wired yet). */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const src = path.join(root, 'public', 'og-image.jpg');
const dest = path.join(root, 'public', 'weweb-upload', 'og-hub-card-1200x630.jpg');

if (!fs.existsSync(src)) {
  console.error('Run npm run og:hub && npm run icons:sync first');
  process.exit(1);
}
fs.mkdirSync(path.dirname(dest), { recursive: true });
fs.copyFileSync(src, dest);
console.log(`Ready for WeWeb Media → Images upload:\n  ${dest}\nThen set Home SEO → OG image to the CDN URL, or keep https://whisperingwoodsluxe.com/og-image.jpg after Vercel deploy.`);