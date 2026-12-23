#!/usr/bin/env node
/**
 * Apply config/wwj-og-previews.json to vite export page meta (absolute OG/Twitter URLs).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config', 'wwj-og-previews.json'), 'utf8'));
const host = cfg.host.replace(/\/+$/, '');
const cv = cfg.cacheVersion || '22';
const def = cfg.default;
const homeRoute = cfg.routes.find((r) => r.path === '/') || {};
const imgRel = homeRoute.image || def.image;
const imgAbs = `${host}${imgRel.startsWith('/') ? imgRel : `/${imgRel}`}`;
const q = `_wwcv=${cv}`;

const vitePath = path.join(root, 'vite.config.js');
let src = fs.readFileSync(vitePath, 'utf8');

function patchMetaContent(field, key, value) {
  const absVal = value.replace(/"/g, '\\"');
  const patterns = [
    new RegExp(`(\\{"name":"${field}","content":")([^"]*)(\"\\})`, 'g'),
    new RegExp(`(\\{"property":"${field}","content":")([^"]*)(\"\\})`, 'g'),
  ];
  const needle = field === 'twitter:card' || field.startsWith('twitter:') ? 'name' : 'property';
  for (const re of patterns) {
    if (re.test(src)) {
      re.lastIndex = 0;
      src = src.replace(re, `$1${absVal}$3`);
      return;
    }
  }
  if (field.includes('image') && !field.includes('og:image')) {
    const re2 = new RegExp(`(\\{"name":"${field}","content":")([^"]*)(\"\\})`, 'g');
    if (re2.test(src)) {
      re2.lastIndex = 0;
      src = src.replace(re2, `$1${absVal}$3`);
    }
  }
}

const home = {
  ogTitle: homeRoute.ogTitle || 'Whispering Woods Journal',
  ogDescription: homeRoute.ogDescription || '',
  twitterTitle: homeRoute.twitterTitle || homeRoute.ogTitle || '',
  twitterDescription: homeRoute.twitterDescription || homeRoute.ogDescription || '',
};

src = src.replace(/"content":"summary"/g, `"content":"summary_large_image"`);
src = src.replace(
  /"content":"https:\/\/www\.whisperingwoodsweddings\.com\/images\/(384|512)-wwj-favicon\.png[^"]*"/g,
  `"content":"${imgAbs}?${q}"`,
);
src = src.replace(
  /"content":"\/images\/(384|512)-wwj-favicon\.png[^"]*"/g,
  `"content":"${imgAbs}?${q}"`,
);

for (const [prop, val] of Object.entries({
  'og:title': home.ogTitle,
  'og:description': home.ogDescription,
  'og:image': `${imgAbs}?${q}`,
  'twitter:title': home.twitterTitle,
  'twitter:description': home.twitterDescription,
  'twitter:image': `${imgAbs}?${q}`,
  image: `${imgAbs}?${q}`,
})) {
  const esc = val.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  const re =
    prop === 'image'
      ? /(\{"name":"image","content":")([^"]*)(")/g
      : prop.startsWith('og:')
        ? new RegExp(`(\\{"property":"${prop}","content":")([^"]*)(")`, 'g')
        : new RegExp(`(\\{"name":"${prop}","content":")([^"]*)(")`, 'g');
  if (re.test(src)) {
    re.lastIndex = 0;
    src = src.replace(re, `$1${esc}$3`);
  }
}

fs.writeFileSync(vitePath, src);
console.log('[wwj-og] patched vite page meta', { imgAbs });