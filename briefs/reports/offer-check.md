# Offer document fact check

Document checked: `briefs/offer-doc-text.md` (everything below its first `---`, lines 10 to 197).
Sources: `briefs/reports/offer-facts.md` (cited as "FS line N"), `briefs/pricing-recommendation.md` (cited as "PR line N").
Site paths are shortened: `services.ts` is `src/data/services.ts`; `index.astro`, `pricing.astro`, `contact.astro`, `about.astro` and `Lander.astro` are under `src/pages/`, `src/pages/`, `src/pages/`, `src/pages/company/` and `src/components/`; `industries.ts` is `src/data/industries.ts`.

Counting unit: one sentence, bullet, table cell or drawing box; a unit is split where its parts get different verdicts. Headings are labels and are covered by the section under them. Each unit has an ID (U1 to U153) used in parts 2 and 4. Where a table row is one unit per cell, the row's name cell is folded into the row unless it has its own ID.

## 1. Summary

| Verdict | Count |
| --- | --- |
| SUPPORTED | 104 |
| PRICE | 9 |
| NEW-OFFER | 15 |
| CONFLICT | 10 |
| STRONGER | 8 |
| UNSUPPORTED | 7 |
| Total units | 153 |

PRICE: all 9 appearances of the five prices match `briefs/pricing-recommendation.md` and are the same everywhere in the document (details in check 1 below). No PRICE finding.

## 2. Claims that are not SUPPORTED or PRICE, in document order

### L16, the list of examples in "We take repetitive work off your team's desks"

**U4. "invoices typed into two systems"** (line 16). UNSUPPORTED.
- Nearest: FS 228, `services.ts:284` "Staff re-keying the same data into several systems"; FS 812, `about.astro:46` "staff re-key the same figures into three systems".
- Fix: say "several systems" (or "three").

**U5. "reports rebuilt by hand every month"** (line 16). UNSUPPORTED.
- Nearest: FS 418, `services.ts:519` "Someone loses a day a week assembling reports by hand"; FS 156, `services.ts:193` "month-end reporting" (listed as work we automate, not as done by hand).
- Fix: "reports assembled by hand every week", or "month-end reports".

### L20

**U7. "Any business with repetitive work that is growing faster than its team."** (line 20). CONFLICT.
- Two wordings: FS 962 and FS 1044, `Lander.astro:49` "Any business with repetitive work that's growing faster than its team."; FS 869 and FS 1041, `Lander.astro:65` "For South African businesses in professional services, financial services, legal, recruitment, technology, property and manufacturing."
- The document uses the first (`Lander.astro:49`, also the reading of `index.astro:196`, FS 868).
- Fix: none needed if that is the intended wording; the seven-industry list appears only on the lander.

### L32

**U17. "We have written up four sectors in detail: cyber security and technology firms, financial services, law firms and recruitment agencies."** (line 32). CONFLICT.
- Two wordings: FS 1043, `industries.ts:29` to `:227` and `nav.ts:41` to `:62` list four industries (FS 888 to 920); FS 1041, `Lander.astro:65` lists seven (adds professional services, property, manufacturing).
- The document uses the four-industry list.
- Fix: none needed if the four-industry list is intended.

### L36

**U20. "On the first call we tell you whether an AI agent, a simpler automation or neither is the right answer"** (line 36). STRONGER.
- Site: FS 148, `services.ts:184` "Tell us which tasks take up your team's time. We'll tell you whether an AI agent, a simpler automation or neither is the right answer." (the closing of the AI agents page; no mention of the first call). The call itself: FS 639, `contact.astro:29` "We tell you whether automating it would pay, and roughly what it's worth."
- Fix: use the contact-page wording ("we tell you whether automating it would pay"), or tie the three-way answer to the AI agents service.

### L38

**U23. "If you are looking for a product to buy, we'll say which one fits and leave the purchase between you and the vendor."** (line 38). STRONGER.
- Site: FS 817, `about.astro:63` "what we recommend is whatever fits your business, and that's usually the tools you already pay for"; FS 944, `pricing.astro:55` "only suggest a new tool when what you have can't do the job. Where a tool has a subscription, the vendor bills you for it directly, in your name." Both are about tools recommended inside our own work, not about advising someone who only wants to buy a product.
- Fix: "We suggest a new tool only when what you have can't do the job, and the vendor bills you for any subscription directly."

### L46 to L54, the ready-made WhatsApp agent (NEW-OFFER)

None of these can be SUPPORTED. For each: does the site contradict it? No line contradicts any of them. Nearest lines are given.

**U26. "Some jobs look much the same from one business to the next, and answering customers on WhatsApp is one of them."** (line 46). NEW-OFFER. No contradiction. Nearest: FS 110, `services.ts:135` customer service agents "Answer routine questions on email, web chat or WhatsApp at any hour". Mild tension with FS 943, `pricing.astro:54` "The price depends on the processes involved and the systems we connect."

**U27. "For those we set the scope and the price in advance, so you don't need an assessment."** (line 46). NEW-OFFER. No contradiction. Nearest: FS 937, `pricing.astro:48` "If you already know which process you want automated, we can scope and price the build straight away."; FS 479, `services/index.astro:16` "Most businesses start with the assessment, because it tells you which of these is worth paying for."

**U28. "answers routine questions from your own documents, at any hour"** (line 48). NEW-OFFER. No contradiction. Nearest: FS 110, `services.ts:135` "Answer routine questions on email, web chat or WhatsApp at any hour, from your own documents".

**U29. "captures every enquiry with the customer's details"** (line 49). NEW-OFFER. No contradiction. Nearest: FS 369, `services.ts:459` "Web forms, email, WhatsApp and phone enquiries captured in one place and assigned to the right person straight away."

**U30. "books a call or an appointment"** (line 50). NEW-OFFER. No contradiction. Nearest: FS 181, `services.ts:223` "Appointments, site visits and resources booked and confirmed, with reminders by email, SMS or WhatsApp."; FS 607, `index.astro:67` "A booked call with an owner".

**U31. "hands over to a person, with the conversation attached, when it can't answer"** (line 51). NEW-OFFER. No contradiction. Nearest: FS 110, `services.ts:135` "hand over to a person with the conversation attached"; FS 102, `services.ts:125` "asks when it's unsure".

**U32. "logs each conversation to your CRM or a spreadsheet"** (line 52). NEW-OFFER. No contradiction. Nearest: FS 363, `services.ts:451` "CRM records updated from emails, calls and forms". No line mentions a spreadsheet.

**U33. "Set-up starts from R12,000."** (line 54). NEW-OFFER. No contradiction. Nearest: FS 943, `pricing.astro:54` "from R10,000" for builds (the older, lower figure; deliberate). `briefs/pricing-recommendation.md` (PR line 13) puts custom builds from R35,000, so R12,000 sits below that floor; no source states the ready-made price.

**U35. "WhatsApp's own message fees are billed to you directly by the provider."** (line 54). NEW-OFFER. No contradiction. Nearest: FS 944, `pricing.astro:55` "Where a tool has a subscription, the vendor bills you for it directly, in your name."; FS 710, `pricing.astro:95` "Software subscriptions are billed to you directly by the vendor." Neither mentions message fees.

### L58 to L68, the assessment

**U37. "In about a week"** (line 58). CONFLICT (FS 1052 to 1054, conflict 5).
- Two wordings: FS 75, `services.ts:93` "Usually about a week from kick-off to the written report. It takes longer if many teams or processes are in scope."; and the no-caveat wording, FS 26, `services.ts:30` "In about a week", FS 506, `pricing.astro:15`, FS 960, `Lander.astro:47`.
- The document uses the no-caveat wording here. Its FAQ (line 157, U133) uses the caveat wording.
- Fix: "usually about a week", or leave it if line 157's caveat is enough.

**U47. "it is credited in full against your first build with us"** (line 66). CONFLICT (FS 1030 to 1033, conflict 1).
- Three wordings: "against your first build" (FS 27, `services.ts:32`; FS 506, `pricing.astro:15`; FS 958, `Lander.astro:45` adds "with us"); "against any build we deliver for you" (FS 937, `pricing.astro:48`); "against your build" (FS 24, `services.ts:28`).
- The document uses "your first build with us" (`Lander.astro:45`).
- Fix: none needed if that wording is intended.

**U49. "If the assessment finds fewer than five opportunities with a positive return, we refund the fee."** (line 68). CONFLICT (FS 1035 to 1038, conflict 2).
- Wordings: "fewer than five opportunities with a positive return, we refund the fee" (FS 568, `pricing.astro:87`; FS 570, `services.ts:95` has "refund your fee"); "does not identify at least five automation opportunities with a positive return" (FS 569, `pricing.astro:49`); "pay for themselves" (FS 571, `CtaBand.astro:31`; FS 572, `Lander.astro:60`); "each with a documented ROI estimate" (FS 573, `Lander.astro:133`); "or you don't pay" (FS 575 and 576, the two lander descriptions); "or your fee back" (FS 574, `Lander.astro:26`).
- The document uses the `pricing.astro:87` wording. No file states a refund deadline, method or conditions (FS 589).
- Fix: none needed if that wording is intended.

### L87

**U61. "The work falls into six services"** (line 87). UNSUPPORTED (the count).
- Nearest: FS 16 "`serviceList` count: **7**" (`services.ts:23` to `:591`); the seventh is the AI Readiness Assessment (FS 20, `services.ts:24`), which the document covers in its own section. "Each stands on its own" is carried (FS 867, `index.astro:149`, U62).
- Fix: "six services besides the assessment", or "seven".

### L104 to L115, the drawing and the paragraph under it

**U81. Drawing: Branch "for a standard job" to Ready-made agent, "Scope and price set in advance", "No assessment needed"; "this route then goes to Go live"** (lines 106 to 107). NEW-OFFER. No direct contradiction. Nearest: FS 937, `pricing.astro:48`. One tension: the route goes from set-up straight to Go live with no test step, while FS 126, `services.ts:155` says "Testing gets as much time as building, and it runs on your real past cases" for AI agents, and FS 193, `services.ts:239` says "every workflow is tested on your real work before anyone relies on it".

**U83. Drawing: "About a week"** (line 107). CONFLICT, same as U37. The drawing uses the no-caveat wording (`services.ts:30`); the caveat wording is `services.ts:93` (FS 75).

**U84. Drawing: "Five or more opportunities with a positive return?" "no" goes to "Fee refunded, if fewer than five"** (lines 108 to 109). CONFLICT, same as U49. "Five or more opportunities with a positive return" is the `Lander.astro:26` wording (FS 574, "or your fee back"); "if fewer than five" is the `pricing.astro:87` wording (FS 568). Both are on the site.

**U90. "A ready-made agent goes from the call to set-up and go-live."** (line 115). NEW-OFFER. No direct contradiction; same tension as U81 (no test step; FS 126 `services.ts:155`, FS 193 `services.ts:239`). Nearest: FS 937, `pricing.astro:48`.

**U92. "Testing gets as much time as building, and it runs on your real work before anyone relies on the result."** (line 115). STRONGER.
- Site: FS 126, `services.ts:155` "Testing gets as much time as building, and it runs on your real past cases." (AI agents only); FS 193, `services.ts:239` "every workflow is tested on your real work before anyone relies on it" (operational automation only); FS 600, `index.astro:78` "run it on real work before anyone relies on it". The system integration steps (FS 259 to 263: Audit, Design, Build, Monitor) and the sales steps (FS 387 to 390: Map, Design, Build, Coach) have no test step.
- Fix: keep "tested on your real work before anyone relies on it"; limit "as much time as building" to agents or drop it.

### L119

**U93. "Every price is fixed and agreed in writing before work starts."** (line 119). STRONGER.
- Site: FS 517, `pricing.astro:71` "Prices in Rand, fixed before any work starts."; FS 943, `pricing.astro:54` "Every build has a fixed scope and a fixed price, agreed in writing before we start"; FS 695, `index.astro:97` "Scope, price and timeline are agreed in writing before any work begins". "Agreed in writing" is carried for builds only. Retainer and support are "from" prices bought as "a monthly bank of hours, paid in advance" (FS 741, `pricing.astro:62`).
- Fix: "Every price is fixed before work starts. Scope, price and timeline for a build are agreed in writing."

### L123 to L126, the prices table

**U98. "in about a week"** (line 123, assessment row). CONFLICT, same as U37. The cell uses the no-caveat wording of FS 506, `pricing.astro:15`.

**U99. "The fee is credited in full against your first build."** (line 123). CONFLICT, same as U47. The cell uses the `pricing.astro:15` wording (FS 506), "your first build".

**U100. Row name "Ready-made WhatsApp agent"** (line 124). NEW-OFFER. No contradiction. Nearest: FS 110, `services.ts:135`.

**U101. "from R12,000"** (line 124). NEW-OFFER. No contradiction; same as U33. The figure R12,000 is also the revenue engine audit price (line 126); different product, not a conflict.

**U102. "Set-up of an agent that answers routine questions from your own documents, captures enquiries, books appointments and hands over to a person. Scope and price are set in advance, so no assessment is needed."** (line 124). NEW-OFFER. No contradiction; nearest FS 110 (`services.ts:135`), FS 937 (`pricing.astro:48`). The cell lists four of the five features on lines 48 to 52 (it omits the logging to a CRM or spreadsheet).

**U105. "One agent, automation or integration"** (line 125). UNSUPPORTED.
- Nearest: FS 605, `index.astro:160` "Each build takes one piece of work from where it starts to where it should end"; FS 863, `pricing.astro:24` "For when you already know which process is costing you." FS 507, `pricing.astro:21` names the plan "Design, build and deploy" (the document calls it "Custom build"; a name, not a finding). No line limits a build to one agent, automation or integration.
- Fix: "One piece of work, from where it starts to where it should end", or drop the limit.

**U112. "The fee is credited against the plan that follows."** (line 126, revenue engine audit). CONFLICT (FS 1046 to 1050, conflict 4).
- Wordings: "against the 90-day plan" (FS 508, `pricing.astro:33`); "against the next step" (FS 409, `services.ts:509`); "credited against them", meaning the 90-day plan and fractional support (FS 467, `services.ts:583`); "Each step is credited into the next" (FS 445, `services.ts:553`).
- The document uses the `pricing.astro:33` reading ("the plan that follows" is the 90-day plan).
- Fix: "credited against the 90-day plan" matches exactly.

### L169

**U136. "It depends on the scope"** (line 169, answer to "How long does a build take?"). UNSUPPORTED.
- Nearest: FS 943, `pricing.astro:54` "The price depends on the processes involved and the systems we connect." (price, not timeline); FS 1068 "A fixed duration or price for builds beyond 'from R10,000' ... not stated". The rest of the answer is carried (U137, U138).
- Fix: drop the sentence, or say the price depends on the processes and systems.

### L177

**U141. "Personal information is masked or left out wherever the task allows."** (line 177). STRONGER.
- Site: FS 139, `services.ts:170` "Personal information is masked or left out wherever the task allows, in line with POPIA." (in "The limits every agent ships with", AI agents only).
- Fix: "Where an AI agent is involved, personal information is masked or left out wherever the task allows."

**U142. "We also list which services process data outside South Africa, so you can decide whether that's acceptable."** (line 177). STRONGER.
- Site: FS 271, `services.ts:336` "We list which services process data outside South Africa, so you can decide whether that's acceptable." (system and data integration only); FS 51, `services.ts:60` assessment POPIA review "which tools send it outside South Africa".
- Fix: tie it to integrations and the assessment's POPIA review.

### L181

**U143. "We train your team and support them while they settle in."** (line 181). STRONGER.
- Site: FS 198, `services.ts:244` "Training, a written playbook and support while your team settles in." (operational automation "Hand over" step only). General: FS 622, `about.astro:25` "We build, test, train your team and go live"; FS 738, `about.astro:17` "then keep it running and report what it saves."
- Fix: "We train your team and go live" is carried generally; say the settling-in support applies to operational automation, or drop that clause.

**U144. "Everything is documented and sits in your own accounts, so you can run it yourselves."** (line 181). STRONGER.
- Site: FS 682, `index.astro:89` "We build in accounts that belong to you and document each build, so another developer could take it over."; FS 448, `services.ts:556` "written so your team can run it with or without us" (the 90-day plan only).
- Fix: "so another developer could take it over".

### L193

**U150. "If it would, we suggest the next step: a ready-made agent, an assessment or a fixed-price build."** (line 193). NEW-OFFER. No contradiction. Nearest: FS 640, `contact.astro:30` "If it would, we suggest the next step: an assessment or a fixed-price build." The site names two next steps; the ready-made agent is not among them.

### L197

**U152. "If you are introducing someone, two facts are enough: who they are, and which process costs their team the most time."** (line 197). UNSUPPORTED.
- Nearest: FS 1001, `contact.astro:14` "Tell us which process costs your team the most time."; FS 1009, `contact.astro:50` to `:53` form field "Which process costs your team the most time?" No line mentions introductions, referrals or what is needed to introduce someone.
- Fix: no source; the owner has to confirm the introduction process, or the paragraph goes.

**U153. "Send them to the same address with the person copied in, or pass this document on and let them write to us themselves."** (line 197). UNSUPPORTED.
- Nearest: FS 993, `config.ts:7` (the address) and FS 758, `contact.astro:38` "We reply within 24 hours." No line carries a process for introductions, copying a third party or passing the document on.
- Fix: as U152.

## 3. The four mechanical checks

### Check 1. Rand amounts

| Amount | Where (doc line) | What it prices |
| --- | --- | --- |
| R15,000 | 66, 123 | AI Readiness Assessment, fixed |
| from R35,000 | 72, 125 | Custom build |
| R12,000 | 126 | Revenue engine audit, fixed |
| from R12,000 | 54, 124 | Ready-made WhatsApp agent set-up (NEW-OFFER, not a PRICE item) |
| from R15,000 a month | 127 | Fractional AI lead |
| from R2,500 a month | 54, 128, 181 | Support (line 128 is "Support only") |

- No amount differs between two places. Each of the five prices matches `briefs/pricing-recommendation.md` lines 12 to 16 (assessment R15,000; build from R35,000; audit R12,000; fractional AI lead from R15,000 a month; support from R2,500 a month), including the "from" prefix and the "a month" unit.
- Two figures are reused for different items, which is not a discrepancy: R15,000 (assessment, once) and from R15,000 a month (fractional AI lead); R12,000 (revenue engine audit) and from R12,000 (ready-made agent).
- Only R2,500, R12,000, R15,000 and R35,000 appear (11 occurrences); no other Rand amount is in the document.
- VAT note: lines 132 and 185 say prices exclude VAT. The fact sheet carries this for the old prices (FS 715 and 716, `pricing.astro:58` and `:95`). `briefs/pricing-recommendation.md` line 18 says "All prices are assumed to exclude VAT, which the owner has not yet confirmed." The R12,000 ready-made price has no source at all.

### Check 2. Spelling and dashes

- American spelling: none. Searched for -ize/-yze/-ization, -or/-our, -er/-re, -ense/-ence, single/double l, "program", "catalog", "gray", "toward", "judgment" and similar. Words found are British ("recognise", "judgement", "enquiries").
- En dash: none.
- Double hyphen used as a dash: none. (The only `--` strings are the table delimiter rows `| --- |` at lines 79, 90 and 122, and the `---` rule at line 8, above the checked text.)
- Em dash: none.

### Check 3. Client names, testimonials, results figures, statistics

None. Numbers in the text are offer terms only: "30-minute", "about a week", "five opportunities", "six areas", "six services", "24 hours", "one to two weeks", and the five prices. "Pipedrive", "Xero", "Sage", "Make", "n8n" and similar are tools, not clients.

### Check 4. Rewards, commission, referral fees

None. Line 197 and the heading on line 187 deal with introducing someone, but no sentence mentions a reward, commission, fee or discount for it (the process itself is U152 and U153, UNSUPPORTED).

## 4. SUPPORTED claims

Columns: unit ID, document line, claim in a few words, fact sheet line (FS), site `path:line`.

| ID | Doc line | Claim | FS line | path:line |
| --- | --- | --- | --- | --- |
| U1 | 10 | company name in title | 805 | src/config.ts:4 |
| U2 | 14 | builds AI agents, automation, integrations for SA | 806 | src/pages/index.astro:103 |
| U3 | 16 | work off desks; enquiries wait hours; approvals by email | 355, 812, 813 | services.ts:442; src/pages/company/about.astro:46, :47 |
| U6 | 16 | Rand value first; recommend only what pays | 796, 814 | src/pages/company/about.astro:14, :48 |
| U8 | 20 | anywhere in SA, remote, on-site workshops | 940 | src/pages/pricing.astro:51 |
| U9 | 22 | what the team complains about (framing) | 213 | services.ts:266 |
| U10 | 24 | same customer questions every day | 141 | services.ts:176 |
| U11 | 25 | enquiries wait; quotes never followed up | 355, 356 | services.ts:442, :443 |
| U12 | 26 | type data out of documents; key into several systems | 142, 228 | services.ts:177, :284 |
| U13 | 27 | approvals in inboxes hold up work and cash | 165 | services.ts:204 |
| U14 | 28 | tools that don't share data; different numbers | 72, 229 | services.ts:88, :285 |
| U15 | 29 | staff use AI tools; client data in them | 335, 295 | services.ts:418, :368 |
| U16 | 30 | forecast changes on presentation day | 415 | services.ts:516 |
| U18 | 32 | most of what we automate is in every sector | 868 | src/pages/index.astro:196 |
| U19 | 36 | automation won't always pay; simpler fix | 639, 878 | src/pages/contact.astro:29; services.ts:184 |
| U21 | 36 | you can stop there | 637 | src/pages/contact.astro:26 |
| U22 | 38 | no software of our own; don't resell | 711 | src/pages/index.astro:140; services.ts:566 |
| U24 | 42 | free 30-minute call with our CTO | 748, 749, 750 | src/pages/index.astro:119; src/pages/pricing.astro:74; src/pages/contact.astro:18 |
| U25 | 42 | route depends on how much you know | 937, 863 | src/pages/pricing.astro:48, :24 |
| U36 | 58 | needs to know where to start | 937 | src/pages/pricing.astro:48 |
| U38 | 58 | sit with people; check systems and data; Rand value on each | 47, 48, 49, 26 | services.ts:56, :57, :58, :30 |
| U39 | 58 | you get a written report | 55 | services.ts:66 |
| U40 | 60 | ranked opportunities with return, cost, payback | 57 | services.ts:68 |
| U41 | 61 | roadmap: first, depends on, leave alone | 58 | services.ts:69 |
| U42 | 62 | scope per build to get a fixed price elsewhere | 59 | services.ts:70 |
| U43 | 63 | baseline: volumes, hours, error rates | 60 | services.ts:71 |
| U44 | 64 | POPIA and security review | 51 | services.ts:60 |
| U46 | 66 | fee fixed | 27 | services.ts:32 |
| U48 | 66 | report is yours whether or not we build | 55, 78 | services.ts:66, :96 |
| U50 | 68 | definition of positive return | 569, 584 | src/pages/pricing.astro:49 |
| U51 | 72 | know the process: skip assessment, price build | 937, 863 | src/pages/pricing.astro:48, :24 |
| U53 | 72 | scope, price, timeline fixed in writing | 697, 695 | src/pages/pricing.astro:25; src/pages/index.astro:97 |
| U54 | 76 | build takes one piece of work start to end | 605 | src/pages/index.astro:160 |
| U55 | 80 | new enquiry row | 607 | src/pages/index.astro:67 |
| U56 | 81 | supplier invoice row | 608 | src/pages/index.astro:68 |
| U57 | 82 | signed offer row | 609 | src/pages/index.astro:69 |
| U58 | 83 | customer question row | 610 | src/pages/index.astro:70 |
| U59 | 84 | month-end figures row | 611 | src/pages/index.astro:71 |
| U60 | 85 | new client row | 612 | src/pages/index.astro:72 |
| U62 | 87 | each service stands on its own | 867 | src/pages/index.astro:149 |
| U63 | 91 | AI agents: judgement work | 89 | services.ts:109 |
| U64 | 91 | six agent types; one job, own documents, approval rules | 110 to 115, 108 | services.ts:135 to :140, :133 |
| U65 | 92 | operational automation: approvals, steps, admin | 160, 163 to 165 | services.ts:198, :202 to :204 |
| U66 | 92 | six back-office workflows | 175, 177 to 182 | services.ts:217, :219 to :224 |
| U67 | 93 | integration: re-keying, different numbers | 228, 229 | services.ts:284, :285 |
| U68 | 93 | systems connected; alerts to named person | 242, 244 | services.ts:301, :303 |
| U69 | 94 | secure AI: data in public tools; no record | 295, 297 | services.ts:368, :370 |
| U70 | 94 | policy, controls, logs, risk, POPIA, oversight | 309 to 314 | services.ts:385 to :390 |
| U71 | 95 | sales: slow replies, quotes, CRM typing | 355, 356, 357 | services.ts:442 to :444 |
| U72 | 95 | six sales deliverables; consent and opt-outs | 369 to 374 | services.ts:459 to :464 |
| U73 | 96 | revenue ops: forecast; different pipeline numbers | 415, 416 | services.ts:516, :517 |
| U74 | 96 | six-area audit; 90-day plan; part-time leadership | 427, 447 to 449 | services.ts:531, :555 to :557 |
| U75 | 98 | build in Make, n8n, Zapier; Python, C#, SQL | 830, 819 | src/pages/index.astro:18; src/pages/company/about.astro:16 |
| U76 | 98 | tools list incl. WhatsApp Business | 829 to 836 | src/pages/index.astro:17 to :25 |
| U77 | 98 | certified in Make, Airtable, Pipedrive | 820 | src/pages/index.astro:140 |
| U78 | 102 | each stage ends with something to check | 597 | src/pages/index.astro:170 |
| U79 | 104 | drawing title: free call; price fixed first | 748, 517, 695 | src/pages/index.astro:119, :96 to :97; src/pages/pricing.astro:71 |
| U80 | 105 | drawing: free 30-minute call with CTO | 749, 750 | src/pages/pricing.astro:74; src/pages/contact.astro:18 |
| U82 | 107 | drawing: assessment branch, fixed fee, Rand value | 937, 26, 27 | src/pages/pricing.astro:48; services.ts:30, :32 |
| U85 | 109 | drawing: yes goes to scope, price, timeline in writing | 939, 695 | src/pages/pricing.astro:50; src/pages/index.astro:97 |
| U86 | 110 | drawing: skip assessment branch | 937 | src/pages/pricing.astro:48 |
| U87 | 111 | drawing: build in stages, tested, paid per part | 697, 193, 600 | src/pages/pricing.astro:25; services.ts:239; src/pages/index.astro:78 |
| U88 | 112 | drawing: go live, team trained | 622, 198 | src/pages/company/about.astro:25; services.ts:244 |
| U89 | 112 | drawing: baseline check, monitoring, fixes | 794, 737 | src/pages/pricing.astro:57; src/pages/index.astro:79 |
| U91 | 115 | custom build: written scope, with or without assessment | 695, 697, 937 | src/pages/index.astro:97; src/pages/pricing.astro:25, :48 |
| U94 | 119 | first call is free | 749 | src/pages/pricing.astro:74 |
| U95 | 123 | row name: AI Readiness Assessment | 506 | src/pages/pricing.astro:11 |
| U97 | 123 | workshops; Rand value and payback; ranked roadmap | 506 | src/pages/pricing.astro:15 |
| U103 | 125 | row name: custom build (site: "Design, build and deploy") | 507 | src/pages/pricing.astro:21 |
| U106 | 125 | scope, price, timeline fixed in writing | 697 | src/pages/pricing.astro:25 |
| U107 | 125 | pay in stages as each part goes live | 697 | src/pages/pricing.astro:25 |
| U108 | 125 | measured against a baseline taken first | 697, 794 | src/pages/pricing.astro:25, :57 |
| U109 | 126 | row name: revenue engine audit | 508 | src/pages/pricing.astro:29 |
| U111 | 126 | week, six areas, stalls ranked by size | 508 | src/pages/pricing.astro:33 |
| U113 | 127 | row name: fractional AI lead | 509 | src/pages/pricing.astro:37 |
| U115 | 127 | senior lead; roadmap; monthly review; build time; fixes | 509, 740 | src/pages/pricing.astro:40, :41, :61 |
| U116 | 128 | row name: support only | 509 | src/pages/pricing.astro:42 |
| U118 | 128 | monitoring and fixes for a live build | 509 | src/pages/pricing.astro:42 |
| U119 | 130 | build price depends on processes and systems | 943 | src/pages/pricing.astro:54 |
| U120 | 130 | vendor bills subscriptions directly, in your name | 944 | src/pages/pricing.astro:55 |
| U121 | 132 | prices exclude VAT | 947, 716 | src/pages/pricing.astro:58, :95 |
| U122 | 136 | fixed price; written scope; paid in stages | 695 | src/pages/index.astro:96, :97 |
| U123 | 137 | you own what we build; own accounts; documented | 682 | src/pages/index.astro:88, :89 |
| U124 | 138 | one team; CTO to go-live; no sales team | 754 | src/pages/index.astro:85 |
| U125 | 139 | data rules before build; POPIA | 767 | src/pages/index.astro:92, :93 |
| U126 | 140 | AI agent: person approves what matters | 781, 137 | services.ts:107, :110, :168 |
| U127 | 141 | result measured; baseline; report after launch | 794, 118 | src/pages/pricing.astro:57; services.ts:145 |
| U128 | 142 | no software to sell; vendor bills subscription | 711, 944 | src/pages/index.astro:140; src/pages/pricing.astro:55 |
| U129 | 143 | no minimum term; monthly bank of hours | 741 | src/pages/pricing.astro:62 |
| U130 | 149 | no assessment needed before a build | 937 | src/pages/pricing.astro:48 |
| U131 | 153 | not ready: assessment says so; no further obligation | 959, 871 | src/components/Lander.astro:46 |
| U132 | 157 | sponsor, hours, read-only access, examples | 76 | services.ts:94 |
| U133 | 157 | usually about a week; longer if many teams | 75 | services.ts:93 |
| U134 | 161 | report is yours; any competent builder can price | 78 | services.ts:96 |
| U135 | 165 | not usually new software; only if needed | 944 | src/pages/pricing.astro:55 |
| U137 | 169 | timeline fixed in writing with the price | 697, 695 | src/pages/pricing.astro:25; src/pages/index.astro:97 |
| U138 | 169 | single workflow live within one to two weeks | 671, 732 | src/data/industries.ts:25 |
| U139 | 173 | agent limits: permissions, approval, logs | 134 to 139 | services.ts:165 to :169 |
| U140 | 177 | agree personal information per automation; POPIA | 767 | src/pages/index.astro:93 |
| U146 | 185 | prices exclude VAT | 947 | src/pages/pricing.astro:58 |
| U147 | 189 | free 30-minute call; three parts; stop any time | 637, 749 | src/pages/contact.astro:26; src/pages/pricing.astro:74 |
| U148 | 191 | tell us where you lose time and money | 638 | src/pages/contact.astro:28 |
| U149 | 192 | we tell you whether it would pay | 639 | src/pages/contact.astro:29 |
| U151 | 195 | email address; reply within 24 hours | 993, 758 | src/config.ts:7; src/pages/contact.astro:38 |

PRICE units (not in the table above, all matched): U34 (line 54), U45 (line 66), U52 (line 72), U96 (line 123), U104 (line 125), U110 (line 126), U114 (line 127), U117 (line 128), U145 (line 181).
