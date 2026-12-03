// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every field, theme and paper, print and interactive;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderChecklist, renderInteractive, renderPreview } from '../skills/checklist-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/checklist-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/checklist-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '<b onmouseover=alert(1)>item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** Put one hostile string into every text field at once. */
const docWith = (s) => ({
  title: s,
  kicker: s,
  subtitle: s,
  note: s,
  footer: s,
  sections: [{ title: s, note: s, items: [s, { item: s, response: s, note: s, critical: true }] }, { title: s, items: [s] }],
  signoff: [s, s],
  labels: { signoff: s, doConfirm: s, readDo: s, critical: s, done: s, reset: s, confirmReset: s },
  mode: 'do-confirm',
});

/** The only <script> in a page is ours; no tag carries an on* handler. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(img|svg|iframe|b)\b/i, `${label}: injected tag`);
  // A URL attribute would be unquoted-safe only if the scheme sat outside a quoted value.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    for (const [, name, value] of tag.matchAll(/\s([a-z-]+)\s*=\s*"([^"]*)"/gi)) {
      if (/^(href|src|action|formaction|srcdoc|poster)$/i.test(name)) assert.doesNotMatch(value, /^\s*javascript:/i, `${label}: javascript: URL in ${tag.slice(0, 80)}`);
    }
  }
}

test('attack strings in every field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    const doc = docWith(attack);
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        assertSafe(renderChecklist(doc, { theme, paper }), `print/${theme}/${paper}: ${attack}`);
        assertSafe(renderChecklist(doc, { theme, paper, layout: 'card' }), `card/${theme}/${paper}: ${attack}`);
      }
      assertSafe(renderInteractive(doc, { theme }), `interactive/${theme}: ${attack}`);
    }
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const doc = { title: 'T', sections: [{ title: 'S', items: ['i'] }], lang: 'en" onload="alert(1)' };
  const html = renderChecklist(doc);
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
  assertSafe(renderInteractive(doc), 'lang interactive');
});

test('preview escapes too', () => {
  assertSafe(renderPreview(docWith(ATTACKS[0])), 'preview');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0), '{done}', '$&'];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261203;
  const CASES = 300;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const doc = {
      title: text(10),
      kicker: text(5),
      note: text(10),
      footer: text(6),
      sections: [{ title: text(6), items: [text(8), { item: text(8), response: text(4), note: text(6), critical: i % 2 === 0 }] }, { title: text(4), items: [text(5)] }],
      signoff: [text(3)],
      labels: { signoff: text(3), critical: text(3) },
    };
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderChecklist(doc, { theme, layout: i % 3 === 0 ? 'card' : 'sheet' }), `case ${i}`);
      assertSafe(renderInteractive(doc, { theme }), `interactive case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, doc ${JSON.stringify(doc)})`;
      throw e;
    }
  }
});
