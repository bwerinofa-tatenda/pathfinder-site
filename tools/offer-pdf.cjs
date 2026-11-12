// Renders offer/service-offering.html to offer/Pathfinder-Technologies-service-offering.pdf with
// headless Chrome, and checks that every unit of briefs/offer-doc-text.md is on the page.
//   node tools/offer-pdf.cjs
// Exits non-zero if the font or the cover image did not load, a resource failed, a unit of
// text is missing, a text node uses a weight and width that has no @font-face, or the PDF holds
// a Type 3 font (Chrome's fallback for a variable font, which Microsoft Edge renders badly).
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('D:/Projects/SMM/skool-scraper/node_modules/playwright-core');

const root = path.resolve(__dirname, '..');
const htmlPath = path.join(root, 'offer', 'service-offering.html');
const pdfPath = path.join(root, 'offer', 'Pathfinder-Technologies-service-offering.pdf');
const textPath = path.join(root, 'briefs', 'offer-doc-text.md');

// The text of the drawing: its title, the lines in each box and the labels beside the connectors.
const DRAWING_LINES = [
  'Every route starts with a free call, and the price is fixed before work starts',
  'Free 30-minute call', 'with our CTO',
  'Ready-made agent', 'Scope and price set in advance', 'No assessment needed',
  'AI Readiness Assessment', 'Usually about a week, fixed fee', 'Each opportunity valued in Rand',
  'Scope, price and timeline', 'fixed in writing', 'before any work starts',
  'Build in stages', 'Tested on your real work', 'Paid as each part goes live',
  'Go live', 'Your team trained',
  'Measure and support', 'Checked against the baseline', 'Then monitoring and fixes',
  'for a standard job', 'not sure where to start',
  'If you already know the process,', 'skip the assessment',
];

const normalise = (s) =>
  s
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Splits the snapshot into the units the page has to hold.
function sourceUnits() {
  const lines = fs.readFileSync(textPath, 'utf8').split(/\r?\n/);
  const cut = lines.findIndex((l) => l.trim() === '---');
  if (cut < 0) throw new Error('no --- line in ' + textPath);
  const body = lines.slice(cut + 1);

  const units = [];
  let inDrawing = false;
  for (const raw of body) {
    const line = raw.trim();
    if (inDrawing) {
      if (line.endsWith(']')) inDrawing = false;
      continue;
    }
    if (line.startsWith('[Drawing.')) {
      if (!line.endsWith(']')) inDrawing = true;
      continue;
    }
    if (!line) continue;
    if (/^# /.test(line)) continue;
    if (/^\|[\s|:-]+\|$/.test(line)) continue;
    if (line.startsWith('|')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      units.push(...cells.filter(Boolean));
      continue;
    }
    const stripped = line
      .replace(/^#+\s+/, '')
      .replace(/^- /, '')
      .replace(/^\d+\.\s+/, '')
      .replace(/^>\s+/, '')
      .replace(/\*\*/g, '');
    if (stripped) units.push(stripped);
  }
  return units;
}

(async () => {
  let browser;
  let failed = false;
  const fail = (msg) => {
    console.error('FAIL ' + msg);
    failed = true;
  };
  try {
    browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
    const page = await browser.newPage();
    const problems = [];
    page.on('requestfailed', (r) => problems.push('request failed: ' + r.url()));
    page.on('console', (m) => m.type() === 'error' && problems.push('console: ' + m.text()));
    page.on('pageerror', (e) => problems.push('page error: ' + String(e)));

    await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const state = await page.evaluate(() => ({
      fontOk: document.fonts.check('10pt "Archivo"') && [...document.fonts].some((f) => f.status === 'loaded'),
      coverWidth: (document.querySelector('.cover-plate') || {}).naturalWidth || 0,
    }));
    if (!state.fontOk) fail('Archivo did not load');
    if (!state.coverWidth) fail('the cover image has a naturalWidth of 0');
    problems.forEach(fail);

    // Every weight and width a text node uses must have its own @font-face, or the browser falls
    // back to the nearest face and the page no longer matches the fonts we embed.
    const fontUse = await page.evaluate(() => {
      const faces = [...document.fonts].map((f) => `${f.weight}/${parseFloat(f.stretch)}`);
      const used = new Set();
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        if (!n.nodeValue.trim() || !n.parentElement) continue;
        const cs = getComputedStyle(n.parentElement);
        used.add(`${cs.fontWeight}/${parseFloat(cs.fontStretch)}`);
      }
      return { faces, missing: [...used].filter((u) => !faces.includes(u)) };
    });
    fontUse.missing.forEach((u) => {
      const [w, d] = u.split('/');
      fail(`a text node uses weight ${w} at width ${d}% and no @font-face has it`);
    });

    // Text check.
    const pageText = normalise(await page.evaluate(() => document.body.innerText));
    const units = [...sourceUnits(), ...DRAWING_LINES];
    const missing = units.filter((u) => !pageText.includes(normalise(u)));
    console.log(`TEXT ${units.length - missing.length}/${units.length}`);
    missing.forEach((u) => console.log('MISSING: ' + u));
    if (missing.length) failed = true;

    // PDF.
    await page.pdf({
      path: pdfPath,
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true,
    });
    const buf = fs.readFileSync(pdfPath);
    const raw = buf.toString('latin1');
    const counts = [...raw.matchAll(/\/Type\s*\/Pages[^>]*?\/Count\s+(\d+)/g)].map((m) => +m[1]);
    const alt = (raw.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
    const pages = counts.length ? Math.max(...counts) : alt;
    console.log(`PAGES ${pages}`);
    console.log(`SIZE ${(buf.length / 1024).toFixed(0)} KB ${path.relative(root, pdfPath)}`);
    const type3 = (raw.match(/\/Subtype\s*\/Type3/g) || []).length;
    const embedded = (raw.match(/\/FontFile2/g) || []).length;
    console.log(`FONTS ${embedded} embedded, ${type3} Type3`);
    if (type3) fail(`the PDF holds ${type3} Type 3 font(s)`);
    if (!embedded) fail('the PDF embeds no TrueType font file');
  } catch (e) {
    fail(e && e.stack ? e.stack : String(e));
  } finally {
    if (browser) await browser.close();
  }
  process.exit(failed ? 1 : 0);
})();
