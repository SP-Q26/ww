/**
 * Serves branded 1200×630 OG JPEG from git public/ (until WeWeb media hosts the asset).
 */
import fs from 'node:fs';
import path from 'node:path';

export const config = { api: { bodyParser: false } };

export default function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }

  const jpg = path.join(process.cwd(), 'public', 'og-image.jpg');
  const png = path.join(process.cwd(), 'public', 'og-image.png');
  const file = fs.existsSync(jpg) ? jpg : png;
  if (!fs.existsSync(file)) {
    return res.status(503).json({ error: 'og_asset_missing', hint: 'npm run og:hub && npm run icons:sync' });
  }

  const ct = file.endsWith('.png') ? 'image/png' : 'image/jpeg';
  res.setHeader('Content-Type', ct);
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=604800');
  if (req.method === 'HEAD') return res.status(200).end();
  res.status(200).end(fs.readFileSync(file));
}