# Traffic + nature expansion manifest (2026-12-09)

**Source:** `JOURNAL_POSTS_TRAFFIC_EXPANDED_2026-12-09.json`  
**Catalog:** `public/wwj-posts.json` — **64 posts** · `leadSlug`: **`from-tour-to-i-do-booking-whispering-woods`**  
**Sitemap:** 65 URLs (home + 64 guides) after `generate-wwj-seo-static.mjs`

## Traffic pillar (10)

| Slug | Est. traffic focus |
|------|---------------------|
| `from-tour-to-i-do-booking-whispering-woods` | Booking funnel · **lead** |
| `unhurried-approach-private-weddings-not-rushed` | Slow weekend philosophy |
| `beginners-guide-private-estate-buyouts` | Buyout education |
| `guest-experience-private-estate-wedding` | Guest programming |
| `private-estate-vs-traditional-venues-intimate` | Comparison |
| `beyond-basics-lake-geneva-wedding-planning` | Lake Geneva differentiation |
| `slow-living-wedding-destination` | Brand / slow living |
| `private-weekend-getaway-reset-couples` | Couple wellness |
| `insider-nature-backdrops-whispering-woods` | Photo / backdrop |
| `selecting-ideal-private-estate-family-celebrations` | Multigenerational |

## Trends + preservation + wildlife + regional (8)

| Slug | Focus |
|------|--------|
| `lake-geneva-harvard-corridor-wedding-trends-2027` | 2027 corridor trends |
| `watershed-ponds-woods-stewardship-estate-hosting` | Ponds · woods · watershed |
| `wildlife-weekends-northern-illinois-southern-wisconsin` | Wildlife ethics · ledger |
| `december-estate-dispatch-northern-il-southern-wi` | Seasonal dispatch |
| `migratory-birds-kettle-corridor-estate-weddings` | Flyway / Kettle Moraine edge |
| `oak-woodland-shoreline-preservation-private-events` | Oak · shoreline ops |
| `midwest-intimate-wedding-trends-slow-buyouts` | Midwest trend summary |
| `landings-wildlife-estate-weddings-northern-il-southern-wi` | Ad / landing copy angles |

## Merge

```bash
cd ~/ww-journal-wt
node scripts/merge-wwj-traffic-posts.mjs   # idempotent skip if slugs exist
node scripts/generate-wwj-seo-static.mjs
```

## Deploy / canvas

- Git push **`journal`** → Vercel rebuild; hydrate serves full catalog from `/wwj-posts.json`.
- Do **not** MCP-edit `journal_posts` variable — Project Head + hydrate only.
- Ad UTMs: `utm_content=<slug>` on all WWE links in posts.

## Internal links (suggested)

Point new guides at existing: `weekend-buyout-vs-ballroom`, `venue-tour-checklist`, `harvard-estate-wedding-guide`, `wildlife-ledger-weekly-rhythm`, `relaxed-timing-no-rush-reception`, `food-waste-to-local-farms`, `november-estate-dispatch`.