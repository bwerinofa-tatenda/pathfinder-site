# Fact check of the service offering document

You are checking a client-facing document against the facts it was written from. You do not rewrite
it. The dispatching session applies the fixes. This brief stands by itself.

Project: `C:\Users\Tatenda Bwerinofa\Projects\automationsandintegrations\pathfinder-site`
(branch `revamp`).

## Rules

- Read-only, apart from the one report file. No edits to any other file, no git writes, no build,
  no `npm install`, no starting or stopping servers, no browser, no web access.
- Read files with Read and search with Grep. Never open `.env.prod` or `.env.staging`.
- Do not judge whether a claim is true in the world and add nothing from your own knowledge. The
  only question is whether the sources below carry it.

## The files

- `briefs/offer-doc-text.md`: the document's text. Check everything below its first `---` line,
  including the table cells and the bracketed description of the drawing.
- `briefs/reports/offer-facts.md`: the fact sheet. Every line of it quotes the site with a
  `path:line`. This is the source for every claim except the two kinds named next.
- `briefs/pricing-recommendation.md`: the source for the five prices R15,000 (assessment), from
  R35,000 (custom build), R12,000 (revenue engine audit), from R15,000 a month (fractional AI
  lead) and from R2,500 a month (support). The site and the fact sheet still show older, lower
  prices; that difference is deliberate and is not a finding.
- The site files under `src/`, only to confirm a quote when the fact sheet is ambiguous.

## What to do

Go through the document one sentence, list item or table cell at a time. For each claim, find the
line of the fact sheet that carries it and give one verdict:

- `SUPPORTED`: the fact sheet says it. Cite the fact sheet line and the `path:line` it quotes.
- `STRONGER`: the fact sheet says something weaker, narrower or conditional (for example the site
  says "usually" or limits a statement to one service, and the document states it for everything).
  Quote both.
- `UNSUPPORTED`: no line carries it. Say what the nearest line says.
- `CONFLICT`: the fact sheet carries two wordings and the document uses one. Name the one used.
- `PRICE`: one of the five prices above. Check that the figure matches
  `briefs/pricing-recommendation.md` and is the same everywhere in the document.
- `NEW-OFFER`: a statement about the ready-made WhatsApp agent (its scope, "from R12,000", "no
  assessment needed", the provider's message fees). This offer is new and is not on the site, so
  it cannot be `SUPPORTED`. For each such statement say only whether the site says anything that
  contradicts it, and quote the nearest line.

Then four mechanical checks on the document text:

1. Every Rand amount, listed with every place it appears. Flag any amount that differs between two
   places.
2. Spelling: any American spelling (the document uses South African and British spelling), and any
   en dash, any double hyphen used as a dash, any em dash.
3. Any client name, testimonial, results figure or statistic. There should be none.
4. Any statement about rewards, commission or referral fees. There should be none.

## The report

Write `briefs/reports/offer-check.md`:

1. A summary: the count for each verdict.
2. Every claim that is not `SUPPORTED` or `PRICE`, in document order: the document's words, their
   line in `briefs/offer-doc-text.md`, the verdict, the source quote with its `path:line`, and one
   line on what would make the claim match the source.
3. The four mechanical checks, each with its findings or the word "none".
4. A table of the `SUPPORTED` claims: document line, a few words of the claim, fact sheet line,
   `path:line`. One row each, no prose.

## Done when

1. Every sentence, list item and table cell of the document has a verdict.
2. `git status --short` lists only `briefs/reports/offer-check.md`.

Reply with a five-line summary: the verdict counts, the three most serious findings, and anything
you could not check.
