// Field guide: a naturalist's handbook. Lichen-white page, forest ink, Zilla Slab headings over
// Spectral text, trail-marker circles for checkboxes, double rules between plates.

export default {
  id: 'fieldguide',
  label: 'Field guide',
  mood: 'Naturalist handbook: forest ink on lichen white, slab headings, trail-marker checkboxes.',
  fonts: ['Zilla+Slab:wght@500;700', 'Spectral:ital,wght@0,400;0,600;1,400'],
  css: `
.theme-fieldguide{--bg:#eef1e4;--ink:#1d3325;--muted:#5d7061;--accent:#4f7a35;--crit:#a3262a;--crit-ink:#ffffff;--rule:#b9c5a6;--soft:#dde5cb;--box-on:#4f7a35;--ok:#4f7a35;
  font-family:"Spectral","Iowan Old Style","Palatino Linotype",Georgia,"Noto Naskh Arabic","Noto Serif Hebrew","Noto Serif JP",serif}
.theme-fieldguide.page{background:var(--bg);color:var(--ink)}
.theme-fieldguide .ck-head{text-align:center;padding-bottom:.9em;border-bottom:.9mm double var(--ink)}
.theme-fieldguide .ck-head-top{flex-direction:column;gap:.5em}
.theme-fieldguide .ck-kicker{font-style:italic;font-size:.95em;color:var(--accent);letter-spacing:.04em}
.theme-fieldguide .ck-mode{font-family:"Zilla Slab",serif;font-size:.7em;font-weight:700;letter-spacing:.2em;text-transform:uppercase;border:.3mm solid var(--ink);border-radius:2em;padding:.2em 1em}
.theme-fieldguide .ck-title{font-family:"Zilla Slab","Rockwell",Georgia,serif;font-weight:700;font-size:2.6em;line-height:1.02;margin-top:.15em}
.theme-fieldguide .ck-sub{font-style:italic;margin-top:.4em;color:var(--muted)}
.theme-fieldguide .ck-note{border:.3mm solid var(--ink);border-radius:.4em;font-style:italic;text-align:center;font-size:.92em;background:var(--soft)}
.theme-fieldguide .ck-sec{padding-top:.7em;border-top:.25mm solid var(--rule)}
.theme-fieldguide .ck-sec:first-child{border-top:0;padding-top:0}
.theme-fieldguide .ck-sec-title{font-family:"Zilla Slab",Georgia,serif;font-weight:700;font-size:1.28em;line-height:1.1}
.theme-fieldguide .ck-sec-no{font-size:.62em;font-weight:500;letter-spacing:.14em;color:var(--accent);border:.25mm solid var(--accent);border-radius:.2em;padding:.15em .5em}
.theme-fieldguide .ck-mode-sec{font-size:.5em}
.theme-fieldguide .ck-sec-note{font-style:italic;color:var(--muted)}
.theme-fieldguide .ck-item{padding:.28em 0}
.theme-fieldguide .ck-box{border-radius:50%;border-width:.16em;border-color:var(--ink);width:1.12em;height:1.12em}
.theme-fieldguide .ck-box::after{left:.27em}
.theme-fieldguide .ck-label{font-size:1.02em}
.theme-fieldguide .ck-lead{border-bottom-style:dotted;border-bottom-width:.2em;opacity:.4}
.theme-fieldguide .ck-resp{font-style:italic;font-weight:600;color:var(--accent)}
.theme-fieldguide .is-crit .ck-label{font-weight:600}
.theme-fieldguide .is-crit .ck-box{border-color:var(--crit);border-width:.2em}
.theme-fieldguide .ck-crit{font-family:"Zilla Slab",serif;border-radius:50%}
.theme-fieldguide .ck-itemnote{font-style:italic}
.theme-fieldguide .ck-sign{border-top:.9mm double var(--ink);padding-top:.7em}
.theme-fieldguide .ck-sign-title{font-family:"Zilla Slab",serif;font-weight:700}
.theme-fieldguide .ck-cap{font-style:italic}
.theme-fieldguide .ck-foot{font-style:italic;color:var(--muted)}
`,
};
