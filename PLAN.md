# Pathfinder Technologies site

## STATUS

- **STATUS:** in progress: the "survey map" revamp, on branch `revamp` (`master` untouched).
  Owner feedback 2026-11-11: the site reads as AI-generated in its palette, design, copy and feel;
  it should look like a proper technology solutions site; no figures on the home page; copy
  updated where needed; a small specialised project makes the graphics. Fable plans, Sonnet
  implements.
- **LAST UPDATED:** 2026-11-12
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
  - `512e161` R2 review fixes (`briefs/r2-fixes.md`, report under `## Fixes` in
    `briefs/reports/r2.md`): an ink plate and a stronger shade behind the lander hero, `.cells`
    rows spaced by a gap, no row plate on the services list under 560px, a shorter "next step"
    band on the contact page. The agent also removed the `margin-top` of `.governance`
    (`company/about.astro`) and `.focus-outro` (`use-cases/[slug].astro`), which the new
    `.cells + *` rule replaces.
  - `efec4f7` R3 review fixes (`briefs/r3-fixes.md`, report under `## Fixes` in
    `briefs/reports/r3.md`): two plates for each article category, taken in turn, and the 404
    plate cropped to its right on a phone.
  - Step 5 of the plan, run on the tree at `efec4f7`: build 43 pages; link check 43 pages, 2939
    internal references, 0 broken; every page at 375, 768, 1280 and 1440 with no overflow and no
    console error (43 pages, 4 widths, 0 failures); `node tools/check-motion.cjs` printed
    `ALL 21 PASS`.
- **NEXT:** the site changes the owner asked for on 2026-11-12 (new prices, the guarantee out,
  the programming languages out, the Enterprise tier) are dispatched to one implementer
  (general-purpose, Sonnet 5.5, high effort). Brief `briefs/s1-site-changes.md`; report
  `briefs/reports/s1.md`; it reads the tree at the commit that adds the brief
  (`git log -1 --format=%h -- briefs/s1-site-changes.md`); scope: the files under `src/` that the
  brief names. What it left behind: `git status --short`. When it returns: `npm run build`
  (baseline 43 pages), the six greps under the brief's "Done when", commit, then stop. The owner
  asked for a pause before any deploy. The deploy is to Vercel, the Vercel CLI on this machine is
  logged out, and the owner has not said preview or production. `master` is untouched.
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
  - Prices: the owner finds the current prices too low. Recommended prices and the competitor
    check behind them are in `briefs/pricing-recommendation.md`, waiting for the owner's figures.
    The site still shows the old prices.
  - Site changes the owner has asked for (2026-11-12). None is applied: the owner said the list
    is not complete, and nothing on the site changes until the owner says so. The service
    offering document already has changes 1 to 3.
    1. Add a pricing tier, Enterprise custom builds, with no price and a contact button.
    2. Remove the assessment guarantee (the refund when fewer than five opportunities have a
       positive return). The owner's reason: it is a risk. Where it stands:
       `src/components/CtaBand.astro:29` to `:31`, with its `guarantee` prop (passed at
       `src/pages/index.astro:232` and `src/components/Lander.astro:143`) and its style at `:57`;
       `src/components/Lander.astro:60` (the lede) and `:131` to `:133` (the block, styled at
       `:193`); `src/data/services.ts:95` (a FAQ answer); `src/pages/pricing.astro:18`, `:49`
       and `:87`; `src/pages/terms.astro:17` to `:18` ("Our guarantee").
    3. Remove the programming languages. The owner's reason: Pathfinder is language agnostic.
       Where they stand: `src/pages/company/about.astro:16`;
       `src/pages/company/careers.astro:10` and `:16` (the second is a hiring requirement);
       `src/pages/index.astro:19` ("Airtable, SQL") and `:24` (the "Code" row). Two blog
       articles also name languages, as tools of the trade and not as Pathfinder's own:
       `src/content/blog/what-an-ai-automation-agency-does.md:31` to `:34` and
       `src/content/blog/make-zapier-or-n8n.md:37` and `:79`. Whether those go is the owner's
       call.
    4. Not yet asked for: the ready-made WhatsApp agent (R12,000 once-off and a monthly
       maintenance fee) is in the document, and the owner has not said whether the site
       carries it.
  - Paused at the owner's request (2026-11-12): a plan for a new service, automated lead
    generation. Nothing was written for it yet.
  - Email, domain, company registration number, VAT number, physical address, Information
    Officer name, booking URL: owner to supply. They are placeholders in `src/config.ts`.
  - Policy assumptions to confirm: clients own the builds, vendors bill subscriptions directly,
    prices exclude VAT, remote anywhere in SA, assessment takes about a week, ongoing work is a
    monthly bank of hours with no minimum term, 24-hour email reply, NDA available on request.
  - Legal pages are drafts for a POPIA-aware reviewer, not legal advice.

## Before the revamp

The log of the earlier "built from blocks" redesign (commits `7333a9a` to `4582d1e`) is in this
file as of `4582d1e`: `git show 4582d1e:PLAN.md`.
