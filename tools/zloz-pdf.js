/* Składa js/silnik/pdf-modul.js z plików CappyPDF (odczyt tekstu z PDF). node tools/zloz-pdf.js ../CappyPDF */
'use strict';
const fs = require('fs'), path = require('path'), zr = process.argv[2];
if (!zr) { console.error('Podaj folder z CappyPDF'); process.exit(1); }
const pliki = ['kapi-office', 'nazwy', 'pdf', 'czcionki', 'obraz'].map(n => `/* --- ${n}.js --- */\n` + fs.readFileSync(path.join(zr, 'js', n + '.js'), 'utf8').replace("typeof module === 'object' && module.exports", 'false'));
fs.writeFileSync(path.join(__dirname, '..', 'js', 'silnik', 'pdf-modul.js'), `/* Plik złożony przez tools/zloz-pdf.js z CappyPDF. Nie zmieniaj go ręcznie. © 2026 CappySoft.pl, licencja MIT */
CP.modul(function (G, CP) {
const window = { CC: { t: pl => pl } };
/* potrzebny jest tylko tekst, więc kształty nie są rysowane */
const Path2D = class { moveTo() { } lineTo() { } bezierCurveTo() { } quadraticCurveTo() { } rect() { } closePath() { } addPath() { } arc() { } ellipse() { } };
${pliki.join('\n')}
CP.pdf = { otworz: window.CC.pdf.otworz, tekstStrony: window.CC.tekstStrony };
});
`);
