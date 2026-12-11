const fs = require('node:fs'); const vm = require('node:vm'); const assert = require('node:assert/strict'); const ts = require('typescript');
const code = ts.transpileModule(fs.readFileSync('src/i18n/preferences.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;
function load(storage) {const context={exports:{},localStorage:storage};vm.runInNewContext(code,context);return context.exports;}
const saved=new Map();const normal=load({getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)});
assert.equal(normal.readLanguage(),'en');normal.saveLanguage('id');assert.equal(normal.readLanguage(),'id');normal.saveLanguage('en');assert.equal(normal.readLanguage(),'en');saved.set('portfolio-language','invalid');assert.equal(normal.readLanguage(),'en');
const denied=load({getItem(){throw Error('denied')},setItem(){throw Error('denied')}});assert.equal(denied.readLanguage(),'en');assert.doesNotThrow(()=>denied.saveLanguage('id'));assert.equal(load(undefined).readLanguage(),'en');
console.log('PASS: first visit EN, persistence EN/ID, invalid values, denied/unavailable storage.');
