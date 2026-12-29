const CACHE = 'mba-prep-v10';
const FILES = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(FILES.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(n => n.startsWith('mba-prep-') && n !== CACHE).map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const url = new URL(e.request.url);
  const isImage = /\.(png|jpg|jpeg|svg|webp|ico)$/i.test(url.pathname);

  e.respondWith(
    caches.open(CACHE).then(async c => {
      if (isImage) {
        const hit = await c.match(e.request);
        const net = fetch(e.request).then(r => {
          if (r.ok) c.put(e.request, r.clone());
          return r;
        });
        if (hit) {
          e.waitUntil(net.catch(() => {}));
          return hit;
        }
        return net;
      }

      // Network-first for app shell (HTML/CSS/JS/manifest) so updates appear immediately
      const net = fetch(e.request).then(async r => {
        if (r.ok) await c.put(e.request, r.clone());
        return r;
      });
      e.waitUntil(net.catch(() => {}));
      try {
        // on a very slow network, fall back to the saved copy after 3 seconds
        const saved = await c.match(e.request);
        if (!saved) return await net;
        return await Promise.race([net, new Promise(done => setTimeout(() => done(saved), 3000))]);
      } catch (err) {
        const hit = await c.match(e.request);
        if (hit) return hit;
        if (e.request.mode === 'navigate') {
          const fallback = await c.match('index.html');
          if (fallback) return fallback;
        }
        throw err;
      }
    })
  );
});
