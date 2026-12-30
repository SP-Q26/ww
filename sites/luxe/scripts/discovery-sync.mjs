#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadDiscovery, siteBase, escapeHtml } from './lib/discovery.mjs';

const cfg = loadDiscovery();
const base = siteBase(cfg);
const pub = path.join(process.cwd(), 'public');

const robots = `# Whispering Woods Luxe — ${base}
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: Twitterbot
Allow: /

User-agent: facebookexternalhit
Allow: /

Sitemap: ${base}/sitemap.xml
`;

fs.mkdirSync(pub, { recursive: true });
fs.writeFileSync(path.join(pub, 'robots.txt'), robots);

const llms = `# Whispering Woods Luxe (llms.txt)
# Canonical: ${base}/

## Summary
Estate Portrait Weekend on private 40-acre Harvard grounds (spring).
May 15–16, 2027: Saturday Class of 2027 seniors · Sunday families/siblings/open portrait day.
Published rate $1,420 per senior; $710 non-refundable retainer to reserve.
Session code for roster API: 2027-May.

## Public pages
- ${base}/ — WeWeb home (booking modal, pricing, FAQ)
- ${base}/terms — Terms of Service
- ${base}/privacypolicy — Privacy Policy
- ${base}/order — Chalet heirloom / keepsake design checkout
- ${base}/heirloom — alias for order flow

## Not for indexing
- ${base}/booked — Stripe return URL (noindex)

## Contact / brand
Whispering Woods Luxe · whisperingwoodsluxe.com
Parent venue brand: whisperingwoodsevents.com
`;

fs.writeFileSync(path.join(pub, 'llms.txt'), llms);

const agent = {
  schema_version: '1.0',
  name: cfg.publisherName,
  url: `${base}/`,
  description:
    'Estate Portrait Weekend bookings — May 15–16, 2027, Harvard IL (seniors Sat · open Sun).',
  documentation: `${base}/llms.txt`,
  contact: `hello@${base.replace('https://', '')}`,
};

fs.mkdirSync(path.join(pub, '.well-known'), { recursive: true });
fs.writeFileSync(
  path.join(pub, '.well-known', 'agent.json'),
  JSON.stringify(agent, null, 2) + '\n',
);

console.log(`PASS discovery:sync · robots.txt · llms.txt · .well-known/agent.json (${base})`);