// Clinical: a hospital safety checklist. White page, deep teal bands, Atkinson Hyperlegible
// for the clearest letters, rounded checkboxes, critical items lifted by a red bar.

export default {
  id: 'clinical',
  label: 'Hospital clinical',
  mood: 'Surgical safety sheet: white, teal bands, highly legible type, red bars on critical steps.',
  fonts: ['Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400'],
  css: `
.theme-clinical{--bg:#ffffff;--ink:#0f2530;--muted:#58707b;--accent:#0a6f7c;--crit:#c8102e;--crit-ink:#ffffff;--rule:#c9dadd;--soft:#e4f1f2;--box-on:#0a6f7c;--ok:#1b8a4b;
  font-family:"Atkinson Hyperlegible","Segoe UI","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans Hebrew","Noto Sans JP",sans-serif}
.theme-clinical.page{background:var(--bg);color:var(--ink)}
.theme-clinical .ck-head{padding:0 0 .85em;padding-inline-start:1.1em;border-inline-start:1.6mm solid var(--accent)}
.theme-clinical .ck-kicker{font-size:.8em;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.theme-clinical .ck-mode{font-size:.72em;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--accent);background:var(--soft);padding:.3em .8em;border-radius:2em}
.theme-clinical .ck-title{font-size:2.3em;font-weight:700;letter-spacing:-.01em;margin-top:.1em}
.theme-clinical .ck-sub{margin-top:.4em;color:var(--muted)}
.theme-clinical .ck-note{background:#fff4e0;border-inline-start:1.2mm solid #d98300;border-radius:.2em;font-size:.88em}
.theme-clinical .ck-sec-title{background:var(--soft);color:var(--accent);font-weight:700;font-size:1.04em;padding:.4em .8em .4em .5em;border-radius:.3em;margin-bottom:.2em}
.theme-clinical .ck-sec-no{display:grid;place-items:center;width:1.7em;height:1.7em;border-radius:50%;background:var(--accent);color:#fff;font-size:.82em;font-variant-numeric:tabular-nums}
.theme-clinical .ck-mode-sec{font-size:.68em;background:#fff}
.theme-clinical .ck-item{padding:.34em .4em;border-bottom:.2mm solid var(--rule)}
.theme-clinical .ck-box{border-radius:.28em;border-width:.14em;border-color:var(--accent);width:1.15em;height:1.15em;background:#fff}
.theme-clinical .ck-lead{border-bottom-style:solid;border-bottom-width:.1em;opacity:.28}
.theme-clinical .ck-resp{font-weight:700;color:var(--accent)}
.theme-clinical .is-crit{background:#fdecee;border-inline-start:1.1mm solid var(--crit);padding-inline-start:.5em}
.theme-clinical .is-crit .ck-label{font-weight:700}
.theme-clinical .ck-crit{border-radius:.3em}
.theme-clinical .ck-itemnote{color:var(--muted)}
.theme-clinical .ck-sign{border:.3mm solid var(--rule);border-radius:.4em;padding:.7em 1em 1em}
.theme-clinical .ck-sign-title{color:var(--accent);font-weight:700}
.theme-clinical .ck-sline{border-bottom-color:var(--accent)}
.theme-clinical .ck-foot{color:var(--muted)}
`,
};
