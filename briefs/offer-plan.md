# Service offering document

## STATUS

- **STATUS:** written, fact-checked, revised to the owner's first round of changes
  (2026-11-12), and set as a branded PDF; it waits for the owner (see OPEN).
  The owner asked (2026-11-12) for a service offering they can share: their
  friends who help with client acquisition use it to recommend Pathfinder, and it also goes to
  potential clients. Fable plans, writes and orchestrates; Sonnet agents do the mechanical legs.
- **LAST UPDATED:** 2026-11-12
- **WHERE:** a Claude doc, "Pathfinder Technologies: service offering",
  https://claude.ai/artifact/Bw34zVjPhDfkgvjEeWGm7g (private until the owner shares it). The doc is
  outside the tree. `briefs/offer-doc-text.md` is a snapshot of its text at revision 42.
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
  - The owner's first round of changes (2026-11-12), in the doc (revisions 32 to 41, and the
    drawing redrawn without the refund check) and in the snapshot. They are listed under DECIDED.
  - The branded PDF, first pass (the commit that adds `offer/`): `offer/service-offering.html`,
    `tools/offer-pdf.cjs` and `offer/Pathfinder-Technologies-service-offering.pdf`, 8 pages. The
    script prints `TEXT 175/175`. The agent's report is `briefs/reports/offer-pdf.md`. This
    session looked at all 8 pages (rasterised with `pypdfium2` into the scratchpad, because the
    Read tool can't render a PDF on this machine) and found three layout faults, listed in NEXT.
  - The PDF's fix round (committed with this file). The rings of the routes table are clean, and
    "What you can hold us to" is whole on page 7, with Prices alone on page 6. The script prints
    `TEXT 175/175` and `PAGES 8`, and this session looked at the four pages that changed (4, 6, 7
    and 8; the other four rasterise byte for byte as before). One fault stays: the paragraph that
    closes "What we build" sits at the top of page 5, because page 4 is 11mm short of holding it
    and the agent found that tightening the tables split it across the two pages.
  - The contact details are out (committed with this file), at the owner's request (2026-11-12):
    the closing line of "How to start" in the doc (revision 42) and in the snapshot, and that line
    and the address on the cover in the PDF. The script prints `TEXT 174/174` and `PAGES 8`.
- **NEXT:** the PDF agent is dispatched (general-purpose, Sonnet 5.5, high effort). The owner
  asked (2026-11-12) for the offering as a document and chose a branded PDF. Brief
  `briefs/offer-pdf-brief.md`; report `briefs/reports/offer-pdf.md`; it reads the tree at the
  commit that adds the brief (`git log -1 --format=%h -- briefs/offer-pdf-brief.md`). Scope: it
  writes `offer/service-offering.html`, `tools/offer-pdf.cjs`,
  `offer/Pathfinder-Technologies-service-offering.pdf` and its report, from the text of
  `briefs/offer-doc-text.md` (revision 41) and the design system in `DESIGN.md`; no wording
  changes, no servers, no git writes. What it left behind: `git status --short` should list only
  `offer/`, `tools/offer-pdf.cjs` and the report. When it returns: run
  `node tools/offer-pdf.cjs` (it must print `TEXT n/n`), look at every page of the PDF, fix or
  send back, commit, hand the PDF to the owner.
- **DECIDED:**
  - One document that a potential client can read from start to finish. It carries no guidance
    for the people making introductions; the owner had that paragraph removed (2026-11-12).
  - Sections: what we do; who it is for; three ways to start; what we build; how an engagement
    runs (drawn as a flow); prices; what you can hold us to; common questions; how to start.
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
  - Where the site carries two wordings, the document uses: the assessment fee "credited in full
    against your first build with us"; four sectors, as in `src/data/industries.ts`; the
    assessment "usually about a week", with the caveat of `src/data/services.ts:93`.
  - Where the site says something of one service only, the document now says it of that service
    only: personal information is masked where an AI agent is involved, and the list of services
    that process data outside South Africa belongs to integrations.
  - The owner ruled (2026-11-12) that the assessment guarantee, a refund when fewer than five
    opportunities have a positive return, goes from the document and from the site, because it
    is a risk. It is out of the document, and the refund check is out of the drawing.
  - The owner ruled (2026-11-12) that no programming languages are named, because Pathfinder is
    language agnostic. The document says "custom code". The site still names them.
  - The owner ruled (2026-11-12) that the ready-made WhatsApp agent costs R12,000 once-off for
    the build, plus a monthly maintenance fee that covers the agent's running costs, such as API
    calls. The owner reported that competitors charge from R7,500 a month, and then set the
    maintenance fee at R3,000 a month.
  - The owner ruled (2026-11-12) that the last section is "How to start" only.
  - The site changes the owner has asked for are listed in `PLAN.md` under OPEN.
  - The owner chose (2026-11-12) a branded PDF as the shareable form of the offering. Design
    calls taken by this session: A4, the survey-map system of `DESIGN.md`, an ink cover over the
    `cta` plate titled "Service offering." and dated November 2026, the heading of each section in
    a left rail, the routes table and the three steps of the call under route lines, the drawing
    redrawn in the site palette. The HTML is written by hand from the snapshot, and the build
    script checks that every unit of the snapshot is in it.
  - The owner chose (2026-11-12) a branded PDF as the shareable form of the offering. Design
    calls taken by this session: A4, the survey-map system of `DESIGN.md`, an ink cover over the
    `cta` plate titled "Service offering." and dated November 2026, the heading of each section in
    a left rail, the routes table and the three steps of the call under route lines, the drawing
    redrawn in the site palette. The HTML is written by hand from the snapshot, and the build
    script checks that every unit of the snapshot is in it.
  - The owner ruled (2026-11-12) that the document carries no contact details. The line "To
    book a call, email hello@pathfinder-technologies.io. We reply within 24 hours." is out of the
    doc and the PDF, and the address is off the PDF's cover. "Contact us to start" in the
    Enterprise row stays: it names no address.
- **OPEN (for the owner):**
  - The ready-made WhatsApp agent: the price is the owner's (R12,000 once-off, then R3,000 a
    month for maintenance). The document says the fee covers the running costs (AI usage and hosting) and
    monitoring and fixes, and it no longer says that the provider bills WhatsApp's message fees
    directly. Whose accounts a ready-made agent runs in is open: the document still says "We
    build in accounts that belong to you". The scope (answers routine questions from the
    client's documents, captures enquiries, books appointments, hands over to a person, logs to
    the CRM or a sheet) is a draft. Whether the site should carry it too.
  - The site's prices now differ from the document's. Changing the site waits for the owner's
    word.
  - The document now tells a reader to book a call and gives no way to do it: no address, no
    number, no booking link. Whoever passes it on has to supply that.
  - The site's own wording conflicts (guarantee, what the fees are credited against, the list of
    industries on the lander) are listed in section 10 of `briefs/reports/offer-facts.md`.
  - The policy statements the document repeats from the site are still unconfirmed: prices
    exclude VAT, clients own the builds, vendors bill subscriptions directly, no minimum term. `briefs/pricing-recommendation.md` line 18 records that the owner
    has not confirmed the VAT statement.
  - What counts as an enterprise build, and that a ready-made agent is tested before go-live,
    are also this session's wording.
  - The owner said (2026-11-12) the site is not being updated yet because it needs a few
    changes, the Enterprise tier with a contact button among them. The list so far
    (the Enterprise tier, the guarantee out, the programming languages out) is in `PLAN.md`
    under OPEN.
