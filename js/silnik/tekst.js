/* CappyPlagiat – teksty: słowa, zdania, cytaty i bibliografia. © 2027 CappySoft.pl, licencja MIT */
CP.modul(function (G, CP) {
  'use strict';
  const T = CP.tekst = {}, STOP = new Set('a aby ale albo bo by byc byl byla bylo byly bym co czy dla do gdy gdzie go i ich im ja jak jako je jego jej jest jestem jeszcze juz kiedy ktora ktore ktory ktorzy lub ma mi mnie moze my na nad nie niz nich nim o od on ona one oni oraz po pod przed przez przy sa sie so ta tak takze tam te tego tej ten to tu tym tylko w we wiec wszystko z za ze zeby the an and or of to in on at by for from with is are was were be been it its this that these those as but not he she they we you i his her their our your which who has have had will would can could'.split(' '));
  /* litery udające łacińskie (cyrylica, greka) */
  const POD = { а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', ј: 'j', ѕ: 's', к: 'k', м: 'm', т: 't', в: 'b', н: 'h', ο: 'o', α: 'a', ε: 'e', ν: 'v', ρ: 'p', τ: 't', υ: 'u', ι: 'i', κ: 'k' };
  const podmien = s => /[a-z]/i.test(s) && /[\u0370-\u052f]/.test(s) ? s.replace(/[\u0370-\u052f]/g, c => POD[c] || c) : s;
  T.slowo = s => CP.bezOgonkow(podmien(s.replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, '').toLowerCase()));
  T.rdzen = w => w.length > 5 ? w.slice(0, 5) : w;
  /* → { W:[{ w, r, a, b, z }], Z:[[od,do]] } : słowa z pozycjami i numerem zdania */
  T.rozbij = t => {
    const S = [], R = /[\p{L}\p{N}](?:[\p{L}\p{N}\u200b-\u200f\u2060\ufeff\u00ad\u0300-\u036f]|['’](?=\p{L}))*/gu; let m, z = 0, k = 0;
    while ((m = R.exec(t))) { const mi = t.slice(k, m.index); if (k && (/[.!?…](["”»)]*)\s+/.test(mi) && /^[\p{Lu}\p{N}]/u.test(m[0]) || /\n\s*\n|\t/.test(mi) || /[.!?:;]\s*\n/.test(mi))) z++; S.push({ w: T.slowo(m[0]), r: m[0], a: m.index, b: m.index + m[0].length, z }); k = m.index + m[0].length; }
    return S;
  };
  T.stop = w => STOP.has(w) || w.length < 2;
  /* Zakresy, które można pominąć: cytaty w cudzysłowie i bibliografia */
  T.cytaty = t => [...t.matchAll(/„[^”“"]{12,1500}[”“"]|“[^”]{12,1500}”|«[^»]{12,1500}»|"[^"\n]{12,1500}"/g)].map(m => [m.index, m.index + m[0].length]);
  T.bibliografia = t => { const R = /^[ \t\d.]*(bibliografia|literatura|źródła|netografia|spis literatury|przypisy|references|bibliography|works cited|sources)\s*:?[ \t]*$/gim; let m, o = -1; while ((m = R.exec(t))) if (m.index > t.length * .4) { o = m.index; break; } return o < 0 ? [] : [[o, t.length]]; };
});
