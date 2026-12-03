// Swiss: minimal. White, black, one red. A light oversized title, hairlines, hanging section
// numerals, tabular figures. Nothing decorates; the grid does the work.

export default {
  id: 'swiss',
  label: 'Swiss minimal',
  mood: 'International style: light oversized title, hairlines, hanging numerals, one red for what is critical.',
  fonts: ['Hanken+Grotesk:wght@300;400;600;800'],
  css: `
.theme-swiss{--bg:#ffffff;--ink:#111111;--muted:#6c6c6c;--accent:#111111;--crit:#e3000f;--crit-ink:#ffffff;--rule:#d4d4d4;--soft:#f0f0f0;--box-on:#111111;--ok:#111111;
  font-family:"Hanken Grotesk","Helvetica Neue",Helvetica,Arial,"Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",sans-serif;font-variant-numeric:tabular-nums}
.theme-swiss.page{background:var(--bg);color:var(--ink)}
.theme-swiss .ck-head{padding-bottom:1.1em;border-bottom:.35mm solid var(--ink)}
.theme-swiss .ck-kicker{font-size:.72em;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.theme-swiss .ck-mode{font-size:.68em;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--crit)}
.theme-swiss .ck-title{font-weight:300;font-size:3.3em;letter-spacing:-.03em;line-height:.98;margin-top:.35em}
.theme-swiss .ck-sub{margin-top:.6em;color:var(--muted);font-size:.95em}
.theme-swiss .ck-note{border-inline-start:.6mm solid var(--crit);padding-inline-start:.9em;padding-block:.1em;font-size:.88em}
.theme-swiss .ck-sec{border-top:.2mm solid var(--ink);padding-top:.55em;margin-bottom:1.3em}
.theme-swiss .ck-sec-title{display:grid;grid-template-columns:2.6em minmax(0,1fr) auto;align-items:baseline;font-weight:800;font-size:.92em;letter-spacing:.1em;text-transform:uppercase;margin-bottom:.4em}
.theme-swiss .ck-sec-no{font-weight:300;font-size:1.9em;letter-spacing:-.02em;line-height:.9}
.theme-swiss .ck-mode-sec{font-size:.72em;font-weight:600;color:var(--muted)}
.theme-swiss .ck-items,.theme-swiss .ck-sec-note{margin-inline-start:2.9em}
.theme-swiss .ck-sec-note{color:var(--muted)}
.theme-swiss .ck-item{padding:.34em 0;border-bottom:.15mm solid var(--rule)}
.theme-swiss .ck-box{border-width:.1em;width:1em;height:1em;margin-top:.14em}
.theme-swiss .ck-box::after{left:.2em;top:-.02em}
.theme-swiss .ck-lead{border-bottom-style:dotted;border-bottom-width:.1em;opacity:.45}
.theme-swiss .ck-resp{font-weight:600}
.theme-swiss .is-crit .ck-label{font-weight:800}
.theme-swiss .is-crit .ck-box{border-color:var(--crit);border-width:.16em}
.theme-swiss .ck-crit{border-radius:0;width:1.1em;height:1.1em;font-size:.88em}
.theme-swiss .ck-sign{border-top:.35mm solid var(--ink);padding-top:.6em}
.theme-swiss .ck-sign-title{font-weight:800}
.theme-swiss .ck-sline{border-bottom-width:.15mm}
.theme-swiss .ck-foot{color:var(--muted);letter-spacing:.04em}
`,
};
