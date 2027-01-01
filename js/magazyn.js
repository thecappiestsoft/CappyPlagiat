/* CappyPlagiat – dane prac. Domyślnie tylko w pamięci otwartej karty: po jej zamknięciu nic nie zostaje.
   Gdy użytkownik włączy zapamiętywanie, trafiają do IndexedDB, a oryginały plików do OPFS (lub do IndexedDB, gdy OPFS nie działa, np. z dysku). © 2027 CappySoft.pl, licencja MIT */
(function (G) {
'use strict';
const CP = G.CP, M = CP.mag = {}, ST = { Workspaces: [], Classes: ['ws'], Projects: ['ws'], ProjectVersions: ['ws', 'praca'], ProjectFiles: ['ws'], Comparisons: ['ws'], ComparisonResults: ['ws', 'por'], History: ['ws'], Files: [] };
let db = null, opfs = null, pam = null;
const KL = 'cappyplagiat-pamietaj', wybor = v => { try { if (v === undefined) return localStorage.getItem(KL); localStorage.setItem(KL, v); } catch { /* tryb prywatny */ } return null; };
const ob = r => new Promise((a, b) => { r.onsuccess = () => a(r.result); r.onerror = () => b(r.error); }), pusta = () => new Map(Object.keys(ST).map(s => [s, new Map()]));
const dysk = async () => {
  const r = indexedDB.open('cappyplagiat', 1); r.onupgradeneeded = () => { for (const [n, I] of Object.entries(ST)) { const s = r.result.createObjectStore(n, { keyPath: 'id' }); for (const i of I) s.createIndex(i, i); } }; db = await ob(r); db.onversionchange = () => db.close();
  try { const k = await (await navigator.storage.getDirectory()).getDirectoryHandle('cappyplagiat', { create: true }); if (typeof FileSystemFileHandle.prototype.createWritable === 'function') { const t = await k.getFileHandle('proba', { create: true }), w = await t.createWritable(); await w.close(); await k.removeEntry('proba'); opfs = k; } } catch { opfs = null; }
  M.opfs = !!opfs;
};
const wyczysc = async () => { if (db) { const t = db.transaction(Object.keys(ST), 'readwrite'); for (const s of Object.keys(ST)) t.objectStore(s).clear(); await new Promise((a, b) => { t.oncomplete = a; t.onerror = t.onabort = () => b(t.error); }); db.close(); db = null; } opfs = null; M.opfs = false; try { indexedDB.deleteDatabase('cappyplagiat'); } catch { /* brak dostępu */ } try { await (await navigator.storage.getDirectory()).removeEntry('cappyplagiat', { recursive: true }); } catch { /* nie było plików */ } };
M.otworz = async () => {
  const w = wybor(); if (w === '1') { await dysk(); M.pamieta = true; return; } M.pamieta = false;
  /* bez wyboru użytkownika: dane z wersji, która zapisywała zawsze, zostają; pustą bazę usuwamy */
  try { if ((await indexedDB.databases()).some(b => b.name === 'cappyplagiat')) { await dysk(); if (w === null && (await M.lista('Projects')).length) { wybor('1'); M.pamieta = true; return; } await wyczysc(); } } catch { db = null; opfs = null; } pam = pusta();
};
/* przenosi wszystko między kartą a dyskiem; przy błędzie zostaje poprzedni stan */
M.przelacz = async na => {
  if (na === M.pamieta) return;
  if (na) { const P = pam; try { await dysk(); pam = null; for (const [s, X] of P) if (s !== 'Files' && X.size) await M.zapisz(s, ...X.values()); for (const x of P.get('Files').values()) await M.plikZapisz(x.id, x.b); } catch (e) { await wyczysc().catch(() => { }); pam = P; throw e; } M.pamieta = true; M.niezapisane = false; wybor('1'); return; }
  const P = pusta(); for (const s of Object.keys(ST)) for (const x of await M.lista(s)) P.get(s).set(x.id, x); for (const id of P.get('ProjectVersions').keys()) { const b = await M.plikDaj(id); if (b) P.get('Files').set(id, { id, b: new Blob([await b.arrayBuffer()]) }); } await wyczysc(); pam = P; M.pamieta = false; M.niezapisane = P.get('Projects').size > 0; wybor('0');
};
/* wszystko, co aplikacja zapisała w przeglądarce: prace i ustawienia */
M.skasuj = async () => { if (pam) { await dysk().catch(() => { }); } await wyczysc(); pam = pusta(); M.pamieta = false; M.niezapisane = false; try { for (const k of Object.keys(localStorage)) if (/^cappyplagiat[-.]/.test(k)) localStorage.removeItem(k); } catch { /* brak dostępu */ } };
M.id = () => Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(6))].map(x => x.toString(36).padStart(2, '0')).join('');
M.daj = async (s, id) => pam ? structuredClone(pam.get(s).get(id)) : ob(db.transaction(s).objectStore(s).get(id));
M.lista = async (s, ind, v) => { if (pam) return [...pam.get(s).values()].filter(x => !ind || x[ind] === v).map(x => structuredClone(x)); const o = db.transaction(s).objectStore(s); return ob(ind ? o.index(ind).getAll(v) : o.getAll()); };
M.klucze = async (s, ind, v) => pam ? [...pam.get(s).values()].filter(x => x[ind] === v).map(x => x.id) : ob(db.transaction(s).objectStore(s).index(ind).getAllKeys(v));
M.zapisz = async (s, ...X) => { if (pam) { X.forEach(x => pam.get(s).set(x.id, structuredClone(x))); if (s !== 'Workspaces' && s !== 'History') M.niezapisane = true; return X[0]; } const t = db.transaction(s, 'readwrite'), o = t.objectStore(s); X.forEach(x => o.put(x)); await new Promise((a, b) => { t.oncomplete = a; t.onerror = t.onabort = () => b(t.error); }); return X[0]; };
M.usun = async (s, ...K) => { if (!K.length) return; if (pam) { K.forEach(k => pam.get(s).delete(k)); return; } const t = db.transaction(s, 'readwrite'), o = t.objectStore(s); K.forEach(k => o.delete(k)); await new Promise((a, b) => { t.oncomplete = a; t.onerror = t.onabort = () => b(t.error); }); };
M.zmien = async (s, id, z) => { const x = await M.daj(s, id); if (!x) return null; Object.assign(x, z); await M.zapisz(s, x); return x; };
/* oryginały */
M.plikZapisz = async (id, blob) => { if (opfs) try { const w = await (await opfs.getFileHandle(id, { create: true })).createWritable(); await w.write(blob); await w.close(); return; } catch (e) { if (e.name === 'QuotaExceededError') throw e; } await M.zapisz('Files', { id, b: blob }); };
M.plikDaj = async id => { if (opfs) try { return await (await opfs.getFileHandle(id)).getFile(); } catch { /* może być w IndexedDB */ } const x = await M.daj('Files', id); return x ? x.b : null; };
M.plikUsun = async id => { if (opfs) await opfs.removeEntry(id).catch(() => { }); await M.usun('Files', id); };
/* operacje złożone */
M.usunPrace = async ids => { for (const id of ids) { const W = await M.lista('ProjectVersions', 'praca', id); for (const w of W) { await M.plikUsun(w.id); await M.usun('ProjectFiles', w.id); await M.usun('ProjectVersions', w.id); } await M.usun('Projects', id); } };
M.usunPor = async id => { await M.usun('ComparisonResults', ...await M.klucze('ComparisonResults', 'por', id)); await M.usun('Comparisons', id); };
M.usunWs = async id => { await M.usunPrace((await M.lista('Projects', 'ws', id)).map(p => p.id)); for (const s of ['Comparisons', 'ComparisonResults', 'History', 'Classes', 'ProjectFiles', 'ProjectVersions']) await M.usun(s, ...await M.klucze(s, 'ws', id)); await M.usun('Workspaces', id); };
M.historia = async (ws, co, opis) => { await M.zapisz('History', { id: M.id(), ws, kiedy: new Date().toISOString(), co, opis }); };
M.miejsce = async () => { if (pam) return null; try { const e = await navigator.storage.estimate(); return { uzyte: e.usage, limit: e.quota, trwale: await navigator.storage.persisted() }; } catch { return null; } };
M.trwale = async () => { if (pam) return false; try { return await navigator.storage.persist(); } catch { return false; } };
})(self);
