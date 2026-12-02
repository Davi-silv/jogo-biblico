# 📖 Jogos Bíblicos em Família

Dois jogos para aprender sobre a Bíblia brincando, no computador ou no celular:

- **❓ Quiz Bíblico**: perguntas e respostas para até 6 jogadores, com placar.
- **🧩 Quebra-cabeça Bíblico**: monte imagens das histórias da Bíblia e leia a história e o versículo no final.

É um **PWA** (aplicativo web instalável): pode ser instalado no aparelho e **funciona sem internet** depois da primeira abertura. Não usa bibliotecas externas, não tem servidor, não pede cadastro e não guarda nenhum dado pessoal.

**🔗 Jogar online:** https://jogo-biblico-beta.vercel.app

---

## Sumário

1. [Como jogar](#como-jogar)
2. [Instalar no computador e no celular](#instalar-no-computador-e-no-celular)
3. [Baixar e rodar no seu computador](#baixar-e-rodar-no-seu-computador)
4. [Estrutura do projeto](#estrutura-do-projeto)
5. [Como acrescentar perguntas](#como-acrescentar-perguntas)
6. [Como acrescentar imagens ao quebra-cabeça](#como-acrescentar-imagens-ao-quebra-cabeça)
7. [Como o modo offline funciona](#como-o-modo-offline-funciona)
8. [Publicação (GitHub e Vercel)](#publicação-github-e-vercel)
9. [Segurança](#segurança)

---

## Como jogar

### Quiz Bíblico

1. Escolha o **nome dos jogadores** (de 1 a 6). Cada um ganha um avatar.
2. Escolha o **assunto**: Antigo Testamento, Novo Testamento, Vida de Jesus, Sobre a Bíblia ou tudo misturado.
3. Escolha o **nível**: Fácil (para os pequenos), Médio (para os maiores) ou Misturado.
4. Escolha **quantas perguntas**: 10, 15 ou 20.
5. Os jogadores respondem em turnos. Cada acerto vale **10 pontos**. Depois de cada resposta aparece uma explicação com a referência bíblica.

No computador, as teclas **A, B, C e D** escolhem a resposta.

O banco tem **161 perguntas**.

### Quebra-cabeça Bíblico

1. Escolha uma das **11 imagens**.
2. Escolha o tamanho: **Pequeno** (4 peças), **Médio** (9), **Grande** (16) ou **Desafio** (25).
3. Toque numa peça e depois em outra para trocar de lugar, ou arraste. O botão **Ver modelo** mostra a imagem pronta.
4. Ao terminar, aparecem o número de jogadas, o tempo, a história e o versículo.

---

## Instalar no computador e no celular

Abra o endereço do jogo e instale:

| Aparelho | Como instalar |
| --- | --- |
| Computador (Chrome ou Edge) | Clique no botão **Instalar o jogo neste aparelho** na tela inicial, ou no ícone de instalação na barra de endereço. |
| Android (Chrome) | Toque em **Instalar o jogo neste aparelho** ou em menu ⋮ → **Instalar aplicativo**. |
| iPhone e iPad (Safari) | Toque em **Compartilhar** → **Adicionar à Tela de Início**. |

> A instalação só funciona em endereço seguro (`https`) ou em `localhost`. Abrir o `index.html` direto da pasta funciona para jogar, mas não instala.

---

## Baixar e rodar no seu computador

### Baixar

- No GitHub, clique em **Code → Download ZIP**, ou
- clone o repositório:

```bash
git clone https://github.com/Davi-silv/jogo-biblico.git
cd jogo-biblico
```

### Rodar

Não precisa instalar nada além de um navegador. A forma mais simples:

```bash
# com Python
python3 -m http.server 8000

# ou com Node.js
npx serve .
```

Depois abra http://localhost:8000.

Também dá para abrir o `index.html` com dois cliques, mas nesse modo o modo offline e a instalação não funcionam.

---

## Estrutura do projeto

```
jogo-biblico/
├── index.html              Todas as telas do jogo e a política de segurança (CSP)
├── estilo.css              Visual do jogo
├── perguntas.js            Banco de perguntas do quiz
├── jogo.js                 Lógica do quiz
├── imagens-puzzle.js       Imagens do quebra-cabeça (desenhos em SVG), histórias e versículos
├── puzzle.js               Lógica do quebra-cabeça
├── pwa-cedo.js             Captura o pedido de instalação do navegador
├── pwa.js                  Botão de instalar e registro do service worker
├── sw.js                   Service worker (modo offline)
├── manifest.webmanifest    Nome, cores e ícones do aplicativo
├── icones/                 Ícones do aplicativo (180, 192, 512 e maskable 512)
├── vercel.json             Cabeçalhos de segurança e cache na Vercel
├── .vercelignore           Arquivos que não vão para o site
└── README.md               Este arquivo
```

Não há etapa de build: os arquivos são publicados exatamente como estão.

---

## Como acrescentar perguntas

Abra `perguntas.js` e copie uma linha `P(...)` dentro da lista `PERGUNTAS`:

```js
P(categoria, nivel, "Pergunta?", "Resposta certa", ["errada 1", "errada 2", "errada 3"], "Explicação (Referência)"),
```

- **categoria**: `"at"` (Antigo Testamento), `"nt"` (Novo Testamento), `"jesus"` (Vida de Jesus) ou `"geral"` (Sobre a Bíblia).
- **nivel**: `"facil"` ou `"medio"`.
- Sempre **3 respostas erradas**, e a certa não pode repetir uma errada.
- Para usar aspas dentro do texto, escreva `\"` (por exemplo: `"Jesus disse: \"Deixai vir a mim\""`).

Exemplo:

```js
P("at", "facil", "Quem construiu a arca?", "Noé", ["Moisés", "Abraão", "Davi"], "Deus mandou Noé construir uma arca. (Gênesis 6–9)"),
```

As alternativas são embaralhadas a cada pergunta, então a ordem que você escrever não importa.

---

## Como acrescentar imagens ao quebra-cabeça

Abra `imagens-puzzle.js` e acrescente um item no fim da lista `IMAGENS_PUZZLE`:

```js
{
  id: "minha-imagem",          // único, sem espaços
  titulo: "Título da história",
  emoji: "⭐",
  historia: "Texto curto que aparece quando a criança termina.",
  versiculo: "\"Texto do versículo.\" (Livro 1:1)",
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <!-- desenho aqui -->
  </svg>`,
},
```

- O desenho deve ter proporção **400 × 300** (`viewBox="0 0 400 300"`).
- As imagens são desenhos em SVG feitos em código, por isso funcionam offline. Se quiser usar foto, é preciso convertê-la para SVG ou alterar o código do `puzzle.js`.
- Não coloque `<script>` dentro do SVG: ele não executaria de qualquer forma, e o jogo carrega a imagem como arquivo de imagem.

---

## Como o modo offline funciona

O `sw.js` guarda no aparelho os 15 arquivos do jogo na primeira abertura. Nas próximas, ele tenta a internet primeiro (para pegar atualizações) e, se não houver conexão, usa a cópia guardada.

> **Importante:** sempre que mudar qualquer arquivo do jogo e publicar de novo, **troque o número da versão** no começo do `sw.js` (`jogos-biblicos-v2` → `jogos-biblicos-v3`). Isso faz os aparelhos descartarem a cópia antiga.

Se criar um **arquivo novo** (por exemplo, um novo `.js`), acrescente o nome dele na lista `ARQUIVOS` do `sw.js`. O service worker só guarda os arquivos dessa lista.

---

## Publicação (GitHub e Vercel)

O código está em https://github.com/Davi-silv/jogo-biblico e o site é publicado na Vercel.

### Atualizar o site na Vercel

Depois de mudar o jogo, publique a nova versão pelo computador:

```bash
npm i -g vercel
vercel login
vercel deploy --prod
```

O `vercel.json` já configura os cabeçalhos de segurança e o cache. Não é preciso nenhuma configuração de build: escolha o preset **Other** e deixe o diretório de saída vazio.

### Publicar automaticamente a cada `git push` (opcional)

Por enquanto a publicação na Vercel é manual. Para a Vercel publicar sozinha a cada `git push` na branch `main`, conecte o repositório ao projeto:

1. Abra o projeto em https://vercel.com.
2. Vá em **Settings → Git → Connect Git Repository**.
3. Escolha `Davi-silv/jogo-biblico`.

### Guardar as alterações no GitHub

```bash
git add -A
git commit -m "Descreva a mudança"
git push
```

### Hospedar em outro lugar

Qualquer hospedagem de arquivos estáticos serve (Netlify, GitHub Pages, Cloudflare Pages). Basta publicar a pasta inteira. O endereço precisa ser `https` para a instalação funcionar. Nas outras hospedagens, configure os mesmos cabeçalhos que estão no `vercel.json`.

---

## Segurança

O jogo foi testado contra injeção de código (XSS) usando nomes de jogadores maliciosos, e nada é executado: todo texto digitado pelo usuário é tratado como texto puro.

Proteções ativas:

- **Política de segurança de conteúdo (CSP)** no `index.html`: só roda código do próprio jogo, sem scripts embutidos, sem `eval` e sem conexões ou imagens de outros sites.
- **Cabeçalhos da Vercel** (`vercel.json`): `X-Content-Type-Options`, `X-Frame-Options`/`frame-ancestors` (impede que outro site mostre o jogo dentro de um quadro), `Referrer-Policy` e `Permissions-Policy`.
- **Service worker restrito**: só guarda os arquivos do próprio jogo, e nunca endereços de outros sites.
- **Sem dados pessoais**: o jogo não usa cookies, `localStorage`, rede nem bibliotecas de terceiros. Os nomes digitados ficam só na memória da página e somem ao fechar.

Regras para quem for alterar o código:

- Nunca coloque texto digitado pelo usuário dentro de `innerHTML` sem passar por `escapar()` (em `jogo.js`). Prefira `textContent`.
- Não use scripts dentro do HTML (`<script>…</script>` ou `onclick="…"`): a CSP bloqueia. Coloque o código em um arquivo `.js`.

---

## Tecnologias

HTML, CSS e JavaScript puros (sem frameworks e sem dependências), Service Worker e Web App Manifest.
