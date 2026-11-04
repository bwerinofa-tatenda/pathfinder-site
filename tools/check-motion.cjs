// Behaviour check for the moving parts (Robot, RunFeed, Carousel, RoiChart, reveal.ts), on the
// home page, which uses all five. Builds the site, serves dist/ on 127.0.0.1:8791 and drives / in
// Chrome, once with motion and once with prefers-reduced-motion. Prints PASS/FAIL per check and
// ALL PASS at the end.
//   node tools/check-motion.cjs        (from pathfinder-site/)
const { spawnSync } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PORT = 8791;
const URL = `http://127.0.0.1:${PORT}/`;
// The articles carousel (eight posts) and the four problem cards, which reveal below the fold.
const CAR = 'section:has(.carousel-track[aria-label="Articles"])';
const REVEAL_A = '.problem:nth-child(1)';
const REVEAL_B = '.problem:nth-child(2)';
const results = [];
const check = (name, ok, detail = '') => {
  results.push(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function build() {
  const r = spawnSync('npx astro build', { cwd: ROOT, shell: true, encoding: 'utf-8', errors: 'replace' });
  const out = `${r.stdout || ''}${r.stderr || ''}`;
  if (r.status !== 0) {
    console.log(out.split('\n').slice(-40).join('\n'));
    check('astro build', false, `exit ${r.status}`);
    return false;
  }
  check('astro build', true);
  return fs.existsSync(path.join(DIST, 'index.html'));
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.json': 'application/json', '.xml': 'application/xml' };
function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(DIST, p);
    if (!f.startsWith(DIST)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => server.listen(PORT, '127.0.0.1', () => r(server)));
}

// Counts rAF callbacks and robot:work events from the first script on.
const INIT = () => {
  window.__raf = 0;
  const raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (cb) => raf((t) => { window.__raf++; cb(t); });
  window.__work = [];
  document.addEventListener('robot:work', (e) => window.__work.push(e.detail && e.detail.kind));
};

async function open(browser, { reduced, width = 1280, height = 900 }) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.addInitScript(INIT);
  await page.goto(URL, { waitUntil: 'load' });
  return { ctx, page, errors };
}

const tx = (page, sel) => page.$eval(sel, (el) => {
  const t = getComputedStyle(el).transform;
  if (!t || t === 'none') return 0;
  return new DOMMatrixReadOnly(t).m41;
});

async function motionSuite(browser) {
  const { ctx, page, errors } = await open(browser, { reduced: false });
  const label = (s) => `[motion] ${s}`;

  // Robot
  const parts = await page.$$eval('.robot [data-part]', (els) => els.map((e) => e.dataset.part).sort().join(','));
  check(label('robot has the nine named parts'), parts === 'arm-l,arm-r,body,foot-l,foot-r,head,leg-l,leg-r,shoulders', parts);
  check(label('robot svg is aria-hidden'), (await page.$eval('.robot svg', (s) => s.getAttribute('aria-hidden'))) === 'true');
  await sleep(200);
  const assembling = await page.$$eval('.robot [data-part]', (els) => els.some((e) => e.getAnimations().length > 0));
  check(label('robot assembles on load'), assembling);
  await sleep(2400);
  const settled = await page.$$eval('.robot [data-part]', (els) => els.every((e) => e.getAnimations().length === 0 && getComputedStyle(e).opacity === '1'));
  check(label('robot is assembled and still after 2.6s'), settled);
  check(label('robot has .is-ready'), await page.$eval('.robot', (r) => r.classList.contains('is-ready')));
  const w = await page.$eval('.robot', (r) => r.getBoundingClientRect().width);
  check(label('robot width 150 to 220px at 1280'), w >= 150 && w <= 220, `${w}`);

  await page.mouse.move(5, 300);
  await sleep(500);
  const left = await tx(page, '.robot-eyes');
  await page.mouse.move(1275, 300);
  await sleep(500);
  const right = await tx(page, '.robot-eyes');
  check(label('eyes follow the pointer'), left < -0.5 && right > 0.5, `left ${left.toFixed(2)} right ${right.toFixed(2)}`);
  const look = await tx(page, '.robot-look');
  check(label('head leans toward the pointer, less than the eyes'), look > 0 && look < right, `${look.toFixed(2)}`);

  await page.evaluate(() => document.dispatchEvent(new CustomEvent('robot:work', { detail: { kind: 'nod' } })));
  await sleep(40);
  check(label('robot nods on robot:work'), await page.$eval('.robot [data-part="head"]', (h) => h.getAnimations().length > 0));

  // RunFeed: started at load, should finish one run within 12s of load.
  const steps = await page.$$eval('.runfeed .runfeed-step', (els) => els.length);
  check(label('runfeed has six steps'), steps === 6, `${steps}`);
  const h0 = await page.$eval('.runfeed', (f) => f.getBoundingClientRect().height);
  let done = 0;
  for (let i = 0; i < 40 && done < 6; i++) { await sleep(250); done = await page.$$eval('.runfeed .runfeed-step.is-done', (e) => e.length); }
  check(label('runfeed completes all six steps'), done === 6, `${done}`);
  await sleep(600);
  check(label('runfeed shows the result'), await page.$eval('.runfeed-result', (r) => r.classList.contains('is-shown')));
  const h1 = await page.$eval('.runfeed', (f) => f.getBoundingClientRect().height);
  check(label('runfeed height does not change while running'), Math.abs(h1 - h0) <= 1, `${h0} -> ${h1}`);
  const work = await page.evaluate(() => window.__work);
  check(label('runfeed sends robot:work per step, wave last'), work.filter((k) => k === 'nod').length >= 6 && work.includes('wave'), work.join(','));
  check(label('status reads Done after a run'), (await page.$eval('.runfeed-status', (s) => s.textContent.trim())) === 'Done');

  const toggle = '.runfeed-toggle';
  check(label('pause button visible'), await page.$eval(toggle, (b) => !b.hidden && b.offsetWidth > 0));
  await page.click(toggle);
  check(label('pause sets aria-pressed and Paused'), (await page.$eval(toggle, (b) => b.getAttribute('aria-pressed'))) === 'true' && (await page.$eval('.runfeed-status', (s) => s.textContent.trim())) === 'Paused');
  const workBefore = (await page.evaluate(() => window.__work.length));
  await sleep(9000);
  const workAfter = (await page.evaluate(() => window.__work.length));
  check(label('paused feed does not advance'), workAfter === workBefore, `${workBefore} -> ${workAfter}`);
  await page.click(toggle);
  check(label('play resumes'), (await page.$eval(toggle, (b) => b.getAttribute('aria-pressed'))) === 'false');
  await page.click(toggle); // pause again so the idle check is quiet

  // Idle: no rAF loop while nothing moves.
  await page.mouse.move(640, 450);
  await sleep(1500);
  const r0 = await page.evaluate(() => window.__raf);
  await sleep(1500);
  const r1 = await page.evaluate(() => window.__raf);
  check(label('no idle requestAnimationFrame loop'), r1 - r0 < 10, `${r1 - r0} callbacks in 1.5s`);

  // RoiChart
  const rows = await page.$$eval('.roichart .rc-row', (r) => r.map((row) => ({
    full: row.querySelectorAll('.rc-block:not(.is-part)').length,
    part: [...row.querySelectorAll('.rc-block.is-part')].map((b) => Number(getComputedStyle(b).getPropertyValue('--f'))),
    tab: row.getAttribute('tabindex'),
  })));
  const want = [[24, []], [12, [0.6]], [10, [0.08]], [6, [0.72]], [4, [0.2]]];
  const rowsOk = rows.length === 5 && rows.every((r, i) => r.full === want[i][0] && r.part.length === want[i][1].length && r.part.every((f, j) => Math.abs(f - want[i][1][j]) < 0.001) && r.tab === '0');
  check(label('roichart rows and blocks'), rowsOk, JSON.stringify(rows));
  const hidden = await page.$$eval('.roichart .rc-block', (b) => b.every((x) => getComputedStyle(x).opacity === '0'));
  check(label('roichart blocks wait until in view'), hidden);
  await page.$eval('.roichart', (c) => c.scrollIntoView({ block: 'center' }));
  await sleep(2600);
  const shown = await page.$$eval('.roichart .rc-block', (b) => b.every((x) => getComputedStyle(x).opacity === '1'));
  check(label('roichart blocks fill when in view'), shown);
  check(label('roichart total'), (await page.$eval('.roichart .rc-total', (t) => t.textContent)).includes('R576,000'));
  const geom = await page.$$eval('.roichart .rc-row:first-child .rc-block', (b) => {
    const a = b[0].getBoundingClientRect(), c = b[1].getBoundingClientRect();
    return { h: a.height, gap: c.left - a.right };
  });
  check(label('blocks at most 24px tall with a 2px gap'), geom.h <= 24 && geom.h >= 12 && Math.abs(geom.gap - 2) < 0.6, JSON.stringify(geom));
  const valueColour = await page.$eval('.roichart .rc-value', (v) => getComputedStyle(v).color);
  check(label('values are not in the data colour'), valueColour !== 'rgb(162, 0, 212)', valueColour);

  const row2 = '.roichart .rc-row:nth-child(2)';
  await page.hover(row2);
  await sleep(300);
  const tip = await page.$eval(`${row2} .rc-tip`, (t) => ({ vis: getComputedStyle(t).visibility, op: getComputedStyle(t).opacity, text: t.textContent }));
  check(label('hover shows the working'), tip.vis === 'visible' && tip.op === '1' && tip.text.includes('R350') && tip.text.includes('R126,000'), JSON.stringify(tip));
  await page.mouse.move(5, 5);
  await page.focus('.roichart .rc-row:nth-child(3)');
  await sleep(300);
  check(label('keyboard focus shows the working'), await page.$eval('.roichart .rc-row:nth-child(3) .rc-tip', (t) => getComputedStyle(t).visibility === 'visible' && getComputedStyle(t).opacity === '1'));

  const tg = '.roichart .rc-toggle';
  check(label('table toggle starts unpressed'), (await page.$eval(tg, (b) => b.getAttribute('aria-pressed'))) === 'false' && (await page.$eval('.roichart .rc-table', (t) => t.hidden)));
  await page.click(tg);
  const tableState = await page.evaluate(() => {
    const t = document.querySelector('.roichart .rc-table');
    const l = document.querySelector('.roichart .rc-list');
    const b = document.querySelector('.roichart .rc-toggle');
    return { tHidden: t.hidden, lHidden: l.hidden, pressed: b.getAttribute('aria-pressed'), text: b.textContent.trim(), rows: t.querySelectorAll('tbody tr').length, foot: (t.querySelector('tfoot') || {}).textContent || '' };
  });
  check(label('toggle shows the table'), !tableState.tHidden && tableState.lHidden && tableState.pressed === 'true' && tableState.text === 'Show as chart' && tableState.rows === 5 && tableState.foot.includes('R576,000'), JSON.stringify(tableState));
  await page.click(tg);

  // Carousel
  const car = `${CAR} .carousel`;
  check(label('carousel ready'), await page.$eval(car, (c) => c.classList.contains('is-ready')));
  await page.$eval(car, (c) => c.scrollIntoView({ block: 'center' }));
  await sleep(300);
  const align = await page.evaluate((sel) => {
    const first = document.querySelector(`${sel} .carousel-track > *`).getBoundingClientRect().left;
    const head = document.querySelector(`${sel} .wrap h2`).getBoundingClientRect().left;
    return { first, head };
  }, CAR);
  check(label('first slide lines up with the page column'), Math.abs(align.first - align.head) <= 2, JSON.stringify(align));
  const slides = await page.$$eval(`${CAR} .carousel-track > *`, (s) => s.map((x) => `${x.getAttribute('aria-roledescription')}|${x.getAttribute('aria-label')}`));
  check(label('slides labelled n of 8'), slides.length === 8 && slides.every((s, i) => s === `slide|${i + 1} of 8`), slides.join(' '));
  check(label('prev disabled at start'), await page.$eval(`${car} .carousel-prev`, (b) => b.disabled));
  const dots = await page.$$eval(`${car} .carousel-dots > span`, (d) => ({ n: d.length, on: d.filter((x) => x.classList.contains('is-on')).length }));
  check(label('one dot per slide, visible ones on'), dots.n === 8 && dots.on >= 1 && dots.on < 8, JSON.stringify(dots));
  await page.click(`${car} .carousel-next`);
  await sleep(900);
  const sl = await page.$eval(`${car} .carousel-track`, (t) => t.scrollLeft);
  check(label('next scrolls'), sl > 50, `${sl}`);
  check(label('prev enabled after next'), !(await page.$eval(`${car} .carousel-prev`, (b) => b.disabled)));
  for (let i = 0; i < 10; i++) {
    if (await page.$eval(`${car} .carousel-next`, (b) => b.disabled)) break;
    await page.click(`${car} .carousel-next`);
    await sleep(800);
  }
  const end = await page.$eval(`${car} .carousel-track`, (t) => t.scrollLeft + t.clientWidth >= t.scrollWidth - 2);
  check(label('next reaches the end and disables'), end && (await page.$eval(`${car} .carousel-next`, (b) => b.disabled)));
  check(label('track is keyboard focusable'), (await page.$eval(`${car} .carousel-track`, (t) => t.tabIndex)) === 0);

  // Reveal
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.reload({ waitUntil: 'load' });
  await sleep(300);
  check(label('reveal holds content below the fold'), await page.$eval(REVEAL_A, (e) => e.classList.contains('is-pending')));
  check(label('reveal sets a stagger index'), (await page.$eval(REVEAL_B, (e) => getComputedStyle(e).getPropertyValue('--d').trim())) === '1');
  await page.$eval(REVEAL_A, (e) => e.scrollIntoView({ block: 'center' }));
  await sleep(1800);
  const rv = await page.$eval(REVEAL_A, (e) => ({ c: e.className, op: getComputedStyle(e).opacity, cp: getComputedStyle(e).clipPath }));
  check(label('reveal finishes and cleans up'), !rv.c.includes('is-pending') && !rv.c.includes('is-in') && rv.op === '1' && (rv.cp === 'none' || rv.cp === ''), JSON.stringify(rv));

  check(label('no console errors'), errors.length === 0, errors.join(' | '));
  await ctx.close();

  // A viewport tall enough to show the problem cards at load: they must not be held back.
  const tall = await open(browser, { reduced: false, height: 2000 });
  await sleep(300);
  check(label('reveal leaves in-view content alone'), await tall.page.$eval(REVEAL_A, (e) => !e.classList.contains('is-pending')));
  await tall.ctx.close();
}

async function reducedSuite(browser) {
  const { ctx, page, errors } = await open(browser, { reduced: true });
  const label = (s) => `[reduced] ${s}`;
  await sleep(150);
  check(label('robot does not animate'), await page.$$eval('.robot [data-part]', (els) => els.every((e) => e.getAnimations().length === 0 && getComputedStyle(e).opacity === '1')));
  await page.mouse.move(5, 300);
  await sleep(400);
  check(label('eyes stay still'), Math.abs(await tx(page, '.robot-eyes')) < 0.01);
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('robot:work', { detail: { kind: 'nod' } })));
  await sleep(40);
  check(label('no nod'), await page.$eval('.robot [data-part="head"]', (h) => h.getAnimations().length === 0));
  const feed = await page.evaluate(() => ({
    done: document.querySelectorAll('.runfeed .runfeed-step.is-done').length,
    result: document.querySelector('.runfeed-result').classList.contains('is-shown'),
    status: document.querySelector('.runfeed-status').textContent.trim(),
    toggleHidden: document.querySelector('.runfeed-toggle').hidden,
  }));
  check(label('feed shows the finished run at once'), feed.done === 6 && feed.result && feed.status === 'Done' && feed.toggleHidden, JSON.stringify(feed));
  await sleep(2500);
  // The one event recorded is the nod this suite dispatched itself, above.
  const sent = await page.evaluate(() => window.__work.length);
  check(label('feed sends no robot:work'), sent === 1, `${sent} events`);
  check(label('chart blocks visible without scrolling'), await page.$$eval('.roichart .rc-block', (b) => b.every((x) => getComputedStyle(x).opacity === '1')));
  check(label('chart total final at once'), (await page.$eval('.roichart .rc-total', (t) => t.textContent)).includes('R576,000'));
  check(label('reveal never holds content'), await page.$$eval('[data-reveal]', (e) => e.every((x) => !x.classList.contains('is-pending'))));
  const car = `${CAR} .carousel`;
  await page.click(`${car} .carousel-next`);
  await sleep(150);
  check(label('carousel next scrolls without smooth delay'), (await page.$eval(`${car} .carousel-track`, (t) => t.scrollLeft)) > 50);
  check(label('no console errors'), errors.length === 0, errors.join(' | '));
  await ctx.close();
}

async function overflowSuite(browser) {
  for (const width of [375, 768, 1280]) {
    const { ctx, page } = await open(browser, { reduced: true, width, height: 800 });
    const o = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    check(`[${width}] no horizontal overflow`, o.sw <= o.cw, JSON.stringify(o));
    if (width === 375) {
      const rw = await page.$eval('.robot', (r) => r.getBoundingClientRect().width);
      check('[375] robot 120 to 220px wide', rw >= 120 && rw <= 220, `${rw}`);
      const rowW = await page.$eval('.roichart .rc-row:first-child .rc-bar', (b) => b.getBoundingClientRect().width);
      check('[375] chart bar spans at least 260px', rowW >= 260, `${rowW}`);
    }
    await ctx.close();
  }
}

(async () => {
  if (!build()) { console.log('FAILED: build'); process.exit(1); }
  const server = await serve();
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    await motionSuite(browser);
    await reducedSuite(browser);
    await overflowSuite(browser);
  } catch (e) {
    check('suite ran to the end', false, String(e).split('\n')[0]);
  } finally {
    await browser.close();
    server.close();
  }
  const failed = results.filter((r) => !r).length;
  console.log(failed ? `${failed} FAILED` : 'ALL PASS');
  process.exit(failed ? 1 : 0);
})();
