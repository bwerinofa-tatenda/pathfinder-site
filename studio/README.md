# The studio

The studio makes the site's brand art. Every image is drawn by one engine,
`src/visuals/terrain.ts`: a seeded landscape shown as contour lines, with routes found across it.
The live home hero runs the engine in the visitor's browser. The studio runs the same engine in
Chrome and photographs it, so the stills and the live hero can't drift apart.

## What it makes

| Output | Made from | Used by |
| --- | --- | --- |
| `src/assets/plates/<name>.webp` | a scene in `plates`, `src/visuals/scenes.ts` | `Plate.astro` |
| `src/assets/plates/poster.webp` | `heroScene`, drawn still | `HeroTerrain.astro`, when WebGL 2 or JavaScript is missing |
| `public/og.png` | `studio/og.html` | the social card in `Base.astro` |

A plate is named after the page or subject it illustrates: a service slug, an industry slug, a
topic (`finance-ops`, `guides`) or a page (`about`, `cta`, `not-found`).

## Run it

```
npm run studio                  # the studio server, on http://127.0.0.1:8750
node studio/render.cjs          # photograph every plate
node studio/render.cjs about    # photograph only the plates named
node studio/capture.cjs http://127.0.0.1:8750/og.html public/og.png 1200 630
node studio/sheet.cjs sheet.png # every plate on one contact sheet, for review
```

`render.cjs` and `capture.cjs` drive the Chrome installed on this machine through
`playwright-core`. Both paths are at the top of each script.

## Add or change a plate

1. Add or edit the entry in `plates` in `src/visuals/scenes.ts`. An entry is a seed (which
   landscape), a theme (`ink` or `mist`), a view (`oblique`, `low` or `plan`) and its routes.
   Stops are in map coordinates: `u` runs left to right and `v` runs far to near, both from 0 to 1.
2. Open `http://127.0.0.1:8750/plate.html?scene=<name>` to see it.
3. Run `node studio/render.cjs <name>` and commit the new file.

Two things to check on a new plate. A route follows the low ground, so it can wander out of the
frame; move a stop or change the seed until it stays in. From a `low` view, high ground hides a
route that passes behind it, so use `low` for plates without a route.

## Pages in the studio

- `hero.html`: the home hero as a comp, with the live engine. `?still` draws one frame.
- `plate.html?scene=<name>`: one plate, at the size it is photographed.
- `og.html`: the social card.
