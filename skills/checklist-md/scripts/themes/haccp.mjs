// HACCP: a kitchen wall sheet. Bold Barlow Condensed capitals, a hazard stripe under the title,
// green section bars, responses boxed like readings on a log, yellow rows for control points.

export default {
  id: 'haccp',
  label: 'Kitchen HACCP',
  mood: 'Food-safety wall sheet: heavy condensed capitals, hazard stripe, green bars, yellow critical points.',
  fonts: ['Barlow+Condensed:wght@600;700;800', 'Barlow:wght@500;600;700'],
  css: `
.theme-haccp{--bg:#ffffff;--ink:#14181a;--muted:#566066;--accent:#0b7a4b;--crit:#ffd100;--crit-ink:#14181a;--rule:#aab3b7;--soft:#e3efe8;--box-on:#0b7a4b;--ok:#0b7a4b;
  font-family:"Barlow","Arial Narrow",Arial,"Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",sans-serif;font-weight:500}
.theme-haccp.page{background:var(--bg);color:var(--ink)}
.theme-haccp .ck-head{background:var(--ink);color:#fff;margin:calc(var(--pt)*-1) calc(var(--px)*-1) 0;padding:calc(var(--k)*9mm) var(--px) 1em;position:relative}
.theme-haccp .ck-head::after{content:"";position:absolute;inset-inline:0;bottom:-3.2mm;height:3.2mm;background:repeating-linear-gradient(-45deg,var(--crit) 0 3mm,var(--ink) 3mm 6mm)}
.theme-haccp .ck-kicker{font-family:"Barlow Condensed",sans-serif;font-weight:700;font-size:.95em;letter-spacing:.14em;text-transform:uppercase;color:var(--crit)}
.theme-haccp .ck-mode{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:.85em;letter-spacing:.14em;text-transform:uppercase;background:var(--crit);color:var(--ink);padding:.15em .7em}
.theme-haccp .ck-title{font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:800;font-size:3em;letter-spacing:.01em;text-transform:uppercase;line-height:.95;margin-top:.2em}
.theme-haccp .ck-sub{font-weight:600;margin-top:.4em;color:#d5dcdf}
.theme-haccp .ck-note{margin-top:calc(var(--k)*8mm);border:.5mm solid var(--ink);background:var(--crit);font-weight:700;font-size:.88em}
.theme-haccp .ck-body{margin-top:calc(var(--k)*9mm)}
.theme-haccp .ck-sec-title{background:var(--accent);color:#fff;font-family:"Barlow Condensed","Arial Narrow",sans-serif;font-weight:800;font-size:1.25em;letter-spacing:.06em;text-transform:uppercase;padding:.12em .6em .12em .3em;margin-bottom:.25em;line-height:1.15}
.theme-haccp .ck-sec-no{display:grid;place-items:center;min-width:1.5em;background:#fff;color:var(--accent);font-size:.85em;padding:0 .2em}
.theme-haccp .ck-mode-sec{font-size:.62em;font-weight:800;background:#fff;color:var(--accent);padding:.1em .6em;letter-spacing:.1em}
.theme-haccp .ck-item{padding:.3em .3em;border-bottom:.25mm solid var(--rule)}
.theme-haccp .ck-box{border-width:.17em;width:1.2em;height:1.2em;margin-top:0}
.theme-haccp .ck-box::after{left:.29em;top:.02em}
.theme-haccp .ck-label{font-weight:600}
.theme-haccp .ck-lead{border-bottom-style:dotted;border-bottom-width:.16em;opacity:.5}
.theme-haccp .ck-resp{font-family:"Barlow Condensed",sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:.04em;border:.3mm solid var(--ink);padding:0 .5em;background:#fff}
.theme-haccp .is-crit{background:#fff6bf;border-inline-start:1.6mm solid var(--ink)}
.theme-haccp .is-crit .ck-label{font-weight:700}
.theme-haccp .ck-crit{border-radius:0;border:.35mm solid var(--ink);font-family:"Barlow Condensed",sans-serif;font-weight:800}
.theme-haccp .ck-itemnote{font-weight:500}
.theme-haccp .ck-sign{border:.5mm solid var(--ink);padding:.6em 1em 1em}
.theme-haccp .ck-sign-title{font-family:"Barlow Condensed",sans-serif;font-weight:800;font-size:1em}
.theme-haccp .ck-cap{text-transform:uppercase;letter-spacing:.08em;font-weight:600}
.theme-haccp .ck-foot{font-weight:600;color:var(--muted)}
`,
};
