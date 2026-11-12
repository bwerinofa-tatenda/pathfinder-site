# Build the service offering as a branded PDF

You are building a designed A4 PDF from text that is already written and checked. You do not write
or change any wording. This brief stands by itself.

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`
(branch `revamp`).

The readers are business owners in South Africa and the people who introduce them to Pathfinder.
The PDF goes out as an email or WhatsApp attachment, so it has to look like the work of a careful
technology firm on a laptop screen and on paper.

## Rules

- Write only these files: `offer/service-offering.html`, `tools/offer-pdf.cjs`,
  `offer/Pathfinder-Technologies-service-offering.pdf` (the script writes it) and
  `briefs/reports/offer-pdf.md`. Change nothing else, and nothing under `src/`.
- No git writes. No `npm install`. No `astro build`, no dev server, no studio server, no other
  long-running process: the machine is short of memory. The only browser you start is the one
  headless Chrome inside `tools/offer-pdf.cjs`, and the script closes it before it exits.
- No web access. Never open `.env.prod` or `.env.staging`.
- Read files with Read and search with Grep.
- The wording is fixed. Every sentence comes from `briefs/offer-doc-text.md`, below its first `---`
  line, word for word. Do not add headings, labels, captions, taglines or summaries of your own.
  The only text you may add is listed under "Text that is not in the snapshot".

## Sources

- `briefs/offer-doc-text.md`: the text. The block in square brackets that starts `[Drawing.`
  describes the drawing; you draw it (see "The drawing") and do not print the description.
- `DESIGN.md`: the design system. Read all of it first. Its rules bind this document too, and the
  list under "What a generated page looks like, and this one must not" is a list of things that
  must not appear.
- `src/styles/global.css`: the token values and the shared styles (`.route`, `.rule-list`,
  `.cells`, `.ticks`, `.label`). Copy values from it; do not import it.
- `src/components/Logo.astro`: the logo mark (an SVG) and the wordmark styles.
- `src/components/RouteTable.astro` and `src/components/Steps.astro`: how the site sets a route
  table and a sequence of steps.
- `src/assets/plates/cta.webp`: the cover image (3200 by 1400, a contour landscape with a route).
- `node_modules/@fontsource-variable/archivo/wdth.css` and
  `node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2`: the typeface.
  Copy the `@font-face` declaration for the `latin` subset from `wdth.css` and point its `src` at
  the file with a relative path from `offer/`.
- `tools/shot.cjs`: shows how this project starts Chrome through `playwright-core` (the `require`
  path and the `executablePath`). Use the same two paths.

## What to build

### 1. `offer/service-offering.html`

One static HTML file: `<html lang="en-ZA">`, a `<title>` of
`Pathfinder Technologies: service offering`, all CSS in one `<style>` element, no JavaScript, no
external requests. Images and the font load by relative path (`../src/assets/plates/cta.webp`,
`../node_modules/...`). Use typographic apostrophes (’) in the text, as the site does.

**Page.** A4 portrait. `@page { size: A4; margin: 18mm 18mm 20mm; }` and
`@page :first { margin: 0; }`. Inner pages carry a footer made with page-margin boxes: bottom left
`Pathfinder Technologies, service offering`, bottom right the page number, both 8pt in
`#4d6073`. The cover has no footer. If Chrome does not draw the margin boxes, use the
`footerTemplate` of `page.pdf` instead and say so in the report.

**Colour.** Only the tokens of `DESIGN.md`: ink `#0a1c2e`, white, mist `#edf1f5`, line `#d8e0e8`,
line-strong `#aebccb`, muted `#4d6073`, muted-on-ink `#a3b8cb`, ink-line `#1f3a54`, signal-deep
`#c2410c`, and the route gradient on light `linear-gradient(90deg, #f7941d, #e8500e)`. The signal
colours appear only on route lines and their end markers. No other colour, no shadow, no gradient
other than the route line and the shade under the cover image.

**Type.** Archivo Variable only. Body 10pt, line height 1.55, ink. Secondary text muted. Headings
weight 520, `font-stretch: 108%`, letter-spacing -0.03em, `text-wrap: balance`. Sentence case,
left-aligned, nothing centred, no all-caps, no letter-spaced labels, no eyebrow above a heading,
no arrow glyphs, no middle dots, no printed step numbers. `hyphens: none`. `orphans: 2; widows: 2`.

**Cover (page 1).** A full-bleed ink page, 210mm by 297mm, then a page break.
- The plate fills the top 150mm at full width (`object-fit: cover`), with a shade over its lower
  40mm that fades to ink so the image has no hard bottom edge.
- The logo sits over the plate at 18mm from the top and left, in white: the mark about 9mm high
  and the wordmark `Pathfinder Technologies` at 12pt, weight 600.
- The title `Service offering.` (with the full stop) at about 44pt, white, left edge at 18mm, about
  170mm from the top.
- Along the bottom, 18mm from the edges: a hairline in `#1f3a54`, and under it `November 2026` on
  the left and `hello@pathfinder-technologies.io` on the right, 9pt, muted-on-ink.
- Nothing else on the cover.

**Inner pages.** White. The content area is 174mm wide. Each of the nine sections (the `##`
headings of the snapshot) starts with a 1px rule in line-strong across the full width, and sections
are separated by about 11mm.
- The section heading (H2, about 17pt) sits in a left rail 46mm wide. The text sits in a content
  column 120mm wide to its right (8mm gap). Later paragraphs, lists and H3s of the same section
  stay in the content column. Tables, the route table, the drawing and the commitments grid take
  the full 174mm.
- The first sentence of "What we do" is set as a lede: 13pt, line height 1.45.
- H3 (the `###` headings): 12pt, weight 560, `font-stretch: 104%`.
- The bullet list under "Who this is for" and the two lists under "Three ways to start" use the
  small ring marker of `.ticks`.
- **The first table of "What we build"** (Starts as, Travels through, Arrives as) is set like the
  site's `RouteTable`: three columns in the ratio 3 to 5 to 4, column names as small labels above
  (8.5pt, weight 500, muted), and each row under a route line (a ring at the left end, the route
  gradient line, a filled dot in signal-deep at the right end). First column 12pt weight 540,
  second column muted, third column weight 500.
- **The services table and the price table** are ruled tables without boxes: a line-strong rule
  above the header, a hairline (line) under each row, no vertical lines, no fill, no zebra. Header
  cells are small labels as above. The first column is weight 560. In the price table the price is
  weight 560 with `font-variant-numeric: tabular-nums`. Text in these tables is 9pt to 9.5pt.
- **"What you can hold us to"** is a two-column grid of ruled cells (the site's `.cells`): each
  cell has a line-strong rule on top, the first sentence of the commitment as its title (weight
  560, with its full stop) and the rest of the commitment as its body (muted).
- **"Common questions"**: each question in weight 560 with its answer under it, a hairline between
  pairs, in the content column.
- **"How to start"**: the three numbered parts of the call are a sequence, so set them as three
  waypoints on one horizontal route line across the full width, as `Steps.astro` does above 900px
  (a ring for the first two stops, a filled dot for the last, the text of each part under its
  stop). Do not print the numbers. The contact line that follows is set at lede size, and the
  email address is a `mailto:` link in ink with a line-strong underline.

**The drawing** ("How an engagement runs"). An inline `<svg viewBox="0 0 760 684">` at the full
174mm, with `role="img"` and an `aria-label` of the drawing's title. Its title, `Every route starts
with a free call, and the price is fixed before work starts`, is the first text inside the SVG
(15 units, weight 600). Geometry, in viewBox units; every box has `rx="4"`:

| Box | x, y, width, height | Lines of text (centred on the box) |
| --- | --- | --- |
| Call | 270, 60, 220, 56 | `Free 30-minute call` / `with our CTO` |
| Ready-made | 24, 156, 220, 72 | `Ready-made agent` / `Scope and price set in advance` / `No assessment needed` |
| Assessment | 270, 156, 220, 72 | `AI Readiness Assessment` / `Usually about a week, fixed fee` / `Each opportunity valued in Rand` |
| Scope (the emphasised box) | 270, 268, 220, 72 | `Scope, price and timeline` / `fixed in writing` / `before any work starts` |
| Build | 270, 380, 220, 72 | `Build in stages` / `Tested on your real work` / `Paid as each part goes live` |
| Go live | 270, 492, 220, 56 | `Go live` / `Your team trained` |
| Measure | 270, 588, 220, 72 | `Measure and support` / `Checked against the baseline` / `Then monitoring and fixes` |

In each box the first line is the name (13 units, weight 600, baseline 24 below the box top) and
the other lines are 11.5 units, muted, at 40 and 56 below the box top.

Connectors, each ending in a small arrowhead: `M380 116V156`, `M270 88H134V156`,
`M490 88H724V304H490`, `M380 228V268`, `M380 340V380`, `M380 452V492`, `M134 228V520H270`,
`M380 548V588`.

Labels beside connectors, 11.5 units, muted: `for a standard job` centred at x 202, y 78;
`not sure where to start` starting at x 390, y 141; `If you already know the process,` centred at
x 607, y 62 and `skip the assessment` centred at x 607, y 78.

Styling: boxes have no fill and a 1.25 stroke in line-strong. The emphasised box is filled ink with
its name in white and its other lines in muted-on-ink. Connectors and arrowheads are muted, 1.25
wide. Do not use the signal colour in the drawing.

**Page breaks.** A table row, a commitment cell, a question with its answer, the drawing and a
route-table row never split across pages. A heading never sits at the bottom of a page without the
text that follows it. Do not start every section on a new page: let the sections flow, and add a
forced break only where it removes a bad split or a page that ends more than a third empty. The
document should come to 7 or 8 pages with the cover.

### 2. `tools/offer-pdf.cjs`

`node tools/offer-pdf.cjs` from the project root:

1. Starts headless Chrome through `playwright-core` (paths as in `tools/shot.cjs`), opens
   `offer/service-offering.html` by its `file://` URL, waits for `document.fonts.ready`, and fails
   with a message if Archivo did not load (`document.fonts.check('10pt "Archivo Variable"')`) or if
   the cover image has a `naturalWidth` of 0.
2. Runs the text check below and prints `TEXT <found>/<total>` and each missing unit.
3. Writes `offer/Pathfinder-Technologies-service-offering.pdf` with
   `page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true })`,
   prints the number of pages and the file size, and closes the browser.
4. Exits with a non-zero code if a unit is missing or a resource failed.

**The text check.** Read `briefs/offer-doc-text.md`, drop everything up to and including its first
`---` line, and drop the drawing block (from the line that starts `[Drawing.` to the line that ends
with `]`) and the `# ` title line. Split the rest into units: each paragraph, each list item, each
heading, each table cell (skip the `| --- |` rows). Strip the markdown marks (`#`, `- `, `1. `,
`> `, `**`, the cell pipes). Take the page's `document.body.innerText`. Normalise both sides the
same way: typographic apostrophes and quotes to straight ones, non-breaking spaces to spaces, runs
of white space to one space. Every unit must be found in the page text. Then check the same way
that every line of text listed in the drawing table and its labels above is in the page text.

### 3. Look at what you made

After each render, open the PDF with Read (it shows PDF pages) and look at every page. Fix what you
see: text that overflows its box or the page, a table row cut by a page break, a heading stranded
at the bottom of a page, a label that touches a line in the drawing, a nearly empty page, a
missing font (a serif face means Archivo did not load), a cover image that does not fill its band.
Render and look again until every page is clean.

## Text that is not in the snapshot

Only these: `Service offering.` on the cover; `November 2026` on the cover; the wordmark
`Pathfinder Technologies` in the logo; the footer line `Pathfinder Technologies, service offering`
and the page numbers; the email address on the cover (it is in the snapshot's last section).

## Done when

1. `node tools/offer-pdf.cjs` exits 0 and prints `TEXT n/n` with the two numbers equal.
2. You have looked at every page of the final PDF and found none of the faults listed above.
3. `git status --short` lists only the four files named under Rules (the `offer/` folder and the
   report may show as untracked).

## The report

Write `briefs/reports/offer-pdf.md`: the last output of the script; the number of pages and what is
on each; how the footer is drawn (margin boxes or the footer template); every place where you
departed from this brief and why; anything you could not make work.

Reply with five lines: the script's last output, the page count, the departures from the brief,
and anything unfinished.
