# Design tokens

The source of truth is `:root` in `src/styles/global.css`. This sheet explains what each token is
for. Change the CSS and this file together.

## Colour

The palette is sampled from the robot logo (`../LogoMakr-5ta5tw.png`): a radial gradient from pink
at the torso through violet to deep blue at the edges.

| Token | Value | Use |
| --- | --- | --- |
| `--brand-blue` | `#000699` | Logo edge, gradient start |
| `--brand-violet` | `#a200d4` | Logo middle |
| `--brand-pink` | `#f91d8a` | Logo centre, markers on dark |
| `--brand-gradient` | blue to violet to pink | ROI bars, the OG rule |
| `--brand-glow` | three radial washes | Behind dark heroes and the CTA band |
| `--white` | `#ffffff` | Cards, nav, white sections |
| `--paper` | `#f6f4fb` | Alternate section background (violet-tinted) |
| `--ink` | `#16132f` | Text on light |
| `--navy` | `#0e0b2b` | Dark sections (`.is-ink`), heroes, footer |
| `--ink-raised` | `#1a1640` | Cards on navy |
| `--line` | `#e6e2f0` | Hairlines and card borders on light |
| `--line-strong` | `#d3cde3` | List rules on paper, inputs |
| `--line-dark` | `#2e2a5a` | Hairlines on navy |
| `--muted` | `#5c5a6e` | Secondary text on light (6.1:1 on paper) |
| `--muted-dark` | `#b3afcf` | Secondary text on navy (9.0:1) |
| `--accent` | `#a200d4` | Links, label squares, focus (6.0:1 with white) |
| `--accent-tint` | `#f6edfc` | Bar tracks, icon wells |
| `--accent-on-dark` | `#d99bff` | Accent on navy (9.2:1) |
| `--cta` | `#e0127a` | Primary CTA and the guarantee marker only (white text 4.6:1) |
| `--cta-hover` | `#c80e6c` | Primary CTA hover |

The logo's own pink `#f91d8a` fails AA under white text, so the CTA uses the darker `#e0127a`.
The CTA pink is reserved for the action we want taken (book a call) and the guarantee. Don't use
it for decoration.

## Logo and icons

- `Logo.astro` draws the robot as an inline SVG (viewBox 90 by 88) next to the wordmark
  "Pathfinder Technologies" at weight 700. `tone="white"` lifts the outer stop to `#4d54ff` so the
  edges stay visible on navy.
- `public/logo-icon.svg` is the plain mark. `favicon.svg`, `favicon.ico` (16, 32, 48) and
  `apple-touch-icon.png` (180) put the robot on a navy tile so it reads on light and dark tab
  bars. `og.png` is 1200 by 630 on navy with the glow.

## Type

- **Sans:** Schibsted Grotesk Variable, self-hosted. Headings are weight 500 with -0.03em tracking.
- **Mono:** IBM Plex Mono, for the uppercase micro-labels (`.label`) with a 4px square, and table
  heads.
- **Scale:** `--fs-label` 12px, `--fs-sm` 15px, `--fs-base` 17px, `--fs-md` 20px, then fluid
  `--fs-lg`, `--fs-xl`, `--fs-2xl`, `--fs-3xl` (H1).
- **Headline punctuation:** H1s end with a full stop. H2s and CTA band titles don't.

## Shape and layout

- Cards: flat, 1px `--line` border, `--radius` 12px, no shadow. Only the nav dropdown and the
  example roadmap in the home hero have a shadow.
- Heroes (home, `PageHero`, `Lander`) are navy with `--brand-glow`; the nav stays white.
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
- **2026-11-04, brand from the logo.** The robot mark replaces the bolt everywhere, including the
  favicon set and `og.png`. Colours now come from the logo; tokens renamed by role (`--accent`,
  `--cta`, class `is-cta`) so the next palette change is values only. Heroes, the tool strip, the
  CTA band and dark sections moved to navy to cut the white. Post grid on mobile uses
  `minmax(0, 1fr)`, which stops wide article content from overflowing at 375px.
