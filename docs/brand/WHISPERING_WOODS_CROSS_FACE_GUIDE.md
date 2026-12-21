# Whispering Woods · cross-face brand system

**Purpose:** Single enforcement reference for **WWE** (events / buyouts), **WWL** (senior portraits / heirlooms), and **WWJ** (editorial journal).  
**Sources:** `WWE/weweb/ww-brand.css` · WW Venue WeWeb DS (`cbd9a95f-…`) guidelines · WhisperingWoodsLUXE DS (`1b8147da-…`) · ww Journal DS (`49bf8d2b-…`) · `docs/luxe/PRICING_POSITIONING_SPEC.md`.

**Use when:** WeWeb AI elevation, new sections, git Head/CSS, or copy review on any of the three doors.

**Eco-luxe voice (internal):** `docs/brand/ECO_LUXE_NOTES.md`

---

## 1 · Estate faces (one property, three doors)

| Face | Role | Primary host | WeWeb project |
|------|------|----------------|---------------|
| **WWE** | Private weekend buyouts · tours · integrity | whisperingwoodsevents.com (Vercel/WWE `main`) | WW Venue |
| **WWL** | Class-of senior estate days · keepsakes | whisperingwoodsluxe.com | WhisperingWoodsLUXE |
| **WWJ** | Field notes · guides · SEO journal | whisperingwoodsweddings.com | ww Journal |

**Shared facts (always true in copy):** 40 private acres · Harvard, IL (McHenry / Lake Geneva corridor) · family-stewarded estate · three doors, same ground (WWE buyouts · WWL seniors · WWJ editorial).

**Cross-links:** Journal → WWE/WWL with `utm_source=ww_journal` on outbound CTAs in catalog JSON. WWE footer universe: Luxe + Journal URLs text-only where zero-dropoff applies.

---

## 2 · Color canon

### Core palette (all faces)

| Token name | Hex | Use |
|------------|-----|-----|
| **Pine** | `#1E2D24` | Primary UI fill, headings on linen |
| **Pine deep** | `#141F19` | Hero overlay, footer shell, sticky glass |
| **Pine soft** | `#2A3D32` | Hover soft pine, dark forest body on linen |
| **Linen** | `#F9F6F0` | Default page background |
| **Paper** | `#FAF6F0` | WWJ alternate warm paper (≈ linen; do not introduce third neutrals) |
| **Alabaster** | `#FFFFFF` / warm `#FCFBF8` | Card surfaces, pressed state fill |
| **Bark** | `#2C2623` | Body text on linen |
| **Gold (estate)** | `#C49A5A` | Primary accent · eyebrows · rules · CTA default fill |
| **Gold luxe** | `#C6A15B` | WWL retail accent only; do not replace estate gold on WWE/WWJ |
| **Sage** | `#8A9A86` (WWE) · `#7B8E7A` (WWJ) | Field / green pillar; spring seasonal accent |
| **Border linen** | `#E5DFD5` | Hairlines on light |
| **Gold hairline** | `rgba(196,154,90,0.28)` | Card borders default |
| **Gold border strong** | `rgba(196,154,90,0.48–0.58)` | Hover card border |
| **Muted** | `rgba(44,44,44,0.62)` or pine-muted | Meta, captions |

### Seasonal accents (WWE runtime · optional elsewhere)

| Season | Accent | Tint (deep sections) |
|--------|--------|-------------------------|
| Default / summer | `#C49A5A` | `#1E2D24` |
| Spring | `#8A9A86` | `#1A2B22` |
| Autumn | `#B86B32` | `#241A14` |

**Rule:** Season shifts **accent + tinted section shells**, not random new hues. No bright mint, no purple gradients, no Material default blue.

### WCAG on linen

Use deepened-on-linen tokens for eyebrows on `#F9F6F0` / `#FFFFFF`:

- gold-on-linen `#86612A`
- sage-on-linen `#4B6348`
- copper-on-linen `#8C4B1F`

---

## 3 · Typography

### Font stack (canon)

| Role | Family | Weights loaded |
|------|--------|----------------|
| **Display** | Cormorant Garamond, Georgia, serif | 400, 500, 600 + italic 400–500 where needed |
| **Kicker / eyebrow / button** | Montserrat, system-ui, sans-serif | 400, 500, **600** (500 for large kickers; 600 for eyebrows & CTAs) |
| **Body** | Inter, system-ui, sans-serif | **400, 500, 600** only on new work (WWE may keep 300 for subline) |

**Google Fonts link (WWE canon — copy for new Head pastes):**

```text
Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400
Montserrat:wght@400;500;600
Inter:wght@400;500;600
```

**WWL legacy:** Playfair Display exists on Luxe default theme. **New Luxe sections:** Cormorant parity lock (no new Playfair H1). Retire Playfair on funnel pages over time.

**WWJ fix:** Design tokens `kicker` / `eyebrow` must use **Montserrat**, not Cormorant (audit `typography/kicker` binding).

### Type scale (unified roles)

| Role | WWE / WW Venue | WWL (target) | WWJ (target) |
|------|----------------|--------------|--------------|
| **Hero display** | Cormorant 500 · 2.25–2.5rem · lh 1.12–1.2 | Cormorant 500 · 2.75rem H1 → align to 2.25rem | Cormorant 600 · 36px / 2.25rem hero |
| **Section H2** | Cormorant 500 · **1.95rem** · ls 0.16rem · lh 1.3 | Section 2rem → **1.95rem** | display-h2 **1.5rem** → **1.95rem** for parity sections |
| **Card H3** | Cormorant 500 · **1.3rem** · lh 1.3 | align | article titles in cards |
| **Body** | Inter 400 · **1rem / lh 1.65** | Inter 1rem / 1.6–1.65 | Inter 400 · **17px / 1.55** OK for **longform article body only** |
| **Subhead** | Inter 300–400 · 1.05–1.125rem | Hero subhead 1.25rem | dek intro · muted |
| **Eyebrow** | Montserrat 600 · **0.75rem** · ls **0.25em** · uppercase | same | eyebrow token · 11px · ls ~0.14–0.25em |
| **Meta / caption** | Inter 400–500 · 0.8125–0.875rem | — | meta **13px** |
| **Nav micro** | Montserrat 500 · 0.52rem | same | — |
| **Wordmark** | Cormorant 500 · ~22px | — | wordmark token |

**Display weight:** Cormorant **500** for headings on WWE/WWL; WWJ may use **600** only if entire journal shifts together (prefer 500 for cross-face match).

### Eyebrow + section header pattern (WWE)

Every major section:

1. Montserrat eyebrow (uppercase, tracked, seasonal or gold-on-linen)
2. Cormorant H2 (1.95rem, period at end of thought)
3. **40×1px** gold hairline rule `#C49A5A` (optional on WWJ feed bands)

---

## 4 · Spacing & layout

### Spacing tokens (shared semantics)

| Token | Value | Use |
|-------|-------|-----|
| **gutter** | 20px | Horizontal page padding mobile/tablet |
| **stack-gap** | 24px | Vertical gap between stack items |
| **sticky-offset** | 12px | Dock / sticky inset |
| **touch-target-min** | **44px** | All tap targets (Apple HIG) |
| **section-y** | `clamp(64px, 12vw, 96px)` | Section vertical padding (WWE) |
| **section padding** | 4rem | Legacy WWE token |
| WWJ **xs / sm / md / lg / xl / 2xl** | 8 / 16 / 24 / 32 / 48 / 64px | Map to stack-gap + section-y where possible |
| WWJ **sticky-clear** | 96px | Fixed header clearance |
| WWJ **index-max** | 960px | Home rail |
| WWJ **article-max** | 680px | Article column |

### Layout rails

| Face | Narrative column | Feature / media |
|------|------------------|-----------------|
| **WWE** | **28rem (448px)** centered, `padding 0 20px` | Hotspots / barn **≤845px** (768×1.1) desktop; 100% mobile |
| **WWL** | Match **28rem** on funnel | Full-bleed imagery in section |
| **WWJ** | Home **960px** outer; article **680px** | Swipe deck full-bleed within index rail |

**Rule:** Do not cap full-width `ww-section` backgrounds to 845px. Only **inner** reading columns use rem caps.

---

## 5 · Radius, shadow, elevation

### Radius

| Element | WWE / WWL | WWJ |
|---------|-----------|-----|
| **CTA buttons** | **2px** micro-radius | Align **btn-primary** to 2px (pills in nav may stay `999px` for filter chips) |
| **Chip / selector** | **2px** | pill-nav: prefer **2px** for parity OR document “soft pill 999px” as journal-only for filters |
| **Luxury cards** | **2px** | card-post **16px** = journal editorial soft card (allowed); **chips/CTAs still 2px** |
| **Pill nav (filters)** | 2px chips | 999px OK for filter rail if gold border language matches chip-selector |

### Shadows

| State | Shadow |
|-------|--------|
| Card default | `0 20px 40px -15px rgba(20,31,25,0.06), 0 2px 6px rgba(196,154,90,0.05)` |
| Card hover | `0 20px 44px -14px rgba(20,31,25,0.14), 0 4px 14px rgba(196,154,90,0.12)` |
| CTA hover | `0 10px 24px -6px rgba(20,31,25,0.28)` + optional gold glow |
| Soft (WWE token) | `0 12px 40px rgba(30,45,36,0.08)` |

### Motion

| Pattern | Timing |
|---------|--------|
| Card hover lift | `translateY(-4px)` · **0.42s** `cubic-bezier(0.16,1,0.3,1)` |
| Card active / tap | `scale(0.976–0.982)` · **0.14–0.16s** |
| CTA hover | `translateY(-1.5px)` · ~0.22s |
| CTA active | `scale(0.97–0.98)` |
| Mood / season | `0.65s` `cubic-bezier(0.4,0,0.2,1)` |
| Fade-up (whisperFadeUp) | 1.2–1.3s · same ease |

**Rules:**

- Transitions on **default** state, not hover-only.
- Never `transition: all` — list `transform, box-shadow, border-color, background-color, opacity`.
- Tablet/mobile: **neutralize sticky hover** (no stuck lift); keep **active** press feedback.
- `touch-action: manipulation`; `-webkit-tap-highlight-color: transparent`.

---

## 6 · Components (interaction parity)

Map WW Venue DS classes to WWJ `components/*`:

| Pattern | WW Venue class | WWJ class | Default | Hover | Selected / active |
|---------|----------------|-----------|---------|-------|-------------------|
| Primary CTA | `btn-gold` | `btn-primary` | Gold fill · pine text · Montserrat 600 · 44px | Pine fill · linen text · lift | scale(0.98) |
| Chip / filter | `chip-selector` | `pill-nav` | Linen tint border hairline | `chip-selector-hover` | Conditional **selected**: pine fill or gold tint bg 0.22 |
| Editorial card | `luxury-card` | `card-post` | Gold hairline border | `luxury-card-hover` | `luxury-card-active` |
| Ghost link | outline-linen / footer | `btn-ghost` | Bark/pine text | Gold color | — |
| Active scale utility | `button-active-scale` | pair with buttons | — | — | scale(0.98) |

**Selected state (filters):** Formula-bound class when variable matches (`journal_stack_filter`, `activeGallerySeason`, `activeSeason`). Not the same as `_wwHover`.

---

## 7 · Copy voice & punctuation

### Tone

- Warm, direct, **unhurried**. Timeless · custom · bespoke · personal.
- Estate proof over hype: ponds, oak, buyout timeline, stewardship, honest weather.
- **Ideal reader (WWE):** couple 23–34, often Chicago / coastal / Lake Geneva; vendor freedom; full weekend not five-hour slot.

### Voice kernels (reuse)

| Pillar | Kernel |
|--------|--------|
| Private estate | 40 acres · one weekend · gate closes Friday night · not shared hall |
| Corridor | Harvard, IL · ~15 min south of Lake Geneva · Chicago / Milwaukee airports |
| Three doors | WWE weddings · WWL seniors · WWJ field notes |
| Eco-luxe | Solar, compost, floral routing, watershed (Integrity lane) |

### WWL-only positioning (see `PRICING_POSITIONING_SPEC.md`)

- **Say:** private estate, wedding-grade production, seniors rule the estate, portrait photographers’ dream location.
- **Forbidden:** “photo studio,” “mini session,” bargain language, estate-day discount promises in funnel.

### Punctuation law (all visitor-facing)

| Rule | Detail |
|------|--------|
| **No em dash** | Never `—` / `&mdash;` in UI, posts, meta, JSON-LD |
| **Middle dot `·`** | Eyebrows, index tags, trilogies: `FIELD NOTES · SWIPE THE ARCHIVE` |
| **En dash** | Numeric ranges only: `$160–$220`, `2–280 guests` |
| **Periods** | Prefer full sentences in body; calm editorial endings on H2 |

### CTA labels

| Context | Label |
|---------|--------|
| Tour (primary) | **Tour the Grounds** (WWE config); WWJ config may say `Tour grounds` → align to **Tour the Grounds** |
| Sticky dock (space) | **Tour** acceptable |
| Avoid | Check Availability, Book Now spam |
| Email (display) | **info@whisperingwoodsevents.com** |

### UTM

| Source | Medium | Campaign example |
|--------|--------|------------------|
| `ww_journal` | blog | `estate_rebrand_2026` |
| content | `utm_content=<slug>` on WWE links from journal posts |

---

## 8 · Per-face allowances (documented deltas)

| Topic | WWE | WWL | WWJ |
|-------|-----|-----|-----|
| Season tabs | Yes (`data-season`) | Optional | No (gold default) |
| Body size | 16px / 1.65 | 16px / 1.6 | 17px / 1.55 **articles** |
| Card radius | 2px | 2px | 16px feed cards OK |
| Filter chips | 2px compact | — | 999px glass pills OK if interaction matches chip-selector |
| Project Head | Assets + `WW_SITE_CONFIG` only | — | Runtime `/wwj-*` + hydrate; no inlined posts |
| Page meta | Per-page WeWeb SEO | Per-page | Per-page + `wwj-article-seo.js` for slug titles |
| Icons | Phosphor Regular (WWE) | — | Minimal; no conflicting icon sets |

---

## 9 · Enforcement checklists

### WeWeb AI (any face)

- [ ] Colors from DS tokens above, not raw hex drift
- [ ] Cormorant display / Montserrat kickers / Inter body
- [ ] Inter weights 400/500/600 only (trim 100–900)
- [ ] 44px min touch targets
- [ ] `_wwHover` + `_wwActive` on interactive cards/buttons
- [ ] Selected chip state via formula, not hover stickiness
- [ ] No em dashes in new copy
- [ ] Append **Design system guidelines** when creating classes

### WWJ-specific

- [ ] Do not `editVariable` on `journal_posts` bulk catalog
- [ ] Head: `wwj-article-seo.js` + unified `?v=` cache bust
- [ ] `journal_stack_filter` pills match chip selected visual
- [ ] Article column max **680px**; home **960px**
- [ ] Outbound WWE/WWL links use `utm_source=ww_journal` in JSON catalog

### WWE-specific

- [ ] CTA: Tour the Grounds → single tour modal
- [ ] 28rem inner rail + 20px gutter
- [ ] Footer dignity / season shell rules per Dec 2026 guidelines

### WWL-specific

- [ ] Funnel zero-dropoff (no stray outbound in body)
- [ ] Cormorant parity; no new Playfair blocks
- [ ] Gold luxe `#C6A15B` only where retail/heirloom, estate links use WWE

---

## 10 · Token mapping cheat sheet

### WWE / WW Venue token names → hex

`Pine` `#1E2D24` · `Pine Deep` `#141F19` · `Gold` `#C49A5A` · `Linen` `#F9F6F0` · `Bark` `#2C2623` · `gold-hairline` rgba(196,154,90,0.28)

### WWJ token names → hex

`pine` `#1E2D24` · `pine-deep` `#141F19` · `gold` `#C49A5A` · `gold-luxe` `#C6A15B` · `linen` `#F9F6F0` · `paper` `#FAF6F0` · `sage` `#7B8E7A` · `muted` rgba(44,44,44,0.62)

**Action:** When elevating WWJ, add missing WWE semantic tokens (`gold-hairline`, `alabaster-warm`, `touch-target-min`) or map in guidelines to existing WWJ IDs.

---

## 11 · Reference files

| Asset | Path |
|-------|------|
| WWE CSS canon | `WWE/weweb/ww-brand.css` |
| WWE Head | `WWE/weweb/WEWEB_HEAD_PASTE.html` |
| WWJ Project Head (git) | `custom-code/wwj-project-head.html` · Vercel `inject-wwj-project-head.mjs` · catalog `/wwj-posts.json` only |
| WWL positioning | `docs/luxe/PRICING_POSITIONING_SPEC.md` |
| WWJ WeWeb prompts v2 | (chat) split DS + Home elevation prompts |
| WW Venue DS guidelines | WeWeb project WW Venue → Design system guidelines (Nov–Dec 2026) |

---

## 12 · Paste block for WeWeb AI (constraints)

```text
Follow docs/brand/WHISPERING_WOODS_CROSS_FACE_GUIDE.md:
Colors Pine #1E2D24 / #141F19, Linen #F9F6F0, Gold #C49A5A, Bark #2C2623.
Type: Cormorant display 500, Montserrat 600 eyebrows/CTAs, Inter 400 body.
Spacing: 20px gutter, 24px stack, 44px touch, section-y clamp(64px,12vw,96px) where full sections apply.
CTAs: Tour the Grounds; 2px radius on buttons/chips; btn-gold hover = pine fill + linen text.
Cards: luxury-card hover lift -4px, active scale 0.982; no transition:all.
Copy: no em dashes; middle dot only in eyebrows/tags; warm unhurried estate voice.
```

---

*Version: 2026-12-11 · Extracted from live WWE git + WeWeb MCP WW Venue, WWL, WW Journal.*