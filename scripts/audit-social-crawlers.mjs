#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const cfg = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), 'config', 'wwj-discovery.json'), 'utf8'),
);
const base = (process.argv[2] || cfg.primaryHost).replace(/\/+$/, '');
const leadSlug =
  JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public', 'wwj-posts.json'), 'utf8'))
    .leadSlug || 'january-estate-dispatch-northern-il-2027';

const ROUTES = [
  { path: '/', label: 'home' },
  { path: `/p/${leadSlug}`, label: 'lead-article' },
];

const AGENTS = [
  { name: 'facebookexternalhit', ua: 'facebookexternalhit/1.1' },
  { name: 'Twitterbot', ua: 'Twitterbot/1.0' },
  { name: 'Googlebot', ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' },
];

let fail = 0;
function err(m) {
  console.error('FAIL', m);
  fail++;
}
function ok(m) {
  console.log('OK', m);
}

function meta(html, prop, attr = 'property') {
  const re = new RegExp(`<meta ${attr}="${prop}" content="([^"]*)"`, 'i');
  return html.match(re)?.[1] || '';
}

async function fetchHtml(p, ua) {
  const res = await fetch(`${base}${p}`, {
    headers: { 'User-Agent': ua, Accept: 'text/html' },
    redirect: 'follow',
  });
  if (res.status !== 200) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

for (const route of ROUTES) {
  for (const bot of AGENTS) {
    let html;
    try {
      html = await fetchHtml(route.path, bot.ua);
    } catch (e) {
      err(`${route.label} ${bot.name}: ${e.message}`);
      continue;
    }
    const ogImage = meta(html, 'og:image');
    const ogTitle = meta(html, 'og:title');
    const twCard = meta(html, 'twitter:card', 'name');
    const twImage = meta(html, 'twitter:image', 'name');
    if (!ogImage.startsWith('https://')) err(`${route.label} ${bot.name}: bad og:image`);
    if (!ogTitle) err(`${route.label} ${bot.name}: missing og:title`);
    if (twCard !== 'summary_large_image') err(`${route.label} ${bot.name}: twitter:card ${twCard}`);
    if (!twImage.startsWith('https://')) err(`${route.label} ${bot.name}: bad twitter:image`);
    if (ogImage && twImage && ogImage !== twImage) {
      err(`${route.label} ${bot.name}: og:image ≠ twitter:image`);
    }
    if (ogImage.startsWith('https://')) {
      const img = await fetch(ogImage, { headers: { 'User-Agent': bot.ua } });
      const ct = img.headers.get('content-type') || '';
      if (img.status !== 200 || !ct.includes('image')) {
        err(`${route.label} ${bot.name}: OG asset ${img.status} ${ct}`);
      }
    } else if (ogImage) {
      err(`${route.label} ${bot.name}: og:image not absolute (deploy discovery sweep)`);
    }
    if (ogImage && ogTitle && twCard === 'summary_large_image' && twImage.startsWith('https://')) {
      ok(`${route.label} · ${bot.name}`);
    }
  }
}

if (fail) {
  console.error('\nsocial crawler audit ·', fail, 'issue(s)');
  process.exit(1);
}
console.log('\nOK social crawler preview stack');