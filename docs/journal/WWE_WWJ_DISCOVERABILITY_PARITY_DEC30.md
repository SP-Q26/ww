# WWE ↔ WWJ discoverability parity (Dec 30 snapshot)

Cross-lane audit after **WWE Dec 30 SEO/gallery swarm** and **WWJ Dec 22–23 discoverability + OG hub** ships.

| Lane | Repo · branch | Canonical host |
|------|----------------|----------------|
| **WWE** (Events) | `SP-Q26/WWE` · `main` | https://whisperingwoodsevents.com (apex; **www → 308**) |
| **WWJ** (Journal) | `SP-Q26/ww` · `journal` | https://www.whisperingwoodsweddings.com (**www** primary) |

## Overlap (shared pattern)

| Capability | WWE | WWJ |
|------------|-----|-----|
| `discovery.json` SSOT | `weweb/seo/discovery.json` | `config/wwj-discovery.json` |
| `summary_large_image` | ✅ | ✅ (head + og:sync) |
| `robots.txt` AI crawlers | ✅ | ✅ |
| `llms.txt` + sitemap entry | ✅ (5 routes + llms) | ✅ (68 posts + llms) |
| Vercel prebuild sync chain | `icons` → route OG → hub → discovery → build | `icons` → fonts → `brand:assets` → discovery → inject head |
| `audit:og-share` · `audit:meta-preview` | ✅ | ✅ |
| `audit:discoverability-prod` | ✅ (route-aware after Dec 30 patch) | ✅ |
| `SEARCH_AND_SOCIAL.md` | `docs/SEARCH_AND_SOCIAL.md` | `docs/journal/SEARCH_AND_SOCIAL.md` |
| Cross-face colors / CTA | Gold · 2px btn · Cormorant/Montserrat | Same (`WHISPERING_WOODS_CROSS_FACE_GUIDE.md`) |

## WWE-only (last ~24h on `main`)

- **Brand cutover** to `whisperingwoodsevents.com` (v108)
- **Per-route OG WebPs** (`og-route-*.webp`) + centre-crop pipeline · home canopy frame
- **`page-meta.v1.json`** destination keywords (Chicago / Milwaukee / Lake Geneva)
- **Gallery** Flickr justified grid, dual-aspect, lightbox, performance passes (v101–v104)
- **Hero** Streamable `/o/` mobile (v109) · intro curtain v112
- **Estate wayfind** gold WMO weather icons (v111)
- **Prerender** Deno 1.46 + jsdom map for Vercel SSR
- **Baseline doc:** `docs/events/WWE_FULL_SWARM_AUDIT_DEC30_2027.md`

## WWJ-only

- **68-post** catalog via `wwj-posts.json` (no WeWeb `journal_posts` MCP)
- **Per-slug** crawler HTML (`expand-wwj-article-meta.mjs`)
- **Single hub JPEG** `images/og-share-home.jpg` (journal editorial card; articles use post image at runtime)
- **Git Project Head inject** on every Vercel build

## Gaps to close (WWJ)

1. **Production OG asset** — ensure Vercel builds on `scripts/` + `config/` changes (`vercel-should-build-ww.sh`); confirm `/images/og-share-home.jpg` **200** after deploy.
2. **Meta cache** — Sharing Debugger scrape after live 1200×630 serves.
3. **Optional:** per-article OG WebPs (WWE-style) for top `leadSlug` posts only.

## Gaps to close (WWE)

1. **WeWeb paste** — export boot vs Head `2027.12.30.111` (`audit:mcp-git-parity`).
2. **GSC/Bing** — operator checklist in `docs/seo/GSC_BING_OPERATOR_DEC30_2027.md`.
3. **Gallery filter chips** — still off until manifest tags ship.

## Quick prod checks

```bash
# Events — route OG
curl -sS -A facebookexternalhit/1.1 https://whisperingwoodsevents.com/ | grep -m1 'og:image'

# Journal — hub JPEG
curl -sI https://www.whisperingwoodsweddings.com/images/og-share-home.jpg | head -1
curl -sS -A facebookexternalhit/1.1 https://www.whisperingwoodsweddings.com/ | grep -m1 'og:image'
```