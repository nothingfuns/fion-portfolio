# Fion portfolio

Vite multi-page site. The About page is React + Tailwind v4 + shadcn/ui (`src/about/`, `src/components/ui/`). Every other page is plain HTML styled by `css/style.css`, with small TS modules in `src/`.

- `npm run dev` to work on it; `npm run build` runs `tsc --noEmit` and must pass.
- Any new HTML page must be added to `pages` in `vite.config.ts`.
- Project cards: `PROJECTS` in `src/projects-data.ts`. Work/education: `WORK` / `EDUCATION` in `src/about/data.ts`.
- **Before writing or editing a case study, read `docs/CASE-STUDY-GUIDE.md` and start from `projects/_template.html`.** It covers the design tokens, the shadcn setup, the case-study components, the fixed skill-tag vocabulary and the writing style.
- Positioning: product designer who researches, designs, codes and tests with AI. Only claim AI use and tech that Fion confirmed (e.g. don't list Next.js or React for ö.Space).
