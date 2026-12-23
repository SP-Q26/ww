#!/usr/bin/env node
/**
 * Remove WeWeb export social tags (summary + favicon OG) so Project Head + per-slug meta win for crawlers.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const host = JSON.parse(
  fs.readFileSync(path.join(root, 'config', 'wwj-discovery.json'), 'utf8'),
).primaryHost.replace(/\/+$/, '');
const hub = `${host}/images/og-share-home.jpg`;

if (!fs.existsSync(dist)) {
  console.warn('[wwj-og-patch] dist missing — skip');
  process.exit(0);
}

const FAVICON_OG_RE =
  /<meta\s+(?:name|property)="(?:og:image(?::width|:height|:type|:secure_url|:alt)?|twitter:image|image)"\s+content="[^"]*(?:384|512)-wwj-favicon[^"]*"[^>]*>\s*/gi;
const FAVICON_OG_DIM_RE =
  /<meta\s+property="og:image:(?:width|height|type)"\s+content="(?:512|384|image\/png)"[^>]*>\s*/gi;
const SUMMARY_CARD_RE = /<meta\s+name="twitter:card"\s+content="summary"\s*\/?>\s*/gi;
const ITEMPROP_FAVICON_RE = /<meta\s+itemprop="image"\s+content="[^"]*favicon[^"]*"[^>]*>\s*/gi;

function patchFile(file) {
  let html = fs.readFileSync(file, 'utf8');
  const before = html;
  html = html.replace(SUMMARY_CARD_RE, '');
  html = html.replace(FAVICON_OG_RE, '');
  html = html.replace(FAVICON_OG_DIM_RE, '');
  html = html.replace(ITEMPROP_FAVICON_RE, '');
  if (!html.includes('property="og:image"')) {
    const insert = `<meta property="og:image" content="${hub}" />\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:image" content="${hub}" />\n`;
    html = html.replace('</head>', `${insert}</head>`);
  }
  if (html !== before) fs.writeFileSync(file, html);
  return html !== before;
}

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (name === 'index.html') out.push(p);
  }
  return out;
}

let changed = 0;
const home = path.join(dist, 'index.html');
if (fs.existsSync(home) && patchFile(home)) changed++;
for (const file of walk(path.join(dist, 'p'))) {
  if (patchFile(file)) changed++;
}

console.log('[wwj-og-patch] scrubbed export social meta', { changed });