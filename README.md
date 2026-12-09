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

## Structure

```
src/
├── site.ts                 Name, tagline, navigation, contact links
├── content.config.ts       Schemas of the content collections
├── content/
│   ├── notes/*.md          Programming notes
│   ├── projects/*.md       Project pages
│   └── experience.yaml     Timeline entries
├── layouts/                Page shell and Markdown layout
├── components/             Header, footer, cards, timeline
├── pages/                  One file for each route
└── styles/                 tokens.css, global.css, prose.css
design-system/              Azusa Minimal design system (reference copy)
```

## Add content

### Note

Create `src/content/notes/<slug>.md`. A subfolder path becomes part of the URL.

```markdown
---
title: Union-find
description: Merge sets and test membership in near-constant time.
date: 2026-12-10
tags: [algorithms, data-structures]
draft: false
---

Write inline math as $\alpha(n)$ and display math between `$$` lines.
```

A note with `draft: true` shows in `npm run dev` only.

### Project

Create `src/content/projects/<slug>.md` with `title`, `summary`, `date`, and `stack`.
Add `repo` and `demo` links if they exist. Set `featured: true` to show it on the home page.

### Experience

Add an entry to `src/content/experience.yaml`. Each entry needs a unique `id`.

### CV

Put the PDF at `public/cv.pdf`. The About page links to it.

## Design

The site follows the **Azusa Minimal** design system. The rules are in
`design-system/README.md`, and the token values are in `design-system/tokens.json`.
`src/styles/tokens.css` copies these values, so update both files together.

## Deploy

1. Create the public repository `ShimizuAzusa1o1s.github.io` on GitHub.
2. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
3. Push the `main` branch. The workflow in `.github/workflows/deploy.yml` builds and deploys.
