# WW Journal · vision & inclusion (Design house)

Fleet contract aligned with **HeliosGrid** `data-vision` and **AJN** `data-aj-vision` (WWJ uses the shared attribute below).

## HTML contract

| Item | Value |
|------|--------|
| Root attribute | `data-vision="default"` \| `data-vision="cb-safe"` on `<html>` |
| Storage key | `localStorage['vision-mode']` → `default` \| `cb-safe` |
| Early read | Inline script in `custom-code/wwj-project-head.html` (before CSS) |
| Assets | `public/wwj-vision-inclusion.css` · `public/wwj-vision.js` |
| Toggle | Fixed **Vision mode** button (bottom-right), `aria-pressed` |
| Skip link | **Skip to main content** → `#app` (`role="main"`) |

## Border cue legend (not color alone)

| Pattern | Meaning |
|---------|---------|
| Solid left border | Primary / live (e.g. wildlife ledger **Live on forty acres**) |
| Dashed left border | Secondary / storage (e.g. pinned AI contest kicker) |
| Dotted left border | Idle / track |
| Wavy underline | Warning |

Classes: `wwj-cue--live`, `wwj-cue--primary`, `wwj-cue--secondary`, `wwj-cue--idle`, `wwj-cue--warn`.

## CB-safe mode

- Accent tokens shift toward neutrals (`--wwj-color-gold`, `--wwj-color-sage`).
- Optional mono wash: `grayscale(0.92) contrast(1.05)` on `#app.wwj-site-main` only.
- Wash **off** when `prefers-reduced-motion: reduce` or `prefers-contrast: more` (border cues only).

## Contrast (WCAG AA)

| Pair | Target | Notes |
|------|--------|--------|
| Body text `#2c2623` on linen `#f9f6f0` | ≥ 4.5:1 | Pass |
| UI kickers `--wwj-color-kicker-contrast` on linen | ≥ 4.5:1 | Pass (P0 fix Jan 2026) |
| Decorative gold `#c49a5a` on linen (large display) | ≥ 3:1 large | **P1**: monitor hero/display-only gold; do not use for small text |

## Audit

```bash
node scripts/audit-wwj-vision-inclusion.mjs
```

Runs on Vercel build with other WWJ audits.

## Manual checklist (preview smoke)

1. Hard refresh home: `data-vision` matches last toggle.
2. Toggle **CB-safe cues on** → wildlife strip + contest pin show border cues; page remains readable.
3. Tab from skip link → nav → in-page links → vision toggle (`:focus-visible` ring).
4. `prefers-reduced-motion` on: no grayscale wash; cues remain.

## Fleet references

- Pattern: `J/docs/patterns/DESIGN_HOUSE_VISION_INCLUSION.md`
- HeliosGrid: `heliosgrid/frontend/src/index.css` (`data-vision` / `data-hg-vision`)
- AJN: `localStorage['aj-vision-mode']`, `data-aj-vision`