# Alkébulan Voices — Frontend

React + Vite + Tailwind CSS v4 platform amplifying African excellence, research, and stories.
Currently in **Phase 1 (Frontend Foundation)** — all content uses static placeholder data in `src/data/placeholder.js`. No backend yet.

## Commands

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

## Tech Stack

- **React 18** with functional components and hooks only (no class components)
- **Vite** for build tooling
- **Tailwind CSS v4** — theme configured via `@theme` block in `src/index.css`, NOT in `tailwind.config.js`
- **React Router v6** — all routes defined in `src/App.jsx`
- **Fonts:** Playfair Display (headings), Source Sans 3 (body) — loaded via Google Fonts in `index.html`
- **Deployment:** Cloudflare Pages (build command: `npm run build`, output: `dist/`)

## Project Structure

```
src/
├── components/
│   ├── layout/        # Navbar, Footer, Layout (shared shell)
│   ├── common/        # Reusable: Button, ProfileCard, StoryCard, EventCard, FilterBar, SectionHeader
│   └── sections/      # Page-specific section components (currently empty)
├── pages/             # One component per route (Home, About, ResearchDialogues, etc.)
├── data/placeholder.js # ALL mock data lives here — single source of truth
├── hooks/             # useScrollReveal, useScrolled
├── index.css          # Tailwind v4 @theme config + custom CSS utilities
└── App.jsx            # Route definitions
public/
├── logos/             # logo-transparent.png, logo-white-bg.png
└── images/            # hero-bg.svg, future photography assets
```

## Routes

| Path             | Component             | Page                   |
|------------------|-----------------------|------------------------|
| `/`              | Home                  | Landing page           |
| `/about`         | About                 | Mission, team, roadmap |
| `/research`      | ResearchDialogues     | Researcher profiles    |
| `/excellence`    | ExcellenceSpotlight   | Excellence profiles    |
| `/diaspora`      | DiasporaVoices        | Diaspora stories       |
| `/archive`       | Archive               | Archive & library      |
| `/get-involved`  | GetInvolved           | Contact & join         |

## Brand Colors (use these Tailwind classes)

- `alkebulan-red` / `alkebulan-red-dark` — CTAs, alerts only (use sparingly)
- `alkebulan-green` / `alkebulan-green-light` — primary accent, links, success states
- `alkebulan-gold` / `alkebulan-gold-light` — decorative: underlines, dividers, hover states
- `alkebulan-charcoal` (#1A1A1A) — navbar, footer, dark sections
- `alkebulan-cream` (#FAF7F2) — page backgrounds (never pure white)
- `alkebulan-gray` / `alkebulan-gray-light` — secondary text, borders

## Conventions

- All headings use `font-heading` (Playfair Display). All body text uses `font-body` (Source Sans 3).
- New reusable UI → `src/components/common/`. Page-specific sections → `src/components/sections/`.
- Mock data changes go in `src/data/placeholder.js` — never hardcode data inside components.
- Images: static assets in `public/images/`, imported assets in `src/assets/images/`.
- Use CSS classes `card-hover`, `reveal`, `nav-link`, `kente-border`, `gold-underline` defined in `index.css`.
- The navbar breakpoint is `xl:` (1280px), not `lg:`. Mobile drawer slides from the right.
- Commit messages: imperative mood, describe what changed and why.

## Boundaries — Do NOT touch

- `node_modules/`, `dist/` — generated
- `package-lock.json` — only npm should modify this
- `public/logos/` — logo files are provided assets, do not regenerate or rename

## Phase Roadmap (context only, not instructions)

- **Phase 1** ✅ Frontend Foundation (current)
- **Phase 2** → Animations, search polish, lazy loading, SEO meta tags
- **Phase 3** → Backend: Cloudflare Workers + D1 + R2, REST API replacing placeholder data
- **Phase 4** → Community features, multilingual (EN, FR, PT, SW)