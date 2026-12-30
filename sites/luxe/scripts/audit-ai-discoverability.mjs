#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadDiscovery, siteBase } from './lib/discovery.mjs';

const cfg = loadDiscovery();
const base = siteBase(cfg);
const pub = path.join(process.cwd(), 'public');
let fail = 0;

function err(m) {
  console.error('FAIL', m);
  fail++;
}
function ok(m) {
  console.log('OK', m);
}

const robots = fs.readFileSync(path.join(pub, 'robots.txt'), 'utf8');
for (const bot of ['Google-Extended', 'OAI-SearchBot', 'meta-externalagent', 'facebookexternalhit']) {
  if (!robots.includes(bot)) err(`robots missing ${bot}`);
}
if (!robots.includes(`${base}/sitemap.xml`)) err('robots missing sitemap line');
else ok('robots.txt · crawlers + sitemap');

for (const f of ['llms.txt', 'sitemap.xml', '.well-known/agent.json', 'favicon.svg', 'favicon.ico']) {
  const p = f.includes('/') ? path.join(pub, f) : path.join(pub, f);
  if (!fs.existsSync(p)) err(`missing public/${f}`);
  else ok(`public/${f}`);
}

const llms = fs.readFileSync(path.join(pub, 'llms.txt'), 'utf8');
if (!llms.includes('May 15')) err('llms.txt missing May 15–16 dates');
if (!llms.includes('2027-May')) err('llms.txt missing session code');
else ok('llms.txt · dates + session');

if (fail) process.exit(1);
console.log('\nPASS audit:ai-discoverability (local)');