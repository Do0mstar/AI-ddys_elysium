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
if(res.errorCount){console.error(res.errorCount+' Fehler');process.exit(1)}
console.log('Lint ok.');
