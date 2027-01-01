/* CappyPlagiat – działanie bez internetu. Najpierw sieć (świeża wersja), a bez niej zapisana kopia. © 2027 CappySoft.pl, licencja MIT */
'use strict';
const KOPIA = 'cappyplagiat-1', PLIKI = ['./', 'index.html', 'icon.svg', 'icon-512.png', 'manifest.webmanifest', 'css/plagiat.css', 'css/cappy-a11y.css', ...['silnik/rdzen', 'silnik/pdf-modul', 'silnik/formaty', 'silnik/projekt', 'silnik/tekst', 'silnik/kod', 'silnik/porownaj', 'watek', 'magazyn', 'kopia', 'ui', 'raport', 'przyklad', 'app', 'cappy-a11y'].map(n => `js/${n}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(KOPIA).then(c => c.addAll(PLIKI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(K => Promise.all(K.filter(k => k.startsWith('cappyplagiat-') && k !== KOPIA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(o => { if (o.ok) { const k = o.clone(); e.waitUntil(caches.open(KOPIA).then(c => c.put(e.request, k))); } return o; }).catch(async () => await caches.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
