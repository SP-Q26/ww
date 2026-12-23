#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const host = JSON.parse(
  fs.readFileSync(path.join(root, 'config', 'wwj-discovery.json'), 'utf8'),
).primaryHost.replace(/\/+$/, '');

let fail = 0;
if (!fs.existsSync(path.join(root, 'public', 'llms.txt'))) fail++;
const sm = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8');
if (!sm.includes(`${host}/llms.txt`)) fail++;
if (!fs.existsSync(path.join(root, 'public', 'site.webmanifest'))) fail++;

if (fail) {
  console.error('FAIL ai-discoverability', fail);
  process.exit(1);
}
console.log('OK audit:ai-discoverability (llms + sitemap + manifest)');