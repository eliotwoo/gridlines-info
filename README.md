# Gridlines.info

Astro site for Gridlines Info, deployed on Cloudflare. Blog posts and projects are plain Markdown files.

## Update content (Markdown)

| What | Where | How |
|---|---|---|
| New blog post | `src/content/blog/` | Add `my-post.md` → appears at `/blog/my-post/` |
| New project | `src/content/projects/` | Add `my-project.md` → appears at `/projects/my-project/` |
| New restaurant template | `src/content/templates/` | Add `my-style.md` (name, style, bestFor, colours, optional image/preview) |
| Privacy policy | `src/pages/policy.md` | Edit the text |
| Email, tagline, menu | `src/site.ts` | Edit the values |
| Home / About text | `src/pages/index.astro`, `src/pages/about.astro` | Edit the text inside the HTML |

Blog post template:

```md
---
title: My post title
description: One-line summary shown on the blog list.
date: 2026-12-04
tags: [Square Online]
draft: false   # true = hidden
---

Your text here. **Bold**, [links](https://gridlines.info), lists, images…
```

Project template:

```md
---
title: Online ordering for Example Restaurant
client: Example Restaurant
summary: One-line summary.
date: 2026-12-04
services: [Square Online, Menu import]
url: https://example.square.site   # optional
draft: false
---

## The problem
...
```

Images: put them in `public/images/` and use `![alt text](/images/photo.jpg)`.

Then commit and push — Cloudflare rebuilds the site automatically in about a minute.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
```

## First-time Cloudflare setup

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → pick the repo.
3. Build command: `npm run build` · Deploy command: `npx wrangler deploy` (settings come from `wrangler.jsonc`).
4. After the first deploy: **Settings → Domains & Routes → Add custom domain** → `gridlines.info`.

Manual deploy without GitHub: `npx wrangler login` then `npm run deploy`.
