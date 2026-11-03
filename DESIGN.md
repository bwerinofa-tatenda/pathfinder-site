# Design tokens

The source of truth is `:root` in `src/styles/global.css`. This sheet explains what each token is
for. Change the CSS and this file together.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--white` | `#ffffff` | Default canvas, cards on paper |
| `--paper` | `#f5f5f5` | Alternate section background |
| `--ink` | `#1f1f1f` | Text, dark sections (`.is-ink`) |
| `--ink-raised` | `#282828` | Cards on ink |
| `--line` | `#e7e7e7` | Hairlines and card borders on light |
| `--line-strong` | `#d4d4d4` | List rules on paper, inputs |
| `--line-dark` | `#3a3a3a` | Hairlines on ink |
| `--muted` | `#5c5c5c` | Secondary text on light (AA on white and paper) |
| `--muted-dark` | `#a8a8a8` | Secondary text on ink |
| `--purple` | `#6d28d9` | Accent: links, label squares, bars, focus |
| `--purple-tint` | `#f1ebfc` | Bar tracks, icon wells |
| `--purple-on-dark` | `#b69cf5` | Accent on ink |
| `--orange` | `#fa7e11` | Primary CTA and the guarantee marker only |
| `--orange-hover` | `#e46e06` | Primary CTA hover |

Orange is reserved for the action we want taken (book a call) and the guarantee. Don't use it for
decoration.

## Type

- **Sans:** Schibsted Grotesk Variable, self-hosted. Headings are weight 500 with -0.03em tracking.
- **Mono:** IBM Plex Mono, for the uppercase micro-labels (`.label`) with a 4px square, and table
  heads.
- **Scale:** `--fs-label` 12px, `--fs-sm` 15px, `--fs-base` 17px, `--fs-md` 20px, then fluid
  `--fs-lg`, `--fs-xl`, `--fs-2xl`, `--fs-3xl` (H1).
- **Headline punctuation:** H1s end with a full stop. H2s and CTA band titles don't.

## Shape and layout

- Cards: flat, 1px `--line` border, `--radius` 12px, no shadow. Only the nav dropdown has a shadow.
- `--wrap` 1240px, `--gutter` 20 to 40px fluid, `--section` 72 to 136px fluid, `--nav-h` 68px.
- `.grid` uses `auto-fit` with `--min` per call, so a short row stretches to fill the width.

## Motion

One orchestrated moment per page: on the home page the example roadmap rows arrive in rank order
and the total counts up. The tool strip scrolls slowly and pauses on hover. Everything respects
`prefers-reduced-motion`.

## Components that carry the sales story

- `RoiPreview`: the example roadmap (opportunity, gain, Rand value a year, payback). Figures are
  labelled illustrative.
- `RoiCalculator`: the visitor's own numbers, giving annual cost of repetitive work and what
  automating a share of it gives back.
- `ToolStrip`: the tools we build into.
- `Lander`: the shared campaign page behind both SA landers.

## Change log

- **2026-11-03, restyle to the brief.** Light canvas with `#f5f5f5` and `#1f1f1f` sections,
  `#e7e7e7` hairlines, grotesk headings at 500 and -0.03em, mono micro-labels with a 4px square,
  flat 12px cards, accent `#6D28D9`, CTA `#FA7E11`.
- **2026-11-03, outcome-led rewrite.** Removed the path-finding hero (`PathfinderMap`,
  `pathfinder.ts`): it explained the method, not the result. The home page now follows the
  structure of a selling page: outcome hero with an example ROI roadmap, tool strip, the costs of
  growth, four outcomes, four steps, ROI calculator, and the assessment offer. Added `RoiPreview`,
  `RoiCalculator`, `ToolStrip`, `Lander` and `LegalPage`. H2 full stops dropped site-wide.
- **2026-11-03, fixes.** `.grid` switched from `auto-fill` to `auto-fit`. The mobile nav no longer
  uses `backdrop-filter`, which had trapped the full-screen menu inside the header. A pointer
  click on a desktop dropdown no longer closes the menu that hover just opened.
