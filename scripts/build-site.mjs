// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html      every example in every theme (print version)
//   site/examples/<example>-interactive.html  every example, interactive, in its own theme
//   site/shots/<theme>.jpg                     page one of the first example in each theme
//   site/shots/pocket.jpg, card-front.jpg, card-back.jpg, interactive.jpg
//   site/sitemap.xml                           the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { renderChecklist, renderInteractive } from '../skills/checklist-md/scripts/lib/render.mjs';
import { validate } from '../skills/checklist-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/checklist-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/checklist-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const files = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const docs = new Map();
const pages = [];
for (const file of files) {
  const name = path.basename(file, '.json');
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  docs.set(name, doc);
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderChecklist(doc, { theme }));
    pages.push({ out, name, theme });
  }
  const out = path.join(exDir, `${name}-interactive.html`);
  writeFileSync(out, renderInteractive(doc));
  pages.push({ out, name, theme: 'interactive' });
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`]
  .concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(
  path.join(site, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
  const find = (name, theme) => pages.find((x) => x.name === name && x.theme === theme).out;
  const shootPages = async (file, targets) => {
    await openCard(page, file);
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${file}: the text does not fit the page`);
    const els = await page.$$('.page');
    for (const [index, name] of targets) {
      await els[index].screenshot({ path: path.join(shotDir, `${name}.jpg`), type: 'jpeg', quality: 84 });
      console.log(`shot site/shots/${name}.jpg`);
    }
  };
  const first = path.basename(files[0], '.json');
  for (const theme of THEME_IDS) await shootPages(find(first, theme), [[0, theme]]);
  await shootPages(find('small-aircraft-preflight', 'cockpit'), [[0, 'pocket']]);
  await shootPages(find('camping-packing', 'fieldguide'), [[0, 'card-front'], [1, 'card-back']]);

  // The interactive page: tick a few boxes and type a name, as a user would.
  const ipage = await browser.newPage({ viewport: { width: 760, height: 1180 }, deviceScaleFactor: 2 });
  await ipage.goto(pathToFileURL(find('new-hire-onboarding', 'interactive')).href, { waitUntil: 'networkidle' });
  await ipage.evaluate(() => document.fonts.ready);
  await ipage.evaluate(() => localStorage.clear());
  await ipage.reload({ waitUntil: 'networkidle' });
  const labs = await ipage.$$('.ck-lab');
  for (const i of [0, 1, 2, 3, 4, 5, 6, 8]) await labs[i].click();
  await ipage.screenshot({ path: path.join(shotDir, 'interactive.jpg'), type: 'jpeg', quality: 84 });
  console.log('shot site/shots/interactive.jpg');
  await browser.close();
}
