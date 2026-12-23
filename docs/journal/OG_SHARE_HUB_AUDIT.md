# OG hub share card · branding audit (WWJ)

**Asset:** `public/images/og-share-home.jpg` (1200×630)  
**Manifest:** `config/og-share-creative.json`  
**Generator:** `scripts/generate-wwj-brand-assets.py`

## Alignment with site

| Dimension | Site canon | Hub card |
|-----------|------------|----------|
| Background | Linen `#F9F6F0` | Left panel linen + hairline grid |
| Type display | Cormorant Garamond 600 | Hook at 48px (embedded OFL) |
| Type UI | Montserrat 600 eyebrows/CTA | Eyebrow, subline, CTA, domain |
| Primary CTA | Gold fill · pine text · **2px** radius · ~44px | `Tour the grounds` · `btn_h` 44 · `btn_radius` 2 |
| Accent rule | Estate gold `#C49A5A` | Footer bar + mark border |
| Right visual | Pine depth `#141F19` / soft `#2A3D32` | Gradient panel + 512 mark |
| CTA clarity | Matches `WW_SITE_CONFIG.cta_label` / calendly tour | Single primary label — no duplicate headline on image |

## Layout / spacing (refined)

- **Gutter** 56px — matches discoverability hub spec used on sister projects.
- **Vertical rhythm:** brand lockup → 36px → eyebrow → 40px → hook (max 3 lines) → 8px → deck → 38px → **CTA** → footer domain.
- **Split:** ~588px editorial panel / photo panel; soft linen fade into estate panel (no hard seam).
- **On-image text:** kicker + one hook + short deck + CTA pill label only (<20% text area).

## Audits

```bash
npm run audit:og-share      # tokens, fonts, CTA, JPEG freshness
npm run audit:meta-preview  # 1200×630 + head tags
npm run share:build         # regen after copy/token edits
```

Production: include in `npm run audit:discoverability-prod` (home must reference `/images/og-share-home.jpg`).

## Regenerate

```bash
npm run og-fonts:sync   # once per machine / CI
npm run share:build
```

Commit `og-share-home.jpg` + `og-share-creative.json` whenever manifest `version` bumps.