// Minimal service worker: always use the network (financial data must be live); show a short message if offline.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => e.request.mode === 'navigate'
    ? new Response('<meta name="viewport" content="width=device-width"><body style="font-family:sans-serif;padding:32px"><h2>You are offline</h2><p>Monthwise needs an internet connection. Reconnect and reopen the app.</p>', { headers: { 'Content-Type': 'text/html' } })
    : Response.error()));
});
