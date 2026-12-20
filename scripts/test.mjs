import { build } from 'esbuild';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';

const {outputFiles} = await build({
  stdin:{contents:"export * from './src/lib/compose'; export * from './src/lib/palettes';",resolveDir:process.cwd()},
  bundle:true,format:'esm',write:false,loader:{'.css':'text'}
});
const {compose,DEFAULTS,palettes}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'));
const manifest=JSON.parse(readFileSync('public/manifest.json'));
assert.equal(Object.values(manifest.version).join('.'),JSON.parse(readFileSync('package.json')).version);
const normal=compose(DEFAULTS);
assert.ok(!normal.includes('@font-face'));
assert.ok(compose({...DEFAULTS,font:'jetbrains'}).includes('data:font/woff2;base64,'));
assert.ok(!compose({...DEFAULTS,motion:'off'}).includes('@keyframes'));
assert.ok(!compose({...DEFAULTS,particles:false}).includes('ag-drift'));
assert.ok(compose({...DEFAULTS,motion:'calm'}).includes('--ag-time:1.6'));
assert.ok(normal.includes('prefers-reduced-motion: no-preference'));
assert.ok(!normal.includes('undefined'));
for(const [,name] of normal.matchAll(/var\((--ag-[\w-]+)/g)) assert.ok(normal.includes(name+':'),name);

const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
function luminance(v){
  return v.reduce((s,c,i)=>{
    const f=c/255;
    return s+[.2126,.7152,.0722][i]*(f<=.04045 ? f/12.92 : ((f+.055)/1.055)**2.4);
  },.05);
}
let min=Infinity;
for(const [name,colors] of Object.entries(palettes)){
  const css=compose({...DEFAULTS,accent:name});
  for(const color of colors) assert.ok(css.includes(color));
  for(const mode of [0,1]){
    const [a,b]=colors.slice(mode*2).map(rgb);
    const ink=luminance(rgb(mode?'#101426':'#ffffff'));
    for(let t=0;t<=100;t++) for(const glare of [0,16/255]){
      const bg=luminance(a.map((x,i)=>(x+(b[i]-x)*t/100)*(1-glare)+255*glare));
      const ratio=Math.max(bg/ink,ink/bg);
      assert.ok(ratio>=4.5,name+' '+ratio); min=Math.min(min,ratio);
    }
  }
}
console.log('Contrast: 2020 samples; minimum',min.toFixed(2));
mkdirSync('standalone',{recursive:true});
writeFileSync('theme-standalone.css',normal+'\n');
copyFileSync('theme-standalone.css','standalone/theme.css');
copyFileSync('README.md','standalone/README.md');
writeFileSync('standalone/manifest.json',JSON.stringify({...manifest,id:'aurora_glass',description:'Aurora Glass 2.0 · Indigo · Light & Dark · CSS ohne Plugin-Einstellungen'},null,2));
