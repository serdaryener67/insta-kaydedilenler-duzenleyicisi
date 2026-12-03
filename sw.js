// IKD service worker
// ÖNEMLİ: index.html veya başka bir dosyayı her güncellediğinde CACHE_NAME'i bir artır (v1 → v2 → v3 ...)
const CACHE_NAME = 'kayit-ayirici-v6';

const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'
];

// Kurulum: temel dosyaları önbelleğe al
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

// Etkinleşme: eski sürüm önbelleklerini sil
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Instagram (embed önizlemesi) hiç önbelleğe alınmaz
  if (url.hostname.endsWith('instagram.com') || url.hostname.endsWith('cdninstagram.com')) return;

  // Sayfa açılışı (Paylaş menüsünden ?url=... ile gelenler dahil): önce ağ, yoksa önbellek
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, {cache: 'no-cache'})   // her açılışta sunucuyu kontrol et: yeni sürüm hemen görünür
        .then(res => { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put('./index.html', copy)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Diğer her şey (kütüphaneler, ikonlar, fontlar): önce önbellek, yoksa ağdan alıp sakla
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
