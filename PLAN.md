# Pathfinder Technologies site rebuild

## STATUS

- **STATUS:** in progress (scaffold)
- **LAST UPDATED:** 2026-11-03
- **DONE:**
  - (none committed yet)
- **NEXT:** build the design system (`src/styles/global.css`), the base layout, nav and footer,
  then the homepage with the path-finding hero.
- **RUNNING OUTSIDE THE TREE:** DeepSeek pilot draft. Report path:
  `%SCRATCHPAD%\drafts\out\estimate-automation-payback.md`, log in `drafts\logs\`. Scope: one
  article from `drafts\BRIEF.md` and `drafts\topics.tsv`. It reads no project files (cwd is the
  drafts folder). Check: `ls drafts/out drafts/logs`.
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
  - Visual tokens follow `../RESTYLE_BRIEF.md`; accent #6D28D9, CTA #FA7E11.
  - Case-study pages are dropped. UK landers are replaced by two SA landers.
  - Blog: 15 articles and 2 guides, drafted by DeepSeek v4.1 flash (max) from a strict brief,
    then reviewed and edited here.
- **OPEN:**
  - Email, company registration number, physical address, Information Officer name: owner to
    supply. They are placeholders in `src/config.ts`.
