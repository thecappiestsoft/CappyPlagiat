/* Wczytuje silnik w Node (testy). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
globalThis.self = globalThis;
for (const n of ['silnik/rdzen', 'silnik/pdf-modul', 'silnik/formaty', 'silnik/projekt', 'silnik/tekst', 'silnik/kod', 'silnik/porownaj', 'przyklad']) { const f = path.join(__dirname, '..', 'js', n + '.js'); vm.runInThisContext(fs.readFileSync(f, 'utf8'), { filename: f }); }
const CP = globalThis.CP, enc = new TextEncoder();
/* pliki: { 'ścieżka': napis | bajty } → praca */
const praca = async (id, pliki) => ({ id, nazwa: id, ...(await CP.projekt.wczytaj(Object.entries(pliki).map(([s, t]) => { const b = typeof t === 'string' ? enc.encode(t) : t; return { s, r: b.length, b: async () => b }; }))) });
const pary = (prace, o, sz) => { const Z = CP.porownaj.zbior(prace, sz, o), W = []; for (let i = 0; i < prace.length; i++) for (let j = i + 1; j < prace.length; j++) W.push(CP.porownaj.para(Z, prace[i].id, prace[j].id)); return W; };
module.exports = { CP, praca, pary, PR: globalThis.CP_PRZYKLAD };
