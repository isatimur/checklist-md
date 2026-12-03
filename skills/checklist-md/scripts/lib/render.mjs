// Render a checklist document to one self-contained HTML file.
//   renderChecklist   print version: fixed pages (A4, Letter, A5), text fitted to the page
//   renderInteractive screen version: working checkboxes saved in localStorage, no network
//   renderPreview     the same checklist in several themes side by side
// Every user string goes through esc() before it reaches the page.

import { esc, langDir } from './text.mjs';
import { PAPERS, DEFAULT_PAPER, DEFAULT_LAYOUT, MODES } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

export const DEFAULT_LABELS = {
  signoff: 'Sign-off',
  doConfirm: 'Do-confirm',
  readDo: 'Read-do',
  critical: 'Critical',
  done: '{done} of {total} done',
  reset: 'Reset',
  confirmReset: 'Tap again to clear',
};

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#cfd2d0;display:flex;flex-direction:column;align-items:center;gap:40px;padding:40px 16px;min-height:100vh;font-family:system-ui,sans-serif}
.set{display:flex;flex-direction:column;gap:22px;align-items:center}
.page{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  --px:calc(var(--k)*14mm);--pt:calc(var(--k)*13mm);padding:var(--pt) var(--px) calc(var(--k)*9mm);font-size:calc(var(--k)*var(--scale,1)*10pt);line-height:1.35;
  box-shadow:0 1px 2px rgba(0,0,0,.1),0 16px 40px rgba(0,0,0,.18);overflow-wrap:anywhere}
.ck-head{flex:none}
.ck-head-top{display:flex;justify-content:space-between;align-items:center;gap:1em}
.ck-title{font-size:2.3em;line-height:1.05}
.ck-head-mini .ck-title{font-size:1.4em}
.ck-note{margin-top:.9em;padding:.55em .8em}
.ck-body{flex:1 1 auto;min-height:0;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);column-gap:calc(var(--k)*9mm);align-content:start;margin-top:calc(var(--k)*5mm)}
.cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.ck-sec{break-inside:avoid;margin-bottom:1.1em}
.ck-sec-title{display:flex;align-items:center;gap:.7em}
.ck-sec-name{flex:1 1 auto;min-width:0}
.ck-sec-note{font-size:.84em;margin:.4em 0 .1em}
.ck-items{list-style:none}
.ck-item{position:relative;padding:.38em 0}
.ck-lab{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:.65em;align-items:start;cursor:default}
.has-crit .ck-lab{grid-template-columns:auto minmax(0,1fr) 1.3em}
.ck-box{display:block;width:1.1em;height:1.1em;margin-top:.1em;border:.13em solid var(--ink);position:relative}
.ck-line{display:flex;align-items:flex-end;gap:.4em;min-width:0}
.ck-label{flex:0 1 auto;min-width:0}
.ck-line .ck-label:only-child{flex:1 1 auto}
.ck-lead{flex:1 1 1.2em;min-width:1em;height:.8em;margin-bottom:.2em;border-bottom:.14em dotted currentColor;opacity:.55}
.ck-resp{flex:none;white-space:nowrap;text-align:end}
.ck-crit{display:grid;place-items:center;width:1.2em;height:1.2em;margin-top:.08em;font-size:.95em;font-weight:800;line-height:1;background:var(--crit);color:var(--crit-ink);border-radius:50%}
.ck-itemnote{grid-column:2 / -1;font-size:.82em;line-height:1.3;color:var(--muted)}
.ck-sign{flex:none;margin-top:calc(var(--k)*4mm)}
.ck-sign-title{font-size:.8em;letter-spacing:.1em;text-transform:uppercase}
.ck-sign ul{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--k)*30mm),1fr));column-gap:calc(var(--k)*6mm)}
.ck-sline{display:block;height:calc(var(--k)*9mm);border-bottom:.3mm solid var(--ink)}
.ck-cap{display:block;font-size:.74em;margin-top:.25em;color:var(--muted)}
.ck-foot{flex:none;display:flex;justify-content:space-between;align-items:center;gap:1em;margin-top:calc(var(--k)*4mm);font-size:.72em}
.ck-foot-mid{display:flex;align-items:center;gap:.5em}
.ck-foot .ck-crit{margin:0;width:1.35em;height:1.35em}
.ck-cb{position:absolute;opacity:0;width:1px;height:1px}
.ck-in{display:block;width:100%;height:100%;border:0;background:transparent;font:inherit;color:inherit;padding:0 .2em}
.ck-in:focus-visible{outline:.15em solid var(--accent);outline-offset:.1em}
.ck-box::after{content:"";position:absolute;left:.26em;top:.02em;width:.3em;height:.6em;border:solid var(--bg);border-width:0 .16em .16em 0;transform:rotate(42deg) scale(0);transition:transform .12s}
.ck-cb:checked+.ck-lab .ck-box{background:var(--box-on,var(--ink))}
.ck-cb:checked+.ck-lab .ck-box::after{transform:rotate(42deg) scale(1)}
.ck-cb:checked+.ck-lab .ck-label,.ck-cb:checked+.ck-lab .ck-resp{opacity:.5}
.ck-cb:focus-visible+.ck-lab .ck-box{outline:.2em solid var(--accent);outline-offset:.15em}
.ck-progress{display:none}
.interactive{padding:0;gap:0;background:var(--bg)}
.interactive .page{width:100%;max-width:52rem;height:auto;min-height:100vh;overflow:visible;box-shadow:none;--px:calc(var(--k)*6mm);--pt:calc(var(--k)*9mm);padding:var(--pt) var(--px) calc(var(--k)*8mm)}
.interactive .ck-body{overflow:visible}
.interactive .ck-item{padding:.5em 0}
.interactive .ck-lab{cursor:pointer}
.interactive .ck-progress{display:flex;align-items:center;gap:.9em;position:sticky;top:0;z-index:5;margin:0 calc(var(--px)*-1);padding:.7em var(--px);background:var(--bg);border-bottom:.2mm solid var(--rule);font-size:.85em}
.ck-bar{flex:1 1 auto;height:.55em;background:var(--soft);border-radius:.3em;overflow:hidden}
.ck-bar i{display:block;height:100%;width:0;background:var(--accent);transition:width .2s}
.ck-count{flex:none;font-variant-numeric:tabular-nums}
.ck-reset{flex:none;font:inherit;font-size:.9em;color:var(--ink);background:transparent;border:.2mm solid var(--ink);padding:.3em .8em;cursor:pointer;border-radius:.3em}
.ck-reset:hover{background:var(--soft)}
.ck-reset:focus-visible{outline:.2em solid var(--accent);outline-offset:.15em}
.all-done .ck-bar i{background:var(--ok,var(--accent))}
.pv{display:flex;flex-direction:column;align-items:center;gap:12px}
.pv figcaption{font:600 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#1c2321}
.pv figcaption span{color:#5b6460;font-weight:400}
.pvbox{width:calc(var(--w)*var(--z));height:calc(var(--h)*var(--z));overflow:hidden;flex:none}
.pvbox .page{transform:scale(var(--z));transform-origin:0 0}
.pvrow{display:flex;flex-wrap:wrap;gap:40px;justify-content:center;align-items:flex-start}
@media (prefers-reduced-motion:reduce){.ck-box::after,.ck-bar i{transition:none}}
@media print{
  html,body{width:var(--page-w)}
  body{background:none;padding:0;display:block;min-height:0}
  .set{display:block}
  .page{box-shadow:none;break-after:page;page-break-after:always}
  .page:last-child{break-after:auto;page-break-after:auto}
  .interactive .page{width:var(--page-w);min-height:0;padding:12mm}
  .interactive .ck-progress{display:none}
}`;

// Shrink the text of each page in small steps until its body fits. Runs again after
// web fonts load and before printing. Sets data-fit on <html> for the checks.
const FIT_SCRIPT = `(function(){function fit(){var bad=0;document.querySelectorAll('.page').forEach(function(c){var b=c.querySelector('.ck-body');var s=1;c.style.setProperty('--scale','1');while(b&&b.scrollHeight>b.clientHeight+1&&s>0.56){s=Math.round((s-0.03)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(b&&b.scrollHeight>b.clientHeight+1)bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

// The interactive page. It holds no user text: labels come from data attributes.
const APP_SCRIPT = `(function(){var b=document.body,key='checklist-md:'+b.getAttribute('data-key'),cbs=[].slice.call(document.querySelectorAll('.ck-cb')),ins=[].slice.call(document.querySelectorAll('.ck-in')),bar=document.querySelector('.ck-bar i'),cnt=document.querySelector('.ck-count'),rs=document.querySelector('.ck-reset'),st={c:{},s:{}},armed=false,timer;
try{var raw=localStorage.getItem(key);if(raw)st=JSON.parse(raw)||st}catch(e){}
st.c=st.c||{};st.s=st.s||{};
function save(){try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}}
function paint(){var n=0;cbs.forEach(function(c){if(c.checked)n++;c.parentNode.classList.toggle('is-done',c.checked)});var t=cbs.length;bar.style.width=(t?100*n/t:0)+'%';cnt.textContent=b.getAttribute('data-done').replace('{done}',n).replace('{total}',t);b.classList.toggle('all-done',t>0&&n===t)}
function restore(){cbs.forEach(function(c){c.checked=!!st.c[c.getAttribute('data-i')]});ins.forEach(function(i){i.value=st.s[i.getAttribute('data-i')]||''});paint()}
cbs.forEach(function(c){c.addEventListener('change',function(){var i=c.getAttribute('data-i');if(c.checked)st.c[i]=1;else delete st.c[i];save();paint()})});
ins.forEach(function(i){i.addEventListener('input',function(){st.s[i.getAttribute('data-i')]=i.value;save()})});
function disarm(){armed=false;clearTimeout(timer);rs.textContent=b.getAttribute('data-reset')}
rs.addEventListener('click',function(){if(!armed){armed=true;rs.textContent=b.getAttribute('data-confirm');timer=setTimeout(disarm,4000)}else{st={c:{},s:{}};save();restore();disarm()}});
restore();})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function pickLayout(id) {
  if (id !== 'sheet' && id !== 'card') throw new Error(`unknown layout "${id}"; use one of: sheet, card`);
  return id;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const norm = (it) => (typeof it === 'string' ? { item: it } : it);
const weight = (s) => s.items.length + 1.8 + (s.note ? 1 : 0);

/** Index that splits the sections into two runs of nearly equal weight. */
function splitAt(list) {
  const total = list.reduce((a, s) => a + weight(s), 0);
  let acc = 0;
  let best = 1;
  let bestGap = Infinity;
  for (let i = 1; i < list.length; i++) {
    acc += weight(list[i - 1]);
    const gap = Math.abs(acc - total / 2);
    if (gap < bestGap) [best, bestGap] = [i, gap];
  }
  return best;
}

/** Decide what goes on each page. */
function plan(doc, paper, layout, interactive) {
  const total = doc.sections.reduce((a, s) => a + weight(s), 0);
  const cols = interactive ? 1 : doc.columns || (paper.id !== 'a5' && total > 38 ? 2 : 1);
  if (interactive || layout === 'sheet' || doc.sections.length < 2) return [{ sections: doc.sections, full: true, sign: true, cols }];
  const i = splitAt(doc.sections);
  return [
    { sections: doc.sections.slice(0, i), full: true, sign: false, cols },
    { sections: doc.sections.slice(i), full: false, sign: true, cols },
  ];
}

function hash(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function itemHtml(it, n, interactive, labels) {
  const crit = it.critical === true;
  const inner =
    `<span class="ck-box" aria-hidden="true"></span>` +
    `<span class="ck-line"><span class="ck-label" dir="auto">${esc(it.item)}</span>` +
    (it.response ? `<span class="ck-lead" aria-hidden="true"></span><span class="ck-resp" dir="auto">${esc(it.response)}</span>` : '') +
    `</span>` +
    (crit ? `<span class="ck-crit" role="img" aria-label="${esc(labels.critical)}">!</span>` : '') +
    (it.note ? `<span class="ck-itemnote" dir="auto">${esc(it.note)}</span>` : '');
  const cls = `ck-item${crit ? ' is-crit' : ''}`;
  if (!interactive) return `<li class="${cls}"><div class="ck-lab">${inner}</div></li>`;
  return `<li class="${cls}"><input class="ck-cb" type="checkbox" id="ck${n}" data-i="${n}"><label class="ck-lab" for="ck${n}">${inner}</label></li>`;
}

function modeTag(mode, labels, extra = '') {
  if (!mode) return '';
  const text = mode === 'read-do' ? labels.readDo : labels.doConfirm;
  return `<span class="ck-mode${extra}" data-mode="${esc(mode)}">${esc(text)}</span>`;
}

/** Everything needed to build the pages of one document. */
function context(doc, interactive) {
  const labels = { ...DEFAULT_LABELS, ...(doc.labels || {}) };
  const sections = doc.sections.map((s) => ({ ...s, items: s.items.map(norm) }));
  const hasCrit = sections.some((s) => s.items.some((i) => i.critical === true));
  return { doc: { ...doc, sections }, labels, hasCrit, interactive, item: 0, section: 0 };
}

function pageHtml(ctx, theme, paper, pg, index, count) {
  const { doc, labels, interactive } = ctx;
  const head = pg.full
    ? `<header class="ck-head"><div class="ck-head-top">${doc.kicker ? `<p class="ck-kicker" dir="auto">${esc(doc.kicker)}</p>` : '<span></span>'}${modeTag(doc.mode, labels)}</div>
<h1 class="ck-title" dir="auto">${esc(doc.title)}</h1>${doc.subtitle ? `<p class="ck-sub" dir="auto">${esc(doc.subtitle)}</p>` : ''}</header>
${doc.note ? `<p class="ck-note" dir="auto">${esc(doc.note)}</p>` : ''}`
    : `<header class="ck-head ck-head-mini"><div class="ck-head-top"><p class="ck-title" dir="auto">${esc(doc.title)}</p>${modeTag(doc.mode, labels)}</div></header>`;
  const progress = interactive
    ? `<div class="ck-progress"><div class="ck-bar" aria-hidden="true"><i></i></div><p class="ck-count" role="status" aria-live="polite"></p><button type="button" class="ck-reset">${esc(labels.reset)}</button></div>`
    : '';
  const secs = pg.sections.map((s) => {
    const no = String(++ctx.section).padStart(2, '0');
    const items = s.items.map((it) => itemHtml(it, ++ctx.item, interactive, labels)).join('\n');
    return `<section class="ck-sec"><h2 class="ck-sec-title"><span class="ck-sec-no">${no}</span><span class="ck-sec-name" dir="auto">${esc(s.title)}</span>${modeTag(s.mode, labels, ' ck-mode-sec')}</h2>${s.note ? `<p class="ck-sec-note" dir="auto">${esc(s.note)}</p>` : ''}<ul class="ck-items">
${items}
</ul></section>`;
  });
  const cut = pg.cols === 2 ? splitAt(pg.sections.map((s, i) => ({ ...s, html: secs[i] }))) : secs.length;
  const cols = pg.cols === 2 && secs.length > 1 ? [secs.slice(0, cut), secs.slice(cut)] : [secs];
  const body = `<div class="ck-body cols-${cols.length}">${cols.map((c) => `<div class="ck-col">${c.join('\n')}</div>`).join('\n')}</div>`;
  const sign = pg.sign && doc.signoff
    ? `<section class="ck-sign"><h2 class="ck-sign-title" dir="auto">${esc(labels.signoff)}</h2><ul>${doc.signoff
        .map((l, i) => `<li><span class="ck-sline">${interactive ? `<input class="ck-in" type="text" data-i="${i}" aria-label="${esc(l)}" autocomplete="off">` : ''}</span><span class="ck-cap" dir="auto">${esc(l)}</span></li>`)
        .join('')}</ul></section>`
    : '';
  const legend = ctx.hasCrit ? `<span class="ck-legend ck-foot-mid"><span class="ck-crit" aria-hidden="true">!</span>${esc(labels.critical)}</span>` : '<span></span>';
  const foot = `<footer class="ck-foot"><span class="ck-foot-text" dir="auto">${doc.footer ? esc(doc.footer) : ''}</span>${legend}${count > 1 ? `<span class="ck-side">${index + 1} / ${count}</span>` : '<span></span>'}</footer>`;
  const style = interactive ? `--k:1.25` : `--w:${paper.w}mm;--h:${paper.h}mm;--k:${paper.k}`;
  return `<article class="page theme-${theme.id}${ctx.hasCrit ? ' has-crit' : ''}" style="${style}" data-side="${index + 1}">
${progress}${head}
${body}
${sign}
${foot}
</article>`;
}

function pagesFor(doc, theme, paper, layout, interactive) {
  const ctx = context(doc, interactive);
  const pages = plan(ctx.doc, paper, layout, interactive);
  return { html: pages.map((pg, i) => pageHtml(ctx, theme, paper, pg, i, pages.length)).join('\n'), ctx };
}

function documentHtml({ doc, themes, paper, body, webfonts, interactive = false, bodyAttrs = '', script }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}"${interactive ? '' : ' data-fit="pending"'}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body${bodyAttrs}>
${body}
<script>${script}</script>
</body>
</html>
`;
}

/** Render the print version. Options override the document's theme, paper and layout. */
export function renderChecklist(doc, { theme, paper, layout, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const l = pickLayout(layout || doc.layout || DEFAULT_LAYOUT);
  const { html } = pagesFor(doc, t, p, l, false);
  return documentHtml({ doc, themes: [t], paper: p, body: `<main class="set">${html}</main>`, webfonts, script: FIT_SCRIPT });
}

/** Render the interactive version: checkboxes and sign-off fields saved in localStorage. */
export function renderInteractive(doc, { theme, paper, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const { html, ctx } = pagesFor(doc, t, p, 'sheet', true);
  const attrs =
    ` class="interactive theme-${t.id}" data-key="${esc(hash(JSON.stringify([doc.title, ctx.doc.sections])))}"` +
    ` data-done="${esc(ctx.labels.done)}" data-reset="${esc(ctx.labels.reset)}" data-confirm="${esc(ctx.labels.confirmReset)}"`;
  return documentHtml({ doc, themes: [t], paper: p, body: `<main class="set">${html}</main>`, webfonts, interactive: true, bodyAttrs: attrs, script: APP_SCRIPT });
}

/** Render the same checklist in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes, paper, layout, webfonts = true } = {}) {
  const ids = themes || THEME_IDS.slice(0, 3);
  const list = ids.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const l = pickLayout(layout || doc.layout || DEFAULT_LAYOUT);
  const z = (330 / (p.w * 3.7795)).toFixed(3);
  const body = `<main class="pvrow">${list
    .map((t) => {
      const { html } = pagesFor(doc, t, p, l, false);
      const boxes = html.split(/(?=<article )/).map((a) => `<div class="pvbox" style="--w:${p.w}mm;--h:${p.h}mm;--z:${z}">${a}</div>`).join('');
      return `<figure class="pv"><div class="set">${boxes}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n')}</main>`;
  return documentHtml({ doc, themes: list, paper: p, body, webfonts, script: FIT_SCRIPT });
}

export { MODES };
