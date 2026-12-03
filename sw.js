// Service worker Teleprompter: membuat aplikasi bisa dipasang dan tetap terbuka saat offline.
// Halaman diambil dari jaringan dulu (supaya versi baru langsung terpakai), cache hanya cadangan.
// Data script (Firestore) tidak pernah di-cache di sini.
const CACHE = 'teleprompter-v6';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './favicon-32.png',
  './m-brand.webp', './m-hero.webp', './m-present.webp', './m-laptop.webp', './m-happy.webp', './m-nervous.webp', './m-thinking.webp',
  './m-excited.webp', './m-proud.webp', './m-relieved.webp', './m-love.webp', './m-sleepy.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
const put = (req, res) => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'firestore.googleapis.com') return;
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(req).then(res => put(req, res))
      .catch(() => caches.match(req, {ignoreSearch: true}).then(m => m || caches.match('./index.html'))));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(res => put(req, res))));
  }
});
