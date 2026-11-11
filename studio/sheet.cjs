// Lays every plate in src/assets/plates out on one contact sheet, for review.
//   node studio/sheet.cjs <out.png>
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const DIR = path.join(__dirname, '..', 'src', 'assets', 'plates');
const COLS = 4;
const W = 480;
const H = 360;
const GAP = 12;

(async () => {
  const out = process.argv[2];
  if (!out) throw new Error('Usage: node studio/sheet.cjs <out.png>');
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.webp')).sort();
  const rows = Math.ceil(files.length / COLS);
  const tiles = await Promise.all(
    files.map(async (f, i) => ({
      input: await sharp(path.join(DIR, f)).resize(W, H, { fit: 'cover' }).png().toBuffer(),
      left: GAP + (i % COLS) * (W + GAP),
      top: GAP + Math.floor(i / COLS) * (H + GAP),
    })),
  );
  await sharp({ create: { width: GAP + COLS * (W + GAP), height: GAP + rows * (H + GAP), channels: 3, background: '#808890' } })
    .composite(tiles)
    .png()
    .toFile(out);
  console.log(files.map((f, i) => `${i + 1}. ${f}`).join('\n'));
})();
