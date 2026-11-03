# Pathfinder Technologies site rebuild

## STATUS

- **STATUS:** complete, awaiting owner review
- **LAST UPDATED:** 2026-11-04
- **DONE:**
  - `7333a9a` scaffold: design system, nav, footer, logo, favicon, path-finding hero, homepage.
  - `5dc4232` services index and 7 service pages, pricing, industries index and 4 industry
    pages, blog and guides routes, all 17 posts reviewed and published.
  - `75935d6` outcome-led rewrite after owner feedback: new home page (ROI roadmap, tool
    strip, ROI calculator), path-finding hero removed, services/industries/pricing/about copy
    rewritten around revenue, cost and ROI; about, careers, contact, two SA landers, privacy,
    terms, cookies, 404, og.png, DESIGN.md. QA: 43 pages build, 0 broken internal links, no
    horizontal overflow at 375/768/1280/1920, menu and dropdowns checked on mobile and desktop.
  - (this commit) brand from the robot logo: new palette and tokens, robot mark in nav and
    footer, favicon.svg/ico, apple-touch-icon and og.png regenerated, navy heroes and CTA band.
    QA: 43 pages build, 0 broken links, no overflow at 375/768/1280 on every page.
- **NEXT:** owner supplies the OPEN items below; then set `bookingUrl` and deploy.
- **RUNNING OUTSIDE THE TREE:** nothing.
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
  - Fonts self-hosted from npm: Schibsted Grotesk (variable) and IBM Plex Mono.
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
