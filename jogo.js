// =====================================================
//  LÓGICA DO JOGO - Quiz Bíblico em Família
// =====================================================

const PONTOS_POR_ACERTO = 10;
const MAX_JOGADORES = 6;
const AVATARES = ["🦁", "🐑", "🕊️", "🐟", "🌟", "🍇"];
const CORES = ["#ffe0b2", "#d7f0d0", "#d6e8ff", "#ffd6e7", "#fff1b8", "#e6d8ff"];
const NIVEIS = {
  facil: { nome: "Fácil", emoji: "🌱", descricao: "Para os pequenos" },
  medio: { nome: "Médio", emoji: "🌳", descricao: "Para os maiores" },
  misto: { nome: "Misturado", emoji: "🌈", descricao: "Toda a família" },
};
const QUANTIDADES = [10, 15, 20];

// Estado do jogo
let nomes = ["", ""];
let categoria = "todas";
let nivel = "misto";
let quantidade = 10;

let jogadores = [];
let fila = [];
let indice = 0;
let respondeu = false;

// ---------- Utilidades ----------
const $ = (id) => document.getElementById(id);

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa"));
  $(id).classList.add("ativa");
  window.scrollTo(0, 0);
}

function perguntasDisponiveis() {
  return PERGUNTAS.filter(
    (p) =>
      (categoria === "todas" || p.categoria === categoria) &&
      (nivel === "misto" || p.nivel === nivel)
  );
}

// ---------- Tela de configuração ----------
function desenharJogadores() {
  const box = $("lista-jogadores");
  box.innerHTML = "";
  nomes.forEach((nome, i) => {
    const linha = document.createElement("div");
    linha.className = "linha-jogador";
    linha.innerHTML = `<div class="avatar" style="background:${CORES[i]}">${AVATARES[i]}</div>`;

    const campo = document.createElement("input");
    campo.type = "text";
    campo.maxLength = 15;
    campo.placeholder = `Nome do jogador ${i + 1}`;
    campo.value = nome;
    campo.addEventListener("input", () => { nomes[i] = campo.value; });
    linha.appendChild(campo);

    if (nomes.length > 1) {
      const remover = document.createElement("button");
      remover.className = "btn-remover";
      remover.type = "button";
      remover.title = "Remover";
      remover.textContent = "✖";
      remover.addEventListener("click", () => {
        nomes.splice(i, 1);
        desenharJogadores();
      });
      linha.appendChild(remover);
    }
    box.appendChild(linha);
  });
  $("btn-add-jogador").style.display = nomes.length >= MAX_JOGADORES ? "none" : "block";
}

function criarOpcoes(containerId, itens, selecionado, aoEscolher) {
  const box = $(containerId);
  box.innerHTML = "";
  itens.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "opcao" + (item.chave === selecionado ? " selecionada" : "");
    b.innerHTML =
      (item.emoji ? `<span class="emoji">${item.emoji}</span>` : "") +
      item.nome +
      (item.extra ? `<small>${item.extra}</small>` : "");
    b.addEventListener("click", () => aoEscolher(item.chave));
    box.appendChild(b);
  });
}

function desenharOpcoes() {
  criarOpcoes(
    "opcoes-categoria",
    Object.entries(CATEGORIAS).map(([chave, c]) => ({ chave, nome: c.nome, emoji: c.emoji })),
    categoria,
    (c) => { categoria = c; desenharOpcoes(); }
  );
  criarOpcoes(
    "opcoes-nivel",
    Object.entries(NIVEIS).map(([chave, n]) => ({ chave, nome: n.nome, emoji: n.emoji, extra: n.descricao })),
    nivel,
    (n) => { nivel = n; desenharOpcoes(); }
  );
  criarOpcoes(
    "opcoes-quantidade",
    QUANTIDADES.map((q) => ({ chave: q, nome: `${q} perguntas` })),
    quantidade,
    (q) => { quantidade = q; desenharOpcoes(); }
  );
  const disp = perguntasDisponiveis().length;
  $("aviso-inicio").textContent =
    disp === 0
      ? "Não há perguntas com essa combinação. Mude o assunto ou o nível."
      : disp < quantidade
      ? `Essa escolha tem ${disp} perguntas disponíveis (o jogo terá ${disp}).`
      : "";
}

// ---------- Início do jogo ----------
function comecarJogo() {
  const disponiveis = perguntasDisponiveis();
  if (disponiveis.length === 0) return;

  jogadores = nomes.map((nome, i) => ({
    nome: nome.trim() || `Jogador ${i + 1}`,
    pontos: 0,
    acertos: 0,
    avatar: AVATARES[i],
    cor: CORES[i],
  }));
  fila = embaralhar(disponiveis).slice(0, quantidade);
  indice = 0;
  mostrarTela("tela-jogo");
  mostrarPergunta();
}

function desenharPlacar() {
  const vez = indice % jogadores.length;
  $("placar").innerHTML = jogadores
    .map(
      (j, i) =>
        `<div class="ficha ${i === vez ? "ativa" : ""}">${j.avatar} ${escapar(j.nome)} <span class="pontos">${j.pontos}</span></div>`
    )
    .join("");
}

function escapar(texto) {
  const d = document.createElement("div");
  d.textContent = texto;
  return d.innerHTML;
}

function mostrarPergunta() {
  respondeu = false;
  const p = fila[indice];
  const jogador = jogadores[indice % jogadores.length];

  $("progresso-texto").textContent = `Pergunta ${indice + 1} de ${fila.length}`;
  $("barra-progresso").style.width = `${(indice / fila.length) * 100}%`;
  desenharPlacar();
  $("vez").innerHTML = `${jogador.avatar} Vez de <b>${escapar(jogador.nome)}</b>!`;

  const cat = CATEGORIAS[p.categoria];
  $("categoria-pergunta").textContent = `${cat.emoji} ${cat.nome}`;
  $("texto-pergunta").textContent = p.pergunta;

  const opcoes = embaralhar([p.certa, ...p.erradas]);
  const box = $("respostas");
  box.innerHTML = "";
  opcoes.forEach((texto, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "resposta";
    b.innerHTML = `<span class="letra">${"ABCD"[i]}</span><span></span>`;
    b.lastChild.textContent = texto;
    b.addEventListener("click", () => responder(b, texto));
    box.appendChild(b);
  });

  $("feedback").classList.add("escondido");
  $("btn-proxima").classList.add("escondido");
}

function responder(botao, texto) {
  if (respondeu) return;
  respondeu = true;
  const p = fila[indice];
  const jogador = jogadores[indice % jogadores.length];
  const acertou = texto === p.certa;

  document.querySelectorAll(".resposta").forEach((b) => {
    b.disabled = true;
    const t = b.lastChild.textContent;
    if (t === p.certa) b.classList.add("certa");
    else if (b === botao) b.classList.add("errada");
    else b.classList.add("apagada");
  });

  if (acertou) {
    jogador.pontos += PONTOS_POR_ACERTO;
    jogador.acertos++;
  }
  desenharPlacar();

  const fb = $("feedback");
  fb.className = "feedback " + (acertou ? "acertou" : "errou");
  $("feedback-titulo").textContent = acertou
    ? `🎉 Muito bem, ${jogador.nome}! +${PONTOS_POR_ACERTO} pontos`
    : `😊 Quase! A resposta certa é: ${p.certa}`;
  $("feedback-explicacao").textContent = p.explicacao;

  const ultima = indice === fila.length - 1;
  $("btn-proxima").textContent = ultima ? "Ver resultado 🏆" : "Próxima ➜";
  $("btn-proxima").classList.remove("escondido");
  $("btn-proxima").focus();
}

function proxima() {
  if (indice >= fila.length - 1) {
    mostrarFinal();
  } else {
    indice++;
    mostrarPergunta();
  }
}

// ---------- Fim de jogo ----------
function mostrarFinal() {
  const ordenados = [...jogadores].sort((a, b) => b.pontos - a.pontos);
  const melhor = ordenados[0].pontos;
  const vencedores = ordenados.filter((j) => j.pontos === melhor);

  if (jogadores.length === 1) {
    $("final-titulo").textContent = "Parabéns!";
    $("final-subtitulo").textContent = `Você acertou ${jogadores[0].acertos} de ${fila.length} perguntas.`;
  } else if (vencedores.length > 1) {
    $("final-titulo").textContent = "Empate! 🤝";
    $("final-subtitulo").textContent = "Toda a família aprendeu junto!";
  } else {
    $("final-titulo").textContent = `${vencedores[0].nome} venceu! 🎉`;
    $("final-subtitulo").textContent = "Parabéns! Todos aprenderam mais sobre a Bíblia.";
  }

  const medalhas = ["🥇", "🥈", "🥉"];
  $("ranking").innerHTML =
    "<h2>Resultado</h2>" +
    ordenados
      .map((j, i) => {
        const posicao = ordenados.findIndex((x) => x.pontos === j.pontos);
        return `<div class="ranking-linha ${j.pontos === melhor ? "primeiro" : ""}">
          <div class="medalha">${medalhas[posicao] || "🎈"}</div>
          <div class="nome">${j.avatar} ${escapar(j.nome)}</div>
          <div class="pts">${j.acertos} acertos · ${j.pontos} pts</div>
        </div>`;
      })
      .join("");

  $("barra-progresso").style.width = "100%";
  mostrarTela("tela-final");
}

// ---------- Eventos ----------
$("btn-add-jogador").addEventListener("click", () => {
  if (nomes.length < MAX_JOGADORES) {
    nomes.push("");
    desenharJogadores();
  }
});
$("btn-comecar").addEventListener("click", comecarJogo);
$("btn-proxima").addEventListener("click", proxima);
$("btn-jogar-de-novo").addEventListener("click", comecarJogo);
$("btn-voltar-inicio").addEventListener("click", () => {
  mostrarTela("tela-inicio");
});

// Menu principal
$("menu-quiz").addEventListener("click", () => mostrarTela("tela-inicio"));
document.querySelectorAll("[data-menu]").forEach((b) =>
  b.addEventListener("click", () => mostrarTela("tela-menu"))
);

// Atalhos do teclado: A, B, C, D escolhem a resposta; Enter avança
document.addEventListener("keydown", (e) => {
  if (!$("tela-jogo").classList.contains("ativa")) return;
  if (e.target.tagName === "INPUT") return;
  const tecla = e.key.toUpperCase();
  const pos = "ABCD".indexOf(tecla);
  if (!respondeu && pos >= 0) {
    const botoes = document.querySelectorAll(".resposta");
    if (botoes[pos]) botoes[pos].click();
  }
});

// Início
desenharJogadores();
desenharOpcoes();
