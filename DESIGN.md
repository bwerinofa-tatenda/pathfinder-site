# Design system

The source of truth for values is `:root` in `src/styles/global.css`. This sheet says what each
value is for and which rules hold everywhere. Change the CSS and this file together.

## The idea

Pathfinder finds a route for a piece of work and builds it. The site is drawn as a survey map:
a landscape in contour lines, with routes found across it. One engine draws every image
(`src/visuals/terrain.ts`, documented in `studio/README.md`).

- **One live moment.** The home hero runs the engine in the browser and finds a new route every
  few seconds. Nothing else on the site moves on its own.
- **Stills everywhere else.** A *plate* is a photograph of the engine, named after the page or
  subject it illustrates. `Plate.astro` places one.
- **The route line** is the only decoration: a thin line in the route gradient, with a ring where
  the work starts and a filled dot where it arrives.

Boldness is spent on the terrain. Everything around it is quiet: one typeface, three neutrals, one
signal colour, rules instead of boxes.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0a1c2e` | Dark bands, text on light, primary button on light |
| `--ink-raised` | `#102a43` | Raised surface on ink: menus, the featured price plan |
| `--ink-line` | `#1f3a54` | Hairlines on ink |
| `--ink-line-strong` | `#35526f` | The top rule of a list on ink, input borders on ink |
| `--white` | `#ffffff` | Page background, text on ink, primary button on ink |
| `--mist` | `#edf1f5` | Alternate section background |
| `--line` | `#d8e0e8` | Hairlines on light |
| `--line-strong` | `#aebccb` | The top rule of a list on light, input borders |
| `--muted` | `#4d6073` | Secondary text on light (6.5:1 on white, 5.7:1 on mist) |
| `--muted-on-ink` | `#a3b8cb` | Secondary text on ink (8.4:1) |
| `--signal` | `#ff5c1f` | Route end, markers on ink, focus ring |
| `--signal-soft` | `#ffbd5c` | Route start |
| `--signal-deep` | `#c2410c` | Signal as text or marker on light (5.2:1 on white) |
| `--route` | `linear-gradient(90deg, #ffbd5c, #ff5c1f)` | Route line on ink |
| `--route-light` | `linear-gradient(90deg, #f7941d, #e8500e)` | Route line on light |

**The signal colour is reserved.** It appears on route lines, waypoint markers, the focus ring, and
the underline of a link under the pointer. It is never a button, a background, a heading or an
icon fill. A page with no route on it has almost no orange, and that is correct.

**Sections set a theme, components read it.** Three section classes set contextual properties, and
every shared style reads those instead of naming a colour:

| Class | `--bg` | `--fg` | `--fg-muted` | `--rule` | `--rule-strong` | `--on-fg` | `--route-now` | `--mark` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `.is-white` (and `:root`) | white | ink | muted | line | line-strong | white | route-light | signal-deep |
| `.is-mist` | mist | ink | muted | line | line-strong | white | route-light | signal-deep |
| `.is-ink` | ink | white | muted-on-ink | ink-line | ink-line-strong | ink | route | signal |

So a primary button is `background: var(--fg); color: var(--on-fg)` and inverts by itself, and a
component never needs an `.is-ink .thing` override. Write new styles the same way.

## Type

One family: **Archivo Variable** (`@fontsource-variable/archivo/wdth.css`), which has a weight axis
and a width axis. `--font` is the only interface font. `--font-mono` is the system mono and appears
only for `code` inside article prose.

| Role | Size | Weight | Width | Tracking | Line height |
| --- | --- | --- | --- | --- | --- |
| Home H1 | `--fs-hero` `clamp(2.75rem, 1.2rem + 5.2vw, 5.75rem)` | 520 | 108% | -0.03em | 0.98 |
| Page H1 | `--fs-h1` `clamp(2.5rem, 1.5rem + 3.6vw, 4.75rem)` | 520 | 108% | -0.03em | 1.0 |
| H2 | `--fs-h2` `clamp(2rem, 1.35rem + 2.4vw, 3.5rem)` | 520 | 108% | -0.03em | 1.04 |
| H3 | `--fs-md` 1.25rem | 560 | 104% | -0.015em | 1.2 |
| Row title | `--fs-lg` `clamp(1.375rem, 1.2rem + 0.6vw, 1.625rem)` | 540 | 104% | -0.02em | 1.15 |
| Lede | `--fs-md` 1.25rem | 400 | 100% | 0 | 1.5 |
| Body | `--fs-base` 1.0625rem | 400 | 100% | 0 | 1.6 |
| Small | `--fs-sm` 0.9375rem | 400 | 100% | 0 | 1.5 |
| Label | `--fs-label` 0.875rem | 500 | 100% | 0 | 1.3 |

Width is set with `font-stretch`. Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.
Body text stays under 70 characters a line.

**Type rules.**

- Sentence case everywhere. No all-caps, no letter-spaced labels.
- No eyebrow above a heading. A `.label` names a group that has no heading of its own: a footer
  column, a post category, a column of the routes table.
- No word in a heading is set in a different colour, weight or style from the rest.
- H1s end with a full stop. H2s and CTA band titles don't.
- No arrow glyph after link or button text. No middle dots between meta items; use a comma or a
  separate element.
- Numbering only where the content is a sequence, and the route line already shows sequence, so
  step numbers are not printed.

## Shape and layout

- `--wrap` 1280px. `--gutter` `clamp(20px, 4vw, 48px)`. `--section` `clamp(80px, 10vw, 152px)`.
  `--nav-h` 76px, 64px under 720px.
- **Left-aligned.** Headings, section heads and content start on the page column. Nothing is
  centred.
- **Rules, not boxes.** Content that used to sit in a grid of cards is a ruled list or a ruled grid
  of cells. A box is kept only where the box is the thing: a price plan, a form, the calculator.
- **No shadows and no gradients as decoration.** The only gradients are the route line and the
  shade that keeps text readable over a plate.
- **Radius.** `--radius` 8px for buttons, inputs and menus. `--radius-plate` 4px for plates and
  boxes. Nothing is a pill except the round waypoint markers.
- **Section rhythm.** White and mist alternate; an ink band marks a change of subject. Two
  neighbouring sections on the same background drop the second one's top padding.
- **Every page starts with an ink band**, because the nav is white on ink and sits over it.

## Shared styles (`global.css`)

| Class | What it is |
| --- | --- |
| `.wrap` | The page column |
| `.section` + `.is-white` / `.is-mist` / `.is-ink` | A band and its theme |
| `.section-head` | H2 and an optional intro. When it holds exactly an H2 and one paragraph and is not inside `.split`, they sit side by side from 900px (7 to 5, bottom-aligned) |
| `.split` | A sticky head column beside the content, from 900px (5 to 7) |
| `.lede`, `.label`, `.muted`, `.measure` | Text roles |
| `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-small` | Buttons. Primary is `--fg` on `--on-fg`. Secondary is a 1px outline |
| `.actions`, `.actions-note` | A row of buttons and the line under it |
| `.text-link` | Inline link: underlined in `--rule-strong`, underline turns `--mark` under the pointer |
| `.rule-list` | A list with a strong top rule and a hairline under each item |
| `.rule-list.is-pairs` | Each item is a title beside a description, stacked under 640px |
| `.cells` | A grid of ruled cells (`--cols`, default 2): each cell has a strong top rule, a title and a body. One column under 640px |
| `.tile` | A linked plate with a title and a line under it. The plate is 4:3 and scales a little under the pointer |
| `.ticks` | A list with a small ring marker |
| `.route` | The route line (below) |
| `.card` | A box, for the few things that are boxes |
| `.prose`, `.faq`, `.placeholder` | Article text, the question list, an owner placeholder |

### The route line

```html
<span class="route" aria-hidden="true"><span class="route-line"></span></span>
```

```css
.route { position: relative; display: block; height: 9px; }
.route-line {
  position: absolute; left: 4px; right: 4px; top: 3.5px; height: 2px;
  background: var(--route-now); transform-origin: left center;
  transition: transform 1.1s var(--ease) calc(var(--d, 0) * 120ms);
}
.route::before, .route::after {
  content: ''; position: absolute; top: 0; width: 9px; height: 9px; border-radius: 50%;
}
.route::before { left: 0; border: 1.5px solid var(--fg); background: var(--bg); }
.route::after {
  right: 0; background: var(--mark);
  transition: opacity 0.3s linear, transform 0.4s var(--ease);
  transition-delay: calc(var(--d, 0) * 120ms + 0.9s);
}
[data-draw].is-pending .route-line { transform: scaleX(0); }
[data-draw].is-pending .route::after { opacity: 0; transform: scale(0.3); }
```

`src/scripts/draw.ts` puts `.is-pending` on every `[data-draw]` element that starts below the fold,
sets `--d` to its index among its `[data-draw]` siblings, and removes the class when the element
scrolls in. Without JavaScript or with reduced motion the script does nothing, so the line is
simply there.

## Motion

- **The hero.** A route is found and drawn across the terrain every few seconds. With reduced
  motion the engine draws one finished frame. Without WebGL 2 or JavaScript the poster plate shows.
- **Route lines draw once** as they scroll in: the routes table and the steps line. Nothing else
  animates on scroll. There is no fade-up on sections, headings or cards.
- **Answers to the visitor.** The capability index swaps its plate, a tile's plate scales, a link's
  underline changes colour, the menu opens, a question opens, the carousel moves.
- **Between pages** the browser cross-fades (`@view-transition { navigation: auto; }`, inside
  `prefers-reduced-motion: no-preference`). The nav has its own `view-transition-name` so it stays
  put.
- With `prefers-reduced-motion` nothing is hidden and nothing moves.

## Components

- `HeroTerrain`: the live terrain, its shade and its waypoint labels. It fills a positioned parent.
- `Plate`: one still. `name` is a key of `plates` in `src/visuals/scenes.ts`. Decoration, so `alt`
  is empty unless the caller gives one.
- `Logo`: the robot mark in one colour (`currentColor`, eyes cut out) and the wordmark in Archivo.
  The shapes are the owner's logo, unchanged. `public/logo-icon.svg` and the favicon set still
  carry the original gradient.
- `Nav`: fixed, white on ink. Clear over the top of the page, solid ink once the page scrolls.
- `PageHero`: the ink band at the top of an inner page, with an optional plate on the right
  (`plate`) or behind the copy (`plate` with `fill`).
- `CapabilityIndex` (home): the services as ruled rows beside one plate that changes with the row
  under the pointer or focus.
- `RouteTable` (home): where a piece of work starts, what it travels through and what it arrives
  as. Each row sits under a route line.
- `Steps`: a real sequence as waypoints on one route line. Horizontal from 900px, vertical below.
- `Carousel`: native scroll-snap with buttons. It bleeds to the right edge with the first slide on
  the page column.
- `PostCard`: a plate chosen by the post's category (`postPlate` in `src/lib/posts.ts`), the
  category, the title and the description.
- `CtaBand`: the ink band before the footer, over the `cta` plate.
- `Compare`, `Faq`, `RoiCalculator`, `RoiChart`, `Lander`, `LegalPage`, `PostPage`: as before, on
  the new tokens. The chart's single series is ink.

Category to plate: Guides `guides`, Strategy `ai-readiness-assessment`, Automation
`operational-automation`, AI agents `ai-agents`, Compliance `secure-ai-implementation`,
Sales & CRM `sales-marketing`, Finance ops `finance-ops`.

## What a generated page looks like, and this one must not

These were all present before the 2026-11-11 revamp or are the usual defaults. None of them may
come back: a violet or pink gradient; a glow behind a dark hero; a grid of identical bordered
cards; the same soft shadow under everything; an eyebrow above every heading; all-caps labels; a
monospace face for small labels; a row of stat tiles; icons in tinted wells; a fade-and-slide on
every section; an arrow after every link; a centred hero with a pill badge above it.

## Change log

- **2026-11-03, restyle to the brief.** Light canvas, grotesk headings, mono micro-labels, flat
  cards, accent `#6D28D9`, CTA `#FA7E11`.
- **2026-11-03, outcome-led rewrite.** Path-finding hero removed; ROI roadmap, tool strip and
  calculator added.
- **2026-11-04, brand from the logo.** Palette sampled from the robot logo (blue, violet, pink).
- **2026-11-04, built from blocks.** `BlockIcon`, `Robot`, `RunFeed`, `RoiChart`, `Carousel`, the
  clip reveal, Jost for display.
- **2026-11-11, the survey map.** Owner feedback: the site read as generated in its palette,
  design, copy and feel. Everything above is replaced. New: the terrain engine, the studio and
  seventeen plates, the ink, mist and signal palette, Archivo as the only face, themed sections,
  rules instead of cards, the route line. Removed: the violet and pink tokens, `--brand-glow`,
  Jost and Schibsted Grotesk, `Robot`, `RunFeed`, `BlockIcon`, `PostCover`, `ToolStrip`, the clip
  reveal. The home page carries no prices or numbers.
