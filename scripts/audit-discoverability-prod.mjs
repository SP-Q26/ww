#!/usr/bin/env node
/**
 * Production discoverability — WW Journal (canonical www).
 */
import fs from 'node:fs';
import path from 'node:path';

const cfg = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'config', 'wwj-discovery.json'), 'utf8'),
);
const base = (process.argv[2] || cfg.primaryHost).replace(/\/+$/, '');
const apex = cfg.apexHost.replace(/\/+$/, '');
const leadSlug =
  JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'wwj-posts.json'), 'utf8'))
    .leadSlug || 'january-estate-dispatch-northern-il-2027';

const KEY = ['/', `/p/${leadSlug}`];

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

const apexRes = await head(`${apex}/`);
if (apexRes.status === 301 || apexRes.status === 308 || apexRes.status === 307) {
  const loc = apexRes.headers.get('location') || '';
  if (loc.startsWith(base)) ok(`apex → www (${apexRes.status})`);
  else err(`apex redirect location ${loc}`);
} else {
  const html = await fetch(`${apex}/`).then((r) => r.text());
  const canon = html.match(/rel="canonical" href="([^"]+)"/)?.[1] || '';
  if (canon.startsWith(base)) {
    console.warn('WARN apex serves 200 — set Vercel host redirect apex → www (308)');
  } else err(`apex should redirect to www, got ${apexRes.status} canon=${canon}`);
}

const robots = await fetch(`${base}/robots.txt`).then((r) => r.text());
if (!new RegExp(`Sitemap:\\s*${base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/sitemap\\.xml`).test(robots)) {
  err('robots missing sitemap URL');
}
if (!/Google-Extended/.test(robots)) err('robots missing Google-Extended');
if (!fail) ok('robots.txt · AI crawlers');

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length < 60) err(`sitemap only ${locs.length} URLs`);
if (!locs.includes(`${base}/llms.txt`)) err('sitemap missing llms.txt');
ok(`sitemap · ${locs.length} URLs`);

for (const p of KEY) {
  const html = await fetch(`${base}${p}`).then((r) => r.text());
  let pathFail = 0;
  for (const needle of [
    `rel="canonical" href="${base}`,
    'property="og:image"',
    'property="og:url"',
    'name="twitter:card"',
    'max-image-preview:large',
  ]) {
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
  if (p === '/' && img && !img.includes('/images/og-share-home.jpg')) {
    err(`${p} og:image should be branded hub card (/images/og-share-home.jpg)`);
    pathFail++;
  }
  if (!pathFail) ok(`${p} · canonical · OG`);
}

for (const icon of ['/favicon.ico', '/favicon.svg', '/site.webmanifest', '/apple-touch-icon.png']) {
  const res = await head(`${base}${icon}`);
  if (!res.ok) err(`${icon} HTTP ${res.status}`);
  else ok(`${icon}`);
}

if (fail) {
  console.error('\ndiscoverability prod ·', fail, 'issue(s)');
  process.exit(1);
}
console.log('\nOK discoverability prod sweep');