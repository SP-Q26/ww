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
node scripts/sync-wwj-landing.mjs
bash scripts/sync-wwj-og-fonts.sh
OG_JPG="public/images/og-share-home.jpg"
if python3 -c "import PIL" 2>/dev/null; then
  python3 scripts/generate-wwj-brand-assets.py
elif [ -s "$OG_JPG" ]; then
  echo "==> [vercel-build] skip brand PNG/JPG regen (PIL unavailable; git og-share-home.jpg)"
else
  echo "==> [vercel-build] Pillow required — install with break-system-packages (Vercel uv Python)"
  python3 -m pip install --quiet --break-system-packages Pillow
  python3 scripts/generate-wwj-brand-assets.py
fi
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
node scripts/audit-wwj-no-emdash.mjs
node scripts/audit-wwj-heron-loader.mjs
node scripts/audit-wwj-vision-inclusion.mjs
npm run build
node scripts/ensure-wwj-public-in-dist.mjs
node scripts/expand-wwj-article-meta.mjs
node scripts/patch-dist-og-meta.mjs
