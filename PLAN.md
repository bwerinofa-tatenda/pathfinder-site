# Pathfinder Technologies site rebuild

## STATUS

- **STATUS:** in progress: "built from blocks" redesign. Owner feedback: design generic and
  static, icons generic (and `$` is wrong for Rand), layouts lean right, wants carousels and
  motion, copy still reads as AI-written; quality bar is the ArtSeer site. Logo stays as is.
- **LAST UPDATED:** 2026-11-04
- **DIRECTION ("built from blocks"):** the robot mark is nine rounded blocks, so the site is too.
  - Hero, left-aligned: copy on the left; on the right the large robot assembles block by block on
    load (the one authored moment), then blinks and looks at the pointer, above an example run feed
    (an after-hours enquiry handled form-to-booked-call). Each finished step makes the robot nod.
  - ROI roadmap becomes a unit bar chart (one block = R10,000 a year), dataviz rules: one series in
    `#a200d4` (validated on light), 20px bars, 2px gaps, values in ink, hover/focus tooltip with the
    working, table view toggle, blocks fill when in view.
  - Icons: `BlockIcon.astro`, authored from rounded blocks in the logo gradient, Rand "R" for money.
  - Carousels (`Carousel.astro`, native scroll-snap, bleeds right, first slide on the page column).
  - Dropped: eyebrow labels, IBM Plex Mono, notched button, hard offset hover shadow, dither seams.
    Reveal is a bottom-up clip build, used on grouped content only, never on every heading.
  - Copy rewritten by me (not delegated) under `humanizer` and `copywriting` rules.
- **SKILLS USED:** `humanizer`, `copywriting`, `copy-editing` (installed 2026-11-04 in
  `~/.claude/skills`), `dataviz` (bundled), impeccable craft-floor and persuade guidance (read from a
  scratch clone, scripts not run), `frontend-design`.
- **LEGS:**
  - D1 (DeepSeek v4.1 flash max via opencode): `Robot`, `RunFeed`, `Carousel`, `RoiChart`,
    `src/scripts/reveal.ts`. Brief `briefs/d1-components.md` (historical; it names the old
    `check-d1.cjs` and the lab fixture). The check is now `node tools/check-motion.cjs` against
    the home page.
  - Me: `BlockIcon.astro`, global.css changes, all copy (home, data files, pages, landers,
    components, 404, blog), eyebrow removal, integration, QA, DESIGN.md.
- **DONE:**
  - `7333a9a` scaffold: design system, nav, footer, logo, favicon, path-finding hero, homepage.
  - `5dc4232` services index and 7 service pages, pricing, industries index and 4 industry
    pages, blog and guides routes, all 17 posts reviewed and published.
  - `75935d6` outcome-led rewrite after owner feedback: new home page (ROI roadmap, tool
    strip, ROI calculator), path-finding hero removed, services/industries/pricing/about copy
    rewritten around revenue, cost and ROI; about, careers, contact, two SA landers, privacy,
    terms, cookies, 404, og.png, DESIGN.md. QA: 43 pages build, 0 broken internal links, no
    horizontal overflow at 375/768/1280/1920, menu and dropdowns checked on mobile and desktop.
  - `76c2abc` brand from the robot logo: new palette and tokens, robot mark in nav and
    footer, favicon.svg/ico, apple-touch-icon and og.png regenerated, navy heroes and CTA band.
    QA: 43 pages build, 0 broken links, no overflow at 375/768/1280 on every page.
  - `eef604f` D1 components landed: Robot, RunFeed, Carousel, RoiChart, reveal.ts. DeepSeek's
    run and my re-run of `node tools/check-d1.cjs` both ALL PASS; five files read and accepted
    unchanged. services.ts copy rewritten (tells removed, eyebrow `label` fields dropped, uneven
    section shapes); services index and [slug] eyebrows removed.
  - `178165c` home page rebuilt (robot on run feed, unit-bar RoiChart, outcomes rows, two
    carousels, assessment card), `BlockIcon.astro`, industries.ts and use-cases copy rewritten,
    global.css cleanup (Plex, dither, seams and notched button gone; card hover is a gradient strip),
    Steps and ToolStrip restyled, reveal.ts wired in Base, RunFeed mobile layout fixed. QA: 44 pages
    build, no overflow at 375/1280 on home, use-cases, legal-services, ai-agents.
  - `7d95949` remaining pages: PageHero label and dot grid removed, pricing, about, careers,
    contact, landers (`Lander.astro` now uses RoiChart), CtaBand, Faq, PostPage, 404 and legal
    copy rewritten; related services, industries and articles moved to carousels; `lab.astro`,
    `RoiPreview.astro` and IBM Plex Mono removed; `check-d1.cjs` renamed `check-motion.cjs`.
  - (this commit) blog tell sweep (about 50 contrast-reveal lines rewritten across 16 posts),
    `PostCover` redrawn as a seeded block skyline (2:1 card and 4:1 `wide` header, never
    cropped), DESIGN.md documents the blocks system. QA: 43 pages build, 0 broken links, 0
    overflow and 0 JS errors on all 43 pages at 375/768/1280, `node tools/check-motion.cjs` ALL
    PASS, reduced-motion shots of six page types show all content.
- **NEXT:** the redesign is complete. Owner still owes the OPEN items below before `bookingUrl` is
  set and the site deploys.
- **RUNNING OUTSIDE THE TREE:** nothing. (The `opencode.exe serve --service` process started
  2026-10-22 is the owner's own and is not a leftover.)
- **DECIDED:**
  - Rebuild as a static Astro site with the old URLs, not a restyle of the scraped Next.js export.
    The scraped copy lives in three places per page (HTML, RSC payload, JS chunks) and belongs to
    another agency.
  - Market is South Africa: Rand, POPIA, ECTA, CPA, British/SA spelling.
  - All copy is written fresh. No testimonials, case studies, client logos or results figures,
    because Pathfinder has no clients yet. "Typical results" sections become "What we measure".
  - Claims the owner confirmed as true: the assessment guarantee, Make/Airtable/Pipedrive
    certifications, Python/C#/SQL, limited new clients each month, the Rand pricing, and a CTO.
  - Prices (from the existing page, in Rand): assessment from R5,000, build from R10,000,
    revenue engine audit from R3,000, fractional AI lead from R2,000 a month, support from R250
    a month.
  - No Calendly, GTM or Lusha from the old site. Booking goes through `src/config.ts`
    (`bookingUrl`); empty means CTAs go to `/contact`.
  - Fonts self-hosted from npm: Jost (variable) for display, Schibsted Grotesk (variable) for
    text. IBM Plex Mono is dropped in the "built from blocks" redesign.
  - Visual tokens follow `../RESTYLE_BRIEF.md` for type and shape. Colour comes from the owner's
    robot logo (`../LogoMakr-5ta5tw.png`), which supersedes the brief's bolt mark and its purple
    and orange. Wordmark stays "Pathfinder Technologies".
  - Case-study pages are dropped. UK landers are replaced by two SA landers.
  - Blog: 15 articles and 2 guides, drafted by DeepSeek v4.1 flash (max) from a strict brief,
    then reviewed and edited here.
  - Copy follows the structure and approach of automaly.io (owner's reference), written fresh and
    led by business outcomes: revenue, productivity, cost, ROI. No method or technical detail on
    the home page.
- **OPEN:**
  - Email, domain, company registration number, VAT number, physical address, Information
    Officer name, booking URL: owner to supply. They are placeholders in `src/config.ts`.
  - Policy assumptions to confirm: clients own the builds, vendors bill subscriptions directly,
    prices exclude VAT, remote anywhere in SA, assessment takes about a week, ongoing work is a
    monthly bank of hours with no minimum term, 24-hour email reply, NDA available on request.
  - Legal pages are drafts for a POPIA-aware reviewer, not legal advice.
