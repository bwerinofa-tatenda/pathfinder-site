# R2: services, industries, pricing, company and landing pages

The site's design system and home page have just been rebuilt. Your job is to move the inner
pages onto that system so they look like the same site as the home page. The design is decided;
build it exactly and well.

## Read first, in this order

1. `DESIGN.md` (tokens, type, rules, shared styles)
2. `src/styles/global.css` (the shared styles as built)
3. `src/pages/index.astro`, `src/components/PageHero.astro`, `src/components/Steps.astro`,
   `src/components/CtaBand.astro`, `src/components/PostCard.astro` (the finished reference: match
   their spacing, rhythm and way of writing CSS)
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
- **Copy stays word for word** except the lines in the copy deck. Do not rewrite, shorten or add
  marketing copy, headings, prices or FAQ answers. Do not edit `src/data/`.
- No new npm packages. Do not touch `src/visuals/`, `studio/`, `src/assets/`, `src/content/`,
  `public/`, `src/layouts/`, `src/pages/index.astro`, or these finished components: `Nav`,
  `Footer`, `Logo`, `PageHero`, `CtaBand`, `Steps`, `Carousel`, `PostCard`, `Plate`, `HeroTerrain`,
  `CapabilityIndex`, `RouteTable`.
- Another agent is restyling the blog, guides, legal pages and 404 at the same time. Do not touch
  `src/pages/blog/`, `src/pages/guides/`, `PostPage.astro`, `LegalPage.astro`, `404.astro`,
  `privacy.astro`, `terms.astro`, `cookies.astro` or `tools/`.
- **`global.css`:** page styles stay scoped in the page or component. If you need a shared style
  that does not exist, add it at the end of `global.css` under the comment
  `/* ---------- Inner pages ---------- */` and nowhere else in that file. The other agent may be
  appending too: if an Edit is refused because the file changed, Read it again and retry.
- Sections set the theme and components read it (`--bg`, `--fg`, `--fg-muted`, `--rule`,
  `--rule-strong`, `--on-fg`, `--route-now`, `--mark`). Do not write `.is-ink .something`
  overrides. Replace every old token: `--accent*`, `--cta*`, `--navy`, `--paper`, `--brand-*`,
  `--muted-dark`, `--line-dark`, `--font-display`, `--font-sans`, and the classes `is-paper` (now
  `is-mist`), `on-ink` (gone) and `data-reveal` (gone).
- Comments say what the code is for, in plain English. No comment mentions this brief.

## What changes everywhere

- **Cards become rules.** A grid of `.card` articles holding a title and a paragraph becomes
  `.cells` (2 to 4 items, set `--cols`) or `.rule-list.is-pairs` (5 or more, or when it sits in the
  right column of a `.split`). A `.card` survives only for the price plans, the contact form, the
  calculator and the lander's "You'll speak with our CTO" panel.
- **Icons go.** Remove every `BlockIcon`. Where an icon led a linked card, the link becomes a
  `.tile` with the plate named by the same slug.
- **Section backgrounds** alternate white and mist, with ink for the one section a page wants to
  stress (it already has one; keep it). `.section-head` now lays an H2 and its intro side by side
  by itself; just keep the markup `h2` then `p`.
- **Markers.** List dashes and squares drawn in the old accent colours become the `.ticks` ring or
  nothing; a ruled list needs no marker.
- **Buttons.** `btn-primary` and `btn-secondary` only. They take their colours from the section.

## Page by page

**`src/pages/services/index.astro`.** `PageHero` unchanged. The assessment stays first and
larger: a two-column block from 900px (`minmax(0, 5fr) minmax(0, 7fr)`), the
`ai-readiness-assessment` plate (4:3, `--radius-plate`) on the left, and on the right the title as
`h2`, the lede, the price line and a `.text-link`; the whole block is one link. Under it the other
six services as ruled rows, each row one link: a small plate (`width: clamp(96px, 12vw, 168px)`,
4:3) then the title (Row title size), the lede in `--fg-muted`, and the price on the right
(`from` in `--fg-muted`). Under 860px the price moves under the lede and the plate stays left of
the title. Hover: the title gets the 2px `--mark` underline, the plate scales like a tile's.

**`src/pages/services/[slug].astro`.** `PageHero` gets `plate={s.slug}`; the price line stays in
its slot. Then:

- Problem (mist): `.section-head`, then `Compare`.
- Deliver (white): a `.split`; the head on the left; on the right the items as
  `.rule-list.is-pairs`.
- Measure (ink): as now, on the new tokens (`.rule-list.is-pairs` on a `dl`).
- Steps (mist): unchanged markup.
- Extra, when present (white): `.cells`, `--cols` 2 for two or four items, 3 for three.
- Audience: a `.split`, the items as a plain `.rule-list` at `--fs-md`. Button text from the deck.
- FAQ: as now.
- Other services: the carousel of `.tile` links (plate by slug, title, `From R…` in `--fs-sm`
  `--fg-muted`).
- `CtaBand` as now.

Keep the white and mist alternation valid when `extra` or `faq` is missing.

**`src/components/Compare.astro`.** No box. Two columns from 760px with a 1px `--rule` between
them (padding either side `clamp(24px, 4vw, 56px)`), each with a strong top rule, its `h3`, and
its list. "Without" uses `.ticks.is-cross` in `--fg-muted`; "with" uses `.ticks` in `--fg`.

**`src/components/Faq.astro`.** Tokens only. If it has a `title` prop, the title is an `h3`.

**`src/pages/use-cases/index.astro`.** The four industries as large `.tile` links, two columns
from 700px, gap `clamp(24px, 3vw, 40px) `: plate 16:10 (override the tile's 4:3 here), `h3` at Row
title size, the lede, then the area titles as a comma-separated line in `--fs-sm` `--fg-muted`.
Remove the "See …" link text inside each card; the tile is the link. Drop the H2 `Choose your
industry` (the tiles need no heading; put a `.visually-hidden` `h2` with that text for the
outline). The "Your industry isn't listed?" section stays, on mist.

**`src/pages/use-cases/[slug].astro`.** `PageHero` gets `plate={i.slug}`. Pressures: a plain
`.rule-list` at `--fs-md`; the consequence line keeps its left rule, in `--fg`. Areas: `.cells`
with `--cols` 2 or 3 as now, each cell holding the title, the problem and the `.ticks`. Workflows
(ink): two columns of ruled items, no markers. Steps unchanged. Focus: `.cells`. Other industries:
carousel of `.tile` links with plates; the "All services" slide is a tile with the
`system-data-integration` plate.

**`src/pages/pricing.astro`.** Plans: one row of four from 1100px, two by two from 640px, one
column below; each plan is a `.card` (white, ink text, on the mist section). The featured plan is
ink instead: `background: var(--ink)`, white text, and set the ink theme's properties on it so its
button and ticks invert by themselves (give it the `is-ink` class). No coloured top strip. The
price is `2.5rem`, weight 520, `font-stretch: 108%`. Calculator section and FAQ as now on the new
tokens.

**`src/components/RoiCalculator.astro`.** Tokens only: the panel is a `.card`; slider accent and
focus come from `accent-color`; the result figures are ink, weight 520; no coloured backgrounds.

**`src/components/RoiChart.astro`.** Tokens only: bars `--ink`, tracks `--mist`, values ink, the
tooltip is a white box with a 1px `--line` border and no shadow, the table toggle is a
`.btn-secondary .btn-small`. Keep every behaviour and the table view.

**`src/components/Lander.astro`** (both landers use it). Add a `plate: string` prop;
`ai-audit-south-africa.astro` passes `ai-readiness-assessment` and
`automation-agency-south-africa.astro` passes `operational-automation`. The hero is an ink band
like `PageHero` with `fill`: the plate behind the copy under the same shade, padding-top
`calc(var(--nav-h) + clamp(48px, 7vw, 104px))`. The "You'll speak with our CTO" panel is
`background: var(--ink-raised)` with a 1px `--ink-line` border and no coloured strip; its facts
are a ruled `dl`. Benefits: `.cells` with `--cols: 3`. Deliverables: `.rule-list.is-pairs`.
Guarantee box: no box, a strong top rule, the `h3` and the paragraph.

**`src/pages/company/about.astro`.** New H1 from the deck. `PageHero` gets `plate="about"` and
`fill`. "Where automation projects usually go wrong": the `h3` and a `.rule-list` (deck). The
`different` grid becomes `.cells` with `--cols: 4`. The POPIA line keeps its top rule.

**`src/pages/company/careers.astro` and `src/pages/contact.astro`.** Tokens, rules instead of
cards, same content. Form fields: 1px `--line-strong` border, `--radius`, 48px tall (textarea
taller), white background, label above in `.label`; focus is the global focus ring. The submit
button is `btn-primary`.

## Check your work by looking at it

```
node tools/shot.cjs http://127.0.0.1:8760/services/ai-agents <out.png> --w=1440 --h=900
node tools/shot.cjs http://127.0.0.1:8760/pricing <out.png> --w=390 --h=844 --sel=".plans"
node tools/shot.cjs http://127.0.0.1:8760/services <out.png> --w=1440 --full
```

Write screenshots to `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\r2\`
(create the folder), then open each with the Read tool and look at it. The script prints
`OVERFLOW`, `ERRORS` and `HTTP` lines when something is wrong. Look at every section of every page
you changed at 1440 and 390, and one mid width (900), and fix what looks wrong.

Pages to check: `/services`, `/services/ai-readiness-assessment`, `/services/ai-agents`,
`/services/revenue-operations`, `/use-cases`, `/use-cases/financial-services`,
`/use-cases/recruitment`, `/pricing`, `/company/about`, `/company/careers`, `/contact`,
`/ai-audit-south-africa`, `/automation-agency-south-africa`.

## Done when

- Every page in the list returns 200 with no `ERRORS` and no `OVERFLOW` at 1440 and 390.
- `Grep` over `src/pages` (outside `blog`, `guides`, `404`, the legal pages) and the components
  you changed finds none of: `BlockIcon`, `data-reveal`, `is-paper`, `on-ink`, `--accent`, `--cta`,
  `--navy`, `--paper`, `--brand-`, `--muted-dark`, `--line-dark`, `--font-display`, `--font-sans`,
  `--fs-xl`, `--fs-2xl`, `--fs-3xl`.
- No copy changed except the deck's lines. Check with `git diff --stat` and by reading your own
  diff of one data-driven page.

## Report back

Write `briefs/reports/r2.md`: the files you changed; each "Done when" line with the command you
ran and what it printed; anything you could not do or chose to do differently, and why; anything
you noticed outside your scope. Then reply with a five-line summary.
