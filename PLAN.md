# Pathfinder Technologies site

## STATUS

- **STATUS:** in progress: the "survey map" revamp, on branch `revamp` (`master` untouched).
  Owner feedback 2026-11-11: the site reads as AI-generated in its palette, design, copy and feel;
  it should look like a proper technology solutions site; no figures on the home page; copy
  updated where needed; a small specialised project makes the graphics. Fable plans, Sonnet
  implements.
- **LAST UPDATED:** 2026-11-11
- **DIRECTION:** `DESIGN.md` is the design system. In short: the site is drawn as a survey map.
  One WebGL engine (`src/visuals/terrain.ts`) draws a contour landscape and finds routes across
  it; the home hero runs it live, and every other image is a still of it (a "plate"), made by the
  studio (`studio/README.md`). Palette ink `#0a1c2e`, mist `#edf1f5`, signal orange reserved for
  routes and markers. Archivo Variable only. Rules instead of cards. The home page has no prices
  or numbers.
- **PLAN:**
  1. Graphics project: engine, scenes, studio, 17 plates, `Plate`, `HeroTerrain`, `og.png`. Done.
  2. Design system, copy deck and three implementation briefs. Done.
  3. R1 (Sonnet): `global.css`, `Base`, `Logo`, `Nav`, `Footer`, `PageHero`, `CtaBand`, `Steps`,
     `Carousel`, `PostCard`, `draw.ts`, home page. Brief `briefs/r1-foundation-home.md`.
     Verify: screenshots of every home section at 1440, 1024, 768, 390; build is 43 pages.
  4. R2 and R3 (Sonnet, in parallel, after R1 is accepted): inner pages
     (`briefs/r2-inner-pages.md`) and reading pages plus `tools/check-motion.cjs`
     (`briefs/r3-insights-legal.md`). Verify: screenshots, `node tools/check-motion.cjs`.
  5. Me: delete `BlockIcon.astro` once nothing imports it (R3 deletes `PostCover.astro` itself),
     full build (43 pages), link check, overflow check at 375, 768, 1280, 1440 on every page,
     `node tools/check-motion.cjs`, then show the owner.
- **DONE:**
  - `b9e6f99` graphics project, `DESIGN.md`, `briefs/copy-deck.md`, the three briefs,
    `tools/shot.cjs`.
  - `376ecbd` R1: the foundation (`global.css`, `Base`, `Logo`, `Nav`, `Footer`, `PageHero`,
    `CtaBand`, `Steps`, `Carousel`, `PostCard`, `draw.ts`) and the home page, with the three fixes
    of `briefs/r1-fixes.md`. `Robot`, `RunFeed`, `ToolStrip` and `src/data/runfeed.ts` deleted;
    Jost and Schibsted out of the lockfile. Report `briefs/reports/r1.md`. Build: 43 pages. The
    inner pages still use the old tokens and look broken until R2 and R3 land.
  - `f62fc9f` R2: services, industries, pricing, about, careers, contact and the two landers
    (`briefs/r2-inner-pages.md`, report `briefs/reports/r2.md`). `BlockIcon.astro` deleted.
  - `f262641` R3: blog, guides, article, legal and 404 pages, `tools/check-motion.cjs` rewritten,
    `PostCover.astro` deleted (`briefs/r3-insights-legal.md`, report `briefs/reports/r3.md`).
    After both: build 43 pages; link check 43 pages, 2764 internal references, 0 broken.
- **NEXT:** the review fixes are dispatched in parallel (2026-11-11), each to a general-purpose
  agent on Sonnet 5.5 at high effort, each carrying out one brief file. Both read the tree at the
  commit that logs this dispatch (the one after `f262641`). Neither builds, commits or starts a
  server. Each brief stands by itself, so a fresh agent can carry it out.
  - R2 fixes: brief `briefs/r2-fixes.md`, report appended to `briefs/reports/r2.md` under
    `## Fixes`. Scope: `Lander.astro` and `automation-agency-south-africa.astro` (an ink plate
    and a stronger shade behind the lander hero), `global.css` (`.cells` row gap in place of
    bottom padding), `services/index.astro` (no row plate under 560px), `contact.astro` (shorter
    "next step" band).
  - R3 fixes: brief `briefs/r3-fixes.md`, report appended to `briefs/reports/r3.md` under
    `## Fixes`. Scope: `src/lib/posts.ts` (two plates for each category, taken in turn, so
    neighbouring cards differ) and `src/pages/404.astro` (the plate cropped to its right on a
    phone).
  - What they left behind: `git status --short` (everything they do is uncommitted).
  - When they return: read both `## Fixes` sections; look at the pages each brief names; then
    `npm run build` (43 pages), `node <scratchpad>/linkcheck.cjs dist`,
    `node <scratchpad>/sweep.cjs http://127.0.0.1:8760 dist` (every page at 375, 768, 1280,
    1440), `node tools/check-motion.cjs`; one commit per fix brief; then show the owner.
  - If an agent is stopped by the usage limit, its work is in the tree: resume it (R2 is
    `aea7476585836cc38`, R3 is `a41dcca82d339eb39`; the ids only resolve inside the session that
    launched them), or give a fresh one the fix brief and tell it to start from
    `git status --short`.
- **RUNNING OUTSIDE THE TREE:** the dev server the implementers use, on `http://127.0.0.1:8760`
  (`npx astro dev --port 8760 --host 127.0.0.1`); the studio server on `http://127.0.0.1:8750`
  (`npm run studio`); the old build's preview on `http://127.0.0.1:8742`. All three are this
  session's and can be stopped. On 2026-11-11 the harness reported that it stopped the dev and
  studio shells because the machine was low on memory, and said not to start them again unless
  the owner asks. Port 8760 still answered 200 after that and the review used it; if it stops
  answering, the work waits for the owner's word instead of a restart. (The
  `opencode.exe serve --service` process started 2026-10-22 is the owner's own.)
- **DECIDED (this revamp):**
  - "No figures on the home page" is read as no numbers at all: no prices, no ROI chart, no
    calculator, no statistics. Prices stay on `/pricing`, the service pages and the landers.
    The only digits left on the home page are in product names (`n8n`, `Microsoft 365`) and the
    footer's copyright year; they are names and a date, not figures, so they stay.
  - The palette, the type and the cartography idea replace the logo-derived violet and pink. The
    frontend-design skill flagged cream with a serif and near-black with one bright accent as
    generated defaults, so the dark is a blue ink and the light is a cool mist.
  - The logo keeps the owner's shapes and is drawn in one colour in the nav and footer. The
    favicon set and `public/logo-icon.svg` keep the original gradient. This departs from the
    earlier "logo stays as is" and is flagged to the owner.
  - The signal orange is never a button. Buttons are white on ink and ink on light.
  - Motion: the hero, route lines drawing once, and answers to the visitor. The clip reveal on
    grouped content is removed. The owner's earlier wish for carousels and motion is kept through
    the live hero and the article and related-page carousels.
  - Retired: `Robot`, `RunFeed`, `BlockIcon`, `PostCover`, `ToolStrip`. Kept and restyled:
    `Carousel`, `RoiCalculator` (pricing, landers), `RoiChart` (landers).
  - Copy: the home page is rewritten (`briefs/copy-deck.md`). On inner pages only the About H1
    (`Create. Automate. Thrive.` is replaced), the 404 H1 and one button label change. Service,
    industry and article copy is restyled, not rewritten.
  - The CTA label stays `Book a discovery call` sitewide.
  - Implementers do not build or commit. The dispatching session builds, commits and deletes.
- **DECIDED (earlier, still holding):**
  - Static Astro site with the old URLs. Market is South Africa: Rand, POPIA, ECTA, CPA,
    British and South African spelling.
  - No testimonials, case studies, client logos or results figures, because Pathfinder has no
    clients yet.
  - Claims the owner confirmed: the assessment guarantee, Make, Airtable and Pipedrive
    certifications, Python, C# and SQL, limited new clients each month, the Rand pricing, a CTO.
  - Prices: assessment from R5,000, build from R10,000, revenue engine audit from R3,000,
    fractional AI lead from R2,000 a month, support from R250 a month.
  - Booking goes through `src/config.ts` (`bookingUrl`); empty means CTAs go to `/contact`.
  - Blog: 15 articles and 2 guides, drafted by DeepSeek and reviewed here.
- **OPEN:**
  - For the owner, from this revamp: the reading of "no figures"; the new palette and typeface;
    the one-colour logo mark, and whether the favicons should follow; the headline (two
    alternatives will be offered); the new About H1; whether the service and article copy should
    also be rewritten.
  - Email, domain, company registration number, VAT number, physical address, Information
    Officer name, booking URL: owner to supply. They are placeholders in `src/config.ts`.
  - Policy assumptions to confirm: clients own the builds, vendors bill subscriptions directly,
    prices exclude VAT, remote anywhere in SA, assessment takes about a week, ongoing work is a
    monthly bank of hours with no minimum term, 24-hour email reply, NDA available on request.
  - Legal pages are drafts for a POPIA-aware reviewer, not legal advice.

## Before the revamp

The log of the earlier "built from blocks" redesign (commits `7333a9a` to `4582d1e`) is in this
file as of `4582d1e`: `git show 4582d1e:PLAN.md`.
