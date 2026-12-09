/* 바른말 톡톡 서비스 워커
   - 인터넷이 되면 항상 서버의 새 파일을 쓰고(네트워크 우선), 받은 파일을 저장해 둠
   - 인터넷이 안 되면 저장해 둔 파일로 앱을 엶
   - 이 파일을 고치면 CACHE 이름의 숫자를 올릴 것 */
const CACHE = 'toktok-v1';
const CORE = [
  './', './index.html', './questions.js', './passages.js', './manifest.webmanifest',
  './icons/favicon-32.png', './icons/apple-touch-icon.png', './icons/icon-192.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(CORE.map(u => c.add(new Request(u, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('pretendard');
  if (!sameOrigin && !isFont) return;

  if (isFont) {
    // 글꼴은 바뀌지 않으니 저장본 우선
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') caches.open(CACHE).then(c => c.put(req, res.clone()));
        return res;
      }))
    );
    return;
  }

  // 앱 파일은 네트워크 우선 → 실패하면 저장본
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined))
      .then(hit => hit || new Response('오프라인입니다.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })))
  );
});
