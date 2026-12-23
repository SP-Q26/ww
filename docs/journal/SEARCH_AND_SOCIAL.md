# Search · Meta · X · Google AI — WW Journal

**Production:** https://www.whisperingwoodsweddings.com  
**Git:** `SP-Q26/ww` · branch `journal` · Vercel `ww-journal`

## After metadata / catalog changes

```bash
npm run qa:discovery          # includes share:build + audit:og-share + audit:meta-preview
# optional before ship:
npm run audit:discoverability-prod
npm run audit:social-crawlers
```

**Hub share card:** `npm run share:build` · manifest `config/og-share-creative.json` · JPEG `public/images/og-share-home.jpg` (1200×630, linen hub + 2px gold CTA · Montserrat + Cormorant embedded).

Vercel `scripts/vercel-build.sh` runs `icons:sync` → `discovery:sync` → `og:sync` → head inject → sitemap → local audits → build → per-slug article HTML for crawlers.

## Vercel domains · favicon

1. **Canonical host** is **www** (`config/wwj-discovery.json`). Apex `whisperingwoodsweddings.com` should **308** to www (`vercel.json` host redirect + dashboard domain primary).
2. **Favicon** — `/favicon.ico`, `/favicon.svg`, `/apple-touch-icon.png`, `/site.webmanifest` from `public/` (brand PNGs under `/images/`).
3. Dashboard **Settings → General → Project Icon** — optional; production deploy serves site-root favicons.

## One-time (browser)

| Step | URL |
|------|-----|
| Google Search Console | [search.google.com/search-console](https://search.google.com/search-console) · property `https://www.whisperingwoodsweddings.com` · verify via DNS TXT at registrar |
| Submit sitemap | `https://www.whisperingwoodsweddings.com/sitemap.xml` |
| URL inspection | `/`, lead article slug from `wwj-posts.json` `leadSlug` |
| Bing Webmaster | Same sitemap |
| Meta Sharing Debugger | [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug/) · scrape home + one `/p/…` article · **Scrape Again** after deploy |
| X Card Validator | [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator) · `summary_large_image` · set `twitter:site` in `config/wwj-discovery.json` when handle is fixed |
| Rich Results | [search.google.com/test/rich-results](https://search.google.com/test/rich-results) · WebSite + EventVenue on home |

**GSC verification token:** add as env or meta only when operator chooses — not committed.

## Git sources of truth

| Item | Location |
|------|----------|
| Host + schema | `config/wwj-discovery.json` |
| OG/Twitter defaults | `config/wwj-og-previews.json` + `npm run og:sync` (vite export meta) |
| Project Head (production) | `custom-code/wwj-project-head.html` + `inject-wwj-project-head.mjs` |
| robots + sitemap | `npm run sync:sitemap` → `public/` |
| LLM briefing | `public/llms.txt` |
| Article crawler HTML | `scripts/expand-wwj-article-meta.mjs` post-build |

## Hub card / branding audit

| Check | Command |
|-------|---------|
| Tokens · CTA · fonts · JPEG freshness | `npm run audit:og-share` |
| 1200×630 + head tags | `npm run audit:meta-preview` |
| Regenerate after copy/token change | `npm run share:build` |

## Known limits
- `POST /api/subscribe` may 503 until Vercel webhook env is set — unrelated to indexing.
- WeWeb canvas Head should mirror `custom-code/wwj-project-head.html` for editor preview parity.