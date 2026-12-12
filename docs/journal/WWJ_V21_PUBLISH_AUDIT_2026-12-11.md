# WW Journal · v21 publish audit (2026-12-11)

**Repo · branch · Vercel:** `SP-Q26/ww` · `journal` · `ww-journal` → https://www.whisperingwoodsweddings.com

## WeWeb GitHub publish

| Check | Result |
|--------|--------|
| Remote commit | `d5f6eaa` · **v21 - vv** |
| Export `cacheVersion` | **21** (Home + Article page JSON) |
| Button sweep in export | `wwj-btn`, `btn-primary` UID, **Tour the Grounds**, centered `textAlign` |
| Shared stylesheet | `public/ww-style-shared-ad7b7bc9f4c5.css` · `.wwj-btn` rules present |
| Post catalog (git) | `public/wwj-posts.json` · **64** posts |
| `verify-wwj-public.mjs` | **ok** (hydrate patch present) |
| `postbuild.js` ensure block | Stripped in export · **Vercel** runs `restore-postbuild-wwj.mjs` in `vercel-build.sh` |

## Git follow-up (this commit)

- `docs/journal/JOURNAL_PROJECT_HEAD_PASTE.html` — v20 runtime bumps + `setHreflang()` IIFE (paste into WeWeb Project Head before **v22**)
- `docs/brand/WHISPERING_WOODS_CROSS_FACE_GUIDE.md` — cross-face enforcement reference

## Live smoke (post–v21 deploy)

| Check | Result |
|--------|--------|
| Home HTTP 200 | ok |
| `_wwcv=21` in shell | ok |
| Shared CSS `wwj-btn` | ok (2 rules) |
| `/wwj-posts.json` count 64 | ok |
| `/sitemap.xml` | ok (~65 journal URLs) |
| Sample article `/p/from-tour-to-i-do-booking-whispering-woods` | HTTP 200 |

### Gaps (Head not synced to git paste)

| Gap | Severity | Fix |
|-----|----------|-----|
| `wwj-article-seo.js` missing from live `<head>` | **P1** | Paste full block from `JOURNAL_PROJECT_HEAD_PASTE.html` · publish **v22** |
| Runtime `?v=2026-10-22` on bridge/hydrate scripts | **P2** | Same Head paste (`?v=20` or bump to `?v=21`) |
| `setHreflang()` / strip `weweb-preview.io` alternates | **P2** | Head IIFE in paste doc |
| **Tour the Grounds** label | CSR only | Confirmed in export JSON; not in prerendered HTML (expected) |

## Next operator step

1. WeWeb → Project → Custom code → **Head** — replace with `docs/journal/JOURNAL_PROJECT_HEAD_PASTE.html` (bump `?v=` to **21** if matching export).
2. Preview smoke → GitHub publish **v22**.
3. Re-run live curls for `wwj-article-seo` + hreflang on production.