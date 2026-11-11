# R3 fixes: after the review of the reading pages

`briefs/r3-insights-legal.md` is done and committed (`f262641`). The dispatching session has looked
at its pages at 1440, 900 and 390 wide. Two things change. This brief stands by itself: you do not
need the earlier conversation to carry it out.

## Rules

- No `git commit`, `git add`, `git stash`, `git checkout`, and no `npm run build` or `npm install`.
- Do not start or stop any server. The dev server at `http://127.0.0.1:8760` answers; if it stops
  answering, stop and say so in your report.
- Read files with Read, search with Grep, edit with Edit. Never open `.env.prod` or `.env.staging`.
- No new copy and no copy edits.
- Touch only the files each fix names. Another agent is editing `src/styles/global.css`,
  `Lander.astro`, `services/index.astro` and `contact.astro` at the same time: leave them alone.
- Screenshots: `node tools/shot.cjs <url> <out.png> [--w=1440] [--h=900] [--full] [--sel="<css>"]`,
  one browser job at a time. Save them in
  `C:\Users\TATEND~1\AppData\Local\Temp\claude\ff8e2db804f18fe0\fe392be8-4754-41ae-809b-a090f7435fc7\scratchpad\r3\`
  with names that start `fix-`, and open each one with Read before you call a fix done.

## Fix 1. Cards that sit next to each other show the same plate

File: `src/lib/posts.ts`.

`postPlate` picks one plate for each category, so the blog grid shows the same picture two and
three times in a row (three Automation cards, three Compliance cards), and so does the "Keep
reading" rail under an article. Give each category two plates and let the posts of a category
take them in turn, newest first. Replace everything from the comment `// The plate that
illustrates a post` down to and including the `postPlate` line with:

```ts
// The plates that illustrate a post, by category. Each plate belongs to one category.
const categoryPlates: Record<Post['data']['category'], string[]> = {
  Guides: ['guides'],
  Strategy: ['ai-readiness-assessment', 'recruitment'],
  Automation: ['operational-automation', 'system-data-integration'],
  'AI agents': ['ai-agents', 'cybersecurity-automation'],
  Compliance: ['secure-ai-implementation', 'legal-services'],
  'Sales & CRM': ['sales-marketing', 'revenue-operations'],
  'Finance ops': ['finance-ops', 'financial-services'],
};

// A post's place among the posts of its category, newest first. The posts of a category take
// its plates in turn, so two cards that sit next to each other in a list sorted by date don't
// show the same plate.
const turn = new Map<string, number>();
{
  const seen = new Map<string, number>();
  for (const p of await getPosts()) {
    const n = seen.get(p.data.category) ?? 0;
    turn.set(p.id, n);
    seen.set(p.data.category, n + 1);
  }
}

export const postPlate = (p: Post): string => {
  const set = categoryPlates[p.data.category];
  return set[(turn.get(p.id) ?? 0) % set.length];
};
```

The loop uses a top-level `await`, which the module did not have before. If the dev server reports
an error that comes from it, do not restructure the callers: put the file back as it was, stop,
and say what the error was in your report.

Nothing else changes: `PostCard`, `PostPage` and the blog index already call `postPlate(post)`.

Check:

- `/blog` at `--w=1440 --full` and `--w=390 --full`. Reading the grid in order, no card shows the
  same plate as the card before it, and the first grid card of the feature article's category
  differs from the feature.
- `/blog/spreadsheets-to-airtable` at `--w=1440 --full`: in "Keep reading", no card shows the same
  plate as the one beside it.
- `/` at `--w=1440 --full`: the insights carousel still draws its cards.
- `/guides` and `/guides/what-an-ai-automation-agency-does` at `--w=1440`: unchanged.

## Fix 2. The 404 plate on a phone

File: `src/pages/404.astro`, scoped styles.

The left third of the `not-found` plate is bare by design (the terrain runs out). At 1440 that
reads as intended. At 390 the picture is uncropped, so it looks like a small image pushed to the
right of an empty box. On a phone, crop to the right of the plate. Replace the two rules with:

```css
  /* The left third of this plate is bare: the terrain runs out. A phone crops to the right,
     where the terrain is. */
  section :global(.lost) {
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    object-position: right center;
    border-radius: var(--radius-plate);
  }
  @media (min-width: 640px) {
    section :global(.lost) { aspect-ratio: 16 / 7; object-position: center; }
  }
```

Check: `/some-missing-page` at `--w=390 --full` and `--w=1440 --full`. At 390 the terrain fills
the box from its right edge with at most a thin bare strip on the left; at 1440 the page is
unchanged. (`HTTP 404` and the browser's own "Failed to load resource" line are expected.)

## Done when

1. Every page named above returns its expected status and its screenshot run prints no `OVERFLOW`
   and no `ERRORS` other than the 404 page's own.
2. `node tools/check-motion.cjs` prints `ALL 21 PASS`.
3. You have opened every `fix-` screenshot with Read and each check above holds.
4. `git status --short` lists, of your files, only `src/lib/posts.ts`, `src/pages/404.astro` and
   `briefs/reports/r3.md` (the other agent's files will also be listed).

## Report back

Append a section `## Fixes (briefs/r3-fixes.md)` to `briefs/reports/r3.md`: for each fix, what
changed, the screenshot you checked it against, and anything you did differently and why. Say
plainly if a check did not hold. Reply with a five-line summary.
