/* Local Phosphor Icons renderer. Source: user-provided Phosphor Icons package (Regular). */
import { PATHS_A } from './phosphor-paths-a.js';
import { PATHS_B } from './phosphor-paths-b.js';
import { PATHS_C } from './phosphor-paths-c.js';

const PHOSPHOR_PATHS = { ...PATHS_A, ...PATHS_B, ...PATHS_C };

export function icon(name, extra = '') {
  if (name === 'sparkle') return '<svg class="ph-icon" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7z"/></svg>';
  const source = PHOSPHOR_PATHS[name] || PHOSPHOR_PATHS.circle;
  const paths = Array.isArray(source) ? source : [source];
  const extraClass = String(extra || '').replace(/[^a-zA-Z0-9_\- ]/g, '').trim();
  const classes = `ph-icon${extraClass ? ` ${extraClass}` : ''}`;
  return `<svg class="${classes}" viewBox="0 0 1024 1024" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">${paths.map((path) => `<path d="${path}"></path>`).join('')}</svg>`;
}
