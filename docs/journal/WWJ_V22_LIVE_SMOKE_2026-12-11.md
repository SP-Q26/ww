# WW Journal · v22 live smoke (2026-12-11)

**Deploy:** `SP-Q26/ww` · `journal` · `c2686c9` (`v22 - vvvv`) · Vercel **`ww-journal`**

## Git / build

| Check | Result |
|--------|--------|
| `cacheVersion` | **22** |
| `verify-wwj-public.mjs` | pass |
| Local branch | synced with `origin/journal` |

## Production smoke

| URL | HTTP | Notes |
|-----|------|--------|
| `/` | 200 | `_wwcv=22`, shared CSS hash live |
| `/wwj-posts.json` | 200 | **64** posts |
| `/sitemap.xml` | 200 | 65 URLs |
| `/p/from-tour-to-i-do-booking-whispering-woods` | 200 | — |

## Head / SEO (export `scripts.head` in v22)

| Signal | Expected (git paste) | Live v22 |
|--------|----------------------|----------|
| Comment banner | `64 posts` · catalog hydrate | **`Slim head` · 46 posts** (stale canvas) |
| `wwj-article-seo.js` | present | **missing** |
| `setHreflang` / `syncSeoUrls` IIFE | present | **missing** (inline hydrate-only script) |
| Runtime `?v=` | `22` | still **`2026-10-22`** |
| Prerender `hreflang` | www (ideal) or fixed at runtime | **`weweb-preview.io`** still in static HTML |
| `#wwj-canonical` | yes | yes |

**Conclusion:** v22 canvas Head still had the legacy **Slim** inline hydrate block. **Git SSOT:** `custom-code/wwj-project-head.html` (no post counts; `wwj-posts-hydrate.js` reads `/wwj-posts.json`). Vercel runs `scripts/inject-wwj-project-head.mjs` before build. Mirror the same file in WeWeb Project Head when publishing.

## Verify after v23

```bash
curl -sS https://www.whisperingwoodsweddings.com/ | grep -E 'wwj-article-seo|setHreflang|64 posts|Slim head|weweb-preview'
```

Pass: `wwj-article-seo`, `setHreflang`, `64 posts`; fail: `Slim head`, preview hreflang in **initial** HTML (runtime IIFE should still strip preview after load).