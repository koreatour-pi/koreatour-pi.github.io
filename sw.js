/* 코리아투어 · 서비스 워커
   ─ 홈 화면 앱 설치 요건만 채우고, 캐시는 전혀 잡지 않는다(항상 네트워크 우선).
   ─ 그래서 여행 정보를 새로 올리면 다음 실행에 곧바로 최신 내용이 보인다. */
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return new Response('', { status: 503, statusText: 'offline' });
    })
  );
});
