// 先抓網路上的新版，沒網路時用手機裡存好的那份
const C = 'xuanmiao-1', F = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('xuanmiao-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; const font = /fonts\.(googleapis|gstatic)\.com/.test(e.request.url), own = e.request.url.startsWith(self.registration.scope); if (!font && !own) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  const hit = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: own }));
  e.respondWith(font ? hit().then(r => r || net()) : net().catch(() => hit().then(r => r || Response.error())));
});
