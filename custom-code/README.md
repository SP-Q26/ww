# WW Journal · git-owned bridge (not WeWeb canvas)

| File | Role |
|------|------|
| `wwj-project-head.html` | Project Head SSOT — paste into WeWeb **Custom code → Head**; Vercel injects before `vite build` |

Post catalog always comes from **`/wwj-posts.json`** via **`wwj-posts-hydrate.js`**. Do not put post counts or inline post arrays in the Head.