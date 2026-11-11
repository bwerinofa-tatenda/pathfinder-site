# Copy deck, 2026-11-11 revamp

Every word in this file is final. Set it exactly as written, including punctuation and capitals.
Do not add, cut, reorder or "improve" lines, and do not write new marketing copy anywhere. If a
layout needs a line this deck does not have, leave it out and say so in your report.

Rules the copy follows, so that fixes don't break them: British and South African spelling. No
testimonials, client names, results or statistics, because the business has no clients yet. The
home page has no prices and no numbers at all. Curly apostrophes (’) in page copy.

## Shared

**Nav.** Services, Industries, Pricing, Insights, About, Contact. Button: `Book a discovery call`.
The menus keep the titles and blurbs in `src/data/nav.ts`. The link under each menu reads
`All services` and `All industries`.

**Footer line** (under the logo):
> AI agents, automation and integrations for South African businesses.

**CtaBand defaults.**

- Title: `Tell us where the work gets stuck`
- Body: `The first call is free and it’s with our CTO. You’ll hear where we’d start, and whether automation is worth it for a business your size.`
- Buttons: `Book a discovery call` and `See pricing`
- Guarantee line (shown unless the page turns it off, unchanged): `If the AI Readiness Assessment finds fewer than five automation opportunities that pay for themselves, we refund the fee.`

Pages that pass their own `title` and `body` to `CtaBand` keep them.

## Home (`/`)

**Title tag:** `AI Agents, Automation and Integration for South African Businesses`

**Meta description:** `Pathfinder Technologies designs, builds and runs AI agents, automation and system integrations for South African businesses, inside the software you already use.`

### 1. Hero

- H1: `The shortest route from manual work to working systems.`
- Lede: `Pathfinder Technologies designs, builds and runs AI agents, automation and system integrations for South African businesses, inside the software you already use.`
- Buttons: `Book a discovery call` (to `bookingHref`), `See what we do` (to `#capabilities`)
- Note under the buttons: `The first call is free and it’s with our CTO.`

The four labelled routes on the terrain come from `heroScene` and are not typed here.

### 2. Statement and stack

Statement (one paragraph, set large):

> Most businesses already own the software they need. The work still stalls between the tools: an enquiry waits to be typed into the CRM, an invoice waits to be captured in Xero, a report waits for someone to build it on Monday. We map those gaps and build the routes across them.

Stack table. Heading (an `h2`, set at H3 size): `Built on the tools you already run`

| Term | Tools |
| --- | --- |
| Automation | Make, n8n, Zapier |
| Data | Airtable, SQL |
| CRM and sales | Pipedrive, HubSpot |
| Finance | Xero, Sage |
| Workplace | Microsoft 365, Google Workspace, Slack |
| Messaging | WhatsApp Business |
| Code | Python, C# |

Line under the table: `Certified in Make, Airtable and Pipedrive. We have no software of our own to sell.`

### 3. Capabilities (`id="capabilities"`)

- H2: `What we do`
- Intro: `Each service stands on its own. Most clients start with the assessment, because it shows which of the others is worth paying for.`

| Slug | Title | Blurb |
| --- | --- | --- |
| `ai-readiness-assessment` | AI Readiness Assessment | A short, fixed-fee survey of your processes, systems and data that ranks what’s worth automating and what to leave alone. |
| `ai-agents` | AI Agents | Agents that read documents, answer customers and update your systems, with a person approving anything that matters. |
| `operational-automation` | Operational Automation | Approvals, invoices, onboarding and reporting that run on their own and stop for a person only when something is unusual. |
| `system-data-integration` | System & Data Integration | Your CRM, accounting package and spreadsheets connected, so figures are typed once and every report agrees. |
| `secure-ai-implementation` | Secure AI Implementation | Policies, tooling and controls that let your team use AI without sending client data where it shouldn’t go. |
| `sales-marketing` | Sales & Marketing Automation | Every enquiry answered, assigned and followed up, and every quote chased until the prospect replies. |
| `revenue-operations` | Revenue Operations | One pipeline from first enquiry to paid invoice, with a forecast your sales team trusts. |

Link under the list: `All services` (to `/services`)

### 4. Routes

- H2: `Where the work goes`
- Intro: `Each build takes one piece of work from where it starts to where it should end, through the tools you already have.`
- Column labels: `Starts as`, `Travels through`, `Arrives as`

| Starts as | Travels through | Arrives as |
| --- | --- | --- |
| New enquiry | Website form, WhatsApp, Pipedrive | A booked call with an owner |
| Supplier invoice | Inbox, approval by amount, Xero or Sage | Paid and reconciled |
| Signed offer | HR system, Microsoft 365, payroll | A new starter ready on day one |
| Customer question | WhatsApp or web chat, your own documents | Answered, or handed to a person |
| Month-end figures | CRM, accounting package, spreadsheets | One report everyone trusts |
| New client | Intake form, FICA checks, document store | Onboarded, with the file complete |

### 5. Approach

- H2: `How an engagement runs`
- Intro: `Each stage ends with something you can check before you commit to the next.`

| Title | Body | Output |
| --- | --- | --- |
| Survey | We sit with the people who do the work and map where it waits, gets retyped or goes missing. | A map of the gaps |
| Plan | You get a ranked roadmap that says what to build first and why, with a fixed price for each build. | Roadmap and prices |
| Build | We build inside the tools you already use, and run it on real work before anyone relies on it. | Live and tested |
| Run | We monitor what’s live, fix what breaks, report what it saved, and look for the next route. | Reported monthly |

### 6. Industries

- H2: `What automation looks like in your industry`
- Four tiles: the title and blurb of each entry in `industries`, `src/data/nav.ts`, linked to its `href`.
- Line under the tiles: `Another industry? Most of what we automate turns up in every sector.` followed by the link `See all industries` (to `/use-cases`)

### 7. Principles

- H2: `What you can hold us to`

| Title | Body |
| --- | --- |
| One team from first call to go-live | Your first call is with our CTO, who stays on the work until it’s live. There’s no sales team in between. |
| You own everything we build | We build in accounts that belong to you and document each build, so another developer could take it over. |
| Data rules before the build | Before we build, we agree which personal information each automation may touch and who signs it off, in line with POPIA. |
| A fixed price before work starts | Scope, price and timeline are agreed in writing before any work begins, and you pay in stages as each part goes live. |

### 8. Insights

- H2: `Reading for before the first call`
- Cards: the eight newest articles. No date and no reading time on the home page.
- Link under the rail: `All articles` (to `/blog`)

### 9. CTA band

The CtaBand defaults, with the guarantee line turned off (`guarantee={false}`).

## Inner pages

Only these lines change. Everything else on the inner pages, and everything in
`src/data/services.ts`, `src/data/industries.ts` and the posts, stays word for word.

**About (`/company/about`).**

- H1: `The people who scope your project are the ones who build it.` (replaces `Create. Automate. Thrive.`)
- The box titled `Where automation projects usually go wrong` becomes a plain ruled list under the
  same title. Same three items.

**404.**

- H1: `This page isn’t on the map.`
- Keep the existing body line and links.

**Service detail, the small button in the audience section:** `Book a discovery call` (was `Book a call`).
