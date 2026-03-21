# Montaigne's Tower

A reading experience for Michel de Montaigne's *Essays* — built around serendipitous discovery, editorial typography, and a minimalist aesthetic that puts the text first.

## What it is

Montaigne wrote 107 essays across three books, ranging from a paragraph to a hundred pages, on subjects as varied as cannibals, friendship, drunkenness, and the fear of death. This site collects them in a form that invites wandering rather than searching — the home page lands on a random essay each visit, and navigation favours discovery over hierarchy.

The texts are based on public domain translations (Hazlitt/Cotton), modernised for contemporary readers: contemporary spelling, simplified archaisms, with the original voice preserved.

## Design

- **Typography as structure** — three typefaces, each with a role: Spectral (titles), Crimson Pro (body), Montserrat (UI labels)
- **Two themes** — warm paper light mode, deep midnight dark mode; toggled with a half-circle icon, persisted across sessions
- **Responsive navigation** — bottom nav on mobile, top bar on desktop
- **Grain texture** — a subtle SVG noise overlay applied globally
- **Staggered reveal animations** — paragraphs enter the viewport one by one on load

## Stack

- [Astro 6](https://astro.build) — SSR with `@astrojs/node` (standalone)
- [Tailwind CSS](https://tailwindcss.com) — dark mode via `.dark` class on `<html>`
- No framework components — vanilla JS for theme toggle and search overlay
- Content via Astro Content Layer API (`src/content/essays/*.md`)

## Running locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # SSR build to dist/
npm run preview   # preview production build
```

## Content schema

Each essay is a Markdown file in `src/content/essays/` with the following frontmatter:

```yaml
title: "Of Friendship"
date: 1580-01-01
chapter: "Book I · Chapter XXVIII"   # optional
theme: "Friendship"                   # optional
description: "One-line summary."      # optional
```

Adding a new essay is as simple as dropping a `.md` file into that folder.

## Project structure

```
src/
├── content.config.ts    # Content Layer config (glob loader + schema)
├── content/
│   └── essays/          # 103 essays as Markdown files
├── layouts/
│   └── BaseLayout.astro # Global layout: nav, search overlay, theme toggle
└── pages/
    ├── index.astro       # Random essay (SSR, no-cache)
    ├── essays/
    │   ├── index.astro   # Full essay list
    │   └── [slug].astro  # Individual essay page
    ├── themes.astro      # Essays grouped by theme
    └── about.astro
```

## Search

Client-side full-text search across titles, descriptions, themes, and chapters. Triggered via the magnifying glass icon in the nav or `Cmd/Ctrl + K`. No external dependency — the essay index is serialised into the page at build time.

---

*"Every man carries the whole of humanity's condition within him."* — Montaigne
