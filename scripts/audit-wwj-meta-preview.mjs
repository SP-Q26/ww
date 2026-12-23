#!/usr/bin/env node
/**
 * Meta link-preview image rules — 1200×630 JPEG + head tags point at branded asset.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config/wwj-og-previews.json'), 'utf8'));
const host = cfg.host.replace(/\/+$/, '');
const head = fs.readFileSync(path.join(root, 'custom-code/wwj-project-head.html'), 'utf8');

let fail = 0;
function err(msg) {
  console.error('FAIL', msg);
  fail++;
}
function ok(msg) {
  console.log('OK', msg);
}

function jpegDimensions(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    const len = buf.readUInt16BE(i + 2);
    if (len < 2) return null;
    i += 2 + len;
  }
  return null;
}

const rel = (cfg.default?.image || '/images/og-share-home.jpg').replace(/^\//, '');
const assetPath = path.join(root, 'public', rel);
if (!fs.existsSync(assetPath)) err(`missing public/${rel}`);
else {
  const buf = fs.readFileSync(assetPath);
  const dim = jpegDimensions(buf);
  const st = fs.statSync(assetPath);
  if (!dim) err(`${rel}: not a readable JPEG`);
  else if (dim.w !== 1200 || dim.h !== 630) err(`${rel}: expected 1200×630, got ${dim.w}×${dim.h}`);
  else ok(`${rel} · 1200×630 · ${Math.round(st.size / 1024)}KB`);
  if (st.size < 20_000) err(`${rel}: file suspiciously small (${st.size} bytes)`);
  if (st.size > 2_500_000) err(`${rel}: file too large (${st.size} bytes)`);
}

const ogImg = `${host}/images/og-share-home.jpg`;
if (!head.includes(ogImg)) {
  err(`project head og:image should use ${ogImg} — run discovery:sync after brand:assets`);
} else ok('head · absolute og-share-home.jpg');

for (const tag of ['og:image:width', 'og:image:height', 'og:image:secure_url', 'summary_large_image']) {
  if (!head.includes(tag)) err(`head missing ${tag}`);
}
if (!fail) ok('head · OG dimensions + twitter card');

if (fail) {
  console.error('\nmeta-preview audit ·', fail, 'issue(s)');
  process.exit(1);
}
console.log('\nOK meta preview assets + head');