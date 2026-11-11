# R2 fixes: after the review of the inner pages

`briefs/r2-inner-pages.md` is done and committed (`f62fc9f`). The dispatching session has looked at
its pages at 1440, 900 and 390 wide. Four things change. This brief stands by itself: you do not
need the earlier conversation to carry it out.

## Rules

- No `git commit`, `git add`, `git stash`, `git checkout`, and no `npm run build` or `npm install`.
- Do not start or stop any server. The dev server at `http://127.0.0.1:8760` answers; if it stops
  answering, stop and say so in your report.
- Read files with Read, search with Grep, edit with Edit. Never open `.env.prod` or `.env.staging`.
- No new copy and no copy edits. Every fix below is markup or CSS.
- Touch only the files each fix names.
- Screenshots: `node tools/shot.cjs <url> <out.png> [--w=1440] [--h=900] [--full] [--sel="<css>"]`,
  one browser job at a time. Save them in
  `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\r2\`
  with names that start `fix-`, and open each one with Read before you call a fix done.

## Fix 1. The lander hero text must be readable over its plate

Files: `src/components/Lander.astro`, `src/pages/automation-agency-south-africa.astro`.

Two defects.

1. `/automation-agency-south-africa` passes `plate="operational-automation"`. That plate is a mist
   (light) plate, and the hero sets white text on it: at 900 wide the lede and the note under the
   buttons can't be read, and the menu button sits on grey. The hero needs an ink plate. Change
   the prop to `plate="revenue-operations"`. The plate themes are in `src/visuals/scenes.ts`
   (second argument of `plate(...)`); do not edit that file.
2. On both landers the shade is too thin. On `/ai-audit-south-africa` at 1440 the orange route
   runs under the "What you get" button and the contours compete with the lede.

In `Lander.astro`:

- Change the comment on the `plate` prop to
  `// an ink plate, shown behind the hero copy; the copy is white, so a mist plate can't be used`.
- Replace the `.lander-shade` rule with:

```css
  /* Under 901px the copy runs the full width of the band, so the shade is flat. From 901px the
     copy keeps to the left and the shade thins towards the right, where the plate shows. */
  .lander-shade {
    position: absolute;
    inset: 0;
    background: rgba(10, 28, 46, 0.88);
  }
  @media (min-width: 901px) {
    .lander-shade {
      background: linear-gradient(90deg, rgba(10, 28, 46, 0.97) 0%, rgba(10, 28, 46, 0.9) 50%, rgba(10, 28, 46, 0.5) 100%);
    }
  }
```

Check: both landers at `--w=1440 --h=900`, `--w=900 --h=900` and `--w=390 --h=844` (no `--full`).
Every line of the hero copy reads cleanly, nothing bright sits under a button, and the plate is
still visible on the right at 1440.

## Fix 2. `.cells` leaves dead space under its last row

File: `src/styles/global.css`, the `.cells` rules (about line 321).

Each cell carries `clamp(36px, 4vw, 56px)` of bottom padding, so every grid ends with that much
empty space before the section's own padding. Move the space between the rows:

```css
.cells {
  display: grid;
  grid-template-columns: repeat(var(--cols, 2), minmax(0, 1fr));
  gap: clamp(36px, 4vw, 56px) clamp(32px, 4vw, 64px);
}
.cells > * {
  display: grid;
  gap: 12px;
  align-content: start;
  border-top: 1px solid var(--rule-strong);
  padding-top: 24px;
}
.cells > * p { color: var(--fg-muted); }
/* Whatever follows the grid keeps the distance the row gap gives the rows. */
.cells + * { margin-top: clamp(36px, 4vw, 56px); }
```

The two media queries under it stay as they are.

Check, each at `--w=1440 --full` and `--w=390 --full`: `/` (the principles section),
`/company/about` (the four cells on ink and the governance line under them), `/company/careers`,
`/contact`, `/ai-audit-south-africa`, `/services/ai-agents`, `/use-cases/financial-services` (the
line "Each workflow keeps a full audit trail." under its cells). Rows of a grid are still
separated, an element that follows a grid sits as far below it as before, and no grid is followed
by a gap larger than the section padding.

## Fix 3. The services list on a phone

File: `src/pages/services/index.astro`, scoped styles.

At 390 wide each row keeps a 96px plate beside the text, which leaves the text a column of about
230px. Under 560px drop the plate from the six rows (the assessment block above keeps its plate).
Add after the existing `max-width: 859px` block:

```css
  @media (max-width: 559px) {
    .row { grid-template-columns: minmax(0, 1fr); grid-template-areas: 'text' 'price'; }
    .row-plate { display: none; }
  }
```

Check: `/services` at `--w=390 --full` and `--w=600 --full`. At 390 the rows are title, text and
price at full width; at 600 the plate is back.

## Fix 4. The "next step" band on the contact page

File: `src/pages/contact.astro`.

The mist section that holds the three cells (line 60) is three short cells inside a full-height
section. Give that section a class `next` and, in the page's scoped styles:

```css
  .next { padding-block: clamp(56px, 6vw, 88px); }
```

Check: `/contact` at `--w=1440 --full` and `--w=390 --full`.

## Done when

1. Every page named above returns 200 and its screenshot run prints no `OVERFLOW` and no `ERRORS`.
2. You have opened every `fix-` screenshot with Read and each check above holds.
3. `git status --short` lists only `src/components/Lander.astro`,
   `src/pages/automation-agency-south-africa.astro`, `src/styles/global.css`,
   `src/pages/services/index.astro`, `src/pages/contact.astro` and `briefs/reports/r2.md`.

## Report back

Append a section `## Fixes (briefs/r2-fixes.md)` to `briefs/reports/r2.md`: for each fix, what
changed, the screenshot you checked it against, and anything you did differently and why. Say
plainly if a check did not hold. Reply with a five-line summary.
