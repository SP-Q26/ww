#!/usr/bin/env node
/** Local / dist check: Project Head has absolute OG + icons markers. */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config', 'wwj-discovery.json'), 'utf8'));
const host = cfg.primaryHost.replace(/\/+$/, '');
const head = fs.readFileSync(path.join(root, 'custom-code', 'wwj-project-head.html'), 'utf8');

let fail = 0;
const need = [
  'WWJ:icons:start',
  'href="/favicon.ico"',
  'href="/favicon.svg"',
  'href="/site.webmanifest"',
  'max-image-preview:large',
  `property="og:image" content="${host}`,
  'property="og:image:secure_url"',
  'name="twitter:card" content="summary_large_image"',
  '"@type":"WebSite"',
];

for (const n of need) {
  if (!head.includes(n)) {
    console.error('FAIL head missing', n);
    fail++;
  }
}

const robots = fs.readFileSync(path.join(root, 'public', 'robots.txt'), 'utf8');
if (!robots.includes('Google-Extended')) fail++;
if (!robots.includes(`Sitemap: ${host}/sitemap.xml`)) fail++;

if (fail) process.exit(1);
console.log('OK audit:og (git head + robots)');