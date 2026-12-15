/**
 * LinguaVela — Lightweight Offline Service Worker (sw.js)
 * Pure vanilla PWA caching:
 *  - Network-first for HTML/CSS/JS so updates appear immediately when online
 *  - Graceful offline fallback to cached app shell
 */

const CACHE_NAME = "linguavela-shell-v7";
const CORE_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./logo.png",
  "./css/styles.css?v=7",
  "./js/main.js?v=7",
  "./pages/lessons.html",
  "./pages/practice.html",
  "./pages/roleplay.html",
  "./pages/books.html",
  "./pages/exams.html",
  "./pages/ship.html",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_SHELL)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Only handle same-origin requests; leave external APIs/fonts alone
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === "basic") {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => undefined);
        }
        return networkRes;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
