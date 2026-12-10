/**
 * Merge docs/journal/JOURNAL_POSTS_TRAFFIC_EXPANDED_2026-12-09.json into public/wwj-posts.json
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'wwj-posts.json');
const batchPath = path.join(
  root,
  'docs/journal/JOURNAL_POSTS_TRAFFIC_EXPANDED_2026-12-09.json',
);

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const batch = JSON.parse(fs.readFileSync(batchPath, 'utf8'));
const incoming = Array.isArray(batch) ? batch : batch.posts || [];

const existing = new Set(catalog.slugs || []);
const added = [];

for (const post of incoming) {
  if (!post?.slug || existing.has(post.slug)) continue;
  catalog.posts.unshift(post);
  catalog.slugs.unshift(post.slug);
  existing.add(post.slug);
  added.push(post.slug);
}

if (!added.length) {
  console.log('[merge-wwj] no new slugs');
  process.exit(0);
}

catalog.count = catalog.posts.length;
catalog.generatedAt = '2026-12-09';
if (batch.leadSlug) catalog.leadSlug = batch.leadSlug;

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
console.log('[merge-wwj] added', added.length, added);