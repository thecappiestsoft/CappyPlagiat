/* CappyPlagiat – porównywanie prac: odciski, wspólne fragmenty, dowody. © 2027 CappySoft.pl, licencja MIT
   Wynik to część materiału jednej pracy, która ma odpowiednik w drugiej. To nie jest prawdopodobieństwo ściągania. */
CP.modul(function (G, CP) {
  'use strict';
  const P = CP.porownaj = {}, T = CP.tekst, K = CP.kod, { skrot, ost } = CP;
  const DL = P.DLUGOSCI = { niska: [9, 20], zwykla: [6, 14], wysoka: [4, 10] };
  let gran = 1; const granica = () => (0xf0000000 + (gran++ & 0xffffff)) >>> 0;

  /* Praca { id, nazwa, pliki } → strumienie tokenów: tekst oraz po jednym na grupę języków */
  P.przygotuj = (praca, o = {}) => {
    const w = { id: praca.id, nazwa: praca.nazwa, pliki: praca.pliki, S: {}, kom: [], nap: [], met: [], nazwy: new Map() }, zb = {};
    const dod = (g, p) => zb[g] = zb[g] || { N: [], R: [], F: [], A: [], B: [], Z: [], X: [], p }; const gr = {}, D = new Set(); let kodu = false;
    praca.pliki.forEach((p, f) => {
      if (!p.t) return; if (p.k === 'tekst') {
        const s = dod('tekst'), pom = [...(o.cytaty ? T.cytaty(p.t) : []), ...(o.bibliografia === false ? [] : T.bibliografia(p.t))].sort((a, b) => a[0] - b[0]), W = T.rozbij(p.t), z0 = s.Z.length ? s.Z.at(-1) + 1 : 0;
        for (const x of W) { s.N.push(skrot(x.w)); s.R.push(skrot(x.r)); s.F.push(f); s.A.push(x.a); s.B.push(x.b); s.Z.push(z0 + x.z); s.X.push(pom.some(([a, b]) => x.a >= a && x.a < b) ? 1 : 0); }
        s.N.push(granica()); s.R.push(0); s.F.push(f); s.A.push(p.t.length); s.B.push(p.t.length); s.Z.push((s.Z.at(-1) || 0) + 1); s.X.push(2);
      } else if (p.k === 'kod' || p.k === 'konfig' && o.konfig) { kodu = true; const a = K.analizuj(p.t, p.j); a.dekl.forEach(x => D.add(x)); for (const g in a.S) (gr[g] = gr[g] || []).push([f, a.S[g]]); for (const x of a.kom) w.kom.push({ f, ...x }); for (const x of a.nap) w.nap.push({ f, ...x }); for (const x of a.met) w.met.push({ f, ...x }); }
    });
    for (const g in gr) { const s = dod(g); for (const [f, W] of gr[g]) { for (const x of K.normalizuj(W, D)) { s.N.push(skrot(x.n)); s.R.push(skrot(x.r)); s.F.push(f); s.A.push(x.a); s.B.push(x.b); s.X.push(0); if (x.n === 'I' && x.r.length >= 5 && g !== 'sql') { const k = x.r; if (!w.nazwy.has(k)) w.nazwy.set(k, { f, a: x.a, b: x.b }); } } s.N.push(granica()); s.R.push(0); s.F.push(f); const e = praca.pliki[f].t.length; s.A.push(e); s.B.push(e); s.X.push(2); } }
    if (!Object.keys(zb).length && !kodu && !o.konfig && praca.pliki.some(p => p.k === 'konfig' && p.t)) return P.przygotuj(praca, { ...o, konfig: true });
    for (const g in zb) { const s = zb[g]; w.S[g] = { N: Uint32Array.from(s.N), R: Uint32Array.from(s.R), F: Int32Array.from(s.F), A: Int32Array.from(s.A), B: Int32Array.from(s.B), X: Uint8Array.from(s.X), Z: g === 'tekst' ? Int32Array.from(s.Z) : null }; }
    w.met = w.met.slice(0, 600); return w;
  };

  /* skróty k kolejnych tokenów; 0 = fragment pominięty */
  const gramy = (s, k) => { const n = s.N.length, o = new Uint32Array(Math.max(0, n - k + 1)); let M = 1, h = 0, zle = 0; for (let i = 0; i < k - 1; i++) M = Math.imul(M, 16777619); for (let i = 0; i < n; i++) { if (i >= k) { h = (h - Math.imul(s.N[i - k], M)) | 0; if (s.X[i - k]) zle--; } h = (Math.imul(h, 16777619) + s.N[i]) | 0; if (s.X[i]) zle++; if (i >= k - 1) o[i - k + 1] = zle ? 0 : ((h ^ h >>> 13) >>> 0) || 1; } return o; };
  const dl = (g, cz) => DL[cz || 'zwykla'][g === 'tekst' ? 0 : 1];
  /* najdłuższe wspólne ciągi, każdy token użyty raz */
  const pasuj = (a, b, k) => {
    const ga = gramy(a, k), gb = gramy(b, k), H = new Map(), nast = new Int32Array(ga.length).fill(-1); for (let i = ga.length - 1; i >= 0; i--) if (ga[i]) { const q = H.get(ga[i]); if (q !== undefined) nast[i] = q; H.set(ga[i], i); }
    const M = [], { N: A, X: XA } = a, { N: B, X: XB } = b; for (let j = 0; j < gb.length; j++) { if (!gb[j]) continue; let i = H.get(gb[j]), n = 0; for (; i !== undefined && i >= 0 && n < 64; i = nast[i]) { if (i && j && A[i - 1] === B[j - 1] && !XA[i - 1] && !XB[j - 1]) continue; n++; let q = 0; while (i + q < A.length && j + q < B.length && A[i + q] === B[j + q] && !XA[i + q] && !XB[j + q]) q++; if (q >= k) M.push([i, j, q]); } if (M.length > 300000) break; }
    M.sort((x, y) => y[2] - x[2] || Math.abs(x[0] - x[1]) - Math.abs(y[0] - y[1])); const zA = new Uint8Array(A.length), zB = new Uint8Array(B.length), O = [];
    for (const [i, j, n] of M) { let p = -1; for (let q = 0; q <= n; q++) { const wolne = q < n && !zA[i + q] && !zB[j + q]; if (wolne) { if (p < 0) p = q; } else if (p >= 0) { if (q - p >= k) { let roz = 0, R = new Set(); for (let z = p; z < q && roz < 5; z++) if (!R.has(A[i + z])) { R.add(A[i + z]); roz++; } if (roz >= Math.min(5, k)) { for (let z = p; z < q; z++) zA[i + z] = zB[j + z] = 1; O.push([i + p, j + p, q - p]); } } p = -1; } } }
    return { O, zA, zB };
  };
  P._pasuj = pasuj;

  /* Zdania przeredagowane: wspólne rdzenie słów mimo innej kolejności i wstawek */
  const zdania = (w, s) => { if (s.zd) return s.zd; const Z = []; let c = null; for (let i = 0; i < s.N.length; i++) { if (s.X[i]) { c = null; continue; } if (!c || c.z !== s.Z[i]) Z.push(c = { z: s.Z[i], od: i, do: i, R: new Map(), n: 0 }); c.do = i + 1; const q = T.slowo(w.pliki[s.F[i]].t.slice(s.A[i], s.B[i])); if (!T.stop(q)) { const r = T.rdzen(q); c.R.set(r, (c.R.get(r) || []).concat(i)); c.n++; } } return s.zd = Z.filter(z => z.n >= 5); };
  const zmienione = (wa, wb, a, b, m) => {
    const wolne = (Z, z) => { let n = 0; for (let i = Z.od; i < Z.do; i++) n += z[i] ? 0 : 1; return n / (Z.do - Z.od) > .4; }, ZA = zdania(wa, a).filter(z => wolne(z, m.zA)), ZB = zdania(wb, b).filter(z => wolne(z, m.zB)), IN = new Map(); ZA.forEach((z, i) => { for (const r of z.R.keys()) { if (!IN.has(r)) IN.set(r, []); IN.get(r).push(i); } }); const KA = [];
    ZB.forEach((z, j) => { const L = new Map(); for (const r of z.R.keys()) { const q = IN.get(r); if (q && q.length < 200) for (const i of q) L.set(i, (L.get(i) || 0) + 1); } for (const [i, n] of L) { const d = 2 * n / (ZA[i].R.size + z.R.size); if (n >= 4 && d >= .58) KA.push([d, i, j]); } }); KA.sort((x, y) => y[0] - x[0]); const uA = new Set(), uB = new Set(), O = [];
    for (const [d, i, j] of KA) { if (uA.has(i) || uB.has(j)) continue; uA.add(i); uB.add(j); const x = ZA[i], y = ZB[j]; for (const [r, P1] of x.R) { const P2 = y.R.get(r); if (P2) { P1.forEach(q => { m.zA[q] = 1; }); P2.forEach(q => { m.zB[q] = 1; }); } } O.push([x.od, y.od, x.do - x.od, y.do - y.od, d]); } return O;
  };

  /* ---------- zbiór prac: co jest wspólne dla klasy i w materiałach nauczyciela ---------- */
  P.zbior = (prace, szablony = [], o = {}) => {
    const W = prace.map(p => P.przygotuj(p, o)), SZ = szablony.map(p => P.przygotuj(p, o)), n = W.length, prog = o.wspolne === false || n < 5 ? Infinity : Math.max(4, Math.ceil(n * .6)), Z = { W: new Map(W.map(w => [w.id, w])), prog, o, df: {} };
    const grupy = new Set(W.flatMap(w => Object.keys(w.S)));
    for (const g of grupy) {
      const k = dl(g, o.czulosc), szab = new Set(); for (const s of SZ) if (s.S[g]) for (const h of gramy(s.S[g], k)) if (h) szab.add(h);
      const df = new Map(); if (prog < Infinity) for (const w of W) if (w.S[g]) for (const h of new Set(gramy(w.S[g], k))) if (h) df.set(h, (df.get(h) || 0) + 1);
      for (const w of W) { const s = w.S[g]; if (!s) continue; const ga = gramy(s, k); for (let i = 0; i < ga.length; i++) { const h = ga[i], x = h && szab.has(h) ? 4 : h && df.get(h) >= prog ? 3 : 0; if (x) for (let q = 0; q < k; q++) if (!s.X[i + q] || s.X[i + q] === 3 && x === 4) s.X[i + q] = x; } s.odc = new Set(gramy(s, k)); s.odc.delete(0); }
    }
    /* w ilu pracach występuje komentarz, napis, nazwa, plik, autor */
    const licz = (rodz, f) => { const M = new Map(); for (const w of W) for (const k of new Set(f(w))) M.set(k, (M.get(k) || 0) + 1); const Q = new Set(SZ.flatMap(f)); Z.df[rodz] = k => Q.has(k) ? Infinity : M.get(k) || 0; };
    for (const w of [...W, ...SZ]) { w.KO = new Map(); for (const x of w.kom) { const t = x.w.replace(/^[/*#\-'%;{(<!"]+|[/*#\-})>"]+$/g, ' ').replace(/^\s*\*/gm, ' '); if (/[;{}]\s*$|licen[cs]e|copyright|<\/?summary|@(param|return)|TODO/im.test(t)) continue; const q = (t.match(/[\p{L}\p{N}]+/gu) || []).map(T.slowo); if (q.length >= 4 && q.join('').length >= 16) w.KO.set(q.join(' '), x); } w.NA = new Map(); for (const x of w.nap) { const q = x.w.trim().replace(/\s+/g, ' '); if (q.length >= 12 && /\p{L}{3}.*\s.*\p{L}{2}/u.test(q)) w.NA.set(q.toLowerCase(), x); } w.HA = new Map(w.pliki.filter(p => p.h && p.r > 40 && p.k !== 'konfig').map(p => [p.h, p.s])); w.AU = new Set(w.pliki.flatMap(p => p.meta ? [p.meta.autor, p.meta.zmienil] : []).map(x => (x || '').trim()).filter(x => x.length > 2 && !/^(user|uczen|uczeń|student|admin|administrator|python-docx|microsoft office user|windows user|użytkownik( systemu)?( windows)?|unknown|author|autor|pc|dell|hp|lenovo|acer|asus)$/i.test(x))); }
    licz('kom', w => [...w.KO.keys()]); licz('nap', w => [...w.NA.keys()]); licz('naz', w => [...w.nazwy.keys()]); licz('plik', w => [...w.HA.keys()]); licz('aut', w => [...w.AU]); Z.n = n; return Z;
  };

  /* Etap 1: wspólne odciski. Zwraca udział wspólnych odcisków w mniejszej pracy. */
  P.szybko = (a, b) => { let s = 0, na = 0, nb = 0; for (const g in a.S) { na += a.S[g].odc.size; const q = b.S[g]; if (!q) continue; const [x, y] = a.S[g].odc.size < q.odc.size ? [a.S[g].odc, q.odc] : [q.odc, a.S[g].odc]; for (const h of x) if (y.has(h)) s++; } for (const g in b.S) nb += b.S[g].odc.size; return Math.min(na, nb) ? s / Math.min(na, nb) : 0; };
  P.kandydat = (Z, a, b) => { if (P.szybko(a, b) >= .02) return true; for (const h of a.HA.keys()) if (b.HA.has(h)) return true; for (const h of a.KO.keys()) if (b.KO.has(h)) return true; const s = a.S.tekst, q = b.S.tekst; if (s && q) { const R = new Set(zdania(b, q).flatMap(z => [...z.R.keys()])); let n = 0, w = 0; for (const z of zdania(a, s)) for (const r of z.R.keys()) { w++; if (R.has(r)) n++; } if (w && n / w > .35) return true; } return false; };

  /* ---------- dokładne porównanie pary ---------- */
  const wielogr = (s, od, d) => { const M = new Map(); let n = 0; for (let i = od; i + 3 < d; i++) { if (s.X[i] || s.X[i + 3]) continue; const h = (Math.imul(Math.imul(Math.imul(s.N[i], 31) + s.N[i + 1] | 0, 31) + s.N[i + 2] | 0, 31) + s.N[i + 3]) | 0; M.set(h, (M.get(h) || 0) + 1); n++; } return { M, n }; };
  const metody = w => { if (w.ME) return w.ME; const O = []; for (const m of w.met) { const g = Object.keys(w.S).find(g => { const s = w.S[g]; return g !== 'tekst' && g !== 'html' && g !== 'css' && s.F.includes(m.f); }); if (!g) continue; const s = w.S[g]; let a = s.F.indexOf(m.f); while (a < s.N.length && s.F[a] === m.f && s.A[a] < m.od) a++; let b = a; while (b < s.N.length && s.F[b] === m.f && s.B[b] <= m.b && s.X[b] !== 2) b++; if (b - a < 18) continue; const q = wielogr(s, a, b); if (q.n >= (b - a) * .5) O.push({ ...m, g, ...q }); } return w.ME = O; };
  P.para = (Z, ida, idb) => {
    const a = Z.W.get(ida), b = Z.W.get(idb), cz = Z.o.czulosc, W = { a: ida, b: idb, czesci: [], fr: [], dow: [] }; let sa = 0, sb = 0, ma = 0, mb = 0, wa = 0, wb = 0, da = 0, db = 0;
    const tA = a.pliki, tB = b.pliki;
    for (const g of new Set([...Object.keys(a.S), ...Object.keys(b.S)])) {
      const s = a.S[g], q = b.S[g], ile = s => { let n = 0, w = 0; if (s) for (const x of s.X) { if (x === 0) n++; else if (x >= 3) w++; } return [n, w]; }, [na, xa] = ile(s), [nb, xb] = ile(q); sa += na; sb += nb; wa += xa; wb += xb; if (!s || !q) { W.czesci.push({ g, na, nb, ma: 0, mb: 0 }); continue; }
      const k = dl(g, cz), m = pasuj(s, q, k), zm = g === 'tekst' && Z.o.zmienione !== false ? zmienione(a, b, s, q, m) : []; let la = 0, lb = 0; for (let i = 0; i < s.N.length; i++) la += m.zA[i]; for (let i = 0; i < q.N.length; i++) lb += m.zB[i]; ma += la; mb += lb; W.czesci.push({ g, na, nb, ma: la, mb: lb });
      /* sąsiednie ciągi łączymy w jeden fragment */
      const O = m.O.sort((x, y) => x[0] - y[0]), L = []; for (const [i, j, n] of O) { const p = L.at(-1); if (p && s.F[p.i] === s.F[i] && q.F[p.j] === q.F[j] && i - p.ie <= 4 && j >= p.je && j - p.je <= 4) { p.ie = i + n; p.je = j + n; p.n += n; p.sz++; } else L.push({ i, j, ie: i + n, je: j + n, n, sz: 1 }); }
      for (const p of L) { let r = 0; if (p.sz === 1) for (let z = 0; z < p.n; z++) if (s.R[p.i + z] === q.R[p.j + z]) r++; const rodz = p.sz > 1 ? 'zmieniony' : r >= p.n * (g === 'tekst' ? .9 : .97) ? 'dokladny' : g === 'tekst' ? 'zmieniony' : 'nazwy'; if (rodz === 'dokladny') { da += p.n; db += p.n; } W.fr.push([s.F[p.i], s.A[p.i], s.B[p.ie - 1], q.F[p.j], q.A[p.j], q.B[p.je - 1], rodz, p.n]); }
      for (const [i, j, n1, n2] of zm) W.fr.push([s.F[i], s.A[i], s.B[i + n1 - 1], q.F[j], q.A[j], q.B[j + n2 - 1], 'zdanie', n1]);
      if (g === 'tekst' && O.length + zm.length >= 5) { const X = [...O.map(x => [x[0], x[1]]), ...zm.map(x => [x[0], x[1]])].sort((x, y) => x[0] - y[0]).map(x => x[1]), L2 = []; for (const x of X) { let lo = 0, hi = L2.length; while (lo < hi) { const c = lo + hi >> 1; if (L2[c] < x) lo = c + 1; else hi = c; } L2[lo] = x; } if (L2.length >= X.length * .8) W.dow.push({ t: 'kolejnosc', n: L2.length, z: X.length }); }
    }
    W.pa = sa ? ma / sa : 0; W.pb = sb ? mb / sb : 0; W.dok = ma + mb ? (da + db) / (ma + mb) : 0; W.na = sa; W.nb = sb; W.wsa = sa + wa ? wa / (sa + wa) : 0; W.wsb = sb + wb ? wb / (sb + wb) : 0; W.malo = Math.min(sa, sb) < 40;
    W.fr.sort((x, y) => y[7] - x[7]); W.frn = W.fr.length; W.fr = W.fr.slice(0, 400);

    /* ---------- dowody ---------- */
    const prog = Math.min(Z.prog, Math.max(3, Math.ceil(Z.n * .6))), czest = (r, k) => Z.df[r](k) >= prog && Z.n > 3 || Z.df[r](k) === Infinity, D = W.dow, msc = (w, x) => ({ f: w.pliki[x.f].s, w: CP.wiersz(w.pliki[x.f].t, x.a) });
    let n = 0; for (const [h, s] of a.HA) if (b.HA.has(h) && !czest('plik', h)) { const p = tA.find(p => p.s === s); if (p.k === 'zasob' || p.k === 'obraz' || p.r > 200 || n < 5) D.push({ t: 'plik', A: { f: s }, B: { f: b.HA.get(h) }, zas: p.k === 'zasob' || p.k === 'obraz' }); if (++n >= 60) break; }
    n = 0; for (const [h, x] of a.KO) { const y = b.KO.get(h); if (y && !czest('kom', h)) { D.push({ t: 'komentarz', A: msc(a, x), B: msc(b, y), o: x.w.slice(0, 160) }); if (++n >= 30) break; } }
    n = 0; for (const [h, x] of a.NA) { const y = b.NA.get(h); if (y && (Z.n > 3 ? Z.df.nap(h) <= Math.max(2, Z.n * .2) : Z.df.nap(h) < Infinity)) { D.push({ t: 'napis', A: msc(a, x), B: msc(b, y), o: x.w.slice(0, 160), pew: Z.n > 3 }); if (++n >= 20) break; } }
    if (Z.n >= 4) { const L = []; for (const [k, x] of a.nazwy) if (Z.df.naz(k) === 2 && b.nazwy.has(k)) L.push([k, x, b.nazwy.get(k)]); if (L.length >= 3) D.push({ t: 'nazwy', o: L.slice(0, 25).map(x => x[0]).join(', '), n: L.length, A: msc(a, L[0][1]), B: msc(b, L[0][2]) }); }
    { const X = metody(a), Y = metody(b), KA = []; for (let i = 0; i < X.length; i++) for (let j = 0; j < Y.length; j++) { const x = X[i], y = Y[j]; if (x.g !== y.g || Math.min(x.n, y.n) / Math.max(x.n, y.n) < .6) continue; let s = 0; for (const [h, c] of x.M) s += Math.min(c, y.M.get(h) || 0); const d = 2 * s / (x.n + y.n); if (d >= .7) KA.push([d, i, j]); } KA.sort((p, q) => q[0] - p[0] || Math.abs(p[1] - p[2]) - Math.abs(q[1] - q[2])); const u = new Set(), v = new Set(); n = 0; for (const [d, i, j] of KA) { if (u.has(i) || v.has(j)) continue; u.add(i); v.add(j); if (++n <= 30) D.push({ t: 'metoda', A: { ...msc(a, X[i]), n: nazwaM(a, X[i]) }, B: { ...msc(b, Y[j]), n: nazwaM(b, Y[j]) }, p: d }); } W.metod = [n, X.length, Y.length]; }
    const im = w => w.pliki.filter(p => p.o); n = 0; for (const x of im(a)) { const y = im(b).find(y => y.h !== x.h && CP.formaty.roznica(x.o, y.o) <= 5); if (y && !Object.values(D).some(d => d.t === 'plik' && d.A.f === x.s)) { D.push({ t: 'obraz', A: { f: x.s }, B: { f: y.s } }); if (++n >= 20) break; } }
    for (const x of a.AU) if (b.AU.has(x) && !czest('aut', x)) D.push({ t: 'autor', o: x });
    const oa = CP.projekt.opis(tA), ob = CP.projekt.opis(tB); for (const x of oa.idy) if (ob.idy.includes(x)) D.push({ t: 'ident', o: x });
    const jac = (x, y) => { const X = new Set(x), Y = new Set(y); let s = 0; for (const k of X) if (Y.has(k)) s++; return X.size + Y.size ? s / (X.size + Y.size - s) : null; }, sc = L => L.filter(p => p.k !== 'gen').map(p => p.s.toLowerCase());
    W.str = tA.length > 2 && tB.length > 2 ? jac(sc(tA), sc(tB)) : null; W.zal = oa.zal.length && ob.zal.length ? jac(oa.zal, ob.zal) : null;
    W.wynik = Math.max(W.pa, W.pb); W.poz = P.poziom(W); return W;
  };
  const nazwaM = (w, m) => { const t = w.pliki[m.f].t.slice(m.a, m.a + 80); return (/^[\p{L}_$][\p{L}\p{N}_$]*/u.exec(t) || ['?'])[0]; };

  /* Poziom podpowiada kolejność oglądania. Progi opisane w METODA.md. */
  P.poziom = w => {
    const tk = w.czesci.find(c => c.g === 'tekst'), kod = w.na + w.nb - (tk ? tk.na + tk.nb : 0), [wy, sr] = kod > (tk ? tk.na + tk.nb : 0) ? [.6, .35] : [.3, .1], moc = w.dow.filter(d => d.t === 'plik' && !d.zas || d.t === 'komentarz' || d.t === 'nazwy' || d.t === 'ident' || d.t === 'napis' && d.pew).length;
    if (w.malo) return moc >= 1 ? 2 : w.wynik >= .8 ? 2 : 1; if (w.wynik >= wy || w.wynik >= sr && moc >= 3) return 3; return w.wynik >= sr || moc >= 2 ? 2 : 1;
  };
  P.ost = ost;

  /* ---------- wersje jednej pracy ---------- */
  P.wersje = (stara, nowa) => { const X = new Map(stara.map(p => [p.s, p])), Y = new Map(nowa.map(p => [p.s, p])), o = { dodane: [], usuniete: [], zmienione: [], bez: 0 }; for (const [s, p] of Y) { const q = X.get(s); if (!q) o.dodane.push(s); else if ((q.h || q.r) !== (p.h || p.r)) { const A = (q.t || '').split('\n'), B = (p.t || '').split('\n'), M = new Map(); for (const l of A) M.set(l, (M.get(l) || 0) + 1); let w = 0; for (const l of B) { const c = M.get(l); if (c) { M.set(l, c - 1); w++; } } o.zmienione.push({ s, plus: p.t ? B.length - w : null, minus: p.t ? A.length - w : null }); } else o.bez++; } for (const s of X.keys()) if (!Y.has(s)) o.usuniete.push(s); return o; };
});
