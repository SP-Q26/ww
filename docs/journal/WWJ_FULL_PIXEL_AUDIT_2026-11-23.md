# WW Journal · full pixel audit (breakpoint · font · shading · speed · loading · asset · git)

**Canon:** `SP-Q26/ww` · branch **`journal`** @ **`45bf4e3`**  
**Vercel:** **`ww-journal`** → https://www.whisperingwoodsweddings.com  
**WeWeb export:** **v18** (`cacheVersion` 18 in `public/data/*.json`)  
**Audit date:** 2026-11-23  
**Method:** git worktree `~/ww-journal-wt` + live HTML/CSS/headers + compiled export CSS

---

## Executive summary

| Area | Grade | Blocker? |
|------|-------|----------|
| Breakpoints | B | No — one custom 640px vs WeWeb 767px on tour drawer |
| Typography | B+ | No — stack is coherent; Google Fonts load is heavy |
| Shading / depth | A− | No — consistent pine/gold/cream tokens |
| Speed / loading | C+ | **Soft** — duplicate fetches, full Inter 100–900, large page JSON |
| Assets | B | **Soft** — prod Head missing `wwj-article-seo.js` |
| Git / deploy | A− | No — gate + lockfile fixed; local `index.html`/`p/` untracked noise |

---

## 1. Breakpoints (every rule)

### WeWeb platform (source of truth)

From `src/_common/helpers/styleCompiler/breakpoints.ts`:

| Name | Media query | Desktop range |
|------|-------------|---------------|
| `default` | (none) | ≥992px |
| `tablet` | `max-width: 991px` | 768–991px |
| `mobile` | `max-width: 767px` | ≤767px |

### Home compiled page CSS (`81e5d604…`)

File: `src/pages/styleCompiler/ww-style-page-81e5d604-f110-4cc1-b384-b2728c3bd483.css` (~150 KB).

Unique `@media` in file: **`max-width: 991px`**, **`max-width: 767px`**, plus range queries **`min-width: 992px`**, **`min-width: 768px`** (style-compiler mutual exclusion).

Layout tokens observed:

- Shared container max: **`960px`** (`--b709145f…` fallback in shared CSS)
- Utility caps: **480px**, **700px** on specific blocks (shared + page)

### Git runtime pack (public/)

| File | Breakpoint | Notes |
|------|------------|-------|
| `wwj-wildlife-train.css` | **767px** | Slows marquee: `--wwj-train-speed` 48s → **62s** |
| `ww-tour-modal.css` | **640px** | Drawer width / padding — **does not match WeWeb 767** |
| `ww-style-shared-c16382704dcf.css` | 991 / 767 | Aligns with export |

### Findings

1. **Tour modal @640px** — drawer reflows between 641–767px as “desktop” drawer while deck/filters already use mobile layout. **P2:** change to `@media (max-width: 767px)` for parity.
2. **No custom 991 overrides** in public CSS (correct — canvas owns tablet).
3. **Swipe deck** — horizontal scroll; home workflow syncs `deck_active_index` on scroll (no extra breakpoint logic in git).

---

## 2. Typography (every family · size · weight)

### Loaded faces (live prod HTML)

```html
Inter:wght@100..900          (preload → stylesheet)
Cormorant Garamond:500,600 + italics
Montserrat:500,600
```

**Issue (speed):** Inter requests **all weights 100–900**; compiled UI uses **400, 500, 600** only (+ occasional 13–22px sizes). **P1:** narrow Google Fonts URL to used weights (e.g. `400;500;600`).

### Role map (compiled home + runtime)

| Role | Family | Typical size / line-height |
|------|--------|---------------------------|
| Display / deck titles | Cormorant Garamond | 600 **22px / 1.25** |
| Body / dek | Inter | 400 **15px / 1.5** |
| Labels / meta / pills | Inter | 500–600 **12–13px / 1.4** |
| Muted meta | Inter | 400 12px; color token ~**62%** opacity on `#2c2c2c` |
| Tour modal headline | Cormorant Garamond | CSS module |
| Tour modal UI | Montserrat + Inter | 500–600 labels |
| Wildlife train | Inter | 12px track copy; gold accent |

`--ww-default-font-family` fallback: **`Cormorant Garamond`** on headings.

### FOUT / CLS

Fonts use **preload + onload rel=stylesheet** pattern (non-blocking). No `font-display` in git control (served by Google). **Acceptable**; subsetting weights reduces bytes more than `font-display` tweaks.

---

## 3. Shading · color · motion (every shadow · gradient)

### Brand tokens (recurring)

| Token | Hex / value | Where |
|-------|-------------|-------|
| Pine | `#1e2d24` / `#141f19` | theme-color, train, tour |
| Gold | `#c49a5a` | accents, engine dot, tour CTA |
| Linen / cream | `#f9f6f0`, `#d6cdc2` | tour copy |
| Rail / chips | `rgba(30,45,36,0.08–0.12)` | pill backgrounds |
| Muted text | `rgba(44,44,44,0.62)` | meta lines |
| Border | `rgba(44,44,44,0.1)` | cards |

### Card depth (home deck — repeated pattern)

- Default: `box-shadow: 0 2px 8px #1e2d2408, 0 10px 28px #1e2d240d`
- Hover/active lift: `0 10px 24px #1e2d2414`
- Transition: **transform / box-shadow / border-color 0.15s ease**

### Tour modal

- Backdrop: **blur(6px)** + opacity fade **0.35s** cubic-bezier(0.16, 1, 0.3, 1)
- Panel: `box-shadow: -24px 0 64px rgba(0,0,0,0.45)`
- Gold **linear-gradient** rules on header rule / CTA ring

### Wildlife train

- Edge **mask-image: linear-gradient** (fade left/right)
- Infinite scroll: **`wwj-wildlife-roll`** — **48s** desktop, **62s** ≤767px
- `prefers-reduced-motion: reduce` → animation disabled (train + tour)

### Pixel verdict

Palette and elevation are **consistent** across canvas + git pack; no rogue purple/flat Material drift.

---

## 4. Speed · loading · network

### Critical path (home, prod 2026-11-23)

| Stage | What | Size (approx) |
|-------|------|----------------|
| HTML | `index.html` shell | **10.4 KB** |
| Vue SPA | `entry-client-*.js` + modules | **~1.1 KB** entry + chunks |
| Shared CSS | `ww-style-shared-c16382704dcf.css` | **22.6 KB** |
| Page CSS | Injected / page bundle (export) | up to **~150 KB** home rules in git compiler output |
| Fonts | 3 Google CSS + font files | **Heavy** (Inter 18 weights) |
| Runtime pack | 7 defer + 4 sync scripts | **~32.5 KB** JS + **~9.5 KB** CSS (tour + train) |
| Catalog | `/wwj-posts.json` | **64 KB** |
| Wildlife feed | `/wwj-wildlife-sightings.json` | **772 B** |

### Duplicate / parallel fetches

Multiple scripts fetch **`/wwj-posts.json`** on same navigation:

- `wwj-posts-hydrate.js` (eager + manifest path)
- `wwj-root-router.js` (prefetch)
- `wwj-feed-story-count.js`
- `wwj-article-seo.js` (when loaded)

**P2:** share one cached promise on `window.__wwjPostsCatalogPosts` (hydrate already sets this; others should read before fetch).

### Hydrate timing

- `wwj-posts-hydrate.js` **defer** + Pinia **`resetVariables` patch** → 46 posts after route changes
- Event: **`wwj-posts-hydrated`** → field-notes, feed count, article SEO
- Build gate: `scripts/verify-wwj-public.mjs` requires **≥5500 B** + `resetVariables` string

### Cache headers (Vercel)

- `/wwj-*`, `/ww-tour-*`, `/ww-journal-*`: **`max-age=0, must-revalidate`** (correct for git-owned runtime)
- HTML: **`must-revalidate`** (no stale shell)

### WeWeb export JSON weight (not all downloaded on first paint)

- `public/data/81e5d604…json` (home): **~308 KB** in repo — used at runtime by SPA router, not full initial download
- Article page data JSON: **~67 KB**

---

## 5. Assets (inventory · prod vs git)

### `public/` runtime pack (git)

| File | Bytes | Role |
|------|------:|------|
| `wwj-posts-hydrate.js` | 6381 | 46-post variable + resetVariables |
| `wwj-wildlife-train.js` | 6041 | Marquee mount / SPA rescan |
| `ww-tour-modal.js` | 4724 | Calendly drawer |
| `wwj-root-router.js` | 2686 | /home, slash, link normalize |
| `wwj-article-seo.js` | 3013 | Per-guide `<title>` / OG |
| `wwj-feed-story-count.js` | 2889 | Feed H2 count |
| `wwj-field-notes-week.js` | 2497 | Week label |
| `ww-journal-bridge.js` | 2350 | Tour trigger bridge |
| `wwj-spa-hooks.js` | 1654 | (if referenced) |
| `ww-journal-site-config.js` | 265 | Calendly URL config |
| `ww-tour-modal.css` | 6337 | |
| `wwj-wildlife-train.css` | 3207 | |
| `ww-style-shared-c16382704dcf.css` | 22579 | Cross-page utilities |
| `wwj-posts.json` | 63943 | 46 posts catalog |
| `public/images/*` | **~440 KB** | Favicon ladder 48–512 |

### Live Project Head vs git paste

Reference: `docs/journal/JOURNAL_PROJECT_HEAD_PASTE.html` (**`?v=18`**).

**Prod home HTML (observed):**

- Script query:** `?v=2026-10-22`** (stale cache-bust vs doc)
- **Missing** `<script src="/wwj-article-seo.js" …>` → article pages keep **generic** `<title>` / `og:title` in static HTML (SEO script exists on origin **3013 B** but not wired in canvas Head)
- **hreflang** still points to **WeWeb preview** `49bf8d2b…weweb-preview.io` on home **and** article template — **P0 SEO/i18n hygiene** (override in Head or republish SEO settings)

### Favicon

Git + paste: `/images/48-wwj-favicon.png`, `192`, apple-touch. Prod also serves `favicon.ico?_wwcv=18`.

---

## 6. Git · deploy · hygiene

### Branch state

```
journal @ 45bf4e3 (synced origin/journal)
Untracked: index.html, p/  (local export artifacts — do not commit)
```

### Recent deploy-related commits

| SHA | Subject |
|-----|---------|
| 45bf4e3 | Vercel gate: build on lockfile / should-build changes |
| 62390c1 | package-lock sync (Node 26 npm ci) |
| 524cb7a | public bump to trigger export build |
| d638bb4 | robots, sitemap generator, wwj-article-seo |
| ba4e160 | `/p/%3Aparam` rewrite |

### CI / verify chain (`scripts/vercel-build.sh`)

1. `npm ci`
2. `restore-postbuild-wwj.mjs`
3. `generate-wwj-seo-static.mjs` → prod robots/sitemap in `public/` + `dist/`
4. `verify-wwj-public.mjs`
5. `npm run build` + postbuild ensure dist copy

### Drift risks

| Risk | Mitigation |
|------|------------|
| WeWeb strips postbuild ensure block | `restore-postbuild-wwj.mjs` |
| Docs-only commit skips Vercel | Gate builds on `public/`, lockfile, gate script |
| Canvas Head ≠ git paste | Pre-publish checklist `SWARM_FINAL_PRE_PUBLISH_2026-10-22.md` |
| 1-post `journal_posts` after route | hydrate `resetVariables` patch |

---

## 7. Checklist (priority order)

### P0 — ship in WeWeb Head + publish v19

- [ ] Paste full **`JOURNAL_PROJECT_HEAD_PASTE.html`** (include **`wwj-article-seo.js?v=19`**)
- [ ] Remove or override preview **hreflang** links to production origin
- [ ] Align cache-bust query (`?v=19` or `_wwcv` match export)

### P1 — performance

- [ ] Subset Google Fonts (Inter **400;500;600** only; drop 100–900)
- [ ] Deduplicate `/wwj-posts.json` fetches across runtime scripts

### P2 — pixel parity

- [ ] `ww-tour-modal.css`: **640px → 767px** to match WeWeb mobile
- [ ] Re-verify tour drawer + deck at **768px** and **390px** viewports

### P3 — housekeeping

- [ ] `.gitignore` or cleanup untracked `index.html`, `p/` in worktree
- [ ] Search Console: sitemap already production (47 URLs) — recrawl after Head fix

---

## 8. Smoke commands (repeat audit)

```bash
curl -sI https://www.whisperingwoodsweddings.com/wwj-posts-hydrate.js | grep content-length
curl -s https://www.whisperingwoodsweddings.com/robots.txt
curl -s https://www.whisperingwoodsweddings.com/sitemap.xml | grep -c '<loc>'
curl -s https://www.whisperingwoodsweddings.com/ | grep -E 'hreflang|wwj-article-seo'
curl -s https://www.whisperingwoodsweddings.com/p/great-white-heron-east-shallows | grep '<title>'
```

**Expected after P0:** article `<title>` reflects post slug (via `wwj-article-seo.js`); hreflang uses `www.whisperingwoodsweddings.com`.

---

*End audit.*