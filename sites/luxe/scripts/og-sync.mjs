#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {
  loadDiscovery,
  loadOgRoutes,
  siteBase,
  buildDiscoveryHeadBlock,
  patchHtmlDiscovery,
} from './lib/discovery.mjs';

const cfg = loadDiscovery();
const og = loadOgRoutes();
const base = siteBase(cfg);
const defaultImg = og.defaultImage || cfg.defaultOgImage;
const imgAbs = defaultImg.startsWith('http') ? defaultImg : `${base}${defaultImg}`;

if (!defaultImg.startsWith('http')) {
  const asset = path.join(process.cwd(), 'public', defaultImg.replace(/^\//, ''));
  if (!fs.existsSync(asset)) {
    console.error(`FAIL og:sync — missing ${asset} (run npm run icons:sync first)`);
    process.exit(1);
  }
}

let touched = 0;
for (const route of og.routes) {
  const block = buildDiscoveryHeadBlock(cfg, {
    path: route.path,
    title: route.title,
    description: route.description,
    index: route.index !== false,
    ogType: route.ogType,
    ogImage: route.ogImage,
  });
  patchHtmlDiscovery(route.html, block);
  touched++;
}

console.log(
  `PASS og:sync · ${touched} static routes · default OG ${imgAbs} · ${cfg.primaryHost.replace(/^https:\/\//, '')}`,
);