#!/usr/bin/env node
/**
 * audit:og-meta · production/HTML must use summary_large_image + 1200×630 absolute og:image (not square favicon).
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadDiscovery, siteBase } from './lib/discovery.mjs';

const base = (process.argv[2] || siteBase(loadDiscovery())).replace(/\/+$/, '');
const localHtml = process.argv[3];
let html;
if (localHtml && fs.existsSync(localHtml)) {
  html = fs.readFileSync(localHtml, 'utf8');
} else {
  html = await fetch(base + '/', { redirect: 'follow' }).then((r) => r.text());
}

const errors = [];
function need(c, m) {
  if (!c) errors.push(m);
}

const card = html.match(/name="twitter:card" content="([^"]+)"/i)?.[1] || '';
const og = html.match(/property="og:image" content="([^"]+)"/i)?.[1] || '';
const tw = html.match(/name="twitter:image" content="([^"]+)"/i)?.[1] || '';

need(card === 'summary_large_image', `twitter:card must be summary_large_image (got "${card || 'missing'}")`);
need(og.startsWith('https://'), `og:image must be absolute HTTPS (got "${og || 'missing'}")`);
need(!/\/images\/512-/.test(og) && !/estate-deposit\.png/i.test(og), 'og:image must not be 512×512 deposit icon');
need(!/\/favicon/i.test(og), 'og:image must not be favicon');

if (tw) need(tw.startsWith('https://'), 'twitter:image must be absolute HTTPS');
if (og && tw && og !== tw) errors.push('twitter:image should match og:image');

if (og.startsWith('https://')) {
  try {
    const head = await fetch(og, { method: 'HEAD', redirect: 'follow' });
    need(head.ok, `og:image URL HTTP ${head.status}`);
    const ct = head.headers.get('content-type') || '';
    need(ct.includes('image'), `og:image content-type ${ct}`);
  } catch (e) {
    errors.push(`og:image fetch: ${e.message}`);
  }
}

if (errors.length) {
  console.error('FAIL audit:og-meta\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log(`PASS audit:og-meta (${base}/ · ${card} · ${og})`);