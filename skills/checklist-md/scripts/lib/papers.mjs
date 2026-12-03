// Paper sizes in millimetres, portrait. k scales the type: A4 and Letter use 10 pt text,
// A5 (pocket, kneeboard) uses 8.4 pt so a short checklist stays readable at hand size.

export const PAPERS = {
  a4: { id: 'a4', w: 210, h: 297, k: 1, label: 'A4' },
  letter: { id: 'letter', w: 215.9, h: 279.4, k: 1, label: 'US Letter' },
  a5: { id: 'a5', w: 148, h: 210, k: 0.84, label: 'A5 pocket' },
};
export const PAPER_IDS = Object.keys(PAPERS);
export const DEFAULT_PAPER = 'a4';
export const LAYOUTS = { sheet: 'One page, all sections.', card: 'Two-sided card: front and back, for laminating.' };
export const LAYOUT_IDS = Object.keys(LAYOUTS);
export const DEFAULT_LAYOUT = 'sheet';
export const MODES = { 'do-confirm': 'Do-confirm', 'read-do': 'Read-do' };
export const MODE_IDS = Object.keys(MODES);
