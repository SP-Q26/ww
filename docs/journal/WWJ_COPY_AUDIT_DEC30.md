# WWJ copy audit · Dec 30 (kinfolk + eco-luxe)

## Canon sources

| Layer | File |
|--------|------|
| SEO title/description | `config/wwj-discovery.json` → `sync-wwj-discovery.mjs` → Head |
| Home hero + contest pin | `config/wwj-home-copy.v1.json` + `public/wwj-home-copy.v1.json` → `wwj-home-shell.js` |
| Contest rules | `docs/journal/AI_DREAM_WEDDING_*` · `public/agent/*` |
| llms.txt | `public/llms.txt` |

## Header / hero (home)

- **Wordmark:** Whispering Woods Journal  
- **SEO title:** Field notes & estate guides · Harvard, IL  
- **Hero H1 (JS):** Field notes for weekends that honor the land  
- **Subline:** Buyouts, portrait light, stewardship on tour  

## Contest pin (under hero, above `#ww-deck`)

- Kicker: AI Dream Wedding · writing contest  
- Title: An AI is getting married—on the page  
- CTAs: manifest JSON + `/api/dream-wedding-submit`  

## Voice checks

- Prefer **forty acres**, **Harvard IL**, **stewardship**, **buyout** over ballroom hype  
- Contest copy states **Journal hosts intake** (not Events)  
- Traffic/chalet prizes reference estate links with UTM — see `AI_DREAM_WEDDING_JOURNAL_TAGS.md`

## Audit command

```bash
node scripts/audit-wwj-copy.mjs
npm run discovery:sync   # after editing config/wwj-discovery.json
```