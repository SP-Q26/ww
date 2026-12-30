#!/usr/bin/env node
/**
 * audit:weweb-git-parity — git SSOT vs documented WeWeb canvas expectations.
 * Live canvas truth: re-run WeWeb MCP getPageElementsByUid after publish (see WW/docs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const canon = JSON.parse(fs.readFileSync(path.join(root, 'config', 'weweb-canon.json'), 'utf8'));

const bootPath = path.join(root, 'custom-code', 'wwl-boot-checkout.registrar.js');
const boot = fs.readFileSync(bootPath, 'utf8');
const waitlistApi = fs.readFileSync(path.join(root, 'api', 'wwluxe', 'waitlist.js'), 'utf8');
const discovery = JSON.parse(fs.readFileSync(path.join(root, 'config', 'discovery.json'), 'utf8'));

const errors = [];
function need(c, m) {
  if (!c) errors.push(m);
}

need(canon.sessionCode === '2027-May', 'weweb-canon sessionCode');
need(canon.selectedDateDefault === '2027-05-15', 'selectedDate default');
need(canon.openGraphImage.includes('og-image.jpg'), 'OG image URL');

for (const needle of canon.bootCheckoutMustContain) {
  const norm = needle.replace(/\\'/g, "'");
  need(boot.includes(norm), `boot registrar missing: ${needle}`);
}

need(waitlistApi.includes('2027-May'), 'waitlist.js default session');

need(
  discovery.event?.startDate === '2027-05-15' && discovery.event?.endDate === '2027-05-16',
  'discovery.json event dates',
);

need(fs.existsSync(path.join(root, 'public', 'og-image.jpg')), 'public/og-image.jpg');
need(fs.existsSync(path.join(root, 'custom-code', 'wwluxe-seo-head.html')), 'seo head paste block');

const checks = [
  ['Session code in boot', /SC\s*=\s*['"]2027-May['"]/.test(boot)],
  ['Waitlist proxy path', boot.includes('/api/wwluxe/waitlist')],
  ['Terms version', boot.includes('2026-09-18')],
  ['Hub OG on disk', fs.statSync(path.join(root, 'public', 'og-image.jpg')).size > 10_000],
];

for (const [label, pass] of checks) {
  if (!pass) errors.push(label);
  else console.log('OK', label);
}

if (errors.length) {
  console.error('\nFAIL audit:weweb-git-parity\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}
console.log('\nPASS audit:weweb-git-parity (git SSOT · re-verify canvas via MCP before publish)');