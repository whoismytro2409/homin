/* Homin browser demo: offline app shell only. User content stays in local storage. */
'use strict';
const CACHE_PREFIX = 'homin-demo-' + new URL(self.registration.scope).pathname.replace(/[^a-zA-Z0-9]/g, '_') + '-';
const CACHE_NAME = CACHE_PREFIX + '3.0.0';
const SHELL = [
  './index.html', './style.css', './core.js', './dialogue.js', './chats.js', './spaces.js',
  './profile.js', './intel.js', './intel.css', './icon.svg', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './chats.css', './spaces.css', './profile.css', './portraits.webp', './scene-cafe.webp',
  './scene-lviv.webp', './scene-mountains.webp', './scene-tram.webp'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL.map(path => new Request(path, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const scope = new URL(self.registration.scope);
  const url = new URL(req.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  // Do not cache credentials, arbitrary files or APIs.
  const relativePath = './' + url.pathname.slice(scope.pathname.length);
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(req);
        if (response.ok) return response;
        if (relativePath !== './' && relativePath !== './index.html') return response;
      } catch (_) {}
      if (relativePath === './' || relativePath === './index.html') {
        return await cache.match('./index.html') || Response.error();
      }
      return Response.error();
    })());
  } else if (SHELL.includes(relativePath)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(req);
        if (response.ok) {
          await cache.put(relativePath, response.clone());
          return response;
        }
      } catch (_) {}
      return await cache.match(relativePath) || Response.error();
    })());
  }
});
