import { BASE_CSS } from './base-css.generated';
import { FONT_CSS } from './fonts.generated';

export type Accent = 'indigo' | 'violet' | 'rose' | 'teal' | 'amber';
export type Motion = 'off' | 'calm' | 'lively';
export type FontChoice = 'default' | 'jetbrains';
export interface Options { accent: Accent; glass: number; motion: Motion; particles: boolean; font: FontChoice; }

export const DEFAULTS: Options = { accent: 'indigo', glass: 100, motion: 'lively', particles: true, font: 'default' };

// [light accent, dark accent, secondary light, secondary dark, gradient light, gradient dark]
const ACCENTS: Record<Accent, { l: string; d: string; l2: string; d2: string; gl: string; gd: string; rl: string; rd: string }> = {
  indigo: { l: '#5b5ef0', d: '#8b93ff', l2: '#0ea5c6', d2: '#4fd1e8', gl: '#6a6df5, #5b5ef0 45%, #8b5cf6', gd: '#7c86ff, #6b72f5 50%, #9b6dff', rl: '91,94,240', rd: '139,147,255' },
  violet: { l: '#8b4de8', d: '#b48cff', l2: '#d946ef', d2: '#e9a0ff', gl: '#a064f0, #8b4de8 45%, #c04df0', gd: '#b48cff, #9d6bf5 50%, #d27cff', rl: '139,77,232', rd: '180,140,255' },
  rose:   { l: '#e0407a', d: '#ff8fb5', l2: '#f59e0b', d2: '#ffc27a', gl: '#f0568c, #e0407a 45%, #f06a5a', gd: '#ff8fb5, #f5709b 50%, #ff9a7a', rl: '224,64,122', rd: '255,143,181' },
  teal:   { l: '#0f9d8f', d: '#52e0cf', l2: '#3b82f6', d2: '#7db2ff', gl: '#18b3a4, #0f9d8f 45%, #2aa5d6', gd: '#52e0cf, #33c9b8 50%, #5cc0f0', rl: '15,157,143', rd: '82,224,207' },
  amber:  { l: '#d9820b', d: '#ffc15a', l2: '#ef4444', d2: '#ff9b8a', gl: '#eb9622, #d9820b 45%, #e8641c', gd: '#ffc15a, #f5a93a 50%, #ff8a4a', rl: '217,130,11', rd: '255,193,90' },
};

function accentCss(a: Accent): string {
  const c = ACCENTS[a];
  return `
:root { --ag-accent:${c.l}; --ag-accent-2:${c.l2}; --ag-accent-soft:rgba(${c.rl},0.14); --ag-accent-ring:rgba(${c.rl},0.45);
  --ag-accent-grad:linear-gradient(135deg, ${c.gl}); --ag-link:${c.l};
  --ag-hover-bg:rgba(${c.rl},0.08); --ag-hover-edge:rgba(${c.rl},0.20); --ag-selected-bg:rgba(${c.rl},0.15); --ag-selected-edge:rgba(${c.rl},0.34); --ag-active-bg:rgba(${c.rl},0.14);
  --ag-blob-1:rgba(${c.rl},0.58); --ag-blob-2:${c.l2}80; }
.dark { --ag-accent:${c.d}; --ag-accent-2:${c.d2}; --ag-accent-soft:rgba(${c.rd},0.16); --ag-accent-ring:rgba(${c.rd},0.55);
  --ag-accent-grad:linear-gradient(135deg, ${c.gd}); --ag-link:${c.d};
  --ag-hover-bg:rgba(${c.rd},0.09); --ag-hover-edge:rgba(${c.rd},0.22); --ag-selected-bg:rgba(${c.rd},0.17); --ag-selected-edge:rgba(${c.rd},0.36); --ag-active-bg:rgba(${c.rd},0.08);
  --ag-blob-1:rgba(${c.rd},0.42); --ag-blob-2:${c.d2}55; }
`;
}

const MOTION: Record<Motion, string> = {
  lively: '',
  calm: `:root { --ag-angle-speed: 14s; }
body::before { animation-duration: 90s; } body::after { animation-duration: 140s, 14s; }
[data-test="Beautiful Queue Page"] [data-test="Show Answer Button"] { animation-duration: 14s, 6s; }
.rn-pane__top-bar::after { animation-duration: 24s; }`,
  off: `body::before, body::after, .rn-pane__top-bar::after, .rn-button--Primary, .rn-button--primary,
[data-test="Beautiful Queue Page"] [data-test="Show Answer Button"],
.document-sidebar__container #document-sidebar [data-test^="Document Sidebar Item"] { animation: none !important; }
html::after { animation: none !important; }`,
};

const PARTICLES = `
html::after {
  content: ""; position: fixed; left: 0; right: 0; top: -100vh; height: 200vh; z-index: 2; pointer-events: none;
  background-image:
    radial-gradient(4px 4px at 20% 30%, var(--ag-bokeh) 40%, transparent 100%),
    radial-gradient(3px 3px at 70% 70%, var(--ag-bokeh) 40%, transparent 100%),
    radial-gradient(9px 9px at 45% 55%, var(--ag-accent-ring) 0%, transparent 100%),
    radial-gradient(3px 3px at 88% 20%, var(--ag-bokeh) 40%, transparent 100%);
  background-size: 460px 100vh, 340px 50vh, 620px 100vh, 280px 50vh;
  opacity: 0.55; will-change: transform;
  animation: ag-fall 60s linear infinite;
}
@keyframes ag-fall { from { transform: translate3d(0,0,0); } to { transform: translate3d(0,100vh,0); } }
`;

const FONT_RULES = `
:root { --ag-font: "JetBrains Mono", "Fira Code", ui-monospace, Menlo, Consolas, monospace; --ag-mono: "JetBrains Mono", "Fira Code", ui-monospace, Menlo, Consolas, monospace; }
/* --- JetBrains Mono als Hauptschrift (eingebettet im Plugin, sonst lokal installiert) --- */
html, body, button, input, textarea, select,
body :not(.katex):not(.katex *):not(svg):not(svg *) {
  font-family: var(--ag-font) !important;
}
body :not(.katex):not(.katex *) { font-variant-ligatures: none; letter-spacing: -0.01em; }
code, pre, .inline-code, .rn-code-node *, .cm-editor, .cm-editor * {
  font-family: var(--ag-mono) !important;
  font-variant-ligatures: contextual;
  letter-spacing: 0;
}

`;

export function compose(o: Options): string {
  const k = Math.max(0, Math.min(200, o.glass)) / 100;
  return [
    o.font === 'jetbrains' ? FONT_CSS : '',
    BASE_CSS,
    accentCss(o.accent),
    `:root, .dark { --ag-k: ${k}; }`,
    o.font === 'jetbrains' ? FONT_RULES : '',
    MOTION[o.motion],
    o.particles && o.motion !== 'off' ? PARTICLES : '',
  ].join('\n');
}
