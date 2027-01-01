/* CappyPlagiat – dane w przeglądarce: IndexedDB, a oryginały plików w OPFS (lub w IndexedDB, gdy OPFS nie działa, np. z dysku). © 2027 CappySoft.pl, licencja MIT */
(function (G) {
'use strict';
const CP = G.CP, M = CP.mag = {}, ST = { Workspaces: [], Classes: ['ws'], Projects: ['ws'], ProjectVersions: ['ws', 'praca'], ProjectFiles: ['ws'], Comparisons: ['ws'], ComparisonResults: ['ws', 'por'], History: ['ws'], Files: [] };
let db = null, opfs = null;
const ob = r => new Promise((a, b) => { r.onsuccess = () => a(r.result); r.onerror = () => b(r.error); });
M.otworz = async () => {
  const r = indexedDB.open('cappyplagiat', 1); r.onupgradeneeded = () => { for (const [n, I] of Object.entries(ST)) { const s = r.result.createObjectStore(n, { keyPath: 'id' }); for (const i of I) s.createIndex(i, i); } }; db = await ob(r); db.onversionchange = () => db.close();
  try { const k = await (await navigator.storage.getDirectory()).getDirectoryHandle('cappyplagiat', { create: true }); if (typeof FileSystemFileHandle.prototype.createWritable === 'function') { const t = await k.getFileHandle('proba', { create: true }), w = await t.createWritable(); await w.close(); await k.removeEntry('proba'); opfs = k; } } catch { opfs = null; }
  M.opfs = !!opfs;
};
M.id = () => Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(6))].map(x => x.toString(36).padStart(2, '0')).join('');
M.daj = (s, id) => ob(db.transaction(s).objectStore(s).get(id));
M.lista = (s, ind, v) => { const o = db.transaction(s).objectStore(s); return ob(ind ? o.index(ind).getAll(v) : o.getAll()); };
M.klucze = (s, ind, v) => ob(db.transaction(s).objectStore(s).index(ind).getAllKeys(v));
M.zapisz = async (s, ...X) => { const t = db.transaction(s, 'readwrite'), o = t.objectStore(s); X.forEach(x => o.put(x)); await new Promise((a, b) => { t.oncomplete = a; t.onerror = t.onabort = () => b(t.error); }); return X[0]; };
M.usun = async (s, ...K) => { if (!K.length) return; const t = db.transaction(s, 'readwrite'), o = t.objectStore(s); K.forEach(k => o.delete(k)); await new Promise((a, b) => { t.oncomplete = a; t.onerror = t.onabort = () => b(t.error); }); };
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
M.miejsce = async () => { try { const e = await navigator.storage.estimate(); return { uzyte: e.usage, limit: e.quota, trwale: await navigator.storage.persisted() }; } catch { return null; } };
M.trwale = async () => { try { return await navigator.storage.persist(); } catch { return false; } };
})(self);
