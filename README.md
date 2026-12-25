# Fion — Portfolio

Vite + TypeScript multi-page site. The About page is React + Tailwind + shadcn/ui; other pages are
HTML with typed TS modules. `npm run dev` to work, `npm run build` -> `dist/`.
Deploys via `.github/workflows/deploy.yml` (set repo Settings > Pages > Source to **GitHub Actions**).

Static files (images, resume PDF, CNAME, logos) live in `public/`.

## Editing content

- **Add/remove/reorder a project** → edit the `PROJECTS` array in `src/projects-data.ts`. The homepage card list re-renders automatically.
- **Add/edit a job or education entry** → edit `WORK` / `EDUCATION` in `src/about/data.ts`.
- **New case study** → follow [docs/CASE-STUDY-GUIDE.md](docs/CASE-STUDY-GUIDE.md) and copy `projects/_template.html`.
- **Change nav or footer/contact info** → edit `src/partials.ts` once; every page picks it up.
- **Swap an image** → drop a new file into `assets/images/` and update the path.
- **Resume download**: the About page button points to `public/assets/Goy Kai Xuan_Resume.pdf` (so does the Resume link in the top bar); replace that file to update it.
- Several sections still use dashed placeholder boxes (sketches, moodboards, process shots) — export those from Figma and swap them in the same way as other images.

## Home hero (orbiting pages + mascot)

- **Orbiting project pages** → `js/orbit.js` (WebGL via Three.js from jsDelivr). Edit the `PAGES` list at the top; images are small WebP copies in `assets/images/orbit/`. Pages fade back whenever they pass behind the text, so the copy always keeps AA contrast. On touch devices the pages are decorative only (no tap-to-open) — the Projects list below has the real links. Hovered pages glow in `--accent`. As you scroll, the words-only transition (`#flow-stage`) holds on screen while the pages gather into three project piles peeking out from behind its headline, then the piles drop into the project cards (the `thumb-*` page becomes the card image); paused / reduced-motion visitors get a short static transition and plain cards. Text stays readable: in the hero, pages touching the copy fade as a whole; elsewhere a soft circular shadow is drawn around each text block after the pages (10% cap behind normal text, 22% behind the big headline). A "Keep scrolling" cue shows while the transition holds.
- **"Make Sense" ink** → `assets/images/hero/ink-coral.webp`, the watercolour gradient-mapped to the coral palette.
- **Mascot poses** → `assets/images/mascot/standing.png`, `hanging.png`, `lying.png`, `falling.png`. The current files are rough crops from the drawing — **export your clean poses as transparent PNGs (white lines, ~150–250px tall) with these exact names** and they'll drop straight in. Behaviour lives in `js/hero.js`.
- **Pause motion** button (bottom-right of the hero) stops all hero movement and is remembered per visitor. Visitors with "reduce motion" turned on start paused.

## Opening & page transitions

- **Opening deal** (first visit per browser session): the project pages are dealt onto the middle of the screen, then lift into the spiral as the headline fades in. Gate: inline script after the hero in `index.html`; animation: `applyIntro()` in `js/orbit.js`.
- **Page transitions** (`js/transition.js`): a sheet of paper (adapted from the "Paper Loop" prototype) bends and flips as it flies across, left to right, while a dark overlay swipes across behind it. The flight starts on the page you leave and finishes on the page you arrive at. A random emoji is printed on it each trip (the `EMOJIS` list at the top of the script), and `SPEED` sets how quick each phase is. Skipped with reduced motion; works in all browsers.
- Reduced motion / paused: no opening, and plain page loads.

## Accessibility

Checked with Lighthouse (all pages score 100) plus manual checks: skip link, 44px touch targets, keyboard-closable mobile menu, WCAG AA text contrast (`--text-faint` was raised to `#8e8b93`), pause control for the animated hero, and `prefers-reduced-motion`. Card titles under a section `h2` use `<h3 class="h4">` so the outline stays in order while keeping the smaller size.

## Run it locally

No install needed. Just open `index.html` in a browser, or for the mobile-nav/scroll behaviour to feel accurate, serve it locally:

```
cd portfolio
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `fion-portfolio`).
2. Push these files to the repo root:
   ```
   cd portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: "Deploy from a branch"**, branch `main`, folder `/ (root)`. Save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.
5. (Optional) Custom domain: add a `CNAME` file with your domain in the repo root, and point your domain's DNS at GitHub Pages per their docs.

## Responsive breakpoints

- Desktop: > 1024px — full layout as designed
- Tablet: 720–1024px — hero stacks, project cards stay side-by-side, grids condense
- Mobile: < 720px — nav becomes a hamburger menu, project cards and photo grids stack fully

- **Company logos**: drop `htx.svg`, `govtech.svg`, `sutd.svg`, `chalmers.svg`, `sota.svg`, `smu.svg` into `public/assets/logos/`. Until then a monogram shows.
