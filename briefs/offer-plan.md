# Service offering document

## STATUS

- **STATUS:** written and fact-checked; it waits for the owner (see OPEN).
  The owner asked (2026-11-12) for a service offering they can share: their
  friends who help with client acquisition use it to recommend Pathfinder, and it also goes to
  potential clients. Fable plans, writes and orchestrates; Sonnet agents do the mechanical legs.
- **LAST UPDATED:** 2026-11-12
- **WHERE:** a Claude doc, "Pathfinder Technologies: service offering",
  https://claude.ai/artifact/Bw34zVjPhDfkgvjEeWGm7g (private until the owner shares it). The doc is
  outside the tree. `briefs/offer-doc-text.md` is a snapshot of its text at revision 30.
- **PLAN:**
  1. Outline in the doc: nine sections. Done.
  2. Facts (Sonnet): every statement the site makes about the services, prices, guarantee, process
     and company, quoted with file and line. Brief `briefs/offer-facts-brief.md`, report
     `briefs/reports/offer-facts.md`. Done; seventeen quotes spot-checked against the files, all
     exact.
  3. Copy (Fable): each section written into the doc from the fact sheet. Done.
  4. Fact check (Sonnet): every claim in the finished doc traced to a line of the fact sheet or
     listed as unsupported. Brief `briefs/offer-check-brief.md`, report
     `briefs/reports/offer-check.md`. Done: of 153 units, 104 supported, 9 prices match, 15
     statements about the new offer that no site line contradicts, 10 that use one of two site
     wordings, 8 stronger than the site, 7 unsupported.
  5. Fixes from the check, then hand over with the decisions that are the owner's. Done: 13 of
     the 15 stronger or unsupported statements are reworded to what the site says. The two left
     are the sentences of the introduction paragraph (see OPEN).
- **DONE:**
  - The fact sheet, `briefs/reports/offer-facts.md` (committed with this file).
  - All nine sections of the doc, and the drawing of the engagement flow (widget node
    `21e5f344-ab56` in the doc). Snapshot of the text: `briefs/offer-doc-text.md`.
  - The fact check, `briefs/reports/offer-check.md`, and its fixes, in the doc (revisions 15 to
    30) and in the snapshot (both committed with this file). The report cites the line numbers of
    the revision 13 snapshot: `git show 2bf3885:briefs/offer-doc-text.md`.
- **NEXT:** nothing is running and nothing is dispatched. The next step is the owner's: the
  decisions under OPEN. When the owner lists the site changes, plan them in `PLAN.md`.
- **DECIDED:**
  - One document that a potential client can read from start to finish. Guidance for the people
    making introductions is written so a client can read it too.
  - Sections: what we do; who it is for; three ways to start; what we build; how an engagement
    runs (drawn as a flow); prices; what you can hold us to; common questions; how to start or
    introduce someone.
  - The register follows the site: plain, specific, South African spelling, no figures that the
    site does not carry.
  - The owner chose (2026-11-12) the prices of `briefs/pricing-recommendation.md` for the
    document: assessment R15,000, builds from R35,000, revenue engine audit R12,000, fractional AI
    lead from R15,000 a month, support from R2,500 a month. The site still shows the old prices.
  - The owner chose (2026-11-12) that the document says nothing about rewards for introductions.
  - The owner asked (2026-11-12) for a tier without a price, Enterprise custom builds, contact
    only, on the site, and suggested it for the document. The document has it as a row of the
    price table and a sentence under "Straight to a build". What counts as enterprise (work that
    spans several teams, systems or sites) is this session's wording, for the owner to confirm.
  - The owner said (2026-11-12) that simpler agents, such as a WhatsApp conversational agent, cost
    far less than R35,000 and should not need an assessment, and was unsure whether to include
    them. The document includes one as "a ready-made agent", the first of three ways to start,
    and "from R35,000" is labelled as the price of a custom build. Its scope and its price are
    this session's proposal (see OPEN).
  - Where the site carries two wordings, the document uses: the guarantee as on
    `src/pages/pricing.astro:49` ("fewer than five opportunities with a positive return, we refund
    the fee", with the definition of a positive return); the assessment fee "credited in full
    against your first build with us"; four sectors, as in `src/data/industries.ts`; the
    assessment "usually about a week", with the caveat of `src/data/services.ts:93`.
  - Where the site says something of one service only, the document now says it of that service
    only: personal information is masked where an AI agent is involved, and the list of services
    that process data outside South Africa belongs to integrations.
- **OPEN (for the owner):**
  - The ready-made WhatsApp agent: the price (from R12,000 to set up, support from R2,500 a
    month) is a proposal and was not researched; the scope (answers routine questions from the
    client's documents, captures enquiries, books appointments, hands over to a person, logs to
    the CRM or a sheet) is a draft. Whether the site should carry it too.
  - The site's prices now differ from the document's. Changing the site waits for the owner's
    word.
  - Contact details: the document gives `hello@pathfinder-technologies.io`, which `PLAN.md` lists
    as a placeholder, and no booking link, because `bookingUrl` in `src/config.ts` is empty.
  - The site's own wording conflicts (guarantee, what the fees are credited against, the list of
    industries on the lander) are listed in section 10 of `briefs/reports/offer-facts.md`.
  - The policy statements the document repeats from the site are still unconfirmed: prices
    exclude VAT, clients own the builds, vendors bill subscriptions directly, no minimum term,
    a reply within 24 hours. `briefs/pricing-recommendation.md` line 18 records that the owner
    has not confirmed the VAT statement.
  - The introduction paragraph at the end of the document (what the person making an
    introduction sends, and where) has no source on the site. It is this session's draft of a
    process that is the owner's to set.
  - What counts as an enterprise build, and that a ready-made agent is tested before go-live,
    are also this session's wording.
  - The owner said (2026-11-12) the site is not being updated yet because it needs a few
    changes, the Enterprise tier with a contact button among them. The rest of that list is
    still to come.
