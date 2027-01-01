/* CappyPlagiat – wątek roboczy. Silnik jest sklejany z tych samych funkcji, które działa na stronie, dlatego wątek rusza także z dysku (file://). © 2027 CappySoft.pl, licencja MIT */
(function (G) {
'use strict';
const CP = G.CP;
const obsluga = function (G, CP) {
  const { formaty: F, projekt: P, porownaj: R } = CP, baj = async b => new Uint8Array(await b.arrayBuffer());
  const praca = {
    /* { wejscie: [{ s, b: Blob }] | zip: Blob, sciezki: [] } → treść pracy i ewentualnie spakowany oryginał */
    async wczytaj({ wejscie, zip, sciezki, oryginal }, post) {
      let W; if (zip) { const b = await baj(zip), S = new Set(sciezki), licz = { suma: 0 }; W = F.spisZip(b).filter(w => S.has(w.s)).map(w => ({ s: w.s, r: w.roz, b: () => F.rozpakuj(b, w, licz) })); } else { if (wejscie.reduce((s, x) => s + x.b.size, 0) > F.LIMITY.razem) throw new CP.Blad('za-duzy'); W = wejscie.map(x => ({ s: F.sciezka(x.s) || 'plik', r: x.b.size, b: () => baj(x.b) })); }
      const kop = W.map(x => ({ ...x })), t = await P.wczytaj(W, post); let o = null;
      if (oryginal && (zip || wejscie.length > 1)) { const L = []; for (const x of kop) if (!P.pominietyKatalog(x.s)) try { L.push({ s: x.s, b: await x.b() }); } catch { /* uszkodzony plik jest już w uwagach */ } o = await F.zrobZip(L); } return { tresc: t, oryginal: o };
    },
    async porownaj({ prace, szablony, pary, o }, post, wynik) {
      const Z = R.zbior(prace, szablony, o); let i = 0, pom = 0, czas = Date.now(); const dok = o.wszystkie || pary.length <= 300;
      for (const [a, b] of pary) { const x = Z.W.get(a), y = Z.W.get(b); i++; if (!dok && !R.kandydat(Z, x, y)) { pom++; wynik({ a, b, pominieta: true }); } else wynik(R.para(Z, a, b)); if (Date.now() - czas > 60) { post(i / pary.length, i); czas = Date.now(); } } return { par: i, pominiete: pom };
    }
  };
  G.onmessage = async e => { const { c, d } = e.data; try { const w = await praca[c](d, (p, n) => G.postMessage({ p, n }), x => G.postMessage({ w: x })); G.postMessage({ ok: w }); } catch (x) { G.postMessage({ blad: x.kod || 'blad', opis: String(x && x.message || x) }); } };
};
let url = null; const adres = () => url || (url = URL.createObjectURL(new Blob([`var CP={};CP.modul=f=>f(self,CP);\n${CP.zrodla.map(f => `CP.modul(${f});`).join('\n')}\nCP.modul(${obsluga});`], { type: 'text/javascript' })));
/* → obietnica z metodą przerwij() */
CP.watek = (c, d, { post = () => { }, wynik = () => { }, limit = 0 } = {}) => {
  let koniec; const w = new Worker(adres()); const o = new Promise((ok, zle) => {
    let z = 0; koniec = e => { clearTimeout(z); w.terminate(); if (e) zle(e); }; if (limit) z = setTimeout(() => koniec(new CP.Blad('limit-czasu')), limit);
    w.onmessage = e => { const m = e.data; if ('ok' in m) { koniec(); ok(m.ok); } else if (m.blad) koniec(new CP.Blad(m.blad, m.opis)); else if (m.w) wynik(m.w); else post(m.p, m.n); }; w.onerror = e => { e.preventDefault(); koniec(new CP.Blad('blad', e.message)); };
  }); w.postMessage({ c, d }); o.przerwij = () => koniec(new CP.Blad('przerwane')); return o;
};
})(self);
