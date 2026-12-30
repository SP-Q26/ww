#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadDiscovery, siteBase } from './lib/discovery.mjs';

const cfg = loadDiscovery();
const base = (process.argv[2] || cfg.primaryHost).replace(/\/+$/, '');
const www = (cfg.wwwHost || `https://www.${base.replace('https://', '')}`).replace(/\/+$/, '');

const KEY = ['/', '/terms', '/privacypolicy', '/order'];

let fail = 0;
function err(m) {
  console.error('FAIL', m);
  fail++;
}
function ok(m) {
  console.log('OK', m);
}

async function head(url, method = 'HEAD') {
  return fetch(url, { method, redirect: 'manual' });
}

try {
  const wwwRes = await head(`${www}/`);
  if (wwwRes.status === 301 || wwwRes.status === 308 || wwwRes.status === 307) {
    const loc = wwwRes.headers.get('location') || '';
    if (loc.startsWith(base)) ok(`www → apex (${wwwRes.status})`);
    else err(`www redirect location ${loc}`);
  } else {
    console.warn(`WARN www returned ${wwwRes.status} — set Vercel redirect www → apex`);
  }
} catch (e) {
  err(`www probe: ${e.message}`);
}

const robots = await fetch(`${base}/robots.txt`).then((r) => r.text());
if (!robots.includes(`${base}/sitemap.xml`)) err('robots missing sitemap URL');
if (!/Google-Extended/.test(robots)) err('robots missing Google-Extended');
else ok('robots.txt');

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 4) err(`sitemap only ${locs.length} URLs`);
if (!locs.some((u) => u.includes('/llms.txt'))) err('sitemap missing llms.txt');
else ok(`sitemap · ${locs.length} URLs`);

for (const p of KEY) {
  const html = await fetch(`${base}${p}`).then((r) => r.text());
  let pathFail = 0;
  for (const needle of ['property="og:image"', 'name="twitter:card"', 'max-image-preview:large']) {
    if (!html.includes(needle)) {
      err(`${p} missing ${needle}`);
      pathFail++;
    }
  }
  const img = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (img && !img.startsWith('https://')) {
    err(`${p} og:image not absolute`);
    pathFail++;
  }
  if (!pathFail) ok(`${p} · OG/Twitter signals`);
}

for (const icon of ['/favicon.ico', '/favicon.svg', '/site.webmanifest']) {
  const res = await head(`${base}${icon}`);
  if (!res.ok) err(`${icon} HTTP ${res.status}`);
  else ok(icon);
}

if (fail) {
  console.error('\ndiscoverability prod ·', fail, 'issue(s)');
  process.exit(1);
}
console.log('\nPASS audit:discoverability-prod');