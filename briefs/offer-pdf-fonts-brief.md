# Embed real fonts in the service offering PDF

This brief stands by itself. Project root:
`C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site` (branch `revamp`).

## The fault

Opened in Microsoft Edge, some letters of `offer/Pathfinder-Technologies-service-offering.pdf` run
together. The cause is measured, not guessed: the PDF holds 16 fonts and every one is
`/Subtype /Type3`, with no `/FontFile2`. Chrome cannot embed a variable font, so it draws each
glyph as a small vector picture (Type 3). Edge's PDF engine renders Type 3 glyphs without the
hinting and positioning it gives real fonts, so adjacent letters merge at screen sizes.

A test page that used a static instance of Archivo (weight 520, width 108%, made with fontTools)
printed as `CIDFontType2` with one `/FontFile2`: a real embedded TrueType font. So the fix is to
give the page static fonts, one per weight and width it uses.

## The weights and widths in use

Measured from the computed style of every text node in `offer/service-offering.html`:

| Weight | Width |
| --- | --- |
| 400 | 100% |
| 500 | 100% |
| 560 | 100% |
| 600 | 100% |
| 540 | 104% |
| 560 | 104% |
| 600 | 104% |
| 520 | 108% |

## What to do

1. **`tools/offer-fonts.py`.** Reads
   `node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2` (axes
   `wght` 100 to 900, `wdth` 62 to 125), and for each row of the table writes a static instance
   with `fontTools.varLib.instancer.instantiateVariableFont(font, {"wght": w, "wdth": d})`, saved
   as plain TrueType (`flavor = None`) to `offer/fonts/archivo-<weight>-<width>.ttf`. The list of
   instances is one constant at the top of the script. Its header comment says it needs fontTools
   and brotli (the WOFF2 decoder), and that it runs only when the font or the list changes.
   - fontTools is installed. brotli is not installed globally and must not be: it is in
     `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\pylib`.
     Run the script with that folder on `PYTHONPATH`. Give Python Windows paths (in Bash,
     `cygpath -w`); a `/c/...` path fails on save.
   - The generated `.ttf` files are part of the deliverable, so the PDF build never needs Python.
2. **`offer/service-offering.html`.** Replace the one variable `@font-face` with eight, one per
   file, each declaring its exact `font-weight` and `font-stretch`, all under the family name
   `Archivo`. Change every `font-family` in the page from `"Archivo Variable"` to `Archivo`. Change
   no weight, width, size or other style: the page must look the same.
3. **`tools/offer-pdf.cjs`.** Update the font check to the new family name. Add two checks that
   fail the build (non-zero exit, with a message):
   - after `page.pdf`, the PDF contains `/Subtype /Type3` (print how many);
   - before `page.pdf`, a text node's computed weight and width has no matching `@font-face`
     (walk the text nodes as the table above was measured; compare against the faces in
     `document.fonts`). Print each missing combination. This stops a later style change from
     silently falling back to the nearest face.
   Print one line `FONTS <n> embedded, 0 Type3` (count `/FontFile2` entries).
4. Run `node tools/offer-pdf.cjs`. Rasterise every page (as you did before, with pypdfium2 into the
   scratchpad) and compare each with the previous render: the pages must look the same, apart from
   anti-aliasing. Look at all eight.

## Rules

- Write only `tools/offer-fonts.py`, `offer/fonts/*.ttf`, `offer/service-offering.html`,
  `tools/offer-pdf.cjs`, the PDF (the script writes it) and a new section "Font fix" at the end of
  `briefs/reports/offer-pdf.md`.
- No wording changes. No git writes. No `pip install` into the global Python, no `npm install`.
  No servers; the only browser is the one the build script starts and closes. No web access.
  Never open `.env.prod` or `.env.staging`.
- Create files with the Write tool, not with a Bash heredoc.

## Done when

- `node tools/offer-pdf.cjs` exits 0 and prints `TEXT 174/174`, `PAGES 8` and
  `FONTS <n> embedded, 0 Type3` with n of at least 1.
- You have looked at all eight pages and they match the previous render.
- `git status --short` lists only the files named under Rules.

Reply with the script's output, the size of the PDF and of the `offer/fonts` folder, and anything
that differs from the previous render.
