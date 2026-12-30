#!/usr/bin/env bash
# WW Journal — one npm ci per deploy (Vercel otherwise runs install + vercel build install ≈10m).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

export NPM_CONFIG_FUND=false
export NPM_CONFIG_AUDIT=false
export NPM_CONFIG_PREFER_OFFLINE=true

npm ci --no-progress
node scripts/sync-wwj-icons.mjs
bash scripts/sync-wwj-og-fonts.sh
if ! python3 -c "import PIL" 2>/dev/null; then
  echo "==> [vercel-build] installing Pillow for OG hub asset"
  python3 -m pip install --quiet Pillow
fi
python3 scripts/generate-wwj-brand-assets.py
node scripts/sync-wwj-discovery.mjs
node scripts/sync-wwj-og.mjs
node scripts/inject-wwj-project-head.mjs
node scripts/write-wwj-build-stamp.mjs
node scripts/restore-postbuild-wwj.mjs
node scripts/generate-wwj-seo-static.mjs
node scripts/verify-wwj-public.mjs
node scripts/audit-wwj-og.mjs
node scripts/audit-wwj-ai-discoverability.mjs
node scripts/audit-og-share.mjs
node scripts/audit-wwj-meta-preview.mjs
npm run build
node scripts/ensure-wwj-public-in-dist.mjs
node scripts/expand-wwj-article-meta.mjs
node scripts/patch-dist-og-meta.mjs
