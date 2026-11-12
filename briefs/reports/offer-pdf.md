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
