// Validate a checklist document. Zero dependencies: this mirrors schema/checklist-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS, LAYOUT_IDS, MODE_IDS } from './papers.mjs';
import { charCount } from './text.mjs';

export const LIMITS = { title: 100, kicker: 50, subtitle: 140, note: 300, footer: 140 };
export const SECTION_LIMITS = { title: 80, note: 200 };
export const ITEM_LIMITS = { item: 120, response: 40, note: 160 };
export const MAX = { sections: 12, items: 30, total: 90, signoff: 6, signoffLabel: 30, label: 30 };
export const REQUIRED = ['title', 'sections'];
export const LABEL_KEYS = ['signoff', 'doConfirm', 'readDo', 'critical', 'done', 'reset', 'confirmReset'];

const FIELDS = ['$schema', 'title', 'kicker', 'subtitle', 'note', 'mode', 'layout', 'columns', 'sections', 'signoff', 'footer', 'theme', 'paper', 'lang', 'labels'];
const SECTION_FIELDS = ['title', 'mode', 'note', 'items'];
const ITEM_FIELDS = ['item', 'response', 'critical', 'note'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  if (!isObject(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  const text = (where, value, max, required = false) => {
    if (value === undefined) {
      if (required) errors.push(`${where} is required`);
      return;
    }
    if (typeof value !== 'string') return void errors.push(`${where} must be text`);
    if (required && value.trim() === '') return void errors.push(`${where} is required and must be non-empty text`);
    if (charCount(value) > max) errors.push(`${where} has ${charCount(value)} characters; the limit is ${max}`);
  };

  for (const key of Object.keys(doc)) {
    if (!FIELDS.includes(key)) errors.push(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  }
  if (doc.$schema !== undefined && typeof doc.$schema !== 'string') errors.push('"$schema" must be text');
  text('"title"', doc.title, LIMITS.title, true);
  for (const key of ['kicker', 'subtitle', 'note', 'footer']) text(`"${key}"`, doc[key], LIMITS[key]);

  if (doc.theme !== undefined && !THEME_IDS.includes(doc.theme)) errors.push(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (doc.paper !== undefined && !PAPER_IDS.includes(doc.paper)) errors.push(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (doc.layout !== undefined && !LAYOUT_IDS.includes(doc.layout)) errors.push(`"layout" is "${doc.layout}"; use one of: ${LAYOUT_IDS.join(', ')}`);
  if (doc.mode !== undefined && !MODE_IDS.includes(doc.mode)) errors.push(`"mode" is "${doc.mode}"; use one of: ${MODE_IDS.join(', ')}`);
  if (doc.columns !== undefined && ![1, 2].includes(doc.columns)) errors.push('"columns" must be 1 or 2');
  if (doc.lang !== undefined && (typeof doc.lang !== 'string' || !LANG.test(doc.lang))) {
    errors.push(`"lang" is ${JSON.stringify(doc.lang)}; use a language tag such as "en", "pt-BR" or "ar"`);
  }

  // Sections and items.
  let total = 0;
  let critical = 0;
  if (!Array.isArray(doc.sections) || doc.sections.length === 0) {
    errors.push('"sections" is required: a list of at least one section');
  } else {
    if (doc.sections.length > MAX.sections) errors.push(`"sections" has ${doc.sections.length} sections; the limit is ${MAX.sections}`);
    doc.sections.forEach((s, si) => {
      const at = `section ${si + 1}`;
      if (!isObject(s)) return void errors.push(`${at} must be an object with a title and items`);
      for (const key of Object.keys(s)) if (!SECTION_FIELDS.includes(key)) errors.push(`${at}: unknown field "${key}" (allowed: ${SECTION_FIELDS.join(', ')})`);
      text(`${at} "title"`, s.title, SECTION_LIMITS.title, true);
      text(`${at} "note"`, s.note, SECTION_LIMITS.note);
      if (s.mode !== undefined && !MODE_IDS.includes(s.mode)) errors.push(`${at}: "mode" is "${s.mode}"; use one of: ${MODE_IDS.join(', ')}`);
      if (!Array.isArray(s.items) || s.items.length === 0) return void errors.push(`${at}: "items" is required: a list of at least one item`);
      if (s.items.length > MAX.items) errors.push(`${at} has ${s.items.length} items; the limit is ${MAX.items}`);
      total += s.items.length;
      s.items.forEach((it, ii) => {
        const where = `${at}, item ${ii + 1}`;
        if (typeof it === 'string') return void text(where, it, ITEM_LIMITS.item, true);
        if (!isObject(it)) return void errors.push(`${where} must be text or an object with "item"`);
        for (const key of Object.keys(it)) if (!ITEM_FIELDS.includes(key)) errors.push(`${where}: unknown field "${key}" (allowed: ${ITEM_FIELDS.join(', ')})`);
        text(`${where} "item"`, it.item, ITEM_LIMITS.item, true);
        text(`${where} "response"`, it.response, ITEM_LIMITS.response);
        text(`${where} "note"`, it.note, ITEM_LIMITS.note);
        if (it.critical !== undefined && typeof it.critical !== 'boolean') errors.push(`${where}: "critical" must be true or false`);
        if (it.critical === true) critical++;
      });
    });
    if (total > MAX.total) errors.push(`the checklist has ${total} items; the limit is ${MAX.total}. Split it into two checklists.`);
  }

  // Sign-off lines.
  if (doc.signoff !== undefined) {
    if (!Array.isArray(doc.signoff) || doc.signoff.length === 0 || doc.signoff.length > MAX.signoff) {
      errors.push(`"signoff" must be a list of 1 to ${MAX.signoff} labels, such as ["Name", "Date", "Initials"]`);
    } else {
      doc.signoff.forEach((l, i) => text(`"signoff" label ${i + 1}`, l, MAX.signoffLabel, true));
    }
  }

  // Labels for other languages.
  if (doc.labels !== undefined) {
    if (!isObject(doc.labels)) errors.push('"labels" must be an object');
    else {
      for (const [k, v] of Object.entries(doc.labels)) {
        if (!LABEL_KEYS.includes(k)) errors.push(`"labels": unknown key "${k}" (allowed: ${LABEL_KEYS.join(', ')})`);
        else text(`"labels.${k}"`, v, MAX.label, true);
      }
    }
  }

  if (doc.layout === 'card' && Array.isArray(doc.sections) && doc.sections.length < 2) {
    errors.push('"layout": "card" needs at least two sections: one for each side. Use "sheet" for a single section.');
  }
  if (errors.length === 0) {
    if (doc.paper === 'a5' && doc.layout !== 'card' && total > 28) {
      warnings.push(`${total} items on one A5 page make the text small. Use "layout": "card" for a two-sided card, or paper "a4".`);
    }
    if (critical > 0 && critical > total / 2) warnings.push('more than half the items are critical; the mark loses its meaning. Keep it for the few that matter.');
  }
  return { errors, warnings };
}
