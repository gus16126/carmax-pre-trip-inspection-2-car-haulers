const CACHE_NAME = 'pre-trip-cache-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './CDL_Air_Dryer.jpg',
  './CDL_Alternator.jpg',
  './CDL_Coolant_Reservoir.jpg',
  './CDL_Intercooler_System.jpg',
  './CDL_Reservoir_Hoses.jpg',
  './CDL_Shocking_Wheels.jpg',
  './CDL_Step 2-Front_Cab2_Inspection.jpg',
  './CDL_Step 2-Front_Cab3_Inspection.jpg',
  './CDL_Step 2-Front_Cab_Hood-Grill_Inspection.jpg',
  './CDL_Step 2-Front_Cab_Hood_Hinges_Inspection.jpg',
  './CDL_Step 2-Front_Cab_Inspection.jpg',
  './CDL_Top_Radiator_Hose.jpg',
  './CDL_Water_Pump.jpg',
  './CDL_Wheel_Rim_Inside.jpg',
  './air-pressure-gauge.jpg',
  './tire-tread-depth.jpg',
  './hazard-lights-on.jpg',
  './truck-key-in-pocket.jpg',
  './samsara-1.jpg',
  './samsara-2.jpg',
  './samsara-3.jpg',
  './work-gloves.jpg',
  './windshield-wiper.jpg',
  './coolant-reservoir.jpg',
  './heater-hose.jpg',
  './upper-radiator-hose.jpg',
  './radiator-top-side-passenger.jpg',
  './radiator.jpg',
  './water-pump-belt.jpg',
  './ac-compressor.jpg',
  './ukg2.jpg',
  './ukg3.jpg',
  './suspension-leafspring-hanger.jpg',
  './frame-rail-inspection-guide.jpg',
  './shockabsorber-ubolts-leafsprings.jpg',
  './castle-nut-cotter-pin-inspection.jpg',
  './truck-brake-components-pre-trip-guide.jpg',
  './annotated-truck-brake-suspension-assembly.jpg',
  './pre-trip-outside-wheel-inspection.jpg',
  './no-oil-leaks-under-truck.jpg',
  './front-bumper-suspension-leaning.jpg',
  './front-axle-condition.jpg',
  './hood-latch-passenger-side.jpg',
  './truck-deck-underside-components.jpg',
  './wheel-inspection-oil-leak-warning.jpg'
];

// Install Event
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Caching files');
      return Promise.all(ASSETS.map((url) => cache.add(url).catch(() => null)));
    }).then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Removing old cache', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Network First with Cache Fallback (bypassing browser HTTP cache)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const isSameOrigin = e.request.url.startsWith(self.location.origin);
  const requestToFetch = isSameOrigin ? new Request(e.request, { cache: 'reload' }) : e.request;

  e.respondWith(
    fetch(requestToFetch).then((networkResponse) => {
      // If network returns a valid file, update the cache and serve it
      if (networkResponse.status === 200) {
        return caches.open(CACHE_NAME).then((cache) => {
          cache.put(e.request, networkResponse.clone());
          return networkResponse;
        });
      }
      // Non-200 (e.g. stale references to removed files): fall back to cache
      return caches.match(e.request).then((cached) => cached || networkResponse);
    }).catch(() => {
      // If offline/network fails, load from local cache
      return caches.match(e.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        if (e.request.headers.get('accept') && e.request.headers.get('accept').includes('text/html')) {
          return caches.match('./index.html');
        }
      });
    })
  );
});
