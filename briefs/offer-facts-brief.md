# Fact sheet for the service offering document

You are extracting facts, not writing copy. The dispatching session will write a client-facing
document from your report, and every sentence in it must trace to a line you quote. This brief
stands by itself.

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`
(branch `revamp`).

## Rules

- Read-only, apart from the one report file. No edits to any other file, no git writes, no build,
  no `npm install`, no starting or stopping servers, no browser.
- Read files with Read and search with Grep. Never open `.env.prod` or `.env.staging`.
- Quote verbatim. Do not paraphrase, improve, summarise or correct. If two files say different
  things about the same fact, quote both and mark the entry `CONFLICT`.
- Give every quote its source as `path:line`.
- Do not judge whether a claim is true and do not add anything from your own knowledge.

## What to read

- `src/data/services.ts` (every entry of `serviceList`)
- `src/pages/pricing.astro` (the `plans` list, every FAQ group, any note about VAT or payment)
- `src/pages/index.astro` (the data arrays at the top: tools, capabilities, routes, principles,
  steps, and any commitments)
- `src/pages/company/about.astro`
- `src/pages/contact.astro`
- `src/pages/services/index.astro` and `src/pages/services/[slug].astro` (only text that is written
  in the page itself, not what comes from `services.ts`)
- `src/components/Lander.astro` (what the assessment includes, the example roadmap, its FAQ)
- `src/components/CtaBand.astro` and `src/components/Footer.astro` (the guarantee line, contact)
- `src/config.ts`
- The industries: find the data file with Grep for `financial-services` under `src/data/` and read
  it.

## The report

Write `briefs/reports/offer-facts.md` with these sections, in this order.

1. **Services.** One subsection for each entry of `serviceList`, in file order. For each: `slug`,
   `title`, `h1`, `lede`, `price` (from, unit, note), `problem` (title, intro, both lists),
   `deliver` (intro and every item's title and body), `measure` (every item), `steps` (every item
   with its `output`), `extra` if present, `audience` items, `faq` if present, `closing`. Verbatim,
   with the line number where each field starts.
2. **Prices.** Every plan on the pricing page (name, price, unit, `for`, items, note, whether it
   carries the guarantee), and every other place a Rand amount appears in the files above, as a
   table: amount, what it is the price of, `path:line`.
3. **The guarantee.** Every wording of the assessment guarantee or refund, verbatim, with its
   source. Also the definition of a "positive return" if one is given.
4. **How an engagement runs.** Every list of steps (home page, about page, each service, lander),
   verbatim, with what each step produces.
5. **Commitments and policies.** Every statement about: who owns what is built; how a build is
   priced and paid for; who pays for software subscriptions; VAT; where the work is done; how long
   the assessment takes; support and ongoing work; reply times; NDAs; data protection and POPIA;
   human approval of what an AI does; how many clients are taken on. Verbatim, with source.
6. **The company.** Every statement about who Pathfinder is and who does the work (the CTO,
   certifications, programming languages, tools and platforms named), verbatim, with source.
7. **Who it is for.** Every `audience` list, the industries (name, lede or description, and the
   workflows listed for each), and any sentence that says who the service is not for.
8. **Questions and answers.** Every FAQ pair in the files above that sections 1 to 7 did not
   already quote, verbatim, with source.
9. **Contact.** Every value in `src/config.ts` and every email address, URL or phone number in the
   files above. Mark a value `PLACEHOLDER` only if the file itself says so (a comment, or an empty
   string); otherwise quote it as it stands.
10. **Conflicts and gaps.** Every `CONFLICT` you marked, and anything this brief asked for that the
    files do not contain.

## Done when

1. Every `serviceList` entry appears in section 1 (count them and state the count).
2. Every quote carries a `path:line` that a reader can open and find the quoted words at.
3. `git status --short` lists only `briefs/reports/offer-facts.md`.

Reply with a five-line summary: the counts for sections 1, 2 and 8, the conflicts found, and
anything you could not find.
