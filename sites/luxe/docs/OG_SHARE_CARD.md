# Whispering Woods Luxe · OG hub share card

**Canonical SVG:** `public/og/og-hub-card.svg` · mirrored to `public/og-image.svg`  
**Social raster:** `public/og-image.jpg` (+ `og-image.png`) via `icons:sync`  
**Tokens:** `config/og-brand.json` · aligned to `wwluxe-shared.css` + hero `#141f19`

## Brand alignment

| Element | Site token | Share card |
|---------|------------|------------|
| Canvas | `--wwl-cream` `#f3ede4` | Diagonal cream gradient |
| Hero card | `#141f19` (hero boot) | Forest gradient card · 18px radius |
| Border | gold hairline | `rgba(198, 161, 91, 0.38)` |
| Primary CTA | `.wwl-btn` gold pill | Gradient `#d4b88a → #c4a574 → #a68858` · uppercase · ink text |
| Secondary CTA | ghost / outline | Gold stroke pill · cream label |
| Chips | sage accent | `--wwl-sage` dot + soft fill |
| Serif headline | Cormorant Garamond | Embedded woff2 |
| UI sans | DM Sans | Embedded woff2 |

## Layout / CTA clarity

- **Eyebrow → serif title → sans subtitle** with clear vertical rhythm (56px title, 26px subtitle).
- **Divider** before proof chips so link-preview crop keeps the date line visible.
- **Chips:** estate · price · retainer — scannable before action.
- **Primary:** `SECURE MY SPOT` — single gold action (matches modal CTAs).
- **Secondary:** `VIEW PRICING` — outlined pill, 16px gap, same row.
- **Tagline** below buttons (not competing with CTAs).
- **Domain** right-aligned in gold footer.

## Commands

```bash
cd ~/ww/sites/luxe
npm run og:hub              # rebuild SVG from og-brand.json
npm run icons:sync          # rasterize → og-image.jpg for Meta/X
npm run audit:og-share      # token + font + CTA audit
npm run audit:discoverability
```

**WeWeb home** `og:image` should use `https://whisperingwoodsluxe.com/og-image.jpg` (Page SEO · publish after Vercel deploy).

Operator validators: [SEARCH_AND_SOCIAL.md](../SEARCH_AND_SOCIAL.md)