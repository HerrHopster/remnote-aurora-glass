import { declareIndexPlugin, ReactRNPlugin } from '@remnote/plugin-sdk';
import { compose, DEFAULTS, type Accent, type Motion, type FontChoice } from '../lib/compose';

const CSS_KEY = 'aurora-glass';
const S = { accent: 'ag-accent', glass: 'ag-glass', motion: 'ag-motion', particles: 'ag-particles', font: 'ag-font' };

async function onActivate(plugin: ReactRNPlugin) {
  let lastCss = '';
  await plugin.settings.registerDropdownSetting({
    id: S.accent, title: 'Akzentfarbe', description: 'Farbe für Buttons, Auswahl und Aurora-Hintergrund.',
    defaultValue: DEFAULTS.accent,
    options: [
      { key: 'indigo', label: 'Indigo', value: 'indigo' },
      { key: 'violet', label: 'Violett', value: 'violet' },
      { key: 'rose', label: 'Rose', value: 'rose' },
      { key: 'teal', label: 'Türkis', value: 'teal' },
      { key: 'amber', label: 'Bernstein', value: 'amber' },
    ],
  });
  await plugin.settings.registerDropdownSetting({
    id: S.font, title: 'Schriftart', description: 'Originale RemNote-Schrift oder JetBrains Mono (im Plugin eingebettet).',
    defaultValue: DEFAULTS.font,
    options: [
      { key: 'default', label: 'Original (RemNote)', value: 'default' },
      { key: 'jetbrains', label: 'JetBrains Mono', value: 'jetbrains' },
    ],
  });
  await plugin.settings.registerNumberSetting({
    id: S.glass, title: 'Glas-Deckkraft (0–200)',
    description: '100 = Standard. Niedriger macht Flächen durchsichtiger, höher milchiger und besser lesbar.',
    defaultValue: DEFAULTS.glass,
  });
  await plugin.settings.registerDropdownSetting({
    id: S.motion, title: 'Animationen', description: 'Stärke der Hintergrund- und Button-Animationen.',
    defaultValue: DEFAULTS.motion,
    options: [
      { key: 'lively', label: 'Lebendig', value: 'lively' },
      { key: 'calm', label: 'Ruhig', value: 'calm' },
      { key: 'off', label: 'Aus', value: 'off' },
    ],
  });
  await plugin.settings.registerBooleanSetting({
    id: S.particles, title: 'Schwebende Lichtpunkte', description: 'Sanft fallende Lichtpartikel im Hintergrund.',
    defaultValue: DEFAULTS.particles,
  });

  plugin.track(async (rp) => {
    const p = rp as ReactRNPlugin;
    const glass = Number(await p.settings.getSetting<number>(S.glass));
    const css = compose({
      font: ((await p.settings.getSetting<string>(S.font)) || DEFAULTS.font) as FontChoice,
      accent: ((await p.settings.getSetting<string>(S.accent)) || DEFAULTS.accent) as Accent,
      glass: Number.isFinite(glass) ? glass : DEFAULTS.glass,
      motion: ((await p.settings.getSetting<string>(S.motion)) || DEFAULTS.motion) as Motion,
      particles: (await p.settings.getSetting<boolean>(S.particles)) ?? DEFAULTS.particles,
    });
    // Nur neu registrieren, wenn sich das CSS wirklich ändert: ein erneutes Setzen startet alle Animationen von vorn.
    if (css === lastCss) return;
    await p.app.registerCSS(CSS_KEY, css);
    lastCss = css;
  });
}

async function onDeactivate(plugin: ReactRNPlugin) {
  await plugin.app.registerCSS(CSS_KEY, '');
}

declareIndexPlugin(onActivate, onDeactivate);
