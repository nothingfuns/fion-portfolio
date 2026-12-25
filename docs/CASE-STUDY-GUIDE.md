# Case Study Guide

How to build a new case study so it matches ö.Space and FirstDate in look, structure and voice.
Start from [projects/_template.html](../projects/_template.html). The best full example is [projects/ospace.html](../projects/ospace.html).

## 1. Setup checklist

1. Copy `projects/_template.html` to `projects/<slug>.html`.
2. Add `'projects/<slug>'` to `pages` in [vite.config.ts](../vite.config.ts). **If you skip this, the page won't build.**
3. Add a card to `PROJECTS` in [src/projects-data.ts](../src/projects-data.ts): a one-line description (problem, your role, result) and `tags` from the vocabulary in section 4.
4. Images go in `assets/images/web/` as `.webp`, with `width` and `height` on every `<img>`. Card thumbs are `thumb-<slug>.webp` (900w) plus `thumb-<slug>-480.webp`.
5. Keep the page scripts: `ROOT = '../'`, `partials.ts` (header/footer), `transition.ts` (page wipe), `firstdate.ts` (fade-in on scroll + chapter nav).
6. `npm run build` must pass.

## 2. Design tokens

Defined once in [css/style.css](../css/style.css) `:root`, and mapped into the shadcn theme in [src/styles/about.css](../src/styles/about.css) (`--color-background: var(--bg)` etc.), so both systems share one palette.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#151517` | page background |
| `--bg-alt` / `--card` | `#1c1c1f` / `#222226` | cards, panels |
| `--text` | `#f5f3f0` | body text |
| `--text-dim` | `#a8a6ac` | secondary text |
| `--text-faint` | `#8e8b93` | captions (lowest that still passes AA) |
| `--accent` / `--accent-2` | `#f99094` / `#ffb199` | coral brand, buttons, hero highlight |
| `--butter` / `--peri` / `--mint` | `#ffd966` / `#8c9bff` / `#8fe3b5` | tags, markers, labels |
| Fonts | Poppins (display), Inter (body) | case studies may add a serif for headings (ö.Space uses Cormorant Garamond) |
| `--radius-sm/md/lg/pill` | 10 / 18 / 28 / 999px | |
| `--max-width`, `--gutter` | 1180px, `clamp(24px, 6vw, 64px)` | |

Dark text on a coloured chip is `#1a1214`.

## 3. shadcn (React pages only)

- Used only on the About page (React + Tailwind v4). Style: `new-york`, config in [components.json](../components.json).
- Components in [src/components/ui/](../src/components/ui/): Accordion, Button, Card, Dialog, Tabs. Merge classes with `cn` from [src/lib/utils.ts](../src/lib/utils.ts).
- Add one with `npx shadcn add <name>`, then theme it with the `--color-*` tokens. Don't hard-code colours.
- **Case studies are plain HTML**, so they use the CSS components below, not shadcn.

## 4. Skill tags (fixed vocabulary)

Use only these labels, so the same skill reads the same everywhere. The colour comes from the kind.

| Kind | Class | Tags |
|---|---|---|
| Design | `t-butter` | UI design · Industrial design · 3D modelling · Prototyping |
| Build | `t-peri` | Front-end code · AI workflow · Hardware |
| Research | `t-mint` | UX research · Usability testing · Accessibility |

No framework names (React, Next.js, …) unless you set the framework up yourself. If you add a tag, add it to `TAG_KIND` in `src/projects-data.ts` too.

## 5. Components

Wrap the page in `<main id="main" class="fd [palette]" data-mood="…">`. Every component below is in the template.

| Component | Markup | Notes |
|---|---|---|
| Hero | `section.case-hero` › `.case-hero-bg` + `h1.case-title` + `p.case-subtitle` + `.hero-links` | subtitle = what it is + "I …" for your part |
| Fact strip | `dl.strip.dog-ear` › `div > dt + dd` ×4 | Role, Code/Company, Timeframe, Team. Exactly 4 (it's a 4-column grid). |
| Skill tags | `ul.project-tags` › `li.t-<kind>` | right after the strip |
| Chapter nav | `nav.story-nav` › `a[href="#id"] > span.rail-label` | one link per `data-chapter` id |
| Section | `section.case-section.reveal[data-chapter][data-mood]` › `.container.case-narrow` › `h2.case-section-title` | `.reveal` fades in on scroll |
| Lead | `p.lead` | one sentence under the h2 |
| Sticky notes | `ul.notes` › `li.note` (+ `span.tape`, `h3`) | `--r` tilt, `--y` offset, `--d` delay |
| Sheet | `div.sheet` + `ruled` / `two-col` / `dog-ear` | ruled = `li > b + span` rows |
| Stats | `ul.stats` (or `.stats.two`) › `li > b(number + small) + span` | numbers from real research |
| Stickers | `ul.stickers` › `li.sticker` | short ideas/keywords |
| Screenshots | `div.shots.two`/`.three` › `figure.polaroid` › `.frame` › `.shot` + `button.zoom.enlarge` + `figcaption` | tall shots scroll inside the frame; `.wide` for full width |
| Statement | `p.statement` with `span.mark` | one per section at most |
| Source | `p.source` | where a number or quote came from |
| Bridge | `div.bridge.reveal` › `span.bridge-line` + `p` | one short line between sections |
| Timeline | `ol.timeline` › `li > span.n + span.t` | |
| Subsection | `div.subsection` › `h3` | |

**Moods / palette:** `data-mood` on each section sets the background gradient. A project palette is a class next to `.fd` (ö.Space = `.os`). To add one, copy the `.fd.os[data-mood=…]` block in `css/style.css` (~line 2001), give it a new class and new `--m1/--m2/--m3` colours, and check that text contrast still passes AA.

## 6. Story structure

1. **Hero:** what it is in one sentence, then your part ("I co-led…, designed…, built…").
2. **What I Owned:** 3 sticky notes (e.g. Lead / Research / Design & build).
3. **Problem:** the user's problem, with numbers (`11/14 couldn't picture the result`).
4. **2–4 design chapters:** each is *what we heard → what I changed*, with before/after shots.
5. **Testing:** method, number of people, the fix list.
6. **How I Used AI:** what AI did, what you decided, what you checked. Only things that really happened.
7. **Process:** how you ran it (sprints, code freeze, PRs).
8. **What I'd Do Next:** what you cut and why, plus next steps.
9. **See It for Yourself:** live link, video, deck/report.

## 7. Writing style

- "I" for your own work, "we" for team work. Be exact about which is which.
- Short sentences, plain words. Explain any technical term the first time ("sight lines: what you can see from where you stand").
- Headings make a claim, in Title Case: "Walls That Move Like Furniture", "My Algorithm, and Why I Replaced It".
- Proof beats adjectives: numbers, quotes, before/after.
- Always say what you cut and why. It shows judgement.
- Bridges and leads are one sentence.
- No em dashes: use a colon, a comma or a full stop.
- No hype words: "AI-powered", "seamless", "leverage", "cutting-edge", "10x".
- Alt text says what's on the screen; captions say why it matters.

## 8. Accessibility checklist

- One `h1`; chapters are `h2`; notes and cards are `h3`.
- External links: `target="_blank" rel="noopener"` plus `<span class="sr-only"> (opens in a new tab)</span>`.
- A scrollable `.shot` gets `tabindex="0" role="group" aria-label="…"`; every zoom button gets an `aria-label`.
- Videos: `muted playsinline controls`, an `aria-label`, and autoplay only via the `.os-autoplay` pattern (it plays only on screen and never with reduced motion).
- Reduced motion is already handled by `firstdate.ts` and the CSS.
- Check AA contrast for any new palette.
