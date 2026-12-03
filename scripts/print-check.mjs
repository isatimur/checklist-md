// Prove the print layout: render every example in every theme on A4, US Letter and the paper
// the example asks for (A5 for pocket cards), print each to PDF in Chromium, and require the
// right page count with text that fits.
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openCard, countPdfPages } from './load-playwright.mjs';
import { renderChecklist } from '../skills/checklist-md/scripts/lib/render.mjs';
import { validate } from '../skills/checklist-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/checklist-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

// The page count each layout must print to: a sheet is one page, a two-sided card is two.
const PAGES = { sheet: 1, card: 2 };
// Below this the fit script has shrunk the text too far to read.
const MIN_SCALE = 0.7;

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
if (!examples.length) throw new Error('no examples/*.json to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    for (const paper of [...new Set(['a4', 'letter', doc.paper || 'a4'])]) {
      const layout = doc.layout || 'sheet';
      const name = `${path.basename(file, '.json')}-${theme}-${paper}`;
      const html = path.join(outDir, `${name}.html`);
      writeFileSync(html, renderChecklist(doc, { theme, paper, layout }));
      await openCard(page, html);
      await page.emulateMedia({ media: 'print' });
      const fit = await page.evaluate(() => ({
        fit: document.documentElement.dataset.fit,
        scale: Math.min(...[...document.querySelectorAll('.page')].map((p) => Number(p.dataset.scale || 0))),
      }));
      const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
      await page.emulateMedia({ media: 'screen' });
      const pages = countPdfPages(pdf);
      const ok = pages === PAGES[layout] && fit.fit === 'ok' && fit.scale >= MIN_SCALE;
      total++;
      if (!ok) failures++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages} page${pages === 1 ? '' : 's'}, fit=${fit.fit}, scale=${fit.scale}`);
    }
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts print on their expected pages at a readable size (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);
