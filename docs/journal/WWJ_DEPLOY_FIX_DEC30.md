# WWJ deploy fix · Dec 30

## Root cause (stale prod)

Recent **`journal`** deploys failed at **`generate-wwj-brand-assets.py`** — `ModuleNotFoundError: PIL` on Vercel. Production stayed on last **green** build (~`44a4917`).

**Fix:** `scripts/vercel-build.sh` runs `pip install Pillow` when needed.

## Smoke after green deploy

```bash
curl -sS https://www.whisperingwoodsweddings.com/wwj-build-stamp.js
curl -sS -o /dev/null -w '%{http_code}' https://www.whisperingwoodsweddings.com/wwj-home-shell.js
curl -sS https://www.whisperingwoodsweddings.com/ | grep -o 'wwj-home-shell.js?v=[0-9]*'
```

Home should show **`#wwj-contest-pin`** above `#ww-deck` · **no** heron loader.

## Head paste

Re-paste `custom-code/wwj-project-head.html` in WeWeb after pull (v**25**).