# Adding content

## Blog posts

Create a draft with:

```sh
npm run new:post -- inference-notes "Notes on inference"
```

This creates `content/posts/inference-notes/index.md` with front matter and `draft: true`. Write the post in Markdown, add a short summary, then set `draft: false` to include it in the site. Put images in `content/posts/inference-notes/images/` and reference them with `./images/file-name.png`; the pre-build script copies them into the static asset folder.

## Research papers

Add an entry to `data/papers.ts`. Include the title, year, author list, a short plain-language summary, and links to the preprint and code when available. `PapersSection` renders these entries on the home page.

## Projects

Add or edit entries in `data/projects.ts`. Project icons are selected from the `kind` values supported by `components/ProjectMark.tsx`.

## Build and preview

Run `npm run dev` to preview changes locally and `npm run build` to generate the static site in `out/`.
