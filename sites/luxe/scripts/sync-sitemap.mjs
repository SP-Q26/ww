#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { loadDiscovery, loadOgRoutes, siteBase } from './lib/discovery.mjs';

const cfg = loadDiscovery();
const og = loadOgRoutes();
const base = siteBase(cfg);
const today = new Date().toISOString().slice(0, 10);
const exclude = new Set(og.sitemap?.exclude || ['/booked']);

const urls = [];

if (og.sitemap?.includeWewebHome !== false) {
  urls.push({ loc: `${base}/`, lastmod: today, priority: '1.0' });
}

for (const route of og.routes) {
  if (route.index === false || exclude.has(route.path)) continue;
  const p = route.path.replace(/\/$/, '') || '/';
  urls.push({
    loc: p === '/' ? `${base}/` : `${base}${p}`,
    lastmod: today,
    priority: p === '/terms' || p === '/privacypolicy' ? '0.5' : '0.8',
  });
}

urls.push({ loc: `${base}/llms.txt`, lastmod: today, priority: '0.3' });

const uniq = [...new Map(urls.map((u) => [u.loc, u])).values()];

const body = uniq
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

fs.writeFileSync(path.join(process.cwd(), 'public', 'sitemap.xml'), xml);
console.log(`PASS sync:sitemap · ${uniq.length} URLs → public/sitemap.xml`);