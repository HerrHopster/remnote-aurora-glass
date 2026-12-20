import { palettes, type Accent } from './palettes';
import { FONT_CSS } from './fonts.generated';
import tokens from '../styles/tokens.css';
import background from '../styles/background.css';
import layout from '../styles/layout.css';
import surfaces from '../styles/surfaces.css';
import typography from '../styles/typography.css';
import editor from '../styles/editor.css';
import sidebar from '../styles/sidebar.css';
import buttons from '../styles/buttons.css';
import flashcards from '../styles/flashcards.css';
import queue from '../styles/queue.css';
import exams from '../styles/exams.css';
import settings from '../styles/settings.css';
import popups from '../styles/popups.css';
import accessibility from '../styles/accessibility.css';
import animations from '../styles/animations.css';
import particles from '../styles/particles.css';
import jetbrains from '../styles/jetbrains.css';

export type { Accent };
export type Motion = 'off' | 'calm' | 'lively';
export type FontChoice = 'default' | 'jetbrains';
export interface Options { accent: Accent; glass: number; motion: Motion; particles: boolean; font: FontChoice; }
export const DEFAULTS: Options = { accent:'indigo', glass:100, motion:'lively', particles:true, font:'default' };

export function compose(o: Options): string {
  const [a,b,c,d] = palettes[Object.hasOwn(palettes,o.accent) ? o.accent : DEFAULTS.accent];
  const k = Number.isFinite(o.glass) ? Math.min(200,Math.max(0,o.glass))/100 : 1;
  const calm = o.motion === 'calm';
  const moving = o.motion !== 'off';
  return [
    '/* Aurora Glass 2.0 | generated from src/styles */',
    `:root { --ag-light-a:${a}; --ag-light-b:${b}; --ag-dark-a:${c}; --ag-dark-b:${d};
      --ag-k:${k}; --ag-time:${calm?1.6:1}; --ag-lift:${calm?'-0.5px':'-1px'}; }`,
    tokens, background, layout, surfaces, typography, editor, sidebar, buttons, flashcards, queue, exams, settings, popups, accessibility,
    o.font === 'jetbrains' ? FONT_CSS + jetbrains : '',
    moving ? '@media (prefers-reduced-motion: no-preference) {\n' +
      animations + (o.particles ? particles : '') + '\n}' : '',
  ].join('\n');
}
