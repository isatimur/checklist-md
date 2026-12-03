// Engine tests: validation, rendering, layouts, interactive page, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, REQUIRED, MAX, ITEM_LIMITS } from '../skills/checklist-md/scripts/lib/validate.mjs';
import { renderChecklist, renderInteractive, renderPreview } from '../skills/checklist-md/scripts/lib/render.mjs';
import { textDir, langDir, esc } from '../skills/checklist-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS, LAYOUT_IDS } from '../skills/checklist-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/checklist-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = {
  title: 'Opening',
  sections: [
    { title: 'Front', items: ['Lights on', { item: 'Fridge', response: '≤ 5 °C', critical: true, note: 'Log it.' }] },
    { title: 'Back', items: ['Door open'] },
  ],
  signoff: ['Name', 'Date'],
};
const markup = (html) => html.replace(/<style>[\s\S]*?<\/style>/, '');
const count = (html, re) => (html.match(re) || []).length;

test('there are at least five examples, and every one is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [] });
  assert.match(validate({ sections: base.sections }).errors.join(), /"title" is required/);
  assert.match(validate({ title: 'x' }).errors.join(), /"sections" is required/);
  assert.match(validate({ ...base, colour: 'red' }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, title: 'x'.repeat(101) }).errors.join(), /101 characters; the limit is 100/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a3' }).errors.join(), /"paper" is "a3"/);
  assert.match(validate({ ...base, layout: 'poster' }).errors.join(), /"layout"/);
  assert.match(validate({ ...base, mode: 'skim' }).errors.join(), /"mode"/);
  assert.match(validate({ ...base, columns: 3 }).errors.join(), /"columns"/);
  assert.match(validate({ ...base, lang: 'english!' }).errors.join(), /"lang"/);
  assert.match(validate({ ...base, footer: 5 }).errors.join(), /"footer" must be text/);
  assert.match(validate([]).errors.join(), /one JSON object/);
  assert.match(validate(null).errors.join(), /one JSON object/);
});

test('validate: sections, items, sign-off, labels', () => {
  const bad = (patch) => validate({ ...base, ...patch }).errors.join('\n');
  assert.match(bad({ sections: [] }), /"sections" is required/);
  assert.match(bad({ sections: [{ title: 'A' }] }), /section 1: "items" is required/);
  assert.match(bad({ sections: [{ title: '', items: ['x'] }] }), /section 1 "title" is required/);
  assert.match(bad({ sections: [{ title: 'A', items: [''] }] }), /section 1, item 1 is required/);
  assert.match(bad({ sections: [{ title: 'A', items: [{ item: 'x', critical: 'yes' }] }] }), /"critical" must be true or false/);
  assert.match(bad({ sections: [{ title: 'A', items: [{ item: 'x', colour: 1 }] }] }), /unknown field "colour"/);
  assert.match(bad({ sections: [{ title: 'A', items: [{ item: 'x', response: 'y'.repeat(ITEM_LIMITS.response + 1) }] }] }), /response" has 41 characters/);
  assert.match(bad({ sections: [{ title: 'A', items: [5] }] }), /must be text or an object/);
  assert.match(bad({ sections: Array.from({ length: MAX.sections + 1 }, () => ({ title: 'A', items: ['x'] })) }), /limit is 12/);
  assert.match(bad({ sections: Array.from({ length: 4 }, () => ({ title: 'A', items: Array(25).fill('x') })) }), /limit is 90/);
  assert.match(bad({ signoff: [] }), /"signoff" must be a list/);
  assert.match(bad({ signoff: ['a', 'b', 'c', 'd', 'e', 'f', 'g'] }), /"signoff" must be a list/);
  assert.match(bad({ labels: { signof: 'x' } }), /unknown key "signof"/);
  assert.match(bad({ layout: 'card', sections: [base.sections[0]] }), /needs at least two sections/);
  assert.equal(validate({ ...base, paper: 'a5', sections: [{ title: 'A', items: Array(29).fill('x') }] }).warnings.length, 1);
});

test('limits count characters, not UTF-16 units', () => {
  assert.deepEqual(validate({ ...base, kicker: '🌱'.repeat(50) }).errors, []);
  assert.equal(validate({ ...base, kicker: '🌱'.repeat(51) }).errors.length, 1);
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/checklist-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/checklist-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/checklist-md.schema.json to skills/checklist-md/schema.json');
  const schema = JSON.parse(a);
  assert.deepEqual(schema.properties.theme.enum, THEME_IDS);
  assert.deepEqual(schema.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(schema.properties.layout.enum, LAYOUT_IDS);
  assert.deepEqual(schema.required, REQUIRED);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(schema.properties[k].maxLength, max, k);
  assert.equal(schema.properties.sections.maxItems, MAX.sections);
  assert.equal(schema.properties.sections.items.properties.items.maxItems, MAX.items);
  assert.equal(schema.properties.signoff.maxItems, MAX.signoff);
  const obj = schema.properties.sections.items.properties.items.items.oneOf[1].properties;
  for (const [k, max] of Object.entries(ITEM_LIMITS)) assert.equal(obj[k].maxLength, max, k);
});

test('render: pages, page size, theme CSS, fit script, dot leaders and critical marks', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderChecklist(base, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      assert.equal(count(html, /<article class="page /g), 1);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
      assert.match(html, /<title>Opening<\/title>/);
      assert.equal(count(html, /class="ck-lead"/g), 1);
      assert.equal(count(html, /class="ck-crit" role="img"/g), 1);
      assert.equal(count(html, /class="ck-sline"/g), 2);
    }
  }
});

test('render: the card layout makes a front and a back, with sign-off on the back only', () => {
  const html = renderChecklist(base, { layout: 'card', paper: 'a5' });
  assert.equal(count(html, /<article class="page /g), 2);
  assert.match(html, /1 \/ 2/);
  assert.match(html, /2 \/ 2/);
  const [front, back] = html.split(/(?=<article )/).slice(1);
  assert.doesNotMatch(front, /ck-sign"/);
  assert.match(back, /ck-sign"/);
  assert.match(front, /<h1 class="ck-title"/);
  assert.doesNotMatch(back, /<h1/);
});

test('render: long checklists use two columns on A4, one on A5', () => {
  const long = { title: 'L', sections: Array.from({ length: 6 }, (_, i) => ({ title: `S${i}`, items: Array(8).fill('item') })) };
  assert.match(markup(renderChecklist(long, { paper: 'a4' })), /cols-2/);
  assert.doesNotMatch(markup(renderChecklist(long, { paper: 'a5' })), /cols-2/);
  assert.match(renderChecklist({ ...long, columns: 1 }, { paper: 'a4' }), /ck-body cols-1/);
});

test('render: options override the document; unknown values throw', () => {
  assert.match(renderChecklist({ ...base, theme: 'swiss' }), /theme-swiss/);
  assert.match(renderChecklist({ ...base, theme: 'swiss' }, { theme: 'haccp' }), /class="page theme-haccp/);
  assert.throws(() => renderChecklist(base, { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderChecklist(base, { paper: 'a3' }), /unknown paper/);
  assert.throws(() => renderChecklist(base, { layout: 'poster' }), /unknown layout/);
  assert.doesNotMatch(renderChecklist(base, { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderChecklist(base), /fonts\.googleapis/);
});

test('modes: a document mode and a section mode show as labels', () => {
  const html = renderChecklist({ ...base, mode: 'do-confirm', sections: [{ ...base.sections[0], mode: 'read-do' }, base.sections[1]] });
  assert.match(html, /data-mode="do-confirm">Do-confirm</);
  assert.match(html, /ck-mode-sec" data-mode="read-do">Read-do</);
  assert.doesNotMatch(markup(renderChecklist(base)), /ck-mode/);
  assert.match(renderChecklist({ ...base, mode: 'read-do', labels: { readDo: 'Lire puis faire' } }), />Lire puis faire</);
});

test('interactive: working checkboxes, localStorage, no network, one script', () => {
  const html = renderInteractive(base, { webfonts: false });
  assert.equal(count(html, /<input class="ck-cb" type="checkbox"/g), 3);
  assert.equal(count(html, /<input class="ck-in" type="text"/g), 2);
  assert.match(html, /localStorage/);
  assert.equal(count(html, /<script\b/g), 1);
  assert.doesNotMatch(html, /https?:\/\//);
  assert.match(html, /data-key="[a-z0-9]+"/);
  assert.match(html, /data-done="\{done\} of \{total\} done"/);
  assert.notEqual(html.match(/data-key="([^"]+)"/)[1], renderInteractive({ ...base, title: 'Closing' }).match(/data-key="([^"]+)"/)[1]);
});

test('preview: three themes by default, one figure per theme, with labels', () => {
  const html = renderPreview(base);
  assert.equal(count(html, /<figure class="pv">/g), 3);
  assert.equal(count(renderPreview(base, { themes: THEME_IDS }), /<figure class="pv">/g), THEME_IDS.length);
  for (const id of THEME_IDS.slice(0, 3)) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal(count(renderPreview(base, { themes: ['swiss'] }), /<figure/g), 1);
  assert.equal(count(renderPreview(base, { themes: ['swiss'], layout: 'card' }), /class="pvbox"/g), 2);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(textDir('مرحبا'), 'rtl');
  assert.equal(textDir('שלום'), 'rtl');
  assert.equal(textDir('123 hello'), 'ltr');
  assert.equal(textDir('123'), 'auto');
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('fa-IR'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const doc = {
    title: 'قائمة فتح المقهى',
    lang: 'ar',
    labels: { signoff: 'التوقيع', critical: 'حرج' },
    sections: [{ title: 'قبل الفتح', items: [{ item: 'تشغيل آلة القهوة', response: '٩٣°', critical: true }, 'فحص الثلاجة'] }],
    signoff: ['الاسم', 'التاريخ'],
  };
  assert.deepEqual(validate(doc).errors, []);
  for (const html of [renderChecklist(doc), renderInteractive(doc)]) {
    assert.match(html, /<html lang="ar" dir="rtl"/);
    assert.match(html, /dir="auto">قائمة فتح المقهى</);
    assert.match(html, /تشغيل آلة القهوة/);
    assert.match(html, />التوقيع</);
  }
  const jp = renderChecklist({ title: '開店チェック', sections: [{ title: '準備', items: ['コーヒーマシンを温める'] }] });
  assert.match(jp, /開店チェック/);
  assert.match(jp, /<html lang="en" dir="ltr"/);
  const ru = renderChecklist({ title: 'Открытие', sections: [{ title: 'Утро', items: ['Включить кофемашину'] }] });
  assert.match(ru, /Включить кофемашину/);
});

test('every theme has an id, label, mood, fonts and scoped CSS', () => {
  assert.equal(THEME_IDS.length, 5);
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length);
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
