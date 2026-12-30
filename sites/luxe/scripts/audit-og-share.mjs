#!/usr/bin/env node
/** audit:og-share · WWL hub card vs og-brand.json tokens, geometry, fonts, CTAs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadDiscovery, siteBase } from './lib/discovery.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = JSON.parse(fs.readFileSync(path.join(root, 'config', 'og-brand.json'), 'utf8'));
const discovery = loadDiscovery();
const errors = [];

function need(cond, msg) {
  if (!cond) errors.push(msg);
}

const hubPath = path.join(root, brand.output.hubSvg);
const ogSvgPath = path.join(root, brand.output.defaultOg);
const ogJpgPath = path.join(root, brand.output.rasterJpg || 'public/og-image.jpg');

for (const [label, p] of [
  ['hub SVG', hubPath],
  ['default og-image.svg', ogSvgPath],
  ['og-image.jpg (Meta/PNG fallback)', ogJpgPath],
]) {
  need(fs.existsSync(p), `missing ${label}: ${p}`);
}

if (errors.length) {
  console.error('FAIL audit:og-share\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const hub = fs.readFileSync(hubPath, 'utf8');
const og = fs.readFileSync(ogSvgPath, 'utf8');

need(hub === og, 'og-image.svg must match og/og-hub-card.svg (run og:hub)');
need(/width="1200" height="630"/.test(hub), 'canvas must be 1200×630');

need(hub.includes('@font-face'), 'hub card must embed @font-face');
need(hub.includes('data:font/woff2;base64'), 'embedded woff2 required for crisp OG type');
need(hub.includes(`'${brand.type.sans}'`), `missing sans token ${brand.type.sans}`);
need(hub.includes(`'${brand.type.serif}'`), `missing serif token ${brand.type.serif}`);
need(!/font-family:\s*system-ui/i.test(hub), 'do not rely on system-ui for share card type');

for (const hex of [brand.colors.card, brand.colors.canvas, brand.colors.gold, brand.colors.sage]) {
  const h = hex.startsWith('rgba') ? null : hex;
  if (h) need(hub.toLowerCase().includes(h.toLowerCase()), `missing token color ${hex}`);
}

need(hub.includes(`rx="${brand.geometry.cardRadius}"`), `card must use ${brand.geometry.cardRadius}px radius`);
need(hub.includes('wwl-gold-btn'), 'primary CTA must use gold gradient (site .wwl-btn)');
need(hub.includes(brand.copy.primaryCta.toUpperCase()), 'missing primary CTA (uppercase pill label)');
need(hub.includes(brand.copy.secondaryCta.toUpperCase()), 'missing secondary CTA');
need(hub.includes(brand.copy.title), 'missing title');
need(hub.includes('May 15'), 'missing estate weekend date in subtitle');
need(hub.includes(brand.copy.tagline), 'missing tagline');

const stamp = path.join(root, 'public/data/seo/og-hub-card.synced_at');
need(fs.existsSync(stamp), 'run npm run og:hub (missing og-hub-card.synced_at)');

const configImg = discovery.defaultOgImage || '/og-image.jpg';
const expectedUrl = `${siteBase(discovery)}${configImg}`;
need(configImg === '/og-image.jpg', 'discovery.defaultOgImage should be /og-image.jpg for social crawlers');

if (errors.length) {
  console.error('FAIL audit:og-share\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(
  `PASS audit:og-share (WWL hub · ${brand.copy.primaryCta} / ${brand.copy.secondaryCta} · ${expectedUrl})`,
);