// Remeberland v0.32 - service worker without cache. Game files go through the normal browser cache.
// On install it takes over at once and deletes the old Godot cache (it kept index.wasm ~40 MB).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
	event.waitUntil(caches.keys().then(function (keys) {
		return Promise.all(keys.map(function (k) { return caches.delete(k); }));
	}).then(function () { return self.clients.claim(); }));
});