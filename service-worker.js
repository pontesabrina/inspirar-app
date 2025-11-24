const CACHE_NAME = "app-cache-v1";

const FILES_TO_CACHE = [
  "./",              // raiz
  "./index.html",
  "./style.css",
  "./conteudo.html",
  "./metas.html",
  "./desabafo.html",
  "./contato.html",
  "./autoavaliacao.html",
  "./respostas.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Instala e adiciona arquivos ao cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
});

// Ativa e limpa caches antigos
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Busca no cache primeiro, depois na rede
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});