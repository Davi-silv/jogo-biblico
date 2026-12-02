// Guarda o pedido de instalação do navegador, que pode chegar antes do resto do jogo carregar.
window.__instalarJogo = null;
window.addEventListener("beforeinstallprompt", (evento) => {
  evento.preventDefault();
  window.__instalarJogo = evento;
});
