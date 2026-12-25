// Keeps Matt's World working without the internet, and always fetches the newest version when there is one.
const CACHE = 'mattsworld-v4';
const FILES = ['/', '/index.html', '/manifest.json', '/css/style.css', '/css/places.css', '/js/art.js', '/js/lines.js', '/js/core.js', '/js/island.js', '/js/room.js', '/js/paint.js', '/js/comic.js', '/js/detective.js', '/js/arcade.js', '/js/blocks.js', '/js/tv.js', '/js/grownups.js', '/js/start.js', '/js/myart.js', '/js/mygames.js', '/js/mattbook.js', '/js/then.js', '/2025/index.html', '/2025/old.css', '/images/hero-face.png', '/img/matt.webp', '/img/marcus.webp', '/images/my-family.jpg', '/images/matt-cake.jpg', '/images/icons/android-chrome-192x192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mattsworld-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !font) || u.pathname === '/matt-tv.xml') return;
  const still = font || /\.(webp|jpg|png)$/.test(u.pathname);   // pictures and letters never change: use the saved copy first
  if (u.pathname.endsWith('.mp3')) return e.respondWith(sound(e.request));
  const net = () => fetch(e.request).then(r => { if (r.status === 200 || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; });
  e.respondWith(still ? caches.match(e.request).then(r => r || net()) : net().catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('/index.html') : Response.error()))));
});
// iPads and iPhones ask for a sound in slices (Range) and refuse a whole file: fetch and save the whole thing, hand back the slice
async function sound(req) {
  const box = await caches.open(CACHE); let r = await box.match(req.url);
  if (!r) { r = await fetch(req.url); if (r.status !== 200) return r; await box.put(req.url, r.clone()); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || ''); if (!m) return r;
  const all = await r.arrayBuffer(), a = +m[1], b = Math.min(m[2] ? +m[2] : Infinity, all.byteLength - 1);
  if (a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${all.byteLength}` } });
  return new Response(all.slice(a, b + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${b}/${all.byteLength}`, 'Content-Length': String(b - a + 1) } });
}
