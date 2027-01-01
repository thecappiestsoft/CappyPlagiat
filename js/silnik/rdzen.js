/* CappyPlagiat – rejestr modułów silnika i drobne narzędzia. © 2027 CappySoft.pl, licencja MIT
   Każdy moduł to samodzielna funkcja (G, CP). Ten sam kod działa na stronie, w wątku roboczym (też z dysku, file://) i w Node. */
(function (G) {
  'use strict';
  const CP = G.CP = G.CP || {};
  CP.zrodla = [];
  CP.modul = f => { CP.zrodla.push(f); f(G, CP); };
})(typeof self === 'object' ? self : globalThis);

CP.modul(function (G, CP) {
  'use strict';
  CP.WERSJA = '1.0.0';
  /* 32-bitowy skrót napisu */
  CP.skrot = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return h >>> 0; };
  /* Skrót zawartości pliku: SHA-256, a bez crypto.subtle prostszy zamiennik */
  CP.skrotBajtow = async b => {
    if (G.crypto && G.crypto.subtle) { const d = new Uint8Array(await G.crypto.subtle.digest('SHA-256', b)); return [...d].map(x => x.toString(16).padStart(2, '0')).join(''); }
    let a = 0xdeadbeef, c = 0x41c6ce57; for (const x of b) { a = Math.imul(a ^ x, 2654435761); c = Math.imul(c ^ x, 1597334677); }
    return 'p' + (a >>> 0).toString(16).padStart(8, '0') + (c >>> 0).toString(16).padStart(8, '0') + b.length.toString(16);
  };
  CP.bezOgonkow = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/Ł/g, 'L');
  CP.ost = p => p.slice(p.lastIndexOf('/') + 1);
  CP.rozsz = p => { const n = CP.ost(p), i = n.lastIndexOf('.'); return i < 0 ? '' : n.slice(i + 1).toLowerCase(); };
  CP.Blad = class extends Error { constructor(kod, opis) { super(opis || kod); this.kod = kod; } };
  /* numer wiersza (od 1) dla pozycji w tekście */
  CP.wiersz = (t, p) => { let n = 1; for (let i = t.indexOf('\n'); i >= 0 && i < p; i = t.indexOf('\n', i + 1)) n++; return n; };
});
