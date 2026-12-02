/* The app moved to /chinese-unlocked/. This replaces the old offline helper: it removes itself
   and sends any open old page to the new address. Progress is kept (same site, same storage). */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(self.registration.unregister().then(function () { return self.clients.matchAll({ type: 'window' }); }).then(function (cs) {
    cs.forEach(function (c) { try { c.navigate(c.url.replace('/learn-chinese', '/chinese-unlocked')); } catch (x) {} });
  }));
});
