# Aryan Gupta’s portfolio

A personal portfolio and technical blog built with Next.js, React, and TypeScript. Blog posts are Markdown files; projects and papers are maintained as small TypeScript data files. Next.js exports a static site to `out/` for GitHub Pages.

## Run locally

```sh
npm ci
npm run dev
```

Create a draft post with:

```sh
npm run new:post -- inference-notes "Notes on inference"
```

See [docs/CONTENT.md](docs/CONTENT.md) for publishing posts, adding post images, and adding projects or research papers.

## Build and deploy

```sh
npm run lint
npm run build
```

The build writes the static site to `out/`. Pushing to `main` runs [the GitHub Pages workflow](.github/workflows/deploy.yml).

## Analytics

Google Analytics 4 uses the existing measurement ID `G-4RVTZ5FQQF`. Tracking runs in production only and records the initial page view plus client-side route changes. Local development is not tracked.

## Project layout

- `app/` — site routes, root layout, and global styles
- `components/` — reusable page sections, project marks, and analytics
- `content/posts/` — Markdown posts and source images
- `data/projects.ts` — portfolio projects
- `data/papers.ts` — research paper entries
- `lib/posts.ts` — Markdown/front matter loading and rendering
- `public/` — favicon, chip mark, and synced post images
- `scripts/` — post scaffolding and image syncing
- `docs/CONTENT.md` — content authoring guide
