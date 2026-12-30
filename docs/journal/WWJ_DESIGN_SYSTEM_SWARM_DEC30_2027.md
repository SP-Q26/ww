# WWJ design system swarm · Dec 30

**Lane:** `SP-Q26/ww` · branch `journal` · https://www.whisperingwoodsweddings.com

## Canon

| Layer | File |
|--------|------|
| Tokens | `public/wwj-design-tokens.css` (gutter/section/elev + 767 / 1024) |
| Head | `custom-code/wwj-project-head.html` links tokens |
| WeWeb export | `public/ww-style-shared-*.css` — 767px deck/article breakpoints (read-only export) |
| Wildlife rail | `public/wwj-wildlife-train.css` — local `--wwj-train-*` |

```bash
npm run audit:wwj-design-system
```

Config: `config/wwj-design-system.v1.json`