// Behaviour check for the parts of the site that move or respond: the live hero terrain, the route
// lines that draw in, the capability index, the carousel, the nav, and horizontal overflow. It
// drives a running site (the dev server by default) in Chrome, prints one PASS or FAIL line per
// check with the measured value, and exits 1 if any check fails.
//   node tools/check-motion.cjs [baseUrl]        (from pathfinder-site/; default http://127.0.0.1:8760)
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

const BASE = (process.argv[2] || 'http://127.0.0.1:8760').replace(/\/$/, '');
const results = [];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Records a check. A check that throws is a failure with the error as its measured value, so one
// broken selector does not hide the checks after it.
async function check(name, run) {
  let ok = false;
  let detail = '';
  try {
    ({ ok, detail } = await run());
  } catch (error) {
    detail = `threw: ${String(error.message || error).split('\n')[0]}`;
  }
  results.push(ok);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${detail}`);
}

// Runs `fn` with a fresh page and always closes its context, also when `fn` throws.
async function withPage(browser, options, fn) {
  const { init, path = '/', ...contextOptions } = options;
  const context = await browser.newContext(contextOptions);
  try {
    const page = await context.newPage();
    if (init) await page.addInitScript(init);
    await page.goto(`${BASE}${path}`, { waitUntil: 'load' });
    return await fn(page);
  } finally {
    await context.close();
  }
}

const DESKTOP = { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' };
const HERO = '.hero-terrain canvas[data-ready="true"]';

// Counts the distinct colours in a 64 by 64 block from the middle right of the canvas. The canvas
// is copied onto a 2D canvas inside an animation frame, before the browser clears its drawing buffer.
function readBlock(page) {
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => {
          const source = document.querySelector('.hero-terrain canvas');
          const copy = document.createElement('canvas');
          copy.width = 64;
          copy.height = 64;
          const ctx = copy.getContext('2d', { willReadFrequently: true });
          const sx = Math.floor(source.width * 0.72);
          const sy = Math.max(0, Math.floor(source.height / 2 - 32));
          ctx.drawImage(source, sx, sy, 64, 64, 0, 0, 64, 64);
          const data = ctx.getImageData(0, 0, 64, 64).data;
          const seen = new Set();
          for (let i = 0; i < data.length; i += 4) seen.add((data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3]);
          resolve(seen.size);
        });
      }),
  );
}

async function heroTerrainIsLive(browser) {
  await check('1 hero terrain is live', () =>
    withPage(browser, DESKTOP, async (page) => {
      await page.waitForSelector(HERO, { timeout: 8000 });
      await sleep(800);
      const colours = await readBlock(page);
      if (colours > 1) return { ok: true, detail: `${colours} distinct colours in a 64 by 64 block` };
      // The drawing buffer was already cleared, so compare two screenshots of the canvas instead.
      const box = await (await page.$('.hero-terrain canvas')).boundingBox();
      const clip = { x: box.x, y: box.y, width: Math.min(box.width, 1440), height: Math.min(box.height, 900) };
      const first = await page.screenshot({ clip });
      await sleep(2500);
      const second = await page.screenshot({ clip });
      const differ = !first.equals(second);
      return { ok: differ, detail: `block read was uniform (${colours} colour); screenshots 2.5s apart ${differ ? 'differ' : 'are identical'}` };
    }),
  );
}

async function waypointLabels(browser) {
  await check('2 waypoint labels appear', () =>
    withPage(browser, DESKTOP, async (page) => {
      let count = 0;
      const start = Date.now();
      while (Date.now() - start < 6000) {
        count = await page.$$eval('.hero-terrain .terrain-stop', (els) => els.length);
        if (count >= 2) break;
        await sleep(250);
      }
      return { ok: count >= 2, detail: `${count} .terrain-stop after ${((Date.now() - start) / 1000).toFixed(1)}s` };
    }),
  );
}

async function heroReducedMotion(browser) {
  await check('3 hero is still with reduced motion', () =>
    withPage(browser, { ...DESKTOP, reducedMotion: 'reduce' }, async (page) => {
      await page.waitForSelector(HERO, { timeout: 8000 });
      await sleep(1000);
      const clip = { x: 0, y: 0, width: 1440, height: 900 };
      const first = await page.screenshot({ clip });
      await sleep(2000);
      const second = await page.screenshot({ clip });
      const same = first.equals(second);
      return { ok: same, detail: `screenshots of the hero 2s apart ${same ? 'are identical' : 'differ'}` };
    }),
  );
}

async function heroWithoutWebgl(browser) {
  const init = () => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...rest);
    };
  };
  await check('4 hero falls back to the plate without WebGL 2', () =>
    withPage(browser, { ...DESKTOP, init }, async (page) => {
      await page.waitForSelector('.hero-terrain img.plate', { timeout: 5000 }).catch(() => {});
      const plates = await page.$$eval('.hero-terrain img.plate', (els) => els.length);
      const canvases = await page.$$eval('.hero-terrain canvas', (els) => els.length);
      return { ok: plates >= 1 && canvases === 0, detail: `${plates} img.plate, ${canvases} canvas` };
    }),
  );
}

async function routeLines(browser) {
  await check('5 route lines draw in once', () =>
    withPage(browser, DESKTOP, async (page) => {
      const pendingBefore = await page.$$eval('.routes [data-draw]', (els) => els.filter((el) => el.classList.contains('is-pending')).length);
      await page.$eval('.routes', (el) => el.scrollIntoView({ block: 'center' }));
      await sleep(2500);
      const after = await page.$$eval('.routes [data-draw]', (els) => ({
        total: els.length,
        pending: els.filter((el) => el.classList.contains('is-pending')).length,
        transforms: [...document.querySelectorAll('.routes .route-line')].map((line) => getComputedStyle(line).transform),
      }));
      const identity = after.transforms.every((t) => {
        if (t === 'none') return true;
        const m = new DOMMatrixReadOnly(t);
        return m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1 && m.e === 0 && m.f === 0;
      });
      const ok = pendingBefore >= 1 && after.pending === 0 && identity;
      return { ok, detail: `${pendingBefore} of ${after.total} pending before scrolling, ${after.pending} after; lines at identity: ${identity}` };
    }),
  );
}

async function routeLinesReduced(browser) {
  // Watches every class change from the first script on, so a line that is held back and released
  // again before the check runs still counts.
  const init = () => {
    window.__everPending = 0;
    new MutationObserver((records) => {
      for (const record of records) if (record.target.classList && record.target.classList.contains('is-pending')) window.__everPending++;
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'], subtree: true });
  };
  await check('6 route lines are never held back with reduced motion', () =>
    withPage(browser, { ...DESKTOP, reducedMotion: 'reduce', init }, async (page) => {
      await sleep(500);
      await page.$eval('.routes', (el) => el.scrollIntoView({ block: 'center' }));
      await sleep(800);
      const now = await page.$$eval('.is-pending', (els) => els.length);
      const ever = await page.evaluate(() => window.__everPending);
      return { ok: now === 0 && ever === 0, detail: `${now} with is-pending now, ${ever} class changes to is-pending` };
    }),
  );
}

async function capabilityIndex(browser) {
  await check('7 capability index follows the pointer', () =>
    withPage(browser, DESKTOP, async (page) => {
      await page.hover('.cap-row:nth-child(4)');
      await sleep(300);
      const state = await page.evaluate(() => {
        const rows = [...document.querySelectorAll('.cap-list .cap-row')];
        const plates = [...document.querySelectorAll('.cap-visual .cap-plate')];
        return {
          rowActive: rows.map((r, i) => (r.classList.contains('is-active') ? i + 1 : 0)).filter(Boolean),
          plateActive: plates.map((p, i) => (p.classList.contains('is-active') ? i + 1 : 0)).filter(Boolean),
        };
      });
      const ok = state.rowActive.join() === '4' && state.plateActive.join() === '4';
      return { ok, detail: `active rows [${state.rowActive}], active plates [${state.plateActive}]` };
    }),
  );
}

async function carousel(browser) {
  await check('8 carousel scrolls and disables previous at the start', () =>
    withPage(browser, DESKTOP, async (page) => {
      await page.waitForSelector('.carousel.is-ready', { timeout: 5000 });
      await page.$eval('.carousel', (el) => el.scrollIntoView({ block: 'center' }));
      await sleep(300);
      const prevDisabled = await page.$eval('.carousel .carousel-prev', (b) => b.disabled);
      const before = await page.$eval('.carousel .carousel-track', (t) => t.scrollLeft);
      await page.click('.carousel .carousel-next');
      await sleep(1000);
      const after = await page.$eval('.carousel .carousel-track', (t) => t.scrollLeft);
      return { ok: prevDisabled && after > before, detail: `previous disabled at start: ${prevDisabled}; scrollLeft ${before} to ${Math.round(after)}` };
    }),
  );
}

async function nav(browser) {
  await check('9 nav turns solid after scrolling', () =>
    withPage(browser, DESKTOP, async (page) => {
      await sleep(300);
      const atTop = await page.$eval('.nav', (n) => n.classList.contains('is-stuck'));
      await page.evaluate(() => window.scrollTo(0, 400));
      await sleep(400);
      const scrolled = await page.$eval('.nav', (n) => n.classList.contains('is-stuck'));
      return { ok: !atTop && scrolled, detail: `is-stuck at top: ${atTop}; after 400px: ${scrolled}` };
    }),
  );
}

async function overflow(browser) {
  for (const path of ['/', '/services/ai-agents', '/pricing', '/blog']) {
    for (const width of [390, 768, 1440]) {
      await check(`10 no horizontal overflow, ${path} at ${width}`, () =>
        withPage(browser, { viewport: { width, height: 900 }, path }, async (page) => {
          await sleep(500);
          const m = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
          return { ok: m.scroll <= m.client, detail: `scrollWidth ${m.scroll}, clientWidth ${m.client}` };
        }),
      );
    }
  }
}

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader'],
  });
  try {
    await heroTerrainIsLive(browser);
    await waypointLabels(browser);
    await heroReducedMotion(browser);
    await heroWithoutWebgl(browser);
    await routeLines(browser);
    await routeLinesReduced(browser);
    await capabilityIndex(browser);
    await carousel(browser);
    await nav(browser);
    await overflow(browser);
  } catch (error) {
    results.push(false);
    console.log(`FAIL the checks did not finish: ${String(error.message || error).split('\n')[0]}`);
  } finally {
    await browser.close();
  }
  const failed = results.filter((ok) => !ok).length;
  console.log(failed ? `${failed} of ${results.length} FAILED` : `ALL ${results.length} PASS`);
  process.exit(failed ? 1 : 0);
})();
