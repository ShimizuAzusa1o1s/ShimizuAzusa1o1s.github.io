# Personal website

Source of <https://shimizuazusa1o1s.github.io>. It shows my experience, my projects, and my
programming notes. Astro 7 builds the site, and GitHub Actions deploys it to GitHub Pages.

## Requirements

Astro 7 needs Node 22.23.4 or newer. `.node-version` pins the version, so `fnm` and the
CI workflow use the same one. Markdown goes through Sätteri, the default processor of
Astro 7. `src/lib/katex-plugin.mjs` renders the math with KaTeX at build time.

## Commands

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm install`     | Install the dependencies.                   |
| `npm run dev`     | Start the local server at `localhost:4321`. |
| `npm run build`   | Build the static site into `dist/`.         |
| `npm run preview` | Serve the built site locally.               |
| `npm run check`   | Check types in `.astro` and `.ts` files.    |
| `npm run format`  | Format all files with Prettier.             |

`npm run fetch:cses-tasks` refreshes `src/data/cses-tasks.json` from the CSES website.

## Structure

```
src/
├── site.ts                 Name, tagline, navigation, contact links
├── content.config.ts       Schemas of the content collections
├── content/
│   ├── notes/*.md          Programming notes
│   ├── projects/*.md       Project pages
│   └── experience.yaml     Timeline entries
├── data/cses-tasks.json    CSES task IDs, titles, and categories
├── lib/cses-loader.ts      Loads CSES notes from the CSES folder
├── layouts/                Page shell and Markdown layout
├── components/             Header, footer, cards, timeline
├── pages/                  One file for each route
└── styles/                 tokens.css, global.css, prose.css
templates/project.md        Project page template, never built
design-system/              Azusa Minimal design system (reference copy)
```

## Add content

Write every note and project title in title case, such as "KMP String Search".

### Note

Create `src/content/notes/<slug>.md`. A subfolder path becomes part of the URL.

```markdown
---
title: Union-Find
description: Merge sets and test membership in near-constant time.
date: 2026-12-10
tags: [algorithms, data-structures]
draft: false
---

Write inline math as $\alpha(n)$ and display math between `$$` lines.
```

A note with `draft: true` shows in `npm run dev` only.

### Project

Copy `templates/project.md` to `src/content/projects/<slug>.md`, then fill it in.
Add `repo` and `demo` links if they exist. Set `featured: true` to show it on the home page.

### CSES note

CSES notes live in the separate repository `ShimizuAzusa1o1s/cses`, and its README gives
the folder layout. `src/lib/cses-loader.ts` reads them into the `cses` collection.

- Locally, the loader reads `../cses`, so keep that folder next to this one. `npm run dev`
  reloads when a file there changes. Set `CSES_DIR` to use another folder.
- In CI, the deploy workflow checks out the CSES repository into `cses/` and sets
  `CSES_DIR=cses`.
- A push to the CSES repository sends a `cses-updated` event, so this site rebuilds.

### Experience

Add an entry to `src/content/experience.yaml`. Each entry needs a unique `id`.

### CV

Put the PDF at `public/cv.pdf`. The About page links to it.

## Design

The site follows the **Azusa Minimal** design system. The rules are in
`design-system/README.md`, and the token values are in `design-system/tokens.json`.
`src/styles/tokens.css` copies these values, so update both files together.

The page layout follows [Devstarter](https://github.com/zippystarter/template-devstarter)
by Zippystarter, which uses the Apache 2.0 license. The site rebuilds the layout in Astro.

## Deploy

A push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys the site.
GitHub Pages uses **GitHub Actions** as its source, so the default Jekyll build does not run.
