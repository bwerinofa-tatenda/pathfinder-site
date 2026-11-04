# Leg D1: five interactive components for the Pathfinder site

You are implementing five new files in an Astro 7 static site (`pathfinder-site/`, TypeScript,
no framework, no new npm packages). Write ONLY these files:

- `src/components/Robot.astro`
- `src/components/RunFeed.astro`
- `src/components/Carousel.astro`
- `src/components/RoiChart.astro`
- `src/scripts/reveal.ts`

Do not edit any other file. In particular do not touch `src/styles/global.css`, `src/pages/lab.astro`,
`src/data/*.ts` or `tools/check-d1.cjs`. They are the contract.

**Acceptance:** run `node tools/check-d1.cjs` from `pathfinder-site/`. It builds the site and drives
`/lab/` in Chrome with and without reduced motion. Repeat fix-and-run until it prints `ALL PASS`.
Read the check file first: every selector, class name and timing below is asserted there.

Read before writing: `src/styles/global.css` (tokens), `src/components/Logo.astro` (the robot's
shapes), `src/components/ToolStrip.astro` (house style for a component), `src/data/runfeed.ts`,
`src/data/roadmap.ts`, `src/pages/lab.astro`.

## Rules that apply to every file

1. Use the CSS custom properties from `global.css` (`--navy`, `--ink`, `--ink-raised`, `--white`,
   `--paper`, `--line`, `--line-dark`, `--muted`, `--muted-dark`, `--accent` (#a200d4),
   `--accent-on-dark`, `--radius` (4px), `--radius-sm` (2px), `--gutter`, `--wrap`, `--fs-*`,
   `--font-sans`, `--font-display`). Do not hard-code a colour that a token already holds.
2. Never use `var(--font-mono)` or any monospace font. Numbers use `font-variant-numeric: tabular-nums`.
3. Styles go in the component's own `<style>` block (Astro scopes it). Scripts go in a plain
   `<script>` block (Astro bundles it as a module; it runs once per page, so it must handle every
   instance on the page with `document.querySelectorAll`).
4. Motion is gated on `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. When it is
   true, a component shows its final state immediately, starts no animation and no timer. Read
   the media query once at startup.
5. No `requestAnimationFrame` loop that runs while nothing moves. Timers (`setTimeout`) are fine.
   Every scroll/pointer listener is `{ passive: true }`.
6. Hover styles only inside `@media (hover: hover)`.
7. Decorative SVG gets `aria-hidden="true"` and `focusable="false"`.
8. Easing for every entrance: `cubic-bezier(0.16, 1, 0.3, 1)` (exponential ease-out).
9. Animations made from JavaScript use the Web Animations API (`element.animate(...)`), never
   inline style tweening in a rAF loop. SVG `<g>` elements animated with `transform` need
   `transform-box: fill-box` only where a rotation/scale origin matters (stated below).
10. No `console.log` left in. No external requests.

## 1. `Robot.astro`

The brand robot, drawn large. It is built from the same nine shapes as `Logo.astro`.

**Props:** `interface Props { tone?: 'dark' | 'light'; class?: string }`, default `tone = 'dark'`.
`dark` means it sits on navy, so the gradient's outer stop is `#4d54ff`; `light` uses `#000699`
(same rule as `Logo.astro`). Give the gradient a unique id per instance: keep a module-level counter
in the frontmatter (`let n = 0` is not shared; use `const uid = Math.random().toString(36).slice(2, 8)`).

**Markup (exact structure, ids aside):**

```html
<div class="robot [class]" data-robot>
  <svg viewBox="-14 -16 118 114" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="robot-g-UID" cx="47" cy="46" r="50" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#F91D8A"/><stop offset="0.45" stop-color="#A200D4"/><stop offset="1" stop-color="EDGE"/>
      </radialGradient>
      <radialGradient id="robot-f-UID" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#A200D4" stop-opacity="0.45"/><stop offset="1" stop-color="#A200D4" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse class="robot-floor" cx="45" cy="88" rx="44" ry="6" fill="url(#robot-f-UID)"/>
    <g fill="url(#robot-g-UID)">
      <g data-part="foot-l"><rect x="17" y="73" width="21" height="13" rx="2"/></g>
      <g data-part="foot-r"><rect x="52" y="73" width="21" height="13" rx="2"/></g>
      <g data-part="leg-l"><rect x="29" y="63" width="9" height="11"/></g>
      <g data-part="leg-r"><rect x="52" y="63" width="9" height="11"/></g>
      <g data-part="body"><rect x="20" y="33" width="50" height="31" rx="2"/></g>
      <g data-part="shoulders"><rect x="13" y="34" width="64" height="9"/></g>
      <g data-part="arm-l"><rect x="0" y="31" width="13" height="32" rx="2"/></g>
      <g data-part="arm-r"><rect x="77" y="31" width="13" height="32" rx="2"/></g>
      <g data-part="head">
        <g class="robot-look">
          <rect x="22" y="0" width="46" height="25" rx="3"/>
          <g class="robot-eyes">
            <g class="robot-blink">
              <circle cx="35" cy="12.5" r="5.5" fill="#fff"/>
              <circle cx="55" cy="12.5" r="5.5" fill="#fff"/>
            </g>
          </g>
        </g>
      </g>
    </g>
  </svg>
</div>
```

**CSS:**

- `.robot { width: clamp(150px, 26vw, 300px); aspect-ratio: 118 / 114; }` and the svg fills it
  (`width: 100%; height: auto; overflow: visible`). At 375px wide the robot must be 120 to 220px
  wide; at 1280 it must be 200 to 340px.
- `.robot-look, .robot-eyes { transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1); }`
- `.robot-blink { transform-box: fill-box; transform-origin: center; }`
- `[data-part="arm-r"], [data-part="arm-l"] { transform-box: fill-box; transform-origin: 50% 8%; }`
- No-flash rule: inside `@media (prefers-reduced-motion: no-preference)`,
  `.robot:not(.is-ready) [data-part] { opacity: 0; animation: robot-show 0s 2.5s forwards; }` with
  `@keyframes robot-show { to { opacity: 1; } }`. This hides the parts until the script takes over,
  and shows them anyway after 2.5s if the script never runs.

**Script, per `[data-robot]`:**

1. **Reduced motion:** add `.is-ready` and stop. Nothing else runs (no listeners, no timers).
2. **Assembly** (runs immediately at startup): add `.is-ready` in the same tick as you start these
   animations, so the CSS rule above stops applying. Each part animates FROM an offset and
   opacity 0 TO `transform: none; opacity: 1`, `duration 620`, easing rule 8, `fill: 'backwards'`
   (never `forwards`: no animation may remain attached when finished). Offsets (SVG user units,
   written as px in the transform) and delays (ms):

   | part | from | delay |
   |---|---|---|
   | foot-l, foot-r | `translateY(-14px)` | 0, 60 |
   | leg-l, leg-r | `translateY(-14px)` | 120, 170 |
   | body | `translateY(-18px)` | 240 |
   | shoulders | `translateY(-18px)` | 280 |
   | arm-l | `translateX(-16px)` | 380 |
   | arm-r | `translateX(16px)` | 380 |
   | head | `translateY(-26px)` | 520 |

   Then the eyes open: `.robot-blink` animates `scaleY(0)` to `scaleY(1)`, duration 200, delay 1040,
   `fill: 'backwards'`. Dispatch `document.dispatchEvent(new CustomEvent('robot:built'))` when the
   head animation's `finished` promise resolves.
   All parts must be still (no animations attached) and at opacity 1 by 2.6s after load.
3. **Looking at the pointer:** only when `matchMedia('(hover: hover) and (pointer: fine)').matches`.
   One `pointermove` listener on `window` (passive). On each event, store the pointer position and,
   if no frame is queued, queue ONE `requestAnimationFrame` that reads the head's
   `getBoundingClientRect()` centre and writes:
   - `dx = clamp((px - cx) / (innerWidth / 2), -1, 1)`, `dy = clamp((py - cy) / (innerHeight / 2), -1, 1)`
   - `.robot-eyes` style.transform = `translate(${dx * 3}px, ${dy * 2}px)`
   - `.robot-look` style.transform = `translate(${dx * 1.2}px, ${dy * 0.8}px)`
   The CSS transition smooths it. Pointer at the far left must give a negative x on `.robot-eyes`,
   far right positive, and `.robot-look`'s x must be smaller than the eyes' x.
   On `pointerleave` of `document.documentElement`, reset both transforms to `''`.
4. **Blinking:** a `setTimeout` chain with a random delay between 3200 and 6800ms. Each blink is
   `.robot-blink.animate([{transform:'scaleY(1)'},{transform:'scaleY(0.1)'},{transform:'scaleY(1)'}], {duration:160, easing:'ease-in-out'})`.
   One blink in five is a double blink (a second one 220ms after the first). Skip the blink (but keep
   the chain going) when `document.hidden` or when the robot is off screen (track that with an
   `IntersectionObserver`, threshold 0). Start the chain after `robot:built`.
5. **Reacting to work:** listen on `document` for `robot:work` (`event.detail.kind`).
   - `'nod'`: the `[data-part="head"]` group animates
     `[{transform:'none'},{transform:'translateY(2.5px)'},{transform:'none'}]`, duration 280,
     easing `ease-out`.
   - `'wave'`: the `[data-part="arm-r"]` group animates
     `[{transform:'none'},{transform:'rotate(-28deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(-28deg)'},{transform:'none'}]`,
     duration 900, easing `ease-in-out`; also run a nod at the same time.
   The listener is registered only when motion is allowed.

## 2. `RunFeed.astro`

A log panel that plays one example automation step by step, on the dark hero.

**Props:** `interface Props { run: Run }` with `Run` imported as a type from `../data/runfeed`.

**Markup:**

```html
<div class="runfeed" data-runfeed>
  <div class="runfeed-head">
    <p class="runfeed-title">{run.title}</p>
    <div class="runfeed-meta">
      <span class="runfeed-status" data-state="done"><span class="runfeed-dot" aria-hidden="true"></span><span class="runfeed-status-text">Done</span></span>
      <button type="button" class="runfeed-toggle" aria-pressed="false" hidden>Pause</button>
    </div>
  </div>
  <ol class="runfeed-list">
    <li class="runfeed-step is-done">   (one per step)
      <span class="runfeed-mark" aria-hidden="true"></span>
      <span class="runfeed-time">{time}</span>
      <span class="runfeed-text">{text}</span>
      <span class="runfeed-tool">{tool}</span>
    </li>
  </ol>
  <p class="runfeed-result is-shown">{run.result}</p>
</div>
```

The server-rendered state is the finished run (every step `is-done`, result `is-shown`, status
Done). That is also what reduced motion and no-JavaScript show. The check reads the status text
with `textContent.trim()` on `.runfeed-status`, so the dot span must hold no text.

**CSS (dark surface):**

- `.runfeed`: background `var(--ink-raised)`, `1px solid var(--line-dark)`, radius `var(--radius)`,
  colour `var(--white)`, `overflow: hidden`.
- `.runfeed-head`: flex, space-between, align center, gap 12px, padding `14px 18px`,
  border-bottom `1px solid var(--line-dark)`. Title `font-weight: 500; font-size: var(--fs-sm)`.
- `.runfeed-status`: inline-flex, gap 8px, align center, `font-size: 0.8125rem`, colour
  `var(--muted-dark)`. `.runfeed-dot`: 8px square, radius 1px, background `var(--muted-dark)`.
  `[data-state="running"] .runfeed-dot { background: #f91d8a; }` plus, inside
  `@media (prefers-reduced-motion: no-preference)`, a 1.2s infinite opacity pulse (1 to 0.35).
- `.runfeed-toggle`: `min-height: 32px; padding: 0 12px;` transparent background, colour
  `var(--white)`, `1px solid var(--line-dark)`, radius `var(--radius-sm)`, `font: 500 0.8125rem/1 var(--font-sans)`.
  Hover (hover media): border colour `var(--white)`. Focus ring comes from global `:focus-visible`.
- `.runfeed-list`: no list style, margin 0, padding `6px 0`.
- `.runfeed-step`: grid, `grid-template-columns: 12px 4.75rem minmax(0, 1fr) auto`, gap `0 12px`,
  align center, padding `9px 18px`, `font-size: var(--fs-sm)`, line-height 1.4.
  `.runfeed-time`: colour `var(--muted-dark)`, tabular-nums, `font-size: 0.8125rem`.
  `.runfeed-tool`: `font-size: 0.75rem`, colour `var(--muted-dark)`, padding `3px 8px`,
  `1px solid var(--line-dark)`, radius `var(--radius-sm)`, `white-space: nowrap`.
  Below 520px wide (`@media (max-width: 520px)`), columns become `12px minmax(0, 1fr) auto` and the
  time moves under the text: `.runfeed-time { grid-column: 2; grid-row: 2; }`.
- `.runfeed-mark`: 10px square, radius 2px, `1px solid var(--line-dark)`, transparent.
  `.is-active .runfeed-mark`: border `#f91d8a`, and (motion only) a 0.7s infinite scale pulse
  1 to 0.7. `.is-done .runfeed-mark`: no border colour change needed; background
  `linear-gradient(135deg, #a200d4, #f91d8a)`, border-color transparent.
- Waiting steps are hidden with opacity only, so the panel never changes height:
  `.runfeed-step.is-waiting { opacity: 0; transform: translateY(6px); }` and
  `.runfeed-step { transition: opacity 0.32s, transform 0.32s cubic-bezier(0.16, 1, 0.3, 1); }`.
  Same for `.runfeed-result:not(.is-shown) { opacity: 0; }`.
- `.runfeed-result`: padding `12px 18px 14px`, border-top `1px solid var(--line-dark)`,
  `font-size: var(--fs-sm)`, `font-weight: 500`.

**Script, per `[data-runfeed]`:**

- Reduced motion: leave the server-rendered finished state, leave the toggle `hidden`. Send no events.
- Otherwise: un-hide the toggle. Reset to the start state (every step `is-waiting`, none `is-done`,
  result not shown, status `running` with text `Running`). Start playing 1400ms after load.
- **One step:** remove `is-waiting`, add `is-active`. After 700ms: remove `is-active`, add `is-done`,
  dispatch `document.dispatchEvent(new CustomEvent('robot:work', { detail: { kind: 'nod' } }))`;
  on the LAST step dispatch the nod and then also `{ kind: 'wave' }`. Wait 450ms, then the next step.
- **After the last step:** add `is-shown` to the result, status `done` / `Done`. Hold 6000ms, then
  set every step back to `is-waiting`, hide the result, wait 600ms, status `running` / `Running`, and
  play again from the first step.
- **Pause:** the toggle flips `aria-pressed` and its text between `Pause` and `Play`. While paused,
  no timer advances the run (clear the pending timeout; resume from where it stopped), and the status
  reads `paused` / `Paused`. On resume the status returns to `Running`, or `Done` if the run was in
  its hold.
- Also stop advancing while `document.hidden` or while the panel is off screen
  (`IntersectionObserver`, threshold 0); continue when it is back. These do not change the
  toggle or the status text.
- Use one `setTimeout` handle per feed. No rAF.

## 3. `Carousel.astro`

A horizontal scroller for cards, used across the site. It bleeds to the right edge of the viewport
while its first slide lines up with the page column.

**Props:** `interface Props { label: string; item?: string }`, `item` default `'min(340px, 82vw)'`
(a CSS length for each slide's width).

**Markup:**

```html
<div class="carousel" data-carousel style={`--item: ${item}`}>
  <div class="carousel-track" tabindex="0" role="region" aria-label={label}>
    <slot />
  </div>
  <div class="carousel-bar">
    <div class="carousel-dots" aria-hidden="true"></div>
    <div class="carousel-buttons">
      <button type="button" class="carousel-prev" aria-label="Previous">(svg chevron left)</button>
      <button type="button" class="carousel-next" aria-label="Next">(svg chevron right)</button>
    </div>
  </div>
</div>
```

Chevrons: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/></svg>`
for previous, `M6 3l5 5-5 5` for next.

**CSS:**

- The slotted children are styled with `:global` selectors under the track, e.g.
  `.carousel-track > :global(*)`.
- `.carousel-track`: `display: grid; grid-auto-flow: column; grid-auto-columns: var(--item); gap: 16px;`
  `overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory;`
  `padding-inline: max(var(--gutter), (100% - var(--wrap)) / 2);` and the same value for
  `scroll-padding-inline`. `padding-block: 4px 8px` so focus rings are not cut.
  `scrollbar-width: none` and `::-webkit-scrollbar { display: none }`.
  Focus ring on the track: `outline: 2px solid var(--accent); outline-offset: -2px;` on
  `:focus-visible` (the global offset would be clipped).
- Slides: `scroll-snap-align: start;` and `min-width: 0`.
- `.carousel-bar`: flex, space-between, align center, gap 16px, `margin-top: 20px`,
  `padding-inline: max(var(--gutter), (100% - var(--wrap)) / 2)`. Hidden (`display: none`) unless
  `.carousel.is-ready`.
- `.carousel-dots`: flex, gap 4px. Each dot is a `span`, 8px square, radius 1px,
  `1px solid currentColor`, opacity 0.45. `.is-on`: `background: currentColor; opacity: 1`.
- Buttons: 44px square, grid centred, transparent background, colour `currentColor`,
  `1px solid color-mix(in srgb, currentColor 28%, transparent)`, radius `var(--radius)`,
  `cursor: pointer`, gap between the two 8px. Hover (hover media): border colour `currentColor`.
  `:disabled`: opacity 0.35, `cursor: default`, no hover change.

**Script, per `[data-carousel]`:**

- Give each slide (`track.children`) `aria-roledescription="slide"` and `aria-label="N of TOTAL"`.
- Build one `span` per slide in `.carousel-dots`.
- An `IntersectionObserver` with `root: track` and `threshold: 0.9` keeps the set of slides in
  view; a dot is `is-on` when its slide is in that set.
- Button state comes from scroll position: prev `disabled` when `scrollLeft <= 2`, next `disabled`
  when `scrollLeft + clientWidth >= scrollWidth - 2`. Update on `scroll` (passive, with at most one
  queued rAF) and on `resize`.
- Next/prev call `track.scrollBy({ left: ±step, behavior })` where
  `step = (slideWidth + 16) * max(1, floor(visibleWidth / (slideWidth + 16)))`,
  `visibleWidth = track.clientWidth - paddingLeft` (read from `getComputedStyle(track).paddingLeft`),
  and `behavior` is `'auto'` with reduced motion, otherwise `'smooth'`.
- Add `.is-ready` at the end of setup.

## 4. `RoiChart.astro`

A unit bar chart of the example assessment roadmap on a light surface: each row is one opportunity,
and its bar is a row of blocks, one block per `unit` Rand of value a year. One series, one colour
(`var(--accent)`), so no legend; a key explains the unit.

**Props:** `interface Props { rows: RoadmapRow[]; unit: number; title: string; subtitle: string; note: string }`
(`RoadmapRow` type from `../data/roadmap`).

**Computation (frontmatter):** `max = ceil(max(value) / unit)` (24 for the data). For each row,
`full = floor(value / unit)` and `f = round((value / unit - full) * 1000) / 1000`; a partial block
exists only when `f > 0`. `rand(n) = 'R' + n.toLocaleString('en-US')`. `total` = sum of values.

**Markup:**

```html
<figure class="roichart" data-roichart aria-labelledby="rc-title-UID">
  <div class="rc-head">
    <div><p class="rc-title" id="rc-title-UID">{title}</p><p class="rc-sub">{subtitle}</p></div>
    <button type="button" class="rc-toggle" aria-pressed="false" hidden>Show as table</button>
  </div>
  <ol class="rc-list" style={`--max: ${max}`}>
    <li class="rc-row" tabindex="0" style="--i: ROWINDEX" aria-label="{task}: {rand(value)} a year, pays back in {payback}">
      <div class="rc-task"><span class="rc-name">{task}</span><span class="rc-gain">{gain}</span></div>
      <div class="rc-bar" aria-hidden="true">
        <span class="rc-block" style="--j: 0"></span> ... one per full block, --j counting up
        <span class="rc-block is-part" style="--j: FULL; --f: F"></span>   (only when f > 0)
      </div>
      <p class="rc-value">{rand(value)}</p>
      <p class="rc-pay">Pays back in {payback}</p>
      <div class="rc-tip" aria-hidden="true">
        <p class="rc-tip-task">{task}</p>
        <p>{working} = {rand(value)} a year</p>
        <p>Pays back in {payback}</p>
      </div>
    </li>
  </ol>
  <table class="rc-table" hidden>
    <thead><tr><th scope="col">Opportunity</th><th scope="col">Gain</th><th scope="col">Working</th><th scope="col">Value a year</th><th scope="col">Pays back in</th></tr></thead>
    <tbody> one tr per row: <th scope="row">task</th><td>gain</td><td>working</td><td>rand(value)</td><td>payback</td> </tbody>
    <tfoot><tr><th scope="row" colspan="3">Total value a year</th><td>{rand(total)}</td><td></td></tr></tfoot>
  </table>
  <div class="rc-foot">
    <p class="rc-key"><span class="rc-block rc-key-block" aria-hidden="true"></span>One block is {rand(unit)} a year</p>
    <p class="rc-total">Total value a year <strong data-count={total}>{rand(total)}</strong></p>
  </div>
  <figcaption class="rc-note">{note}</figcaption>
</figure>
```

The key block must NOT be inside `.rc-row`, and the check counts `.roichart .rc-block` for the
opacity tests, so the key block must follow the same visible/hidden rules (give it `--i: 0; --j: 0`).

**CSS (light surface):**

- `.roichart`: margin 0, background `var(--white)`, `1px solid var(--line)`, radius `var(--radius)`,
  colour `var(--ink)`.
- `.rc-head`: flex, space-between, align center, gap 16px, padding `18px clamp(20px, 3vw, 32px)`,
  border-bottom `1px solid var(--line)`. `.rc-title`: `font-weight: 600`. `.rc-sub`:
  `font-size: var(--fs-sm); color: var(--muted)`.
- `.rc-toggle`: like the RunFeed toggle but on light: colour `var(--ink)`, border
  `1px solid var(--line-strong)`, hover border `var(--ink)`, `min-height: 36px`.
- `.rc-list`: no list style, margin 0, padding `8px 0`.
- `.rc-row`: `position: relative;` grid `grid-template-columns: minmax(0, 15rem) minmax(0, 1fr) 6.5rem 8.5rem`,
  gap `0 20px`, align center, padding `14px clamp(20px, 3vw, 32px)`, border-bottom
  `1px solid var(--line)` (none on the last row), outline none on focus; `:focus-visible` gets
  `box-shadow: inset 0 0 0 2px var(--accent)`. Hover (hover media) background `var(--paper)`.
- `.rc-name`: block, `font-weight: 500`, line-height 1.35. `.rc-gain`: block,
  `font-size: 0.875rem; color: var(--muted)`.
- `.rc-bar`: `display: grid; grid-template-columns: repeat(var(--max), minmax(0, 1fr)); gap: 2px;`
  `align-items: center`.
- `.rc-block`: `height: 20px; border-radius: 2px; background: var(--accent);`.
  `.rc-block.is-part { width: calc(var(--f) * 100%); }`.
- `.rc-value`: `text-align: right; font-weight: 600;` tabular-nums, colour `var(--ink)`.
  `.rc-pay`: `font-size: 0.875rem; color: var(--muted); text-align: right; white-space: nowrap`.
- `.rc-tip`: `position: absolute; z-index: 2; right: clamp(20px, 3vw, 32px); bottom: calc(100% - 10px);`
  `width: max-content; max-width: min(22rem, calc(100% - 40px));` background `var(--ink)`, colour
  `var(--white)`, `padding: 10px 12px`, radius `var(--radius)`, `font-size: 0.8125rem`, line-height 1.45,
  `box-shadow: 0 8px 24px rgba(14, 11, 43, 0.22)`, `pointer-events: none`.
  Hidden by default with `visibility: hidden; opacity: 0; transform: translateY(4px);` and
  `transition: opacity 0.16s, transform 0.16s, visibility 0.16s`.
  Shown (`visibility: visible; opacity: 1; transform: none`) on `.rc-row:focus-visible .rc-tip`,
  `.rc-row:focus .rc-tip`, and inside the hover media query on `.rc-row:hover .rc-tip`.
  `.rc-tip-task { font-weight: 600 }`.
- `.rc-table`: width 100%, `border-collapse: collapse`, `font-size: var(--fs-sm)`; cells padding
  `12px clamp(12px, 2vw, 20px)`, border-bottom `1px solid var(--line)`, left aligned, numbers
  tabular-nums; `thead th { font-size: 0.8125rem; font-weight: 600; color: var(--muted); }`.
  Wrap it so it scrolls on small screens: `.rc-table { display: block; overflow-x: auto; }` is NOT
  allowed to override `[hidden]`; write `.rc-table:not([hidden]) { display: block; overflow-x: auto; }`.
  `.rc-list[hidden]` must also stay hidden (`[hidden] { display: none !important }` scoped).
- `.rc-foot`: flex, wrap, space-between, align center, gap `12px 24px`, padding
  `16px clamp(20px, 3vw, 32px)`, border-top `1px solid var(--line)`.
  `.rc-key`: inline-flex, gap 10px, align center, `font-size: 0.875rem`, colour `var(--muted)`;
  `.rc-key-block { width: 14px; height: 14px; }`. `.rc-total`: `font-weight: 500`;
  `.rc-total strong { margin-left: 12px; font-family: var(--font-display); font-size: var(--fs-lg); font-weight: 600; letter-spacing: -0.02em; }` tabular-nums.
- `.rc-note`: padding `0 clamp(20px, 3vw, 32px) 18px`, `font-size: 0.8125rem`, colour `var(--muted)`.
- **≤ 720px:** `.rc-row` becomes `grid-template-columns: minmax(0, 1fr) auto` with
  `grid-template-areas: "task task" "bar bar" "pay value"`, row gap 10px; `.rc-pay` left aligned.
  The bar must be at least 260px wide at a 375px viewport.
- **Fill animation**, motion only:
  `.roichart.is-armed .rc-block { opacity: 0; }`
  `.roichart.is-in .rc-block { animation: rc-block 0.24s cubic-bezier(0.16, 1, 0.3, 1) backwards; animation-delay: calc(var(--i) * 140ms + var(--j) * 16ms); }`
  `@keyframes rc-block { from { opacity: 0; transform: translateX(-6px); } }`
  (`is-in` must not keep `opacity: 0`; the `.is-armed` class is removed when `is-in` is added.)

**Script, per `[data-roichart]`:**

- Un-hide `.rc-toggle`. Clicking it swaps `hidden` between `.rc-list` and `.rc-table`, flips
  `aria-pressed`, and sets its text to `Show as chart` (table showing) or `Show as table`.
- Reduced motion: nothing else; blocks are visible and the total is final.
- Otherwise: if the chart is already at least 35% in view at startup, do nothing more (no animation
  for a chart already on screen). If not, add `is-armed`, set the total's text to `R0`, and observe
  with an `IntersectionObserver` (threshold 0.35, once). On entry: replace `is-armed` with `is-in`
  and count the total from 0 to its `data-count` over 1200ms with an ease-out-cubic curve in a
  `requestAnimationFrame` loop that STOPS when it reaches the end (format with `rand`, rounded to
  the nearest 100 during the count, exact at the end). Remove `is-in` 2000ms after it was added.

## 5. `src/scripts/reveal.ts`

Holds content below the fold until it scrolls in. The CSS lives in `global.css` (written by the
dispatcher, not you) and uses exactly these classes:

- `.is-pending`: the element is waiting (hidden by CSS).
- `.is-in`: the element is transitioning in.
- `--d`: a stagger index set as an inline custom property.

Behaviour:

1. If reduced motion: return without touching anything.
2. For each `[data-reveal]`: set `style.setProperty('--d', String(k))` where `k` is its index among
   its parent's children that have `[data-reveal]` (0 for the first). Then, if its
   `getBoundingClientRect().top < window.innerHeight` it is on screen at load: leave it alone.
   Otherwise add `is-pending` and observe it.
3. One `IntersectionObserver` (`rootMargin: '0px 0px -8% 0px'`, threshold 0). On entry: unobserve,
   add `is-in`, and on the next frame remove `is-pending` (so the transition runs from the pending
   state). Then remove `is-in` on the element's `transitionend` for `clip-path` or after a 1400ms
   fallback timeout, whichever comes first. After cleanup the element has neither class.
4. Export nothing; the module runs on import.

## Done means

`node tools/check-d1.cjs` prints `ALL PASS`. Then stop. Report the files written and the final
check output.
