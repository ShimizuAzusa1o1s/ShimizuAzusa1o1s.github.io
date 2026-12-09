---
title: Personal Website
summary: A static Astro site that stores projects and notes, and introduces the author.
date: 2026-12-09
stack: [Astro, TypeScript, CSS, KaTeX]
repo: https://github.com/ShimizuAzusa1o1s/ShimizuAzusa1o1s.github.io
featured: true
---

Personal project, started in Dec 2026.

## Target

The site is one place for the author's experience, projects, and notes. The notes hold
math and code, so the site must render both well. Notes are plain Markdown files, and
the CSES solutions stay in their own repository.

## Approach

Astro builds the site as static HTML, and GitHub Actions deploys it to GitHub Pages.
Claude Code does most of the engineering work.

- **Content collections.** Notes and projects are Markdown files, and the experience
  timeline is one YAML file. A schema checks each file at build time.
- **Math and code.** A small Sätteri plugin renders LaTeX with KaTeX at build time, so
  the pages need no math script. Shiki colors the code, and each code block sits in its
  own cell with a language label, line numbers, and a copy button.
- **CSES notes.** A custom content loader reads the CSES repository. Locally it reads
  the folder next to the site, and in CI the workflow checks out that repository.
- **Themes.** All colors come from design tokens. The dark theme redefines the tokens
  once, and a small script picks the theme before the first paint.
- **Design system.** The site follows Azusa Minimal. It uses slate neutrals, one accent
  color, borders instead of shadows, and a 4px spacing grid. Text, math, and code each
  have their own font, so the reader can tell them apart.
