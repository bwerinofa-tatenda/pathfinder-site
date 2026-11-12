# Report: service offering PDF

## Last output of `node tools/offer-pdf.cjs`

```
TEXT 175/175
PAGES 8
SIZE 3265 KB offer\Pathfinder-Technologies-service-offering.pdf
```

Exit code 0. The 175 units are 151 from `briefs/offer-doc-text.md` (headings, paragraphs, list
items, table cells) and 24 lines of the drawing and its labels. The drawing text is found in
`document.body.innerText`, so no fallback to `textContent` was needed.

## Pages (8, with the cover)

1. Cover: plate with the shade, logo, `Service offering.`, hairline, date and email.
2. What we do; Who this is for (with "When we are not the right choice").
3. Three ways to start (all three routes; the page is full to the last line).
4. What we build: the route table and the services table (all six rows).
5. The closing paragraph of What we build (tools and certifications); How an engagement runs
   (drawing and the paragraph under it).
6. Prices (table and the two closing paragraphs); What you can hold us to, first two cells.
7. The other six commitments; Common questions, first five.
8. Common questions, last five; How to start (three waypoints and the contact line).

## Footer

Drawn with page-margin boxes (`@page { @bottom-left, @bottom-right }`, `counter(page)`). This
Chrome draws them, so the `footerTemplate` was not needed. The cover has none (`@page :first`).
The cover counts as page 1, so the first inner page is numbered 2.

## Departures from the brief

- **Looking at the PDF.** The `Read` tool cannot render PDF pages here (`pdftoppm` is not
  installed). I rasterised the final PDF with `pypdfium2` (Python, already installed) into PNGs in
  the scratchpad, outside the project, and read those with `Read`. I looked at all 8 pages at
  1.4x and zoomed on the route-table rings and the cover. The tool that did this is not in the repo.
- **Forced page breaks (two).** Before "What we build" (so that "Three ways to start" ends its page
  and the two tables sit together) and before "Prices" (without it, Chrome left the section's rule
  alone at the foot of page 5). "How to start" has `break-inside: avoid` so the heading, the three
  waypoints and the contact line stay together.
- **Section rule.** Each section's top rule is a pseudo-element in its own grid row with
  `break-after: avoid`, not a `border-top` on the section, because a border alone could be left at the
  foot of a page. It still looks like a 1px line-strong rule across the full width.
- **Padding instead of margins.** Chrome drops the bottom margin of a grid item that breaks across
  pages, so paragraph and table spacing inside sections is padding.
- **Spacing and column widths I chose** (the brief gives no values): services table columns
  19/33/48 per cent, price table 20/22/58; the second column of the services table is muted, like the
  "Travels through" column of the route table; cell, row and list gaps were tightened so the document
  fits 8 pages and so the services table is not split between pages.
- **Route table.** The line starts at the ring's centre, as on the site (`left: 4px`), so the line
  crosses the right half of the ring. The header labels appear once, above the table; I did not
  repeat hidden per-cell labels as the site does.
- **"What you can hold us to".** The heading sits in the rail and the grid of cells takes the full
  width on the row below it, as the brief says; the cells divide between pages 6 and 7 (between rows,
  never inside a cell).
- **Questions.** The hairline between pairs is the top border of each pair after the first, so one
  hairline shows at the top of page 8, above the first question that moved there.
- **Text check.** A unit passes when it is a substring of the page text; order is not checked. The
  script also fails if the font face is not `loaded`, not only if `document.fonts.check` is false.
  The page count is read from the PDF's `/Count` entry.

## Not working, or worth knowing

- Nothing failed. The PDF is 3.2 MB, almost all of it the cover plate, which Chrome embeds at full
  resolution. It is acceptable for email, but a lighter plate would be needed to go much below that.
- The rings of the route table are small (9px) and, with the line through them, read as hollow dots;
  that matches the site.
- I did not run the script against a deliberately broken page to see `TEXT` fall below the total.

## Fix round

Script output after the fix round (exit 0):

```
TEXT 175/175
PAGES 8
SIZE 3264 KB offer\Pathfinder-Technologies-service-offering.pdf
```

1. **Route table ring (done).** The start ring and the end dot now have `z-index: 1`, so they paint
   over the route line. The ring is a clean white-filled ring with an ink border and no line inside
   it, as the first two stops of "How to start". Checked by zooming on rows 1 to 3 of page 4. The
   filled dot at the right end is unchanged. (This also supersedes the earlier note that the line
   crosses the ring.)
2. **"We build in Make, n8n or Zapier" paragraph (not done, left at the top of page 5).** I took the
   row padding of both tables on page 4 down in even steps (route table rows 1.7/2.7mm to 1.1/1.8mm,
   services rows 2.3mm to 1.6mm, space under the tables 4.5mm to 3.5mm). That was enough room for 2
   of the paragraph's 4 lines, so it split across pages 4 and 5, which is worse. Making room for the
   other 2 lines (about 11mm) needed more than this, and at 1.1mm the route table was already
   cramped (each row's text sat right under its line). I put the padding back to the first-pass
   values, so the paragraph is whole at the top of page 5 again, as before.
3. **"What you can hold us to" (done).** The section has `break-before: page`, so page 6 holds
   Prices alone. Its heading has `grid-column: 1 / -1` (class `wide`), so it runs across the full
   width on one line. The row gap between the cells went from 6mm to 4.5mm. The questions already
   break between pairs only, never inside one. The document stays at 8 pages and "How to start"
   stays whole on page 8 with its heading, the three stops and the contact line.

Pages now:

1. Cover.
2. What we do; Who this is for.
3. Three ways to start.
4. What we build: route table and services table (all six rows).
5. The "We build in Make, n8n or Zapier" paragraph; How an engagement runs (drawing and the
   paragraph under it).
6. Prices (table and the two closing paragraphs), alone; about a third of the page is empty.
7. What you can hold us to (heading and all eight cells); Common questions 1 to 4.
8. Common questions 5 to 10; How to start (three waypoints and the contact line), ending just above
   the footer.

## Font fix

Edge ran letters together because Chrome had embedded all 16 fonts as Type 3 glyph pictures (it can't embed a variable font). The page now loads eight static Archivo instances, one per weight and width it uses, and Chrome embeds them as real TrueType fonts.

- `tools/offer-fonts.py` makes the instances from the variable woff2 with fontTools (needs brotli; run only when the font or the list changes) and writes `offer/fonts/archivo-<weight>-<width>.ttf`. The `.ttf` files are part of the deliverable, so the PDF build needs no Python.
- `offer/service-offering.html` has eight `@font-face` rules under the family `Archivo`, each with its exact weight and width. The family name changed from `Archivo Variable` in every `font-family`. No weight, width, size or wording changed.
- `tools/offer-pdf.cjs` checks the family name and now fails the build when (a) a text node's computed weight and width has no matching `@font-face`, or (b) the PDF holds a Type 3 font. It prints `FONTS <n> embedded, 0 Type3`.

Result of `node tools/offer-pdf.cjs` (exit 0):

```
TEXT 174/174
PAGES 8
SIZE 2965 KB
FONTS 8 embedded, 0 Type3
```

Before the fix the PDF held 16 Type 3 fonts and no `/FontFile2`. The PDF is 3,035,709 bytes (2,965 KB), down from 3,333,373 bytes (3,255 KB); `offer/fonts` is 8 files of about 40.8 KB each, 326,000 bytes in all (324 KB on disk).

Checks: with one `font-stretch: 104%` rule changed to 110%, the build failed with "a text node uses weight 540 at width 104% and no @font-face has it" and the PDF had 7 fonts; restored, it passes again. The Type 3 regex found 16 in the previous PDF and 0 in the new one. All eight pages were rasterised and compared side by side with the previous render: same layout, same line breaks, same page breaks; only glyph edges differ.
