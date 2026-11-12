# S1: site changes the owner asked for (2026-11-12)

You are making four sets of edits to a static Astro site. The wording is decided and given below;
do not rewrite it. This brief stands by itself.

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`
(branch `revamp`).

## Rules

- Edit only the files named below. No other file, no refactoring, no formatting changes, no
  improvements to nearby code.
- No git writes, no build, no `npm install`, no starting or stopping servers, no browser. The
  dispatching session builds and commits.
- Read a file with Read before you edit it. Search with Grep. Never open `.env.prod` or
  `.env.staging`.
- The source uses the typographic apostrophe (’) in copy. Keep it in every string you touch.
- No en dash, no double hyphen as a dash, no em dash in any copy you write.
- The line numbers are from the tree at the commit that added this brief. Find each string by its
  words, not by its number.
- If something here does not match what you find, stop that item, leave the file as it was, and
  say so in the report. Do not guess.

## 1. Prices

New prices: assessment R15,000; builds from R35,000; revenue engine audit R12,000; fractional AI
lead from R15,000 a month; support from R2,500 a month. Change the figure only. Where the site
says "from" today, it keeps saying "from".

`src/pages/pricing.astro`

- `plans`: `price: 'R5,000'` to `'R15,000'`; `price: 'R10,000'` to `'R35,000'`;
  `price: 'R3,000'` to `'R12,000'`; `price: 'R2,000'` to `'R15,000'`.
- The fractional plan's `note`: `starts from R250 a month` to `starts from R2,500 a month`.
- FAQ "How is a build priced and paid for?": `from R10,000` to `from R35,000`.
- FAQ "What does the fractional AI lead include?": `from R2,000 a month` to
  `from R15,000 a month`, and `from R250 a month` to `from R2,500 a month`.
- The `description` prop of `<Base>`: the four figures, in the same way (`from R5,000` to
  `from R15,000`, `from R10,000` to `from R35,000`, `from R3,000` to `from R12,000`,
  `from R2,000 a month` to `from R15,000 a month`).
- The `lede` prop of `<PageHero>`: `starts at R5,000` to `starts at R15,000`, and
  `from R10,000` to `from R35,000`.

`src/data/services.ts`

- Line 28, `description` of the assessment: `From R5,000` to `From R15,000`.
- Line 32: `from: 'R5,000'` to `from: 'R15,000'`.
- Lines 111, 195, 277, 361, 435: each `from: 'R10,000'` to `from: 'R35,000'` (five places).
- Line 505, `description` of revenue operations: `from R3,000` to `from R12,000`.
- Line 509: `from: 'R3,000'` to `from: 'R12,000'`.
- Line 583, FAQ "What does it cost?": `starts from R3,000` to `starts from R12,000`.

`src/components/Lander.astro`

- Line 25, in `facts`: `'From R5,000'` to `'From R15,000'`.
- Line 45, FAQ "How much does it cost?": `From R5,000` to `From R15,000`.
- Line 60, the hero lede: see section 2, which replaces the whole sentence.

Leave the blog alone. `src/content/blog/accounts-payable-automation-xero-sage.md` and
`src/content/blog/estimate-automation-payback.md` carry Rand figures that are examples, not
Pathfinder's prices.

## 2. Remove the assessment guarantee

The owner has withdrawn the guarantee (a refund when fewer than five opportunities have a positive
return). Remove every statement of it.

`src/components/CtaBand.astro`

- Remove `guarantee?: boolean;` from `Props`, `guarantee = true,` from the destructuring, the
  whole `{guarantee && ( … )}` block, and the `.cta-guarantee { … }` style rule.

`src/pages/index.astro`

- Line 232: `<CtaBand guarantee={false} />` becomes `<CtaBand />`.

`src/pages/pricing.astro`

- Remove the line `guarantee: true,` from the first plan.
- Remove the line that starts `{p.guarantee && <p class="plan-note"><strong>If we find fewer than
  five`.
- Remove the style rule `.plan-note strong { … }`; nothing else uses it once that line is gone.
  Check with Grep before you remove it, and keep it if something else does.
- Remove the FAQ entry whose `q` is `'How does the guarantee work?'`.

`src/data/services.ts`

- Line 95: remove the FAQ entry whose `q` is `'How does the guarantee work?'`.

`src/components/Lander.astro`

- In `facts`, replace the third entry
  `{ value: 'Five or more', label: 'opportunities with a positive return, or your fee back' },`
  with
  `{ value: 'Credited in full', label: 'against your first build with us' },`
- Line 60, the hero lede, becomes exactly:
  `A costed roadmap in about a week, for a fixed fee from R15,000, credited in full against your first build with us.`
- Lines 131 to 134: remove the whole `<div class="guarantee"> … </div>` block (the `h3` and the
  `p` inside it). The `<h2>Questions before you book</h2>` above it stays.
- Remove the two style rules `.guarantee { … }` and `.guarantee p { … }`.
- Line 143: remove the line `guarantee={false}` from the `<CtaBand … />` call.

`src/pages/ai-audit-south-africa.astro` and `src/pages/automation-agency-south-africa.astro`

- In each `description` prop, the last sentence
  `A costed roadmap in about a week, from R5,000, or you don't pay.` becomes
  `A costed roadmap in about a week, from R15,000.`

`src/pages/terms.astro`

- Remove the heading `<h2>Our guarantee</h2>` and the paragraph under it (lines 17 and 18), with
  the blank line that separated them from the next heading, so the spacing matches the other
  sections.

## 3. Remove the programming languages

The owner: Pathfinder is language agnostic, so no language is named.

- `src/pages/company/about.astro` line 16, the `body`: `and we write Python, C# or SQL when a
  no-code tool isn’t the right fit.` becomes `and we write custom code when a no-code tool isn’t
  the right fit.`
- `src/pages/company/careers.astro` line 10, the `body`: `and in Python, C# or SQL when the job
  needs code.` becomes `and in custom code when the job needs it.`
- `src/pages/company/careers.astro` line 16: `'Developers comfortable with APIs, data and at least
  one of Python, C# or SQL',` becomes `'Developers comfortable with APIs and data, who can write
  code when a no-code tool isn’t enough',`
- `src/pages/index.astro`, the `stack` list: `{ term: 'Data', tools: 'Airtable, SQL' },` becomes
  `{ term: 'Data', tools: 'Airtable' },`, and the line `{ term: 'Code', tools: 'Python, C#' },`
  is removed.

Leave the blog alone here too: `what-an-ai-automation-agency-does.md` and `make-zapier-or-n8n.md`
name languages as tools of the trade.

## 4. Add the Enterprise tier to the pricing page

`src/pages/pricing.astro`. The tier has no price, only a contact button. It is one wide card
under the four plan cards, not a fifth column.

Put this directly after the closing `</div>` of `<div class="plans">` and before
`<p class="plans-note">`:

```astro
      <article class="card plan-enterprise">
        <div class="plan-enterprise-copy">
          <h2 class="plan-name">Enterprise custom builds</h2>
          <p class="plan-for">For work that spans several teams, systems or sites. We scope it with you and quote a fixed price in writing.</p>
        </div>
        <a class="btn btn-secondary" href="/contact">Contact us</a>
      </article>
```

Add these rules to the page's `<style>` block, after the `.plan-note` rule:

```css
  /* The tier without a price: one wide card under the four plans. */
  .plan-enterprise { margin-top: 16px; padding: 28px; flex-direction: row; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px 32px; }
  .plan-enterprise-copy { display: grid; gap: 10px; max-width: 62ch; }
  .plan-enterprise .plan-name { min-height: 0; }
```

`.card` (in `src/styles/`) is `display: flex; flex-direction: column`, which is why the row
direction is set here. Check that `.plan-name`'s `min-height: 2.4em` is the only rule on it that
needs undoing for a one-line heading. Do not change `.card`, `.plan` or any shared style.

## Done when

Run each as a Grep over `src` (not over `src/content/blog`) and put the result in the report:

1. `R5,000|R10,000|R3,000|R2,000|R250\b`: no match outside `src/content/blog`.
2. `guarantee|refund the|fee back|you don't pay|you don’t pay|fewer than five|at least five|Five or more`:
   no match outside `src/content/blog`, except `terms.astro`'s sentence "we can't guarantee that
   it always will be", which stays.
3. `Python|C#|\bSQL\b`: no match outside `src/content/blog`.
4. `Enterprise custom builds`: one match, in `src/pages/pricing.astro`.
5. `R15,000|R35,000|R12,000|R2,500`: list every match with its file and line.
6. `git status --short` lists only the files this brief names, plus your report.

## The report

Write `briefs/reports/s1.md`: for each of the four sections, the files changed and anything you
did not do, with the reason; then the six results above. Reply with a five-line summary: what
changed, what you could not do, and anything that did not match the brief.
