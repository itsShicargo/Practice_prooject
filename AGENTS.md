# AGENTS.md

## Cursor Cloud specific instructions

This is a Next.js 16 landing page project using Tailwind CSS v4, TypeScript, and the App Router (`src/app/`).

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Start prod | `npm run start` |

### Project structure

- `src/app/` — Next.js App Router pages and layouts
- `src/components/` — React components (Navbar, Hero, Features, Testimonials, Pricing, CTA, Footer)
- `public/` — Static assets
- Tailwind CSS v4 is configured via `postcss.config.mjs` with `@tailwindcss/postcss`; there is no `tailwind.config.ts` file (v4 uses CSS-based config in `globals.css`)

### Notes

- The dev server runs on port 3000 by default.
- Tailwind v4 uses `@import "tailwindcss"` in CSS instead of `@tailwind` directives.
- Custom theme tokens are defined inline in `src/app/globals.css` via `@theme inline { ... }`.
