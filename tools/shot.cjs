// Photographs a page of the running site in Chrome, for checking layout by eye.
//   node tools/shot.cjs <url> <out.png> [--w=1440] [--h=900] [--sel=<css>] [--y=<px>] [--full]
//                                       [--wait=900] [--reduced] [--hover=<css>]
// --sel scrolls that element to the top of the viewport before the shot; --y scrolls to an offset.
// --full takes the whole page (tall pages come out too small to read; prefer --sel).
// --reduced emulates prefers-reduced-motion. --hover moves the pointer onto an element first.
// It prints console errors, and says if the page is wider than the viewport.
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

(async () => {
  const [url, out, ...rest] = process.argv.slice(2);
  if (!url || !out) {
    console.error('usage: node tools/shot.cjs <url> <out.png> [--w= --h= --sel= --y= --full --wait= --reduced --hover=]');
    process.exit(2);
  }
  const opt = Object.fromEntries(rest.map((a) => a.replace(/^--/, '').split(/=(.*)/s).slice(0, 2)).map(([k, v]) => [k, v ?? true]));
  const width = +(opt.w ?? 1440);
  const height = +(opt.h ?? 900);

  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: opt.reduced ? 'reduce' : 'no-preference',
  });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && !/favicon/.test(m.text()) && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));

  const response = await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  if (opt.full) {
    // Walk the page once so anything that waits to scroll in has done so.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
  } else if (opt.sel) {
    const found = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      return true;
    }, opt.sel);
    if (!found) console.log(`NOT FOUND: ${opt.sel}`);
  } else if (opt.y) {
    await page.evaluate((y) => window.scrollTo(0, y), +opt.y);
  }
  if (opt.hover) await page.hover(opt.hover).catch(() => console.log(`NOT FOUND: ${opt.hover}`));

  await page.waitForTimeout(+(opt.wait ?? 900));
  await page.screenshot({ path: out, fullPage: !!opt.full });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (response && response.status() >= 400) console.log(`HTTP ${response.status()}`);
  if (overflow > 0) console.log(`OVERFLOW: page is ${overflow}px wider than the viewport`);
  if (errors.length) console.log('ERRORS:\n' + errors.join('\n'));
  console.log(`${out} ${width}x${height}`);
  await browser.close();
})();
