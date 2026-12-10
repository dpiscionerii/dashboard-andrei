const CACHE_NAME = 'gerot-shell-v147';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest?v=3',
  './icons/gerot3-192.png?v=3',
  './icons/gerot3-512.png?v=3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

function isPage(req, url) {
  return req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
}

// Página do Gerot: abre NA HORA com a cópia salva no aparelho (sem tela preta esperando a internet)
// e busca a versão nova em segundo plano. Se mudou, avisa a página para recarregar.
async function pageResponse(event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = (await cache.match(event.request, { ignoreSearch: true })) || (await cache.match('./'));
  const update = fetch(event.request.url, { cache: 'no-store', credentials: 'same-origin' }).then(async response => {
    if (response && response.ok) {
      const fresh = await response.clone().text();
      const prev = await cache.match('./');
      const old = prev ? await prev.text() : null;
      await cache.put('./', response.clone());
      await cache.put('./index.html', response.clone());
      if (old !== null && old !== fresh) {
        const list = await self.clients.matchAll({ type: 'window' });
        list.forEach(c => c.postMessage({ type: 'gerot-updated' }));
      }
    }
    return response;
  });
  if (cached) {
    event.waitUntil(update.catch(() => {}));
    return cached;
  }
  return update.catch(() => Response.error());
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response && (response.ok || response.type === 'opaque')) cache.put(request, response.clone());
  return response;
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  // Biblioteca do Supabase no CDN tem a versão no endereço (nunca muda): abre direto do aparelho.
  if (url.hostname === 'cdn.jsdelivr.net' && /@\d/.test(url.pathname)) { event.respondWith(cacheFirst(event.request)); return; }
  // Não intercepta Supabase: autenticação e dados precisam ficar online.
  if (url.origin !== self.location.origin) return;
  // Arquivos com versão no endereço (tutorial.js?v=5, documentos.js?v=4): também abrem direto do aparelho.
  if (/[?&]v=/.test(url.search) && /\.js$/.test(url.pathname)) { event.respondWith(cacheFirst(event.request)); return; }
  if (isPage(event.request, url)) { event.respondWith(pageResponse(event)); return; }

  // Demais arquivos: rede primeiro, com a cópia salva se a internet demorar.
  const network = fetch(event.request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  });
  event.respondWith(new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const timer = setTimeout(() => {
      caches.match(event.request).then(cached => finish(cached));
    }, 1200);
    network.then(r => { clearTimeout(timer); finish(r); })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./')).then(r => { clearTimeout(timer); finish(r || Response.error()); }));
  }));
  event.waitUntil(network.catch(() => {}));
});
