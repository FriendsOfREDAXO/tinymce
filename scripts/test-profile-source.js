#!/usr/bin/env node
/* Tests für assets/scripts/profile_source.js – Aufruf: pnpm test */
'use strict';
require('../assets/scripts/profile_source.js');
const S = globalThis.TinyProfileSource;
let ok = 0, failed = 0;
const t = (name, actual, expected) => {
    if (JSON.stringify(actual) === JSON.stringify(expected)) { ok++; return; }
    failed++;
    console.error('FEHLER', name, JSON.stringify(actual), 'statt', JSON.stringify(expected));
};

t('ersetzen',S.set("a: 1,\ntoolbar: 'x y',\nb: 2",'toolbar',"'z'"),"a: 1,\ntoolbar: 'z',\nb: 2");
t('entfernen',S.set("a: 1,\ntoolbar: 'x y',\nb: 2",'toolbar',null),"a: 1,\nb: 2");
t('letzte entfernen',S.parse(S.set("a: 1,\nb: 2",'b',null)),{a:1});
t('neu',S.parse(S.set("a: 1",'b','true')),{b:true,a:1});
t('leer',S.parse(S.set("",'b','true')),{b:true});
t('kommentar',S.set("/* k, {x} */\na: 1, // toolbar: 'nein',\ntoolbar: 'x'",'toolbar',"'y'"),"/* k, {x} */\na: 1, // toolbar: 'nein',\ntoolbar: 'y'");
t('regex',S.set("f: function(a){ return a.split(/[,'\"]\\/{/).length / 2; }, toolbar: 'x'",'toolbar',"'y'"),"f: function(a){ return a.split(/[,'\"]\\/{/).length / 2; }, toolbar: 'y'");
t('string mit komma',S.set("a: 'x, toolbar: 1', toolbar: 'x'",'toolbar',"'y'"),"a: 'x, toolbar: 1', toolbar: 'y'");
t('quoted key',S.set('"toolbar": "x", "b": [1,2]','toolbar',"'y'"),'"toolbar": \'y\', "b": [1,2]');
t('array',S.set("toolbar: ['a b', 'c'],\nx: 1",'toolbar',"'y'"),"toolbar: 'y',\nx: 1");
t('kaputt',S.set("a: 1 b",'toolbar',"'y'"),null);
t('methode',S.set("setup(editor) { }, toolbar: 'x'",'toolbar',"'y'"),null);
t('doppelt',S.set("toolbar: 'a', toolbar: 'b'",'toolbar',"'c'"),"toolbar: 'a', toolbar: 'c'");
t('template',S.set("a: `x ${1}, }`, toolbar: 'x'",'toolbar',"'y'"),"a: `x ${1}, }`, toolbar: 'y'");
t('schlusskomma',S.parse(S.set("a: 1,\ntoolbar: 'x',\n",'toolbar',null)),{a:1});
t('kommentar am ende',S.parse(S.set("toolbar: 'x' // ende",'toolbar',"'y'")),{toolbar:'y'});
t('neu bei kommentar am ende',S.parse(S.set("a: 1 // ende",'b','2')),{b:2,a:1});
t('CRLF', S.set("a: 1,\r\nb: 2,\r\nc: 3", 'b', null), "a: 1,\r\nc: 3");

// Mitgelieferte Profile lassen sich ändern
const profiles = JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '../install/tinymce-profiles.json'), 'utf8'));
(Array.isArray(profiles) ? profiles : profiles.profiles || Object.values(profiles)).forEach((profile) => {
    const source = profile.profile || profile.extra;
    if (!source) { return; }
    globalThis.redaxo = { theme: { current: 'light' } };
    const result = S.set(source, 'toolbar', "'bold'");
    t('mitgeliefert: ' + profile.name, result !== null && S.parse(result).toolbar, 'bold');
});

console.log(ok + ' ok, ' + failed + ' Fehler');
process.exitCode = failed ? 1 : 0;
