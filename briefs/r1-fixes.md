# R1 fixes: after the review of the home page

You were carrying out `briefs/r1-foundation-home.md` and were stopped by a usage limit before you
wrote your report. Everything you changed is still in the working tree, uncommitted. The
dispatching session has looked at the home page at 390, 768, 1024, 1280, 1366, 1440 and 1920 wide.
The build is good. Three things change, then you finish the brief.

The rules of `briefs/r1-foundation-home.md` still hold: no `git commit`, `git add`, `git stash`,
`git checkout` or `npm run build`; do not start or stop any server (the dev server at
`http://127.0.0.1:8760` still answers; if it stops answering, stop and say so in your report); read
with Read, search with Grep, edit with Edit; no new copy.

## Fix 1. The stuck nav is solid ink (`src/components/Nav.astro`)

Over a white or mist section the bar at 86% opacity turns slate grey. The brief asked for that
translucency; it was the wrong call. Make the stuck bar opaque:

- `.nav.is-stuck { background: var(--ink); border-bottom-color: var(--ink-line); }` and no
  `backdrop-filter` anywhere in the file.
- In the `max-width: 1120px` block, delete the `.nav.is-stuck` rule and the comment about
  `backdrop-filter`, and reduce `.nav.is-menu-open` to `background: var(--ink);
  border-bottom-color: var(--ink-line);`.
- Correct the comment above `.nav` ("clear until the page scrolls, then a solid ink bar").

Check: `--sel="main > section:nth-of-type(2)"` at 1440. The bar is the same ink as the footer.

## Fix 2. The hero copy is in the flow and the headline keeps four lines (`src/pages/index.astro`)

Two defects, one cause. The copy is absolutely positioned at the foot of a band that is exactly one
screen tall, so on a short laptop screen (1366 by 650) the headline runs up under the nav. And the
headline breaks into three long lines at some widths (1280) and four short ones at others (1440,
1920); the three-line form runs across the route line and the high ground.

Change only the hero's scoped styles and markup:

- Remove the `.hero-copy-inner` wrapper `div` and its rule; its children become children of
  `.hero-copy`.
- Replace the hero rules with these (keep the existing rules for `.hero-actions`, `.hero-note` and
  the `max-width: 719px` block as they are):

```css
  /* The hero fills the first screen: the live terrain covers the band and the copy sits at its
     foot. The copy is in the flow, so a short screen makes the band taller instead of pushing the
     headline under the bar. */
  .hero h1 {
    /* Narrow enough that the headline breaks into the same four lines at every desktop width. */
    max-width: 8.25em;
    font-size: var(--fs-hero);
    line-height: 0.98;
  }
  .hero-lede {
    max-width: 54ch;
    margin-top: 28px;
    font-size: var(--fs-md);
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.74);
  }
  @media (min-width: 720px) {
    .hero {
      position: relative;
      display: grid;
      align-content: end;
      min-height: clamp(640px, 100svh, 1040px);
      padding-top: calc(var(--nav-h) + 32px);
      overflow: hidden;
    }
    .hero-stage { position: absolute; inset: 0; }
    .hero-copy { position: relative; z-index: 1; padding-bottom: clamp(48px, 9vh, 96px); }
    /* Four lines of headline, the rest of the copy and the bar have to fit a short laptop screen,
       so the headline gives up size before it gives up the fold. */
    .hero h1 { font-size: min(var(--fs-hero), max(3.75rem, (100svh - 28rem) / 4)); }
    .hero-lede { max-width: min(54ch, 48vw); }
  }
```

Check, each with `--wait=2500` and no `--sel`:

| Viewport | Expect |
| --- | --- |
| `--w=1920 --h=1080`, `--w=1440 --h=900` | Unchanged from before: four lines, headline about 92px. |
| `--w=1366 --h=768`, `--w=1280 --h=720` | Four lines; the top of the headline is at least 48px under the bar; the first three lines stop short of the route line. |
| `--w=1366 --h=650` | Four lines; the headline clears the bar; both buttons are inside the screen. |
| `--w=1024 --h=768`, `--w=768 --h=1024` | Four lines; nothing collides with the bar. |
| `--w=390 --h=844` | Unchanged: the terrain above, the copy below. |

The four lines are `The shortest` / `route from` / `manual work to` / `working systems.`. If any
desktop viewport breaks differently, adjust `max-width` between `8.1em` and `8.4em` until all of
them agree, and say which value you used.

## Fix 3. Remove two unused selectors (`src/styles/global.css`)

Nothing sets `--cols: 1`. Delete `.cells[style*='--cols: 1']` from both media queries, leaving:

```css
@media (max-width: 899px) {
  .cells { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 639px) {
  .cells { grid-template-columns: minmax(0, 1fr); }
}
```

## Then finish the brief

Run every line of "Done when" in `briefs/r1-foundation-home.md` again, after the fixes, and write
`briefs/reports/r1.md` as "Report back" describes. Include the three fixes above with the
screenshot you checked each one against. Screenshots go in the same scratchpad folder as before
(`...\scratchpad\r1\`). Reply with a five-line summary.
