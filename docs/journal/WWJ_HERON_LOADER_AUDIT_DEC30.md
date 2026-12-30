# Heron loader audit (Dec 30, 2026)

## Symptom

Wipe felt too fast; site sometimes **unscrollable / unclickable** after the animation.

## Root causes

| Issue | Fix |
|-------|-----|
| CSS **1.75s** vs user expectation **3s** | `--wwj-heron-wipe-duration: 3s` + `WIPE_MS = 3000` |
| **`window.load` remount** | Removed; single `__wwjHeronLoaderInit` + `DOMContentLoaded` once |
| **`html.wwj-loader-lock`** left on if `finish` skipped | `unlockScroll()` on finish, teardown, watchdog, `pageshow` (bfcache) |
| Overlay **z-index** after wipe | `is-done` → `pointer-events: none`; `is-teardown` → removed from DOM |
| **`will-change: clip-path`** | Dropped (compositor jank on some mobile Safari builds) |

## Verify

```bash
node scripts/audit-wwj-heron-loader.mjs
```

Prod: `https://www.whisperingwoodsweddings.com/?wwj_heron=1` (session key `wwj-heron-loader-v4`).

After wipe: `document.documentElement.classList.contains('wwj-loader-lock')` → **false**.