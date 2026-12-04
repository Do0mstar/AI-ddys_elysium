// Prüft das gebaute Spielskript mit ESLint. Fängt vor allem doppelte Namen
// (zwei Module definieren dasselbe const/function) und Tippfehler bei Namen ab.
import {ESLint} from 'eslint';
import globals from 'globals';
import {build,gameScript} from './build.mjs';
import {readdirSync,readFileSync} from 'node:fs';
const html=build(),code=gameScript(html);
const eslint=new ESLint({overrideConfigFile:true,overrideConfig:[{
 languageOptions:{ecmaVersion:2022,sourceType:'script',globals:{...globals.browser}},
 rules:{'no-redeclare':'error','no-undef':'error','no-dupe-keys':'error','no-dupe-args':'error','no-unreachable':'error','no-self-assign':'error','no-const-assign':'error','no-func-assign':'error','no-dupe-else-if':'error','no-duplicate-case':'error'}}]});
const [res]=await eslint.lintText(code,{filePath:'game.js'});
// Zeilennummer im Bundle -> Modul und Zeile zurückrechnen
const files=readdirSync('src/js').filter(f=>f.endsWith('.js')).sort();const map=[];
for(const f of files){const n=readFileSync('src/js/'+f,'utf8').split('\n').length;for(let i=1;i<=n;i++)map.push([f,i])}
const off=code.startsWith('\n')?1:0;
for(const m of res.messages){const [f,l]=map[m.line-1-off]||['?',m.line];console.error(`src/js/${f}:${l}  ${m.message}  (${m.ruleId})`)}
// AGENTS.md muss zum Code passen: jedes Modul und jeder mode-Wert muss dort stehen
const agents=readFileSync('AGENTS.md','utf8'),stale=[];
for(const f of files)if(!agents.includes('`'+f+'`'))stale.push(`Modul ${f} fehlt in der Modul-Liste`);
for(const m of new Set([...code.matchAll(/mode\s*=\s*'([a-z]+)'/g)].map(x=>x[1])))if(!agents.includes('`'+m+'`'))stale.push(`mode '${m}' fehlt in der Liste der mode-Werte`);
for(const m of agents.matchAll(/`(\d\d-[a-z-]+\.js)`/g))if(!files.includes(m[1]))stale.push(`AGENTS.md nennt ${m[1]}, das Modul gibt es nicht mehr`);
for(const x of stale)console.error('AGENTS.md: '+x);
if(res.errorCount||stale.length){console.error((res.errorCount+stale.length)+' Fehler');process.exit(1)}
console.log('Lint ok.');
