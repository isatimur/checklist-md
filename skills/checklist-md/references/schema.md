# Checklist JSON

The full schema is [../schema.json](../schema.json). Limits count characters, not bytes.

## Top level

| Field | Required | What it is |
| --- | --- | --- |
| `title` | yes | The name of the checklist. Up to 100 characters. |
| `sections` | yes | One to 12 sections. At most 90 items in all. |
| `kicker` | no | A short label above the title: the business, the aircraft. Up to 50. |
| `subtitle` | no | One line under the title. Up to 140. |
| `note` | no | A boxed warning or instruction under the title. Up to 300. |
| `mode` | no | `do-confirm` or `read-do`. Shows as a label. |
| `layout` | no | `sheet` (one page, default) or `card` (two-sided, for laminating). |
| `columns` | no | `1` or `2`. Default: chosen from the length. |
| `signoff` | no | One to six sign-off labels, such as `["Name", "Date", "Initials"]`. |
| `footer` | no | One line at the foot of each page. Up to 140. |
| `theme` | no | `cockpit`, `clinical`, `fieldguide`, `swiss`, `haccp`. Default `clinical`. |
| `paper` | no | `a4` (default), `letter`, `a5`. |
| `lang` | no | A language tag such as `en`, `pt-BR`, `ar`. Right-to-left languages flip the page. |
| `labels` | no | Fixed words in another language: `signoff`, `doConfirm`, `readDo`, `critical`, `done` (use `{done}` and `{total}`), `reset`, `confirmReset`. Up to 30 characters each. |

## Section

`title` (required, up to 80), `items` (required, 1 to 30), `mode` (optional, shows a label on this section), `note` (optional, up to 200).

## Item

Plain text, or an object:

| Field | What it is |
| --- | --- |
| `item` | The challenge. Required. Up to 120 characters. |
| `response` | The response, set at the end of a dot leader. Up to 40 characters. Keep it short: `ON`, `≤ 5 °C`, `2 PAIRS`. |
| `critical` | `true` marks the item critical. Use it rarely. |
| `note` | A small line under the item. Up to 160. |

## Modes

- **do-confirm**: the crew does the steps from memory, then pauses and confirms each one against the list.
- **read-do**: the reader reads each step, then does it.

The label is a hint to the reader. The layout is the same.

## Layouts and paper

- `sheet` on `a4` or `letter`: one page. More than about 38 lines flow into two columns.
- `sheet` on `a5`: a pocket or kneeboard page. Keep it to about 20 items.
- `card`: two pages. Sections split between front and back; the sign-off lines sit on the back.
