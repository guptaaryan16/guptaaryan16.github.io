# Aryan Gupta’s site

Personal portfolio and blog built with Next.js, React, and TypeScript. The blog is authored as Markdown and exported as a static site for GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

Create a draft post with `npm run new:post -- <slug> "Post title"`. See [content authoring notes](docs/CONTENT.md) for publishing posts, adding images, and maintaining the project and research lists.

Run `npm run build` to create the static export in `out/`.

## Project layout

- `app/` — routes, layout, and global styles
- `components/` — reusable homepage sections and project marks
- `content/posts/` — Markdown articles and their source images
- `data/` — project and paper entries shown on the homepage
- `lib/` — content loading and Markdown rendering
- `public/` — site identity and generated copies of post images
- `scripts/` — post scaffolding and asset sync
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment
