# R3: insights, guides, article pages, legal pages, 404 and the motion check

The site's design system and home page have just been rebuilt. Your job is to move the reading
pages onto that system so they look like the same site as the home page, and to rewrite the
script that checks the site's motion. The design is decided; build it exactly and well.

## Read first, in this order

1. `DESIGN.md` (tokens, type, rules, shared styles)
2. `src/styles/global.css` (the shared styles as built)
3. `src/pages/index.astro`, `src/components/PageHero.astro`, `src/components/PostCard.astro`,
   `src/components/CtaBand.astro`, `src/lib/posts.ts` (the finished reference: match their
   spacing, rhythm and way of writing CSS)
4. `briefs/copy-deck.md`, section "Inner pages" (the only copy that changes)
5. Each file you are about to change

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`, an Astro
7 static site, git branch `revamp`. Work only inside this folder.

## Rules for this job

- **Do not run `git commit`, `git add`, `git stash`, `git checkout` or `npm run build`.** The
  dispatching session builds and commits. Do not start or stop any server.
- A dev server is already running at `http://127.0.0.1:8760` with hot reload. Use it.
- Read files with the Read tool and search with Grep and Glob. Do not `cat`, `head`, `sed -n` or
  `type` a file to look at it. Edit with Edit and Write, never `sed -i`.
- Never open or copy `.env.prod` or `.env.staging`.
- **Copy stays word for word** except the lines in the copy deck. Do not edit anything under
  `src/content/` or `src/data/`.
- No new npm packages. Do not touch `src/visuals/`, `studio/`, `src/assets/`, `public/`,
  `src/layouts/`, `src/pages/index.astro`, or these finished components: `Nav`, `Footer`, `Logo`,
  `PageHero`, `CtaBand`, `Steps`, `Carousel`, `PostCard`, `Plate`, `HeroTerrain`,
  `CapabilityIndex`, `RouteTable`.
- Another agent is restyling the services, industries, pricing, company and landing pages at the
  same time. Stay inside the files this brief names.
- **`global.css`:** page styles stay scoped in the page or component. If you need a shared style
  that does not exist, add it at the end of `global.css` under the comment
  `/* ---------- Reading pages ---------- */` and nowhere else in that file. The other agent may
  be appending too: if an Edit is refused because the file changed, Read it again and retry.
- Sections set the theme and components read it (`--bg`, `--fg`, `--fg-muted`, `--rule`,
  `--rule-strong`, `--on-fg`, `--route-now`, `--mark`). Do not write `.is-ink .something`
  overrides. Replace every old token: `--accent*`, `--cta*`, `--navy`, `--paper`, `--brand-*`,
  `--muted-dark`, `--line-dark`, `--font-display`, `--font-sans`, and the classes `is-paper` (now
  `is-mist`), `on-ink` (gone) and `data-reveal` (gone).
- Comments say what the code is for, in plain English. No comment mentions this brief.

## Page by page

**`src/pages/blog/index.astro`.** `PageHero` unchanged. Then, in one white section:

- The newest article as a feature: one link, two columns from 900px (`minmax(0, 7fr)
  minmax(0, 5fr)`), its category plate on the left at 16:10 with `--radius-plate`, and on the
  right the category (`.label`), the title as `h2` at Row title size times about 1.4
  (`clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)`), the description, and the date and reading time. It
  is not repeated in the grid below while the filter is "All"; when a topic filter is on, it hides
  like any other card that does not match.
- The filter chips, restyled: no pills. `padding: 8px 14px`, radius `--radius`, 1px `--rule-strong`
  border, `--fg` text; the pressed chip is `background: var(--fg); color: var(--on-fg)`. Keep the
  script's behaviour and the live count.
- The grid of `PostCard`s: three columns from 1000px, two from 640px, gap `40px 24px`.
- The "Longer guides" band moves below the grid: an ink panel (`is-ink` class, `--radius-plate`,
  no border), the `guides` plate filling its right half under a left-to-right ink shade, the `h2`,
  the guide titles as a short ruled list and the `.text-link`. One link, as now.

**`src/pages/guides/index.astro`.** Each guide is one link, two columns from 860px: the `guides`
plate on the left (4:3, `--radius-plate`; mirror the second guide's plate with `transform:
scaleX(-1)` so the two don't look identical), the label, `h2`, description and `.text-link` on the
right. No border box. A hairline between the two guides. Remove `PostCover`.

**`src/components/PostPage.astro`.** Keep the frontmatter, the JSON-LD, the contents list script
and the related rail.

- Header: an ink band for articles and guides alike. Padding-top `calc(var(--nav-h) + clamp(40px,
  6vw, 88px))`, padding-bottom `clamp(40px, 5vw, 72px)`. Breadcrumb (`--fs-sm`, `--fg-muted`,
  links white on hover, separated by `/`), `h1` (`max-width: 20ch`), the description as `.lede`,
  and the meta line (date, reading time, `Guide` for guides) with commas between the items, no
  slashes.
- Under the header, still on ink at its top edge: the category plate (`postPlate(post)`) as a
  wide strip in the page column, `aspect-ratio: 16 / 5` (`16 / 9` under 640px), `object-fit:
  cover`, `--radius-plate`, pulled down so that half of it overlaps the white section below (an
  ink background on the wrapper's top half, or a negative margin; your choice). `loading="eager"`,
  `sizes="(min-width: 1376px) 1280px, 100vw"`.
- Body: the contents list on the left from 960px (`.label` title; links `--fg-muted`; the current
  one `--fg` with a 2px `--mark` left border), the `.prose` column on the right. Without a
  contents list, the prose column starts on the page column's left edge, not centred.
- Related rail: mist section, as now.
- Remove `PostCover`.

**`src/components/LegalPage.astro`.** Tokens only; the prose starts on the page column's left
edge.

**`src/pages/404.astro`.** `PageHero` with the new H1 from the deck, the existing lede and the
three buttons (`cta={false}` stays). Under it a mist section holding `<Plate name="not-found"
sizes="100vw" />` in the page column at `aspect-ratio: 16 / 7` (`4 / 3` under 640px), `object-fit:
cover`, `--radius-plate`.

**Delete `src/components/PostCover.astro`** once `Grep` shows nothing imports it.

## The motion check: rewrite `tools/check-motion.cjs`

The current script checks the old hero robot, the old reveal and the carousel. Rewrite it for the
new site. It takes a base URL (default `http://127.0.0.1:8760`), drives Chrome through
`playwright-core` exactly as `tools/shot.cjs` does (same require path, same executable, same
launch arguments), prints one `PASS` or `FAIL` line per check with the measured value, and exits 1
if any check fails. Checks:

1. **Hero terrain is live.** On `/` at 1440 by 900, `.hero-terrain canvas` exists and is not
   blank: read a 64 by 64 block from the middle right of the canvas with a 2D copy
   (`drawImage` of the WebGL canvas onto a 2D canvas right after a `requestAnimationFrame`) and
   require more than one distinct colour. If the read comes back uniform because the drawing
   buffer was cleared, fall back to comparing two page screenshots of the canvas region taken 2.5s
   apart: they must differ.
2. **Waypoint labels.** `.hero-terrain .terrain-stop` count is at least 2 within 6s.
3. **Hero with reduced motion.** With `reducedMotion: 'reduce'`, two screenshots of the hero 2s
   apart are identical.
4. **Hero without WebGL 2.** In a context where an init script makes
   `HTMLCanvasElement.prototype.getContext` return `null` for `'webgl2'`, `.hero-terrain img.plate`
   exists and `.hero-terrain canvas` does not.
5. **Route lines draw.** On `/`, before scrolling, at least one `.routes [data-draw]` has
   `is-pending`; after scrolling `.routes` into view and waiting 2.5s, none has it and each
   `.route-line`'s computed transform is the identity.
6. **Route lines with reduced motion.** No element ever has `is-pending`.
7. **Capability index.** At 1440 wide, hovering the fourth `.cap-row` makes it `is-active` and
   makes exactly one plate in the index `is-active`, the fourth.
8. **Carousel.** The first carousel's next button scrolls its track (scrollLeft grows), and the
   previous button is disabled at the start.
9. **Nav.** `.nav` has no `is-stuck` at the top and has it after scrolling 400px.
10. **No horizontal overflow** at 390, 768 and 1440 on `/`, `/services/ai-agents`, `/pricing`,
    `/blog`.

Read the home page and its components first and use the selectors that exist; if a selector in
this list differs from what was built, use the real one and say so in your report. Run it and make
it pass honestly. If a check fails because the site is wrong, do not weaken the check: report it.

## Check your work by looking at it

```
node tools/shot.cjs http://127.0.0.1:8760/blog <out.png> --w=1440 --h=900
node tools/shot.cjs http://127.0.0.1:8760/blog <out.png> --w=390 --h=844 --sel=".posts"
```

Write screenshots to `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\r3\`
(create the folder), then open each with the Read tool and look at it. Look at every section of
every page you changed at 1440 and 390, and one mid width (900), and fix what looks wrong.

Pages to check: `/blog`, `/guides`, one article (take its URL from the blog page), one guide,
`/privacy`, `/terms`, `/cookies`, and `/some-missing-page` for the 404.

## Done when

- Every page in the list returns its expected status with no `ERRORS` and no `OVERFLOW` at 1440
  and 390 (the 404 prints `HTTP 404`, which is correct).
- `node tools/check-motion.cjs` prints all `PASS`, or your report says exactly which check fails
  and why it is the site's fault.
- `Grep` over the files you changed finds none of: `PostCover`, `data-reveal`, `is-paper`,
  `on-ink`, `--accent`, `--cta`, `--navy`, `--paper`, `--brand-`, `--muted-dark`, `--line-dark`,
  `--font-display`, `--font-sans`, `--fs-xl`, `--fs-2xl`, `--fs-3xl`.

## Report back

Write `briefs/reports/r3.md`: the files you changed and deleted; each "Done when" line with the
command you ran and what it printed; anything you could not do or chose to do differently, and
why; anything you noticed outside your scope. Then reply with a five-line summary.
