import { readFileSync, writeFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/base.css', import.meta.url), 'utf8');
writeFileSync(new URL('../src/lib/base-css.generated.ts', import.meta.url),
  `// Generated from src/base.css. Do not edit.\nexport const BASE_CSS = ${JSON.stringify(css)};\n`);

// JetBrains Mono (SIL OFL 1.1) als Data-URI einbetten, damit keine Installation und keine Netzwerkanfrage nötig ist.
const faces = [
  ['JetBrainsMono-Regular', 400, 'normal'],
  ['JetBrainsMono-Medium', 500, 'normal'],
  ['JetBrainsMono-Bold', 700, 'normal'],
  ['JetBrainsMono-Italic', 400, 'italic'],
];
let fontCss = '';
for (const [file, weight, style] of faces) {
  const b64 = readFileSync(new URL(`../assets/fonts/${file}.woff2`, import.meta.url)).toString('base64');
  fontCss += `@font-face{font-family:"JetBrains Mono";font-weight:${weight};font-style:${style};font-display:swap;src:url(data:font/woff2;base64,${b64}) format("woff2");}\n`;
}
writeFileSync(new URL('../src/lib/fonts.generated.ts', import.meta.url),
  `// Generated. Do not edit.\nexport const FONT_CSS = ${JSON.stringify(fontCss)};\n`);
