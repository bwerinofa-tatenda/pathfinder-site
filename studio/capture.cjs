// Photographs a studio page in Chrome with WebGL on.
//   node studio/capture.cjs <url> <out.png> [width] [height] [waitMs] [scale]
// The studio server must be running: npx vite studio
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

(async () => {
  const [url, out, w = '1440', h = '900', wait = '1200', scale = '1'] = process.argv.slice(2);
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +scale });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(+wait);
  await page.screenshot({ path: out });
  if (errors.length) console.log('ERRORS:\n' + errors.join('\n'));
  console.log(`${out} ${w}x${h}@${scale}`);
  await browser.close();
})();
