// Quando mudar o jogo, troque v1 por v2, v3... para o aparelho guardar a versão nova.
const CACHE = "jogos-biblicos-v2";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./estilo.css",
  "./manifest.webmanifest",
  "./perguntas.js",
  "./jogo.js",
  "./imagens-puzzle.js",
  "./puzzle.js",
  "./pwa-cedo.js",
  "./pwa.js",
  "./sw.js",
  "./icones/icone-180.png",
  "./icones/icone-192.png",
  "./icones/icone-512.png",
  "./icones/icone-maskable-512.png",
];

const PERMITIDOS = new Set(ARQUIVOS.map((arquivo) => new URL(arquivo, self.location).pathname));

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((chaves) => Promise.all(chaves.filter((chave) => chave !== CACHE).map((chave) => caches.delete(chave))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evento) => {
  const pedido = evento.request;
  if (pedido.method !== "GET") return;

  const url = new URL(pedido.url);
  if (url.origin !== self.location.origin) return;
  // Só mexe nos arquivos do próprio jogo; qualquer outro endereço passa direto, sem cache.
  if (!PERMITIDOS.has(url.pathname)) return;

  evento.respondWith((async () => {
    try {
      const resposta = await fetch(pedido);
      if (resposta.ok && resposta.type === "basic" && resposta.status === 200) {
        const copia = resposta.clone();
        // A chave não leva parâmetros (?x=1), para o cache não crescer sem limite.
        // Se gravar falhar, a resposta que veio da rede continua valendo.
        caches.open(CACHE)
          .then((cache) => cache.put(url.origin + url.pathname, copia))
          .catch(() => {});
      }
      return resposta;
    } catch {
      const salvo = await caches.match(pedido, { ignoreSearch: true });
      if (salvo) return salvo;
      if (pedido.mode === "navigate") {
        return (await caches.match("./index.html")) || (await caches.match("./"));
      }
      return new Response("Sem conexão.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  })());
});
