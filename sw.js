const CACHE_NAME = 'marginalia-v15';
const IMMUTABLE_ASSET_RE = /\.(?:webp|svg|png|jpe?g|ico|woff2)$/i;
const PREFETCH_TTL_MS = 15000;
const recentPrefetches = new Map();

self.addEventListener('install', function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) {
            return key !== CACHE_NAME;
          })
          .map(function (key) {
            return caches.delete(key);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isApiRequest(url) {
  return url.pathname.indexOf('/api/') !== -1 || url.pathname === '/api';
}

function isStaticAsset(url) {
  return url.pathname.indexOf('/assets/') !== -1;
}

function isImmutableAsset(url) {
  if (!isStaticAsset(url)) return false;
  if (url.searchParams.has('v')) return true;
  return IMMUTABLE_ASSET_RE.test(url.pathname);
}

function isPrefetchRequest(request) {
  const purpose = (
    request.headers.get('sec-purpose') ||
    request.headers.get('purpose') ||
    ''
  ).toLowerCase();
  return purpose.indexOf('prefetch') !== -1;
}

function isNavigationOrHtml(request, url) {
  if (request.mode === 'navigate') return true;
  if (url.pathname.endsWith('.html') || url.pathname.endsWith('/')) return true;
  const accept = request.headers.get('accept') || '';
  return accept.indexOf('text/html') !== -1;
}

function cacheFirst(request) {
  return caches.match(request).then(function (cached) {
    if (cached) return cached;
    return fetch(request).then(function (response) {
      if (response && response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    });
  });
}

function networkFirst(request, cacheKeyUrl, recordPrefetch) {
  return fetch(request)
    .then(function (response) {
      if (response && response.ok && response.type === 'basic') {
        const copy = response.clone();
        const key = cacheKeyUrl || request;
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(key, copy);
        });
        if (recordPrefetch && cacheKeyUrl) {
          recentPrefetches.set(cacheKeyUrl, Date.now());
        }
      }
      return response;
    })
    .catch(function () {
      return caches.match(cacheKeyUrl || request);
    });
}

function navigationWithPrefetch(request, url) {
  const key = url.origin + url.pathname;
  const ts = recentPrefetches.get(key);
  if (ts && Date.now() - ts <= PREFETCH_TTL_MS) {
    recentPrefetches.delete(key);
    return caches.match(key).then(function (cached) {
      if (cached) return cached;
      return networkFirst(request, key, false);
    });
  }
  if (ts) recentPrefetches.delete(key);
  return networkFirst(request, key, false);
}

function staleWhileRevalidate(request) {
  return caches.match(request).then(function (cached) {
    const fetchPromise = fetch(request)
      .then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      })
      .catch(function () {
        return cached;
      });
    return cached || fetchPromise;
  });
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isApiRequest(url)) return;
  if (url.pathname.endsWith('/sw.js') || url.pathname.endsWith('/manifest.webmanifest')) return;

  if (isNavigationOrHtml(request, url)) {
    const key = url.origin + url.pathname;
    if (isPrefetchRequest(request)) {
      event.respondWith(networkFirst(request, key, true));
    } else if (request.mode === 'navigate') {
      event.respondWith(navigationWithPrefetch(request, url));
    } else {
      event.respondWith(networkFirst(request, key, false));
    }
    return;
  }

  if (isImmutableAsset(url)) {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (isStaticAsset(url)) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  event.respondWith(networkFirst(request));
});
