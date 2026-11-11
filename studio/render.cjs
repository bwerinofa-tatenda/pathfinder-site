// Photographs every plate in src/visuals/scenes.ts and writes it to src/assets/plates/<name>.webp.
//   node studio/render.cjs            every plate
//   node studio/render.cjs about cta  only these
// The studio server must be running: npm run studio
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

const BASE = 'http://127.0.0.1:8750/plate.html';
const OUT = path.join(__dirname, '..', 'src', 'assets', 'plates');

(async () => {
  const only = process.argv.slice(2);
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  page.on('pageerror', (e) => console.log(`ERROR ${e}`));

  await page.goto(BASE, { waitUntil: 'networkidle' });
  const sizes = await page.evaluate(() => window.plates);
  const unknown = only.filter((name) => !sizes[name]);
  if (unknown.length) throw new Error(`No plate named: ${unknown.join(', ')}`);

  for (const [name, [width, height]] of Object.entries(sizes)) {
    if (only.length && !only.includes(name)) continue;
    await page.setViewportSize({ width, height });
    await page.goto(`${BASE}?scene=${name}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('canvas[data-ready]');
    await page.waitForTimeout(150);
    const file = path.join(OUT, `${name}.webp`);
    await sharp(await page.screenshot()).webp({ quality: 90 }).toFile(file);
    console.log(`${name}.webp ${width * 2}x${height * 2} ${Math.round(fs.statSync(file).size / 1024)}KB`);
  }
  await browser.close();
})();
