#!/usr/bin/env node
/**
 * Per-slug static HTML under dist/p/{slug}/ for crawler-grade OG/Twitter (SPA shell fallback remains).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config', 'wwj-discovery.json'), 'utf8'));
const host = cfg.primaryHost.replace(/\/+$/, '');
const postsPath = path.join(root, 'public', 'wwj-posts.json');

if (!fs.existsSync(dist)) {
  console.warn('[wwj-article-meta] dist missing — skip');
  process.exit(0);
}

const templateCandidates = [
  path.join(dist, 'p', '%3Aparam', 'index.html'),
  path.join(dist, 'p', ':param', 'index.html'),
];
const templatePath = templateCandidates.find((p) => fs.existsSync(p));
if (!templatePath) {
  console.warn('[wwj-article-meta] no article shell in dist — skip');
  process.exit(0);
}
const template = fs.readFileSync(templatePath, 'utf8');

const body = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
const posts = Array.isArray(body) ? body : body.posts || [];

function absImage(url) {
  const fallback = `${host}/images/og-share-home.jpg`;
  if (!url) return fallback;
  if (url.startsWith('http')) return url;
  return host + (url.startsWith('/') ? url : `/${url}`);
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

let wrote = 0;
for (const post of posts) {
  if (!post?.slug) continue;
  const slug = post.slug;
  const title = post.title || post.listTitle || cfg.articleShell.fallbackTitle;
  const desc = (post.dek || post.hook || cfg.articleShell.fallbackDescription).trim();
  const shortDesc = desc.length > 160 ? `${desc.slice(0, 157)}…` : desc;
  const docTitle = `${title} · Whispering Woods Journal`;
  const canon = `${host}/p/${encodeURIComponent(slug)}`;
  const img = absImage(post.image || post.hero_image);
  const imgAlt = `${title} · Whispering Woods Journal, Harvard IL`;
  const kwParts = [
    'whispering woods journal',
    'harvard il wedding',
    'private estate illinois',
    'lake geneva weddings',
    post.pillar,
    ...(post.tags || []),
    slug.replace(/-/g, ' '),
  ].filter(Boolean);
  const keywords = kwParts.join(', ');

  let html = template;
  html = html.replace(/<meta name="twitter:card" content="summary"\s*\/?>\s*/gi, '');
  html = html.replace(
    /<meta[^>]+(?:384|512)-wwj-favicon[^>]+>\s*/gi,
    '',
  );
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(docTitle)}</title>`);
  html = setOrInsertMeta(html, 'name', 'description', esc(shortDesc));
  html = setOrInsertMeta(html, 'name', 'keywords', esc(keywords));
  html = setOrInsertMeta(html, 'property', 'og:title', esc(title));
  html = setOrInsertMeta(html, 'property', 'og:description', esc(shortDesc));
  html = setOrInsertMeta(html, 'property', 'og:type', 'article');
  html = setOrInsertMeta(html, 'property', 'og:url', canon);
  html = setOrInsertMeta(html, 'property', 'og:site_name', 'Whispering Woods Journal');
  html = setOrInsertMeta(html, 'property', 'og:image', img);
  html = setOrInsertMeta(html, 'property', 'og:image:secure_url', img);
  html = setOrInsertMeta(html, 'property', 'og:image:alt', esc(imgAlt));
  html = setOrInsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setOrInsertMeta(html, 'name', 'twitter:title', esc(title));
  html = setOrInsertMeta(html, 'name', 'twitter:description', esc(shortDesc));
  html = setOrInsertMeta(html, 'name', 'twitter:image', img);
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(" id="wwj-canonical")/,
    `$1${canon}$2`,
  );

  const outDir = path.join(dist, 'p', slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
  wrote += 1;
}

console.log('[wwj-article-meta] wrote per-slug shells', { wrote, template: path.basename(path.dirname(templatePath)) });

function setOrInsertMeta(html, attr, key, value) {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*" */?>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${value}" />`;
  if (re.test(html)) return html.replace(re, tag);
  return html.replace('</head>', `  ${tag}\n</head>`);
}