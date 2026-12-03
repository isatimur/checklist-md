// Cockpit: amber on black, like an avionics panel. Squared Oxanium capitals, monospaced items,
// inverted section bars, a warning triangle for critical items.

export default {
  id: 'cockpit',
  label: 'Cockpit amber',
  mood: 'Avionics panel: amber monospace on black, inverted section bars, warning triangles.',
  fonts: ['Oxanium:wght@500;700;800', 'IBM+Plex+Mono:wght@400;600'],
  css: `
.theme-cockpit{--bg:#0b0906;--ink:#ffb327;--muted:#b07d1c;--accent:#ffd36b;--crit:#ff4b2b;--crit-ink:#0b0906;--rule:#4b3511;--soft:#1d1509;--box-on:#ffb327;--ok:#7bd88f;
  font-family:"IBM Plex Mono","SF Mono",Menlo,Consolas,"Noto Sans Mono","Noto Naskh Arabic","Noto Sans Hebrew",monospace}
.theme-cockpit.page{background:var(--bg);color:var(--ink)}
.theme-cockpit .ck-head{padding-bottom:.9em;border-bottom:.5mm solid var(--ink);position:relative}
.theme-cockpit .ck-head::after{content:"";position:absolute;inset-inline:0;bottom:-1.4mm;border-bottom:.2mm solid var(--ink)}
.theme-cockpit .ck-kicker{font-size:.76em;letter-spacing:.24em;text-transform:uppercase;color:var(--muted)}
.theme-cockpit .ck-mode{font-size:.7em;font-weight:600;letter-spacing:.16em;text-transform:uppercase;border:.3mm solid var(--ink);padding:.2em .7em}
.theme-cockpit .ck-title{font-family:"Oxanium","Eurostile","Bahnschrift","Arial Narrow",sans-serif;font-weight:800;font-size:2.5em;letter-spacing:.05em;text-transform:uppercase;margin-top:.15em;line-height:1}
.theme-cockpit .ck-sub{font-size:.88em;margin-top:.5em;color:var(--muted)}
.theme-cockpit .ck-note{margin-top:1.3em;border:.3mm solid var(--crit);color:var(--crit);font-size:.84em;font-weight:600;letter-spacing:.03em;text-transform:uppercase}
.theme-cockpit .ck-sec-title{font-family:"Oxanium","Eurostile","Arial Narrow",sans-serif;font-weight:700;font-size:1.02em;letter-spacing:.16em;text-transform:uppercase;background:var(--ink);color:var(--bg);padding:.28em .7em;margin-bottom:.35em}
.theme-cockpit .ck-sec-no{font-weight:800;opacity:.65}
.theme-cockpit .ck-mode-sec{font-size:.68em;border-color:var(--bg);color:var(--bg)}
.theme-cockpit .ck-sec-note{color:var(--muted)}
.theme-cockpit .ck-item{border-bottom:.2mm solid var(--rule);padding:.36em 0}
.theme-cockpit .ck-box{border-width:.12em;--bg:#0b0906}
.theme-cockpit .ck-label{font-size:.92em;letter-spacing:.02em}
.theme-cockpit .ck-lead{border-bottom-style:dotted;opacity:.5}
.theme-cockpit .ck-resp{font-size:.92em;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--accent)}
.theme-cockpit .is-crit .ck-label{font-weight:600;color:#fff0c8}
.theme-cockpit .ck-crit{border-radius:0;clip-path:polygon(50% 0,100% 100%,0 100%);padding-top:.35em;font-size:.88em;width:1.3em;height:1.2em}
.theme-cockpit .ck-itemnote{color:var(--muted)}
.theme-cockpit .ck-sign-title{font-family:"Oxanium",sans-serif;color:var(--muted);letter-spacing:.18em}
.theme-cockpit .ck-sline{border-bottom:.3mm solid var(--ink)}
.theme-cockpit .ck-cap{text-transform:uppercase;letter-spacing:.14em}
.theme-cockpit .ck-foot{border-top:.2mm solid var(--rule);padding-top:.8em;color:var(--muted);letter-spacing:.06em}
.theme-cockpit .ck-progress{background:#0b0906}
`,
};
