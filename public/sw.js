// Service worker: cho phép mở app khi mất mạng. Đổi VERSION mỗi lần phát hành để người dùng nhận bản mới.
// Đường dẫn tương đối theo vị trí của sw.js, nên chạy được cả ở tên miền gốc lẫn https://ten.github.io/ten-repo/
const VERSION = 'moingay-2026-12-15c';
const BASE = new URL('./', self.location).href;
const SHELL = ['', 'styles.css', 'app.js', 'words.js', 'season.js', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon.svg'].map(p => BASE + p);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(BASE) || url.pathname.includes('/api/')) return;
  if (req.mode === 'navigate') {
    // trang HTML: ưu tiên mạng (link đăng nhập có ?code=...), mất mạng thì dùng bản đã lưu
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(BASE, c)); return r; }).catch(() => caches.match(BASE)));
    return;
  }
  // file tĩnh: trả bản đã lưu ngay, đồng thời cập nhật ngầm
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
