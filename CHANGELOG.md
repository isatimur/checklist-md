# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-03

First release.

### Added

- Agent skill `checklist-md` for Claude Code, Cursor, Codex and other agents. The skill asks for the steps, writes a JSON file, validates it, shows theme previews and renders the checklist.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `interactive`, `preview`, `pdf` and `themes`.
- Checklists with sections, challenge and response items on dot leaders, critical marks, sign-off lines, and do-confirm or read-do labels.
- Print HTML for A4, US Letter and pocket A5, and a two-sided laminated card layout. The text shrinks to fit the page.
- Interactive page with working checkboxes saved in localStorage, a progress bar and a reset button. No network needed.
- Five themes: `cockpit`, `clinical`, `fieldguide`, `swiss` and `haccp`.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu, and translatable fixed labels. All user text is escaped.
- Five fictional examples and a website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/checklist-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/checklist-md/releases/tag/v0.1.0
