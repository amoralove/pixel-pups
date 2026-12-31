// Newest copy when online, last saved copy when not.
const CACHE = 'pixel-pups';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // Only the app's own files are kept. Saved progress from GitHub never goes in here.
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Opening the app always asks the server for the current page instead of trusting the browser's own copy.
  const live = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request);
  e.respondWith(live.then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return r; }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
