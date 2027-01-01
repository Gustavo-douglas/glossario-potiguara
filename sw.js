const VERSAO = "glossario-v2";

const ARQUIVOS = [
  ".",
  "index.html",
  "style.css",
  "script.js",
  "palavras.csv",
  "manifest.json",
  "imagens/icone-192.png",
  "imagens/icone-512.png",
  "imagens/cocar.png",
  "imagens/faixa-grafismos.webp",
  "imagens/fundo-colmeia.webp",
  "imagens/fundo-colmeia-v2.webp",
  "imagens/categorias/natureza.webp",
  "imagens/categorias/numeros.webp",
  "imagens/categorias/expressoes.webp",
  "imagens/categorias/pessoas.webp",
  "imagens/categorias/corpo.webp",
  "imagens/categorias/objetos.webp",
  "imagens/categorias/comida.webp",
];

self.addEventListener("install", function (evento) {
  evento.waitUntil(
    caches.open(VERSAO).then(function (cache) {
      return cache.addAll(ARQUIVOS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (evento) {
  evento.waitUntil(
    caches.keys().then(function (nomes) {
      return Promise.all(
        nomes
          .filter(function (nome) { return nome !== VERSAO; })
          .map(function (nome) { return caches.delete(nome); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (evento) {
  const url = new URL(evento.request.url);

  if (url.pathname.endsWith("palavras.csv")) {
    evento.respondWith(
      fetch(evento.request)
        .then(function (resposta) {
          const copia = resposta.clone();
          caches.open(VERSAO).then(function (cache) {
            cache.put(evento.request, copia);
          });
          return resposta;
        })
        .catch(function () {
          return caches.match(evento.request);
        })
    );
    return;
  }

  evento.respondWith(
    caches.match(evento.request).then(function (guardado) {
      return guardado || fetch(evento.request);
    })
  );
});
