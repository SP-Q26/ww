#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadOgRoutes } from './lib/discovery.mjs';

const og = loadOgRoutes();
let fail = 0;

function err(m) {
  console.error('FAIL', m);
  fail++;
}
function ok(m) {
  console.log('OK', m);
}

for (const route of og.routes) {
  if (route.index === false) continue;
  const html = fs.readFileSync(path.join(process.cwd(), route.html), 'utf8');
  const needs = [
    'WWL:discovery:start',
    'property="og:image"',
    'property="og:url"',
    'name="twitter:card"',
    'summary_large_image',
    'rel="canonical"',
    'WWL:icons:start',
    '/favicon.svg',
  ];
  for (const n of needs) {
    if (!html.includes(n)) err(`${route.path} missing ${n}`);
  }
  const ogImg = html.match(/property="og:image" content="([^"]+)"/)?.[1] || '';
  if (!ogImg.startsWith('https://')) err(`${route.path} og:image not absolute`);
  else ok(`${route.path} · head block`);
}

if (fail) {
  console.error(`\naudit:og · ${fail} issue(s)`);
  process.exit(1);
}
console.log('\nPASS audit:og (static HTML)');