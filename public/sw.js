/**
 * Service Worker - THE ANIME PIONEER
 * Caché offline, estrategias de caché, push notifications, background sync
 */

const CACHE_NAME = 'anime-pioneer-v1';
const STATIC_CACHE = 'anime-pioneer-static-v1';
const DYNAMIC_CACHE = 'anime-pioneer-dynamic-v1';
const IMAGE_CACHE = 'anime-pioneer-images-v1';
const API_CACHE = 'anime-pioneer-api-v1';

// Archivos estáticos para caché inmediato
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/logo.svg',
  '/favicon.svg',
  '/offline.html',
];

// Estrategias de caché
const CACHE_STRATEGIES = {
  // Cache First - para assets estáticos
  cacheFirst: async (request, cacheName) => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    if (cached) return cached;
    
    try {
      const response = await fetch(request);
      if (response.ok) cache.put(request, response.clone());
      return response;
    } catch {
      return new Response('Offline', { status: 503 });
    }
  },
  
  // Network First - para APIs y contenido dinámico
  networkFirst: async (request, cacheName, timeout = 5000) => {
    const cache = await caches.open(cacheName);
    
    try {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeout);
      const response = await fetch(request, { signal: controller.signal });
      clearTimeout(id);
      
      if (response.ok) cache.put(request, response.clone());
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      return new Response(JSON.stringify({ error: 'Offline', cached: false }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  },
  
  // Stale While Revalidate - para imágenes
  staleWhileRevalidate: async (request, cacheName) => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(request);
    
    const fetchPromise = fetch(request).then(response => {
      if (response.ok) cache.put(request, response.clone());
      return response;
    }).catch(() => cached);
    
    return cached || fetchPromise;
  },
};

// Install - caché estático
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

// Activate - limpiar cachés antiguos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => 
      Promise.all(
        keys.filter(key => 
          key !== STATIC_CACHE && 
          key !== DYNAMIC_CACHE && 
          key !== IMAGE_CACHE && 
          key !== API_CACHE
        ).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch - interceptar peticiones
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Solo manejar same-origin y dominios permitidos
  const allowedDomains = [
    'cdn.myanimelist.net',
    'api.jikan.moe',
    'images.unsplash.com',
    'img.anili.st',
    'media.kitsu.io',
    'image.tmdb.org',
  ];
  
  const isAllowed = url.origin === location.origin || 
    allowedDomains.some(d => url.hostname.includes(d));
  
  if (!isAllowed) return;
  
  // Estrategia por tipo de recurso
  if (request.method !== 'GET') return;
  
  // APIs - Network First
  if (url.pathname.startsWith('/api/') || url.hostname === 'api.jikan.moe') {
    event.respondWith(CACHE_STRATEGIES.networkFirst(request, API_CACHE));
    return;
  }
  
  // Imágenes - Stale While Revalidate
  if (request.destination === 'image' || 
      url.pathname.match(/\.(jpg|jpeg|png|webp|avif|svg|gif)$/i)) {
    event.respondWith(CACHE_STRATEGIES.staleWhileRevalidate(request, IMAGE_CACHE));
    return;
  }
  
  // Assets estáticos - Cache First
  if (request.destination === 'script' || 
      request.destination === 'style' || 
      request.destination === 'font' ||
      url.pathname.match(/\.(js|css|woff2?|ttf|eot)$/i)) {
    event.respondWith(CACHE_STRATEGIES.cacheFirst(request, STATIC_CACHE));
    return;
  }
  
  // Navegación - Network First con fallback a offline.html
  if (request.mode === 'navigate') {
    event.respondWith(
      CACHE_STRATEGIES.networkFirst(request, DYNAMIC_CACHE).catch(async () => {
        const cache = await caches.open(STATIC_CACHE);
        return cache.match('/offline.html');
      })
    );
    return;
  }
  
  // Por defecto - Network First
  event.respondWith(CACHE_STRATEGIES.networkFirst(request, DYNAMIC_CACHE));
});

// Background Sync - para acciones offline
self.addEventListener('sync', event => {
  if (event.tag === 'sync-favorites') {
    event.waitUntil(syncFavorites());
  }
  if (event.tag === 'sync-history') {
    event.waitUntil(syncHistory());
  }
});

async function syncFavorites() {
  // Sincronizar favoritos cuando vuelva la conexión
  console.log('[SW] Sincronizando favoritos...');
}

async function syncHistory() {
  // Sincronizar historial de visualización
  console.log('[SW] Sincronizando historial...');
}

// Push Notifications
self.addEventListener('push', event => {
  if (!event.data) return;
  
  const data = event.data.json();
  const options = {
    body: data.body,
    icon: '/icons/icon-192.png',
    badge: '/icons/badge-72.png',
    vibrate: [200, 100, 200],
    data: data.url ? { url: data.url } : {},
    actions: data.actions || [
      { action: 'open', title: 'Ver ahora' },
      { action: 'dismiss', title: 'Después' }
    ],
    requireInteraction: true,
    tag: data.tag || 'anime-notification',
    renotify: true,
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title || 'THE ANIME PIONEER', options)
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  if (event.action === 'open' || !event.action) {
    const url = event.notification.data?.url || '/';
    event.waitUntil(
      clients.matchAll({ type: 'window' }).then(windowClients => {
        for (const client of windowClients) {
          if (client.url === url && 'focus' in client) return client.focus();
        }
        return clients.openWindow(url);
      })
    );
  }
});

// Message handling - comunicación con la app
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data?.type === 'CACHE_ANIME') {
    cacheAnimeData(event.data.animeId, event.data.data);
  }
  
  if (event.data?.type === 'GET_CACHED_ANIME') {
    getCachedAnime(event.data.animeId).then(data => {
      event.ports[0].postMessage({ type: 'CACHED_ANIME_DATA', data });
    });
  }
});

async function cacheAnimeData(animeId, data) {
  const cache = await caches.open(API_CACHE);
  await cache.put(`/api/anime/${animeId}`, new Response(JSON.stringify(data)));
}

async function getCachedAnime(animeId) {
  const cache = await caches.open(API_CACHE);
  const response = await cache.match(`/api/anime/${animeId}`);
  return response ? response.json() : null;
}

// Periodic Background Sync (si está disponible)
self.addEventListener('periodicsync', event => {
  if (event.tag === 'update-catalog') {
    event.waitUntil(updateCatalog());
  }
});

async function updateCatalog() {
  console.log('[SW] Actualizando catálogo en background...');
  try {
    const response = await fetch('https://api.jikan.moe/v4/seasons/now?limit=20');
    if (response.ok) {
      const cache = await caches.open(API_CACHE);
      await cache.put('/api/seasons/now', response.clone());
    }
  } catch (e) {
    console.log('[SW] Error actualizando catálogo:', e);
  }
}

// Limpieza periódica de caché
setInterval(async () => {
  const cache = await caches.open(IMAGE_CACHE);
  const keys = await cache.keys();
  if (keys.length > 500) {
    // Eliminar las más antiguas (LRU simple)
    const toDelete = keys.slice(0, keys.length - 400);
    await Promise.all(toDelete.map(k => cache.delete(k)));
  }
}, 1000 * 60 * 60); // Cada hora

console.log('[SW] Service Worker cargado - THE ANIME PIONEER');