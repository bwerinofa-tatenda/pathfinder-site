# R1: foundation, shared components and the home page

You are rebuilding the look of a marketing site. The design is already decided. Your job is to
build it exactly and well; taste calls that this brief leaves open are yours, anything that
contradicts the brief is not.

## Read first, in this order

1. `DESIGN.md` (the design system: tokens, type, rules, shared styles, the route line)
2. `briefs/copy-deck.md` (every word of the home page and the shared components)
3. `studio/hero.html` (the hero as a working comp: layout, sizes, mobile stack)
4. `src/components/HeroTerrain.astro`, `src/components/Plate.astro`, `src/visuals/scenes.ts`
   (already built; use them, do not change them)
5. The files you are about to replace, listed below

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`, an Astro
7 static site, git branch `revamp`. Work only inside this folder.

## Rules for this job

- **Do not run `git commit`, `git add`, `git stash`, `git checkout` or `npm run build`.** The
  dispatching session builds and commits. Do not start or stop any server.
- A dev server is already running at `http://127.0.0.1:8760` with hot reload. Use it.
- Read files with the Read tool and search with Grep and Glob. Do not `cat`, `head`, `sed -n` or
  `type` a file to look at it. Edit with Edit and Write, never `sed -i`.
- Never open or copy `.env.prod` or `.env.staging`.
- Copy comes from `briefs/copy-deck.md` only. Do not write marketing copy.
- No new npm packages. Do not touch `src/visuals/`, `studio/`, `src/assets/`, `src/data/`,
  `src/content/`, `public/`, or any file under `src/pages/` except `src/pages/index.astro`.
  Inner pages will look broken while you work; another agent restyles them after you.
- Comments in code say what the code is for, in plain English, one or two lines. No comment
  mentions this brief, a task number or "revamp".
- Write CSS so sections set the theme and components read it (`DESIGN.md`, "Sections set a theme").
  Do not write `.is-ink .something` overrides.

## Check your work by looking at it

```
node tools/shot.cjs http://127.0.0.1:8760/ <out.png> --w=1440 --h=900
node tools/shot.cjs http://127.0.0.1:8760/ <out.png> --w=1440 --h=900 --sel="#capabilities"
node tools/shot.cjs http://127.0.0.1:8760/ <out.png> --w=390 --h=844 --sel=".routes"
node tools/shot.cjs http://127.0.0.1:8760/ <out.png> --reduced
node tools/shot.cjs http://127.0.0.1:8760/ <out.png> --sel="#capabilities" --hover=".cap-row:nth-child(4)"
```

Write screenshots to `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\r1\`
(create the folder), then open each with the Read tool and look at it. The script prints
`OVERFLOW`, `ERRORS` and `HTTP` lines when something is wrong; none may remain. Look at every
section of the home page at 1440, 1024, 768 and 390 wide before you finish, and fix what looks
wrong: text that collides, a heading that wraps to one orphan word, uneven gaps, a section that
looks empty or crowded.

## Step 1. `src/styles/global.css` (rewrite the whole file)

Build it from `DESIGN.md`. Keep the file's existing order (tokens, reset, layout, text roles,
buttons, lists, prose, FAQ, motion) and these existing behaviours: `.skip-link`,
`.visually-hidden`, `scroll-padding-top`, the reduced-motion block at the end, `.prose` structure,
`.faq` structure.

- Import only `@fontsource-variable/archivo/wdth.css`. Remove the Jost and Schibsted imports, then
  remove `@fontsource-variable/jost` and `@fontsource-variable/schibsted-grotesk` from
  `package.json` dependencies by editing the file (do not run npm; say in your report that the
  lockfile needs `npm install`).
- `:root` holds every token in the Colour and Type tables, plus `--radius`, `--radius-plate`,
  `--ease: cubic-bezier(0.16, 1, 0.3, 1)`, `--wrap`, `--gutter`, `--section`, `--nav-h`.
- The three theme classes set `--bg`, `--fg`, `--fg-muted`, `--rule`, `--rule-strong`, `--on-fg`,
  `--route-now`, `--mark`, and apply `background: var(--bg); color: var(--fg)`. `:root` carries the
  white theme's values so anything outside a section still resolves.
- `body`: white, ink text, `--font`, `--fs-base`, line-height 1.6, `font-stretch: 100%`,
  antialiased.
- Headings per the Type table. `h1` uses `--fs-h1`. The home hero sets `--fs-hero` itself.
- `:focus-visible`: `outline: 2px solid var(--signal); outline-offset: 3px`. `::selection`: ink
  background, white text. `accent-color` and `caret-color`: `var(--signal-deep)`.
- Every class in the "Shared styles" table, with the behaviour that table states. Details:
  - `.btn`: min-height 48px, padding 0 22px, radius `--radius`, `font: 600 1rem/1 var(--font)`,
    tracking -0.005em, 1px transparent border, no transform on hover. `.btn-primary`:
    `background: var(--fg); color: var(--on-fg)`, and on hover the background mixes 12% toward
    `--bg` (`color-mix(in srgb, var(--fg) 88%, var(--bg))`). `.btn-secondary`: transparent,
    `color: var(--fg)`, border `var(--rule-strong)`, border `var(--fg)` on hover. `.btn-small`:
    40px, padding 0 16px, 0.9375rem.
  - `.text-link`: `color: var(--fg)`, weight 500, underline 1px in `--rule-strong`, offset 4px; on
    hover the underline is `--mark` and 2px.
  - `.section-head`: `display: grid; gap: 20px 48px; margin-bottom: clamp(40px, 5vw, 72px)`. H2
    `max-width: 18ch`. Paragraph in `--fg-muted`, `--fs-md`, line-height 1.5, `max-width: 46ch`.
    From 900px, `.section-head:has(> h2 + p:last-child)` that is not inside `.split` becomes two
    columns, `minmax(0, 7fr) minmax(0, 5fr)`, `align-items: end`.
  - `.split`: as now (5fr to 7fr from 900px, head sticky under the nav), head always one column.
  - `.rule-list`: no bullets, `border-top: 1px solid var(--rule-strong)`; each child
    `padding: 22px 0; border-bottom: 1px solid var(--rule)`. `.rule-list.is-pairs > *`: grid
    `minmax(0, 0.9fr) minmax(0, 1.4fr)`, gap 8px 32px; the first child of each item is the title
    (`--fs-md`, weight 540, tracking -0.015em, line-height 1.3), the second is `--fg-muted`. One
    column under 640px. It must work on `ul > li` and on `dl > div` (reset `dd` margin).
  - `.cells`: `display: grid; grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr));
    gap: 0 clamp(32px, 4vw, 64px)`; each child `border-top: 1px solid var(--rule-strong);
    padding: 24px 0 clamp(36px, 4vw, 56px); display: grid; gap: 12px; align-content: start`, with
    its paragraph in `--fg-muted`. Two columns under 900px when `--cols` is more than 2, one column
    under 640px.
  - `.tile`: a block link, no underline, `display: grid; gap: 14px; align-content: start`.
    `.tile-plate`: `aspect-ratio: 4 / 3; overflow: hidden; border-radius: var(--radius-plate);
    background: var(--ink)`; the image inside covers it and transitions `transform 0.7s
    var(--ease)`; on `.tile:hover` and `.tile:focus-visible` it scales to 1.04. The tile's `h3`
    gets a 2px `--mark` underline (offset 5px) on hover. Its `p` is `--fg-muted`.
  - `.ticks`: gap 12px; each `li` has `padding-left: 24px` and a ring marker: 7px circle,
    `border: 1.5px solid currentColor`, at `top: 0.6em`. `.ticks.is-cross` markers are a short
    1.5px dash in `--fg-muted` instead.
  - `.card`: `background: var(--white); color: var(--ink)`, 1px `--line` border,
    `--radius-plate`, padding `clamp(24px, 2.4vw, 32px)`, flex column, gap 14px. `a.card:hover`
    border becomes `--ink`. No gradient strip.
  - `.route` and `[data-draw]`: the CSS in `DESIGN.md`, as given.
  - `.prose`: links underlined in `--rule-strong` and `--mark` on hover; list markers and the
    blockquote rule in `--fg`; `code` on `--mist`. `.placeholder`: `background: #fff1e8; outline:
    1px dashed var(--signal-deep)`.
  - `.faq`: rules from `--rule`, plus-sign drawn in `currentColor`.
- View transition: `@media (prefers-reduced-motion: no-preference) { @view-transition {
  navigation: auto; } }`.
- Delete everything that only served the old look: brand tokens, `--brand-glow`, `--paper`,
  `--navy`, `--accent*`, `--cta*`, `--muted-dark`, `--line-dark`, `.is-paper`, `.on-ink`, the
  `[data-reveal]` rules, the `a.card` gradient strip.

## Step 2. Scripts

- Delete `src/scripts/reveal.ts`. Create `src/scripts/draw.ts`: for each `[data-draw]` element set
  `--d` to its index among its parent's `[data-draw]` children; if its top is below the viewport,
  add `.is-pending` and observe it; when it intersects (`rootMargin: '0px 0px -12% 0px'`), remove
  `.is-pending` and unobserve. With `prefers-reduced-motion: reduce` the module does nothing.
- `src/layouts/Base.astro`: import `draw.ts` instead of `reveal.ts`; `theme-color` `#0a1c2e`.
  Nothing else changes.

## Step 3. `Logo.astro`

One-colour mark: keep the nine rects exactly, fill `currentColor`, and cut the two eyes out with an
SVG `<mask>` (white rect, two black circles) so the background shows through. Remove the gradient,
the `tone` prop and the tone classes; the logo takes the colour of where it sits. Wordmark:
`Pathfinder` then `<span class="logo-sub"> Technologies</span>`, weight 600, `font-stretch: 104%`,
tracking -0.015em, 1.0625rem, line-height 1. Mark 30px wide, gap 10px. Update `Footer.astro`'s
call (`<Logo />`).

## Step 4. `Nav.astro`

Keep the markup, the menu data and the whole script (hover and click menus, Escape, mobile panel,
overflow lock). Change the look and add one behaviour.

- `.nav`: `position: fixed; inset: 0 0 auto 0; z-index: 50; color: var(--white);
  view-transition-name: site-nav`. Transparent, no border, at the top of the page. The script adds
  `.is-stuck` to the header when `scrollY > 16` (check once on load too, passive listener). Stuck:
  `background: rgba(10, 28, 46, 0.86); backdrop-filter: blur(14px) saturate(1.3); border-bottom:
  1px solid var(--ink-line)`. Transition background and border over 0.25s.
- Under 1121px keep the existing rule that removes `backdrop-filter` (it would trap the fixed
  panel): stuck or menu-open is solid `--ink`.
- The header is inside no themed section, so set the ink theme's properties on `.nav` itself (add
  the `is-ink` class to the header, with `background` overridden as above).
- Links: `rgba(255, 255, 255, 0.78)`, white on hover and when current, weight 500, 0.9375rem. No
  hover background. The current link has a 1.5px underline in `--signal`, offset 8px.
- Menus: `background: var(--ink-raised); border: 1px solid var(--ink-line); border-radius:
  var(--radius)`, no shadow. Menu rows: title white, blurb `--muted-on-ink`, hover and current
  background `rgba(255, 255, 255, 0.06)`. The "All services" link is a `.text-link`.
- Right side: `Contact` as a link, then `Book a discovery call` as `.btn .btn-primary .btn-small`
  (white with ink text, because the header is ink-themed).
- Toggle button: transparent, 1px `--ink-line-strong` border, white bars.
- Mobile panel: full screen under the bar, `background: var(--ink)`, rows ruled with `--ink-line`,
  same content.
- `--nav-h` is 64px under 720px (set it in `global.css`).

## Step 5. `Footer.astro`

Ink band. Same columns and links. Brand column: logo, the footer line from the copy deck, the
email link (`.text-link`). Column titles are `.label`. Links `--fg-muted`, white on hover. The base
row is ruled with `--rule`. Add `border-top: 1px solid var(--ink-line)` to the footer, because it
follows an ink band.

## Step 6. `PageHero.astro`

Same props, plus `plate?: string` and `fill?: boolean`.

- Ink band. `padding: calc(var(--nav-h) + clamp(48px, 7vw, 104px)) 0 clamp(56px, 7vw, 96px)`.
- Copy column: `h1` (`max-width: 16ch`), `.lede` (`max-width: 56ch`), the slot, the actions, the
  note. Gap 24px, left-aligned.
- With `plate` and not `fill`, from 960px: two columns `minmax(0, 7fr) minmax(0, 5fr)`,
  `align-items: end`, gap `clamp(40px, 5vw, 80px)`; the plate on the right in a 4:3 box with
  `--radius-plate`, `<Plate name={plate} loading="eager" sizes="(min-width: 960px) 40vw, 100vw" />`
  covering it. Under 960px the plate goes below the copy at 16:9.
- With `plate` and `fill`: the plate fills the band behind the copy (`position: absolute; inset:
  0; object-fit: cover`), under a shade `linear-gradient(90deg, rgba(10, 28, 46, 0.94) 0%,
  rgba(10, 28, 46, 0.7) 45%, rgba(10, 28, 46, 0.25) 100%)`; the copy sits above both.
- Without `plate`: copy only.

## Step 7. `CtaBand.astro`

Defaults from the copy deck. Ink band, `position: relative; overflow: hidden`, padding
`clamp(88px, 10vw, 152px) 0`. Behind the copy: `<Plate name="cta" sizes="100vw" />` covering the
band, `object-position: right center`, under a shade `linear-gradient(90deg, var(--ink) 0%,
rgba(10, 28, 46, 0.88) 38%, rgba(10, 28, 46, 0.1) 80%)`. Copy in one column, max 640px: `h2` at
`--fs-h1` (`max-width: 14ch`), `.lede`, `.actions`, then the guarantee line (`--fs-sm`,
`--fg-muted`, `max-width: 52ch`, 1px `--rule` above it with 24px padding). Under 720px the shade is
`rgba(10, 28, 46, 0.82)` flat.

## Step 8. `Steps.astro`

Same props and the same `<ol>`. Waypoints on one route line; no numbers.

- From 900px: columns `repeat(var(--count), minmax(0, 1fr))`. Above the columns, one `.route`
  spanning the full width (give the `<ol>` wrapper `data-draw`). Each step has a ring marker
  centred on the line at the step's left edge: 13px circle, `border: 1.5px solid var(--fg)`,
  `background: var(--bg)`; the last step's marker is filled with `--mark` and has no border. The
  route's own start ring and end dot must not double up with the step markers: either hide the
  `.route` pseudo-elements here or let the step markers be the only markers, your choice, but the
  result is a single line with one marker per step and the line ending at the last marker.
- Under the marker: `h3`, body in `--fg-muted`, then the `output` as a `.label` in `--fg` with
  `margin-top: 4px`. Padding-right `clamp(16px, 2.5vw, 40px)` per step.
- Under 900px: one column, the line runs vertically down the left (2px, `--route-now` top to
  bottom), markers on it, content indented 36px, 32px between steps.
- The line draws once on scroll in (scaleX from 0, or scaleY when vertical), using
  `[data-draw].is-pending`.

## Step 9. `Carousel.astro`

Keep the script and the markup. Restyle: buttons 44px, radius `--radius`, transparent, 1px
`--rule-strong` border, `--fg` icon, border `--fg` on hover, 0.35 opacity when disabled. Dots: 6px
circles in `--rule-strong`, the current one `--fg`. No shadow anywhere.

## Step 10. `PostCard.astro` and `src/lib/posts.ts`

- `posts.ts`: add `export const postPlate = (p: Post): string` returning the plate name for the
  post's category (map in `DESIGN.md`), falling back to `guides`.
- `PostCard`: props `post`, `headingLevel`, and `meta?: boolean` (default true). A `.tile`: the
  category plate (`sizes="(min-width: 900px) 340px, 82vw"`), then the category as a `.label`, the
  title (`--fs-md`, weight 560), the description in `--fg-muted` clamped to three lines, and, when
  `meta` is true, the date and reading time in `--fs-sm` `--fg-muted` as `12 March 2026, 6 min
  read`. Remove the `PostCover` import.

## Step 11. `src/pages/index.astro` (rewrite)

Nine sections, copy from the deck. Put the two interactive sections in their own components:
`src/components/CapabilityIndex.astro` and `src/components/RouteTable.astro`. Everything else is
inline in the page with scoped styles. Remove every import the page no longer uses.

**1. Hero** (`<section class="hero is-ink">`). Port `studio/hero.html`.

```
+--------------------------------------------------------------+
| nav (fixed, clear)                                           |
|                                   . terrain, live,           |
|                                .    fills the whole band     |
|                                                              |
|  The shortest route from          o----------.               |
|  manual work to working                       `-----o        |
|  systems.                                                    |
|  lede lede lede lede lede                                    |
|  [Book a discovery call] [See what we do]                    |
|  note                                                        |
+--------------------------------------------------------------+
```

- From 720px: `position: relative; height: 100svh; min-height: 640px; max-height: 1040px;
  overflow: hidden`. `.hero-stage` is `position: absolute; inset: 0` and contains `<HeroTerrain />`.
  The copy is a `.wrap` positioned at the bottom (`position: absolute; inset: auto 0 clamp(48px,
  9vh, 96px) 0`), with its content limited to 820px wide.
- `h1`: `font-size: var(--fs-hero); line-height: 0.98`. Lede: `max-width: 54ch; color: rgba(255,
  255, 255, 0.74); margin-top: 28px`. Actions `margin-top: 36px`, buttons 52px tall. Note:
  `--fs-sm`, `--fg-muted`, `margin-top: 18px`.
- Under 720px: the hero is auto height; `.hero-stage` is `position: relative; height: 54svh;
  min-height: 360px`; the copy follows in normal flow with `margin-top: -8px` and 48px below.
- The copy must sit above the terrain's shade and labels (`position: relative; z-index: 1` on the
  copy is enough; `HeroTerrain` layers its own canvas, shade and labels).

**2. Statement and stack** (`is-white`). Two columns from 900px, `minmax(0, 7fr) minmax(0, 5fr)`,
gap `clamp(40px, 6vw, 96px)`, `align-items: start`.

- Left: the statement as one `<p>`: `font-size: clamp(1.5rem, 1.05rem + 1.7vw, 2.375rem);
  line-height: 1.22; letter-spacing: -0.02em; font-weight: 460; font-stretch: 104%; max-width:
  24em; text-wrap: pretty`.
- Right: the `h2` at H3 size, then a `<dl class="rule-list is-pairs">` with the terms and tools
  (term column narrower: `minmax(0, 0.7fr) minmax(0, 1.3fr)`; term in `--fg-muted` at `--fs-sm`
  weight 500, tools in `--fg` at `--fs-base`; padding 14px 0), then the line under the table in
  `--fs-sm` `--fg-muted`.

**3. Capabilities** (`is-mist`, `id="capabilities"`): `.section-head`, then `<CapabilityIndex />`,
then the link.

```
What we do                         Each service stands on its own...
-----------------------------------------------   +----------------+
AI Readiness Assessment                           |                |
A short, fixed-fee survey of your...              |   plate of the |
-----------------------------------------------   |   active row   |
AI Agents                                         |   (sticky)     |
Agents that read documents...                     |                |
-----------------------------------------------   +----------------+
...
```

- `CapabilityIndex` takes `items: { slug: string; title: string; blurb: string }[]` (the page
  passes the seven rows from the deck; the href is `/services/${slug}`).
- From 960px: grid `minmax(0, 7fr) minmax(0, 5fr)`, gap `clamp(40px, 5vw, 80px)`. Left: a list
  with a strong top rule; each row is one link (`class="cap-row"`), `display: grid; gap: 8px;
  padding: 26px 0`, title at Row title size, blurb in `--fg-muted` with `max-width: 52ch`, a
  hairline under it. Right: a sticky box (`top: calc(var(--nav-h) + 32px)`), 4:3, `--radius-plate`,
  ink background, holding all seven plates stacked (`position: absolute; inset: 0; object-fit:
  cover; opacity: 0; transition: opacity 0.5s ease`), the active one at opacity 1.
- The active row: its hairline is replaced by a 2px line in `--route-now` that grows from the left
  (a pseudo-element, `transform: scaleX(0)` to `1`, 0.5s `--ease`), and the title does not change
  colour. The first row is active on load. A row becomes active on `mouseenter` and `focusin`; it
  stays active until another row takes over. Script: set `data-active="<index>"` handling in a
  small inline `<script>`; toggle an `is-active` class on rows and plates.
- First plate `loading="eager"`, the rest lazy. `sizes="(min-width: 960px) 40vw, 0px"`.
- Under 960px: the plate box is hidden (`display: none`) and rows are plain links; the active line
  shows on `:hover` and `:focus-visible` only.
- With reduced motion the plate swap has no fade (the global reduced-motion block covers it).

**4. Routes** (`is-ink`): `.section-head`, then `<RouteTable />`.

```
Where the work goes                Each build takes one piece of work...

Starts as          Travels through                    Arrives as
o=====================================================================●
New enquiry        Website form, WhatsApp, Pipedrive  A booked call with an owner
o=====================================================================●
Supplier invoice   Inbox, approval by amount, ...     Paid and reconciled
```

- `RouteTable` takes `rows: { from: string; through: string; to: string }[]` and
  `labels: [string, string, string]`.
- An `<ol class="routes">`. Above it a header row with the three labels (`.label`, `--fg-muted`),
  shown from 800px. Each `<li data-draw>`: a `.route` on top, then a grid `minmax(0, 3fr)
  minmax(0, 5fr) minmax(0, 4fr)`, gap 32px, padding `18px 0 34px`. `from` at Row title size;
  `through` in `--fg-muted`; `to` in `--fg`, weight 500. Each cell starts with its label in a
  `.visually-hidden` span from 800px, and as a visible `.label` (`--fg-muted`, block, 4px below)
  under 800px, where the three cells stack with 14px between them.
- The lines draw in order as the list scrolls in (the `--d` stagger from `draw.ts`).

**5. Approach** (`is-white`): `.section-head`, then `<Steps steps={...} />` with the four steps.

**6. Industries** (`is-mist`): `.section-head` (H2 only), then four `.tile` links in a grid
(`repeat(4, minmax(0, 1fr))`, gap 24px; two columns under 1000px; one under 560px), each with
`<Plate name={slug} sizes="(min-width: 1000px) 22vw, (min-width: 560px) 45vw, 100vw" />` (the slug
is the last part of the `href`), the title as `h3` and the blurb. Then the line and link from the
deck, `margin-top: 40px`.

**7. Principles** (`is-white`): `.split`, H2 in the head, `.cells` with `--cols: 2` on the right.

**8. Insights** (`is-mist`): `.section-head` (H2 only) in a `.wrap`, then `<Carousel
label="Articles">` of `<PostCard post={p} meta={false} />`, then the link in a `.wrap`.

**9.** `<CtaBand guarantee={false} />`.

## Done when

- `http://127.0.0.1:8760/` returns 200 with no `ERRORS` and no `OVERFLOW` at 1440, 1024, 768 and
  390, with and without `--reduced`.
- The home page has no digit and no `R` price anywhere in its visible text.
- `Grep` finds no use of `Robot`, `RunFeed`, `ToolStrip`, `BlockIcon`, `PostCover`, `RoiChart`,
  `RoiCalculator`, `data-reveal` or `reveal.ts` in `src/pages/index.astro`, `src/layouts/` or the
  components you rewrote. (Other pages still use some of them. Leave those.)
- `Grep` finds none of `--accent`, `--cta`, `--navy`, `--paper`, `--brand-`, `--muted-dark`,
  `--line-dark`, `--font-display`, `--font-sans` in the files you wrote.
- You have looked at screenshots of all nine sections, the open desktop menu
  (`--hover="[data-menu]"`), the stuck nav (`--y=600`) and the footer.

## Report back

Write `briefs/reports/r1.md` (create the folder): the files you created, rewrote and deleted; each
"Done when" line with the command you ran and what it printed; anything in this brief you could
not do or chose to do differently, and why; anything you noticed outside your scope. Then reply
with a five-line summary.
