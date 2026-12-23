# Discoverability sweep — WW Journal (filled)

| Token | Value |
|--------|--------|
| PROJECT_NAME | Whispering Woods Journal |
| ABSOLUTE_REPO_PATH | `/Users/rachaelpennington/ww-journal-wt` (clone `SP-Q26/ww`) |
| PRIMARY_HOST | `https://www.whisperingwoodsweddings.com` |
| WWW_AND_ALIASES | Apex `whisperingwoodsweddings.com` → **308** to www |
| Vercel | `spq` / `ww-journal` · root `.` |

Universal prompt template: see `lake-effect-club/docs/prompts/UNIVERSAL_DISCOVERABILITY_SWEEP.md` (sibling repo).

Operator runbook: [SEARCH_AND_SOCIAL.md](./SEARCH_AND_SOCIAL.md).

## npm scripts

| Script | Role |
|--------|------|
| `icons:sync` | `apple-touch-icon.png` + head icon markers |
| `discovery:sync` | robots, head discovery block, JSON-LD |
| `og:sync` | Absolute OG/Twitter in `vite.config.js` export meta |
| `sync:sitemap` | `public/sitemap.xml` + `robots.txt` (posts + `llms.txt`) |
| `audit:og` | Local head + robots |
| `audit:ai-discoverability` | llms + sitemap + manifest |
| `audit:discoverability-prod` | Live www, sitemap, favicons |
| `audit:social-crawlers` | facebookexternalhit / Twitterbot / Googlebot |
| `qa:discovery` | Local preflight chain |
| `share:build` · `audit:og-share` · `audit:meta-preview` | Hub OG card (see [OG_SHARE_HUB_AUDIT.md](./OG_SHARE_HUB_AUDIT.md)) |