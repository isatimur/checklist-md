// Theme registry. To add a theme: copy a theme file, give it a new id,
// import it here, and add the id to the "theme" enum in both schema files.

import cockpit from './cockpit.mjs';
import clinical from './clinical.mjs';
import fieldguide from './fieldguide.mjs';
import swiss from './swiss.mjs';
import haccp from './haccp.mjs';

export const THEMES = Object.fromEntries([cockpit, clinical, fieldguide, swiss, haccp].map((t) => [t.id, t]));
export const THEME_IDS = Object.keys(THEMES);
export const DEFAULT_THEME = 'clinical';
