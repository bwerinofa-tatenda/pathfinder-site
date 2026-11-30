# Pathfinder Technologies site

## STATUS

- **STATUS:** live in free mode: the "survey map" revamp is on `master` and deployed at
  `https://pathfinder-site-ten.vercel.app`. Contact, booking, email and Git auto-deploy are
  configured. Paid domain/mailbox work remains.
  Owner feedback 2026-11-11: the site reads as AI-generated in its palette, design, copy and feel;
  it should look like a proper technology solutions site; no figures on the home page; copy
  updated where needed; a small specialised project makes the graphics. Fable plans, Sonnet
  implements.
- **LAST UPDATED:** 2026-12-01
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
  - `734461e` S1, the site changes the owner asked for on 2026-11-12 (brief
    `briefs/s1-site-changes.md` at `44a8375`, report `briefs/reports/s1.md`): the recommended
    prices on `/pricing`, the service pages and the landers; the assessment guarantee out of
    `CtaBand`, `Lander`, `/pricing`, the assessment's FAQ, both lander descriptions and `/terms`;
    no programming language named on the home, About and Careers pages; an Enterprise custom
    builds card with no price and a `Contact us` button on `/pricing`. Run on this tree: build,
    43 pages; link check, 43 pages, 2939 internal references, 0 broken; the brief's greps over `src` and over `dist` (the only hits
    left are the ROI calculator's hourly rate and the example roadmap's deal value, which are
    illustrations). Not run: the overflow check and `check-motion.cjs`, which need a server.
  - `f53bf3e` the owner's answers of 2026-11-12: the language names the blog did not need are
    out (`how-to-choose-an-ai-automation-partner.md`, the tools table of
    `what-an-ai-automation-agency-does.md`); `make-zapier-or-n8n.md` keeps "JavaScript and
    Python", because it describes what n8n's Code node accepts. The Enterprise card's wording
    is accepted.
  - S2, committed with this entry (brief `briefs/s2-mute-contact.md` at `f128bcb`, report
    `briefs/reports/s2.md`): the contact details are muted behind `site.showContactDetails`
    (`false`) in `src/config.ts`, with every value kept and the full markup in each true branch:
    the footer email and company facts, the contact page's "Or email us", the careers
    "Or write to", and the email and placeholders on the privacy, terms and cookies pages, which
    point to `/contact` instead. The contact form and the careers button still open an email to
    `site.email`. Build 43 pages; link check 0 broken; the built pages carry the address only in
    those two places and no `[...]` placeholder.
  - Same commit: the offering states the assessment and the revenue engine audit as "from"
    prices (doc revision 46, snapshot, `offer/service-offering.html`, PDF rebuilt: `TEXT
    174/174`, `PAGES 8`; page 3 checked by eye).
  - `3ed0011` and its revert `83c6d4f` cancel out: a stale scratch script ran in place of the
    log update and rewrote part of `briefs/offer-plan.md`; the revert restored the file.
  - Deployed 2026-11-13 from `9e6bc5c` with `npx vercel@latest deploy --yes` (CLI 65.15.0, Vercel
    account `tbwerinofa263-5241`, project `pathfinder-site`, deployment
    `dpl_GAtg85zSFk9vMaMHWcX5i8MQUvi4`). A preview was intended, but Vercel assigns a project's
    first deployment to production, so it is public at `https://pathfinder-site-ten.vercel.app`.
    `/`, `/pricing`, `/contact` and `/company/careers` return 200 and an unknown path 404; the
    pricing page carries the Enterprise card. The CLI added `.vercel` to `.gitignore`.
- **NEXT:** the free launch is complete. Remaining work: confirm inbox delivery, and wait for the
  owner's paid domain/mailbox decision. Then attach the custom domain,
  update `PUBLIC_SITE_URL` and
  `PUBLIC_CONTACT_EMAIL`, redeploy, and replace the Gmail address in the signature and sales
  email. Optional: Neon + Resend lead storage. The public `vercel.app` address stays up until a
  custom domain replaces it.
- **2026-11-28 — free work while payments wait:** the owner deferred paid work. Canonical tags,
  the sitemap and `robots.txt` now use `https://pathfinder-site-ten.vercel.app` by default and
  follow `PUBLIC_SITE_URL`; the dead `mailto:` links are gone; the contact form is Web3Forms-ready
  with a `mailto:` fallback; booking is driven by `PUBLIC_BOOKING_URL`. The SEO fix is deployed to
  production (`dpl_7Qi5iRkVFfZv7d5GS3esd2EUy5F2`). The private repo
  `https://github.com/tatenda-dev/pathfinder-site` now holds `revamp` and `master`; `master` is the
  default branch. Vercel's Git connection is blocked on a one-time GitHub login connection. Still
  needed before the contact/booking changes go live: a working email address, a Web3Forms access
  key, a Cal.com link, and the Vercel env vars. See `TODO-SITE-FIXES.md`.
- **2026-11-30 — free launch live:** the four public env vars are set for Production and Preview:
  `PUBLIC_SITE_URL=https://pathfinder-site-ten.vercel.app`,
  `PUBLIC_CONTACT_EMAIL=pathfindertechnologies01@gmail.com`,
  `PUBLIC_BOOKING_URL=https://cal.com/pathfinder-technologies-lixgqx/30min`, and the Web3Forms
  access key. Production is live at `https://pathfinder-site-ten.vercel.app`; the first Git
  auto-deploy built commit `ac89bf2`. The contact page
  carries the Web3Forms action/key, the Cal.com button and the Gmail `mailto:`; a real browser test
  returned `200 application/json` and the success message. The Cal.com page returns 200 and shows
  weekday availability. All 42 sitemap pages return 200 with the email and booking link; there is no
  `pathfinder-technologies.io`, old Calendly link or `mailto:null` left. Vercel's GitHub login is
  connected to `bwerinofa-tatenda`, while the original repo was under `tatenda-dev`; the project now
  uses a new private repo at `https://github.com/bwerinofa-tatenda/pathfinder-site` with `revamp` and
  `master`, `master` as default and production branch, and Vercel connected. The first auto-deploys
  were blocked because the commit author `tbwerinofa263@gmail.com` is not linked to the connected
  GitHub account; the repo now uses `71181629+bwerinofa-tatenda@users.noreply.github.com`, and commit
  `ac89bf2` on `master` built and deployed production automatically. The email signature and sales
  email now use the Gmail address and live URL. Still to confirm: whether the test lead reached the
  inbox; the paid domain/mailbox phase remains. See `TODO-SITE-FIXES.md`.
- **2026-12-01 — email correction:** the owner confirmed the address is
  `pathfindertechnologies01@gmail.com`, not `pathfindertechnilogies01@gmail.com`. Updated
  `PUBLIC_CONTACT_EMAIL` for Vercel Production and Preview, the email signature, its README, the
  sales email, `TODO-SITE-FIXES.md` and this log. Production is rebuilt from `master` with the
  corrected address. Web3Forms recipient delivery is still to confirm.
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
  - Claims the owner confirmed: Make, Airtable and Pipedrive certifications, limited new clients
    each month, a CTO. On 2026-11-12 the owner withdrew two earlier ones: the assessment
    guarantee (a risk) and the named languages Python, C# and SQL (Pathfinder is language
    agnostic).
  - Prices, the owner's choice on 2026-11-12 from `briefs/pricing-recommendation.md`: assessment
    from R15,000, build from R35,000, revenue engine audit from R12,000, fractional AI lead from
    R15,000 a month, support from R2,500 a month. They replace R5,000, R10,000, R3,000, R2,000
    and R250.
  - Booking goes through `src/config.ts` (`bookingUrl`); empty means CTAs go to `/contact`.
  - Blog: 15 articles and 2 guides, drafted by DeepSeek and reviewed here.
- **OPEN:**
  - For the owner, from this revamp: the reading of "no figures"; the new palette and typeface;
    the one-colour logo mark, and whether the favicons should follow; the headline (two
    alternatives will be offered); the new About H1; whether the service and article copy should
    also be rewritten.
  - Prices: the site says "from" before the assessment and the revenue engine audit prices, as
    it did before S1. The service offering document states both as flat fees. The owner says
    which is right.
  - Left over from the site changes of 2026-11-12 (S1, under DONE):
    1. The Enterprise card on `/pricing` has not been looked at in a browser. The dev server is
       not started without the owner's word, so the first look is a Vercel preview or a server
       the owner asks for.
    2. The Enterprise card's wording ("For work that spans several teams, systems or sites. We
       scope it with you and quote a fixed price in writing.") is this session's.
    3. Two blog articles still name programming languages, as tools of the trade and not as
       Pathfinder's own: `src/content/blog/what-an-ai-automation-agency-does.md` and
       `src/content/blog/make-zapier-or-n8n.md`. Whether those go is the owner's call.
    4. The ready-made WhatsApp agent (R12,000 once-off, then R3,000 a month) is in the document
       and not on the site. The owner has not said whether the site carries it.
    5. The owner said the list of site changes is not complete.
  - Paused at the owner's request (2026-11-12): a plan for a new service, automated lead
    generation. Nothing was written for it yet.
  - Domain, company registration number, VAT number, physical address, Information Officer name:
    owner to supply. The public email (Gmail) and booking URL are supplied and set in Vercel; the
    domain is still unregistered. Company details remain placeholders in `src/config.ts`.
  - Policy assumptions to confirm: clients own the builds, vendors bill subscriptions directly,
    prices exclude VAT, remote anywhere in SA, assessment takes about a week, ongoing work is a
    monthly bank of hours with no minimum term, 24-hour email reply, NDA available on request.
  - Legal pages are drafts for a POPIA-aware reviewer, not legal advice.

## Before the revamp

The log of the earlier "built from blocks" redesign (commits `7333a9a` to `4582d1e`) is in this
file as of `4582d1e`: `git show 4582d1e:PLAN.md`.
