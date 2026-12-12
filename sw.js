// ChessTrainer service worker: makes the app installable and fully usable offline.
//
// On install it saves every file the app needs, including the Stockfish engine,
// so lessons, puzzles, practice games, live evaluation and game review all work
// without internet after one online visit.
//
// When online, files come from the network (so updates arrive) and refresh the
// saved copy. If the network fails or takes longer than NETWORK_TIMEOUT_MS, the
// saved copy is used instead, so a weak signal does not freeze the app.
//
// Bump VERSION when the APP_FILES list changes.
const VERSION = '2026-12-12';
const CACHE = `chesstrainer-${VERSION}`;
const NETWORK_TIMEOUT_MS = 3000;
// After a slow or failed request, use saved copies straight away for a while
// (still refreshing them in the background) instead of waiting again per file.
const SLOW_MODE_MS = 30000;
let slowUntil = 0;
const APP_FILES = [
  'index.html',
  'app.js',
  'style.css',
  'engine-client.js',
  'vendor/chess.js',
  'vendor/stockfish/stockfish-19-lite-single.js',
  'vendor/stockfish/stockfish-19-lite-single.wasm',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(APP_FILES.map(file => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('chesstrainer-') && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// Saved copies are stored without the ?v= cache-busting query, and every page
// navigation maps to index.html, so a saved copy is always found.
function cacheKey(request) {
  if (request.mode === 'navigate') return new URL('index.html', self.registration.scope).href;
  const url = new URL(request.url);
  return url.origin + url.pathname;
}

function fromNetwork(request, key) {
  return fetch(request).then(response => {
    if (response.ok && response.type === 'basic') {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(key, copy));
    }
    return response;
  });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const key = cacheKey(request);
    const network = fromNetwork(request, key);
    network.catch(() => {});
    const saved = await caches.match(key);
    if (!saved) return network.catch(() => Response.error());
    if (Date.now() < slowUntil) return saved;
    const timeout = new Promise(resolve => setTimeout(() => resolve(null), NETWORK_TIMEOUT_MS));
    try {
      const response = await Promise.race([network, timeout]);
      if (response && response.ok) { slowUntil = 0; return response; }
    } catch {}
    slowUntil = Date.now() + SLOW_MODE_MS;
    return saved;
  })());
});
