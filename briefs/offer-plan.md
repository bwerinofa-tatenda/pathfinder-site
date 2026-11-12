# Service offering document

## STATUS

- **STATUS:** in progress. The owner asked (2026-11-12) for a service offering they can share: their
  friends who help with client acquisition use it to recommend Pathfinder, and it also goes to
  potential clients. Fable plans, writes and orchestrates; Sonnet agents do the mechanical legs.
- **LAST UPDATED:** 2026-11-12
- **WHERE:** a Claude doc, "Pathfinder Technologies: service offering",
  https://claude.ai/artifact/Bw34zVjPhDfkgvjEeWGm7g (private until the owner shares it). The doc is
  outside the tree; this file is the only record of it in the repo.
- **PLAN:**
  1. Outline in the doc: nine sections. Done.
  2. Facts (Sonnet): every statement the site makes about the services, prices, guarantee, process
     and company, quoted with file and line. Brief `briefs/offer-facts-brief.md`, report
     `briefs/reports/offer-facts.md`. Verify: spot-check ten quotes against the files.
  3. Copy (Fable): each section written into the doc from the fact sheet. No claim that the fact
     sheet does not carry. No client names, results figures or testimonials: there are none.
  4. Fact check (Sonnet): every claim in the finished doc traced to a line of the fact sheet or
     listed as unsupported. Brief written when step 3 is done.
  5. Fixes from the check, then hand over with the decisions that are the owner's.
- **DONE:** the doc exists with its outline and the first section ("What we do").
- **NEXT:** the fact-finding agent is dispatched (general-purpose, Sonnet 5.5, high effort),
  read-only apart from its report. Brief `briefs/offer-facts-brief.md`; report
  `briefs/reports/offer-facts.md`; it reads the tree at the commit that adds this file; scope: the
  files the brief lists under `src/`. What it left behind: `git status --short` should show only
  the report. When it returns: write sections 2 to 9 of the doc from the report.
- **DECIDED:**
  - One document that a potential client can read from start to finish. Guidance for the people
    making introductions is written so a client can read it too.
  - Sections: what we do; who it is for; where most clients start (the assessment); what we build;
    how an engagement runs (drawn as a flow); prices; what you can hold us to; common questions;
    how to start or introduce someone.
  - The register follows the site: plain, specific, South African spelling, no figures that the
    site does not carry.
- **OPEN (for the owner):**
  - Which prices the document shows: the site's current ones, or those in
    `briefs/pricing-recommendation.md`, which are not yet confirmed.
  - Whether people who introduce a client receive anything, and on what terms. Nothing about a
    reward is written until the owner states the terms.
  - Contact details: the email address and booking link in `src/config.ts` are placeholders.
