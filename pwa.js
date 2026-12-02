// Instalação do jogo no computador e no celular.
const botaoInstalar = document.getElementById("btn-instalar");
const dicaInstalar = document.getElementById("dica-instalar");

const jaInstalado =
  window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

function mostrarBotaoInstalar() {
  if (jaInstalado || !window.__instalarJogo) return;
  botaoInstalar.classList.remove("escondido");
}

if (!jaInstalado && /iphone|ipad|ipod/i.test(navigator.userAgent)) {
  dicaInstalar.textContent =
    "No iPhone ou iPad, toque em Compartilhar e depois em “Adicionar à Tela de Início”.";
  dicaInstalar.classList.remove("escondido");
}

mostrarBotaoInstalar();
window.addEventListener("beforeinstallprompt", mostrarBotaoInstalar);

botaoInstalar.addEventListener("click", async () => {
  const pedido = window.__instalarJogo;
  if (!pedido) return;
  window.__instalarJogo = null;
  botaoInstalar.classList.add("escondido");
  pedido.prompt();
  await pedido.userChoice;
});

window.addEventListener("appinstalled", () => {
  window.__instalarJogo = null;
  botaoInstalar.classList.add("escondido");
  dicaInstalar.classList.add("escondido");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
