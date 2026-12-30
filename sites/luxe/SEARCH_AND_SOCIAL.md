# Whispering Woods Luxe — search & social discoverability

**Canonical host:** `https://whisperingwoodsluxe.com` (apex)  
**Deploy root:** `/Users/rachaelpennington/ww/sites/luxe` · Vercel static overlay + WeWeb home  
**Estate weekend:** Saturday–Sunday, **May 15–16, 2027** · roster session `2027-May`

## One-time operator checklist

- [ ] **DNS:** Apex `whisperingwoodsluxe.com` → Vercel · `www` → 301/308 to apex (Vercel Domains)
- [ ] **WeWeb:** Publish editor after MCP date/metadata pass (home SEO + JSON-LD live on canvas)
- [ ] **Vercel:** Deploy `sites/luxe` after `npm run discovery:all`
- [ ] **Xano:** Set `2027-May` — `sales_open`, `estate_date` `2027-05-15`, capacity/open counts
- [ ] **Google Search Console:** Add property → URL prefix `https://whisperingwoodsluxe.com` → submit sitemap `https://whisperingwoodsluxe.com/sitemap.xml` (verification token: add to WeWeb project head when issued — placeholder in `config/discovery.json`)
- [ ] **Bing Webmaster:** Same sitemap URL
- [ ] **Meta Sharing Debugger:** https://developers.facebook.com/tools/debug/?q=https%3A%2F%2Fwhisperingwoodsluxe.com%2F
- [ ] **X Card Validator:** https://cards-dev.twitter.com/validator (or post link preview in composer)
- [ ] Re-run production audits (below)

## Repo sync pipeline

```bash
cd ~/ww/sites/luxe
npm run discovery:all
npm run audit:discoverability
npm run audit:discoverability-prod
npm run audit:social-crawlers
```

| Script | Purpose |
|--------|---------|
| `og:hub` | Branded **hub share card** SVG (`config/og-brand.json`) |
| `icons:sync` | Favicons + rasterize hub card → `og-image.jpg` / `.png` |
| `audit:og-share` | Hub card tokens, fonts, pill CTAs — see `docs/OG_SHARE_CARD.md` |
| `discovery:sync` | `robots.txt`, `llms.txt`, `.well-known/agent.json` |
| `og:sync` | Static HTML head blocks from `config/og-routes.json` |
| `sync:sitemap` | `public/sitemap.xml` |

**WeWeb home** (`/`) meta is edited in WeWeb **Page → SEO** (not `og:sync`). JSON-LD Event dates: **2027-05-15 / 2027-05-16**.

## Link preview (fix `twitter:card=summary` + square icon)

Production WeWeb **v49** shipped a **portrait meadow** (`1200×1500`) and `twitter:card=summary` — X/Meta show a tiny square, not the hub card.

**Wire-up (do all three):**

1. **Vercel (`sites/luxe`)** — deploy so `https://whisperingwoodsluxe.com/og-image.jpg` returns the branded **1200×630** JPEG (`api/wwluxe/og-image` rewrite in `vercel.json`).
2. **WeWeb Publish** — Home + legal pages `openGraphImage` → `https://whisperingwoodsluxe.com/og-image.jpg` · Home `prerender: true` (set in editor).
3. **Project Head (if previews still show `summary`)** — paste `custom-code/wwluxe-seo-head.html` into **Project → Custom code → Head**, then publish.

```bash
npm run og:hub && npm run icons:sync
npm run audit:og-meta          # fails until deploy + publish
npm run audit:discoverability-prod-full
```

## Success checks

```bash
curl -sI https://www.whisperingwoodsluxe.com/ | head -5   # expect 301/308 → apex
curl -sI https://whisperingwoodsluxe.com/favicon.ico | head -3
curl -s https://whisperingwoodsluxe.com/robots.txt | tail -3
```

Out of scope here: paid ads, live GSC verification tokens, IndexNow keys, email/CRM.