# Between Pours — CLAUDE.md

Personal website at betweenpours.co. A builder's journal documenting AI-assisted projects and occasional writing.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS v4** — config lives in `app/globals.css` via `@theme`, not `tailwind.config.ts`
- **MDX** via `next-mdx-remote/rsc` — server-side rendering, App Router compatible
- **`gray-matter`** — frontmatter parsing for MDX files
- **`@tailwindcss/typography`** — prose styling for MDX content areas
- **Vercel** — deploy target

## Aesthetic rules

- Warm, editorial — feels like a thoughtful magazine, not a tech portfolio
- Font: **Lora** (Google Fonts serif) for both headings and body — loaded via `next/font/google`
- Background: `#FAF8F5` (warm off-white) → Tailwind class `bg-parchment`
- Text: `#2C2420` (dark warm-gray) → `text-ink`
- Accent: `#7B2D3E` (muted wine/burgundy) → `text-wine`, `border-wine`
- Muted text: `#8A7B78` → `text-muted`
- Dividers/borders: `#E8E0D8` → `border-border`
- No animations, no flashy UI chrome — clean, readable, minimal
- Max content width: `max-w-2xl` (672px) centered
- Section labels use `text-xs uppercase tracking-widest text-muted`

## Content structure

All content lives in `/content/` as `.mdx` files with YAML frontmatter.

### Projects — `/content/projects/[slug].mdx`

```yaml
---
title: "Project Title"
date: "YYYY-MM-DD"
description: "One-line description shown in the list and as subtitle on detail page."
tags: ["Claude", "Next.js", "Tag"]
---
```

### Writing — `/content/writing/[slug].mdx`

```yaml
---
title: "Post Title"
date: "YYYY-MM-DD"
description: "One-line description shown in the list and as subtitle on detail page."
---
```

## File structure

```
app/
  layout.tsx          — root layout, Lora font, metadata
  page.tsx            — home page (masthead, bio, projects list, writing list)
  globals.css         — Tailwind v4 theme + typography plugin
  projects/[slug]/
    page.tsx          — project detail (MDX render)
  writing/[slug]/
    page.tsx          — writing detail (MDX render)
content/
  projects/           — .mdx project files
  writing/            — .mdx writing files
lib/
  content.ts          — helpers: getProjects, getWritings, getProjectContent, getWritingContent, getAllProjectSlugs, getAllWritingSlugs
```

## Conventions

- New content = new `.mdx` file in the appropriate `/content/` subdirectory. No code changes needed.
- Tags (projects only) render as small wine-colored pill badges on both the list and detail pages.
- Dates are formatted as "Month D, YYYY" via `toLocaleDateString`.
- Navigation on detail pages is a simple `← Between Pours` text link back to `/`.
- The footer on every page shows just `betweenpours.co`.
- Prose content uses `prose prose-base max-w-none` with custom CSS variable overrides in `globals.css` to match the warm color palette.
- Do not add dark mode — the site is intentionally light/warm only.
- Do not add animations or transitions beyond basic `transition-colors` on hover states.
