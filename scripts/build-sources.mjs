import { readFileSync, writeFileSync } from 'node:fs';
const css = readFileSync(new URL('../src/base.css', import.meta.url), 'utf8');
writeFileSync(new URL('../src/lib/base-css.generated.ts', import.meta.url),
  `// Generated from src/base.css. Do not edit.\nexport const BASE_CSS = ${JSON.stringify(css)};\n`);
