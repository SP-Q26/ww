#!/usr/bin/env node
/**
 * Hub OG share card vs WWJ branding (tokens, 2px CTA, fonts, manifest, CTA copy).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const fonts = path.join(root, 'scripts/fonts/og');
const manifestPath = path.join(root, 'config/og-share-creative.json');
const homeJpeg = path.join(root, 'public/images/og-share-home.jpg');

const EXPECT_VERSION = 1;
const EXPECT_CTA = 'Tour the grounds';

let fail = 0;
function err(msg) {
  console.error('FAIL', msg);
  fail++;
}
function ok(msg) {
  console.log('OK', msg);
}

if (!fs.existsSync(manifestPath)) err('missing config/og-share-creative.json — run npm run brand:assets');
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : null;

if (manifest?.version !== EXPECT_VERSION) {
  err(`og-share-creative.json version ${manifest?.version} ≠ ${EXPECT_VERSION}`);
}

if (manifest?.cta !== EXPECT_CTA) {
  err(`hub CTA drift: ${manifest?.cta} (expected ${EXPECT_CTA})`);
} else ok(`hub CTA · ${EXPECT_CTA}`);

for (const f of manifest?.fonts || []) {
  if (!fs.existsSync(path.join(fonts, f))) err(`missing OG font ${f}`);
  else ok(`font · ${f}`);
}

const requiredTokens = ['linen', 'pine', 'gold', 'btn_radius', 'btn_h', 'gold_eyebrow'];
for (const key of requiredTokens) {
  if (manifest?.tokens?.[key] == null) err(`manifest token missing ${key}`);
}
if (manifest?.tokens?.btn_radius === 2 && manifest?.tokens?.btn_h === 44) {
  ok('hub button geometry · 2px · 44px (btn-primary)');
}
if (manifest?.tokens?.linen === '#F9F6F0' && manifest?.tokens?.gold === '#C49A5A') {
  ok('hub tokens · cross-face canon');
}

if (!fs.existsSync(homeJpeg)) err('missing public/images/og-share-home.jpg');
else {
  const jpg = fs.readFileSync(homeJpeg);
  if (jpg[0] !== 0xff || jpg[1] !== 0xd8) err('og-share-home.jpg not JPEG');
  else {
    const st = fs.statSync(homeJpeg);
    const mt = fs.statSync(manifestPath).mtimeMs;
    if (st.mtimeMs < mt - 5000) err('og-share-home.jpg older than manifest — rerun brand:assets');
    else ok(`og-share-home.jpg · ${Math.round(st.size / 1024)}KB · fresh vs manifest`);
  }
}

if (fail) {
  console.error('\nog-share branding audit ·', fail, 'issue(s)');
  process.exit(1);
}
console.log('\nOK hub OG share card branding');