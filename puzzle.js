// =====================================================
//  QUEBRA-CABEÇA BÍBLICO
//  Como funciona: a imagem é cortada em peças e embaralhada.
//  O jogador troca duas peças de lugar (tocando ou arrastando)
//  até a imagem ficar completa.
// =====================================================

const NIVEIS_PUZZLE = [
  { chave: 2, nome: "Pequeno", emoji: "🐣", extra: "4 peças" },
  { chave: 3, nome: "Médio", emoji: "🐥", extra: "9 peças" },
  { chave: 4, nome: "Grande", emoji: "🦅", extra: "16 peças" },
  { chave: 5, nome: "Desafio", emoji: "🦁", extra: "25 peças" },
];

let pzImagemId = IMAGENS_PUZZLE[0].id;
let pzN = 3;

// estado da partida
let pz = null; // { img, n, ordem, selecionada, jogadas, inicio, terminou, timer }

function imagemUri(img) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(img.svg);
}

function imagemAtual() {
  return IMAGENS_PUZZLE.find((i) => i.id === pzImagemId);
}

// ---------- Escolha da imagem e do tamanho ----------
function desenharConfigPuzzle() {
  const box = $("puzzle-imagens");
  box.innerHTML = "";
  IMAGENS_PUZZLE.forEach((img) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "miniatura" + (img.id === pzImagemId ? " selecionada" : "");
    b.innerHTML = `<img alt="" src="${imagemUri(img)}"><span>${img.emoji} ${img.titulo}</span>`;
    b.addEventListener("click", () => {
      pzImagemId = img.id;
      desenharConfigPuzzle();
    });
    box.appendChild(b);
  });

  criarOpcoes("puzzle-nivel", NIVEIS_PUZZLE.map((n) => ({ ...n })), pzN, (n) => {
    pzN = n;
    desenharConfigPuzzle();
  });
}

// ---------- Partida ----------
function embaralharPecas(total) {
  let ordem;
  do {
    ordem = embaralhar([...Array(total).keys()]);
  } while (ordem.every((peca, pos) => peca === pos)); // nunca começa pronto
  return ordem;
}

function comecarPuzzle() {
  const img = imagemAtual();
  if (pz && pz.timer) clearInterval(pz.timer);

  pz = {
    img,
    n: pzN,
    ordem: embaralharPecas(pzN * pzN),
    selecionada: null,
    jogadas: 0,
    inicio: Date.now(),
    terminou: false,
    timer: null,
  };

  $("puzzle-titulo").textContent = `${img.emoji} ${img.titulo}`;
  $("puzzle-modelo").src = imagemUri(img);
  $("puzzle-modelo").classList.add("escondido");
  $("btn-puzzle-modelo").textContent = "👁 Ver modelo";
  $("puzzle-vitoria").classList.add("escondido");
  $("puzzle-botoes").classList.remove("escondido");
  $("puzzle-dica").classList.remove("escondido");

  pz.timer = setInterval(atualizarTempo, 1000);
  mostrarTela("tela-puzzle");
  desenharTabuleiro();
  atualizarStatus();
}

function atualizarTempo() {
  if (!pz || pz.terminou || !$("tela-puzzle").classList.contains("ativa")) return;
  const s = Math.floor((Date.now() - pz.inicio) / 1000);
  $("puzzle-tempo").textContent = `⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function atualizarStatus() {
  const certas = pz.ordem.filter((peca, pos) => peca === pos).length;
  $("puzzle-jogadas").textContent = `Jogadas: ${pz.jogadas}`;
  $("puzzle-certas").textContent = `${certas} de ${pz.ordem.length} no lugar`;
  atualizarTempo();
}

function desenharTabuleiro() {
  const { n, ordem, img } = pz;
  const tab = $("puzzle-tabuleiro");
  const uri = imagemUri(img);
  tab.innerHTML = "";
  tab.style.gridTemplateColumns = `repeat(${n}, 1fr)`;
  tab.classList.toggle("completo", pz.terminou);
  tab.classList.toggle("denso", n >= 5);

  ordem.forEach((peca, pos) => {
    const linha = Math.floor(peca / n);
    const coluna = peca % n;
    const d = document.createElement("div");
    d.className = "peca";
    if (peca === pos) d.classList.add("no-lugar");
    if (pz.selecionada === pos) d.classList.add("selecionada");
    d.style.backgroundImage = `url("${uri}")`;
    d.style.backgroundSize = `${n * 100}% ${n * 100}%`;
    d.style.backgroundPosition = `${(coluna / (n - 1)) * 100}% ${(linha / (n - 1)) * 100}%`;

    if (!pz.terminou) {
      d.draggable = true;
      d.addEventListener("click", () => clicarPeca(pos));
      d.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", String(pos));
        e.dataTransfer.effectAllowed = "move";
        d.classList.add("arrastando");
      });
      d.addEventListener("dragend", () => d.classList.remove("arrastando"));
      d.addEventListener("dragover", (e) => e.preventDefault());
      d.addEventListener("drop", (e) => {
        e.preventDefault();
        const origem = Number(e.dataTransfer.getData("text/plain"));
        if (!Number.isNaN(origem) && origem !== pos) trocar(origem, pos);
      });
    }
    tab.appendChild(d);
  });
}

function clicarPeca(pos) {
  if (pz.terminou) return;
  if (pz.selecionada === null) {
    pz.selecionada = pos;
    desenharTabuleiro();
  } else if (pz.selecionada === pos) {
    pz.selecionada = null;
    desenharTabuleiro();
  } else {
    trocar(pz.selecionada, pos);
  }
}

function trocar(a, b) {
  [pz.ordem[a], pz.ordem[b]] = [pz.ordem[b], pz.ordem[a]];
  pz.selecionada = null;
  pz.jogadas++;
  if (pz.ordem.every((peca, pos) => peca === pos)) {
    terminarPuzzle();
  } else {
    desenharTabuleiro();
    atualizarStatus();
  }
}

function terminarPuzzle() {
  pz.terminou = true;
  clearInterval(pz.timer);
  const segundos = Math.floor((Date.now() - pz.inicio) / 1000);
  const tempo = `${Math.floor(segundos / 60)}min ${segundos % 60}s`;

  desenharTabuleiro();
  atualizarStatus();

  $("puzzle-modelo").classList.add("escondido");
  $("puzzle-botoes").classList.add("escondido");
  $("puzzle-dica").classList.add("escondido");
  $("puzzle-vitoria-titulo").textContent = "Parabéns! Você montou! 🎉";
  $("puzzle-vitoria-resumo").textContent = `${pz.jogadas} jogadas em ${tempo}.`;
  $("puzzle-historia").textContent = pz.img.historia;
  $("puzzle-versiculo").textContent = pz.img.versiculo;
  $("puzzle-vitoria").classList.remove("escondido");
  $("puzzle-vitoria").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function irParaConfigPuzzle() {
  if (pz && pz.timer) clearInterval(pz.timer);
  desenharConfigPuzzle();
  mostrarTela("tela-puzzle-config");
}

// ---------- Eventos ----------
$("menu-puzzle").addEventListener("click", irParaConfigPuzzle);
$("btn-puzzle-comecar").addEventListener("click", comecarPuzzle);
$("btn-puzzle-de-novo").addEventListener("click", comecarPuzzle);
$("btn-puzzle-embaralhar").addEventListener("click", comecarPuzzle);
$("btn-puzzle-trocar").addEventListener("click", irParaConfigPuzzle);
$("btn-puzzle-outra").addEventListener("click", irParaConfigPuzzle);
$("btn-puzzle-modelo").addEventListener("click", () => {
  const modelo = $("puzzle-modelo");
  const aparecendo = !modelo.classList.toggle("escondido");
  $("btn-puzzle-modelo").textContent = aparecendo ? "🙈 Esconder modelo" : "👁 Ver modelo";
});
