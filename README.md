# checklist-md

[![CI](https://github.com/isatimur/checklist-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/checklist-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/checklist-md)](https://github.com/isatimur/checklist-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-0f1d2b)](https://isatimur.github.io/checklist-md/)

Turn a short JSON file into checklists clear enough to trust.

![A pocket preflight checklist in the cockpit theme, and an A4 café checklist in the clinical theme](site/og.png)

checklist-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/checklist-md/

## What it does

- Builds checklists with sections, items on dot leaders (`Fridge ....... ≤ 5 °C`), critical marks, sign-off lines, and do-confirm or read-do labels.
- Prints on A4, US Letter, pocket A5 or a two-sided card for laminating. The text fits the page.
- Makes an interactive page with working checkboxes saved in your browser. No network.
- Ships five themes, each with its own type and layout.
- Escapes all user text, and sets right-to-left pages for Arabic, Hebrew, Persian and Urdu.
- Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/checklist-md
/plugin install checklist-md@checklist-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/checklist-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/checklist-md render checklist.json --out checklist.html
```

## Ask your agent

> Make a pocket checklist for opening the café. Fridge at 5 degrees or below is critical. Two people sign off.

The skill will:

1. Ask for the steps and responses it does not have yet.
2. Write a small JSON file and validate it.
3. Show your checklist in three themes, so you can pick one.
4. Render the print page, and the interactive page if you want it.

The skill never invents steps. For safety-critical lists it asks for your approved procedure and copies it.

## Themes

| | | |
| --- | --- | --- |
| ![Cockpit](site/shots/cockpit.jpg) **cockpit**: amber on black | ![Clinical](site/shots/clinical.jpg) **clinical**: hospital sheet | ![Field guide](site/shots/fieldguide.jpg) **fieldguide**: naturalist handbook |
| ![Swiss](site/shots/swiss.jpg) **swiss**: minimal | ![HACCP](site/shots/haccp.jpg) **haccp**: kitchen wall sheet | |

More in [skills/checklist-md/references/themes.md](skills/checklist-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/checklist-md.mjs <command>`.

```text
checklist-md validate    <checklist.json>
checklist-md render      <checklist.json> [--theme cockpit|clinical|fieldguide|swiss|haccp] [--paper a4|letter|a5] [--layout sheet|card] [--out checklist.html]
checklist-md interactive <checklist.json> [--theme <id>] [--out checklist-interactive.html]
checklist-md preview     <checklist.json> [--themes a,b,c] [--out previews.html]
checklist-md pdf         <checklist.html> [--out checklist.pdf]    # only when Playwright is installed
checklist-md themes
```

The input format is in [skills/checklist-md/references/schema.md](skills/checklist-md/references/schema.md) and [schema/checklist-md.schema.json](schema/checklist-md.schema.json). The five examples in [examples/](examples/) are fictional. The aircraft preflight is an illustration only: it is not a real aircraft or procedure, and never for real flight.

## Develop

```bash
npm test             # engine, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x theme x paper prints on its expected pages (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
