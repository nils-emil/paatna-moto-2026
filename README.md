# paatna-moto-2026

Static blog for a motorcycle trip from Rakvere (EE) to Passo dello Stelvio (IT), starting **30 May 2026**.

All published content is in **Estonian** — see `CLAUDE.md`.

## Stack

- [Astro](https://astro.build) 5 — static site generator
- Markdown content collection in `src/content/posts/`
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com)

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built site
```

Node 20 (see `.nvmrc`).

## Adding a post

Drop a Markdown file into `src/content/posts/` named `YYYY-MM-DD-slug.md`:

```markdown
---
title: "Postituse pealkiri"
date: 2026-05-31
location: "Riia, Läti"
summary: "Lühike kokkuvõte."
---

Postituse sisu eesti keeles.
```

Set `draft: true` in the frontmatter to hide a post.

## Deployment

Cloudflare Pages is wired up via its native Git integration — every push to `main` triggers a build.

### One-time Cloudflare Pages setup

1. Cloudflare dashboard → Workers & Pages → Create application → Pages → Connect to Git
2. Select this repository, production branch `main`
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** `20` (set `NODE_VERSION=20` env var)
4. After the first build, add the custom domain `moto2026.paatna.ee` under the project's **Custom domains** tab. Cloudflare will provision the TLS cert automatically as long as `paatna.ee` is on Cloudflare DNS.

Pull requests get preview deployments automatically.
