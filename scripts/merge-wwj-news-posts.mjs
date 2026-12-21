/**
 * Merge docs/journal/JOURNAL_POSTS_NEWS_*.json batches into public/wwj-posts.json
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'wwj-posts.json');
const docsDir = path.join(root, 'docs', 'journal');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
const batches = fs
  .readdirSync(docsDir)
  .filter((f) => f.startsWith('JOURNAL_POSTS_NEWS_') && f.endsWith('.json'))
  .sort();

const existing = new Set(catalog.slugs || []);
const added = [];

for (const file of batches) {
  const batch = JSON.parse(fs.readFileSync(path.join(docsDir, file), 'utf8'));
  const incoming = Array.isArray(batch) ? batch : batch.posts || [];
  for (const post of incoming) {
    if (!post?.slug || existing.has(post.slug)) continue;
    catalog.posts.unshift(post);
    catalog.slugs.unshift(post.slug);
    existing.add(post.slug);
    added.push(post.slug);
  }
  if (batch.leadSlug && added.length) catalog.leadSlug = batch.leadSlug;
}

if (!added.length) {
  console.log('[merge-wwj-news] no new slugs');
  process.exit(0);
}

catalog.count = catalog.posts.length;
catalog.generatedAt = new Date().toISOString().slice(0, 10);

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
console.log('[merge-wwj-news] added', added.length, added);