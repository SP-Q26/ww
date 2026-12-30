#!/usr/bin/env node
import { loadDiscovery, siteBase } from './lib/discovery.mjs';

const cfg = loadDiscovery();
const base = (process.argv[2] || cfg.primaryHost).replace(/\/+$/, '');

const ROUTES = [
  { path: '/', label: 'home' },
  { path: '/terms', label: 'terms' },
  { path: '/order', label: 'order' },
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
    const twCard = meta(html, 'twitter:card', 'name');
    const twImage = meta(html, 'twitter:image', 'name');
    if (!ogImage.startsWith('https://')) err(`${route.label} ${bot.name}: bad og:image`);
    if (twCard !== 'summary_large_image') err(`${route.label} ${bot.name}: twitter:card ${twCard}`);
    if (!twImage.startsWith('https://')) err(`${route.label} ${bot.name}: bad twitter:image`);
    if (ogImage && twImage && ogImage !== twImage) err(`${route.label} ${bot.name}: image mismatch`);
    if (ogImage.startsWith('https://')) {
      const img = await fetch(ogImage, { headers: { 'User-Agent': bot.ua } });
      const ct = img.headers.get('content-type') || '';
      if (img.status !== 200 || !ct.includes('image')) {
        err(`${route.label} ${bot.name}: OG asset ${img.status} ${ct}`);
      }
    }
    if (ogImage.startsWith('https://') && twCard === 'summary_large_image' && twImage.startsWith('https://')) {
      ok(`${route.label} · ${bot.name}`);
    }
  }
}

if (fail) process.exit(1);
console.log('\nPASS audit:social-crawlers');