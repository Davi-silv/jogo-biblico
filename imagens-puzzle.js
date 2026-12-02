// =====================================================
//  IMAGENS DO QUEBRA-CABEÇA BÍBLICO
//  Todas são desenhos (SVG) feitos em código, por isso o jogo funciona offline.
//  Cada imagem tem: título, emoji, desenho, a história e um versículo.
//  Proporção do desenho: 400 x 300 (viewBox="0 0 400 300")
// =====================================================

const IMAGENS_PUZZLE = [
  // ---------------------------------------------------
  {
    id: "arca",
    titulo: "A Arca de Noé",
    emoji: "🚢",
    historia:
      "Deus pediu a Noé que construísse uma grande arca. Noé obedeceu e salvou sua família e os animais do dilúvio. Depois da chuva, Deus colocou um arco-íris no céu como promessa.",
    versiculo: "\"Porei o meu arco nas nuvens.\" (Gênesis 9:13)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cbcf2"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#c)"/>
      <circle cx="350" cy="45" r="36" fill="#fff3a0" opacity=".6"/>
      <circle cx="350" cy="45" r="24" fill="#ffd93b"/>
      <g fill="none" stroke-width="10">
        <path d="M20 195 A180 180 0 0 1 380 195" stroke="#e53935"/>
        <path d="M30 195 A170 170 0 0 1 370 195" stroke="#fb8c00"/>
        <path d="M40 195 A160 160 0 0 1 360 195" stroke="#fdd835"/>
        <path d="M50 195 A150 150 0 0 1 350 195" stroke="#43a047"/>
        <path d="M60 195 A140 140 0 0 1 340 195" stroke="#1e88e5"/>
        <path d="M70 195 A130 130 0 0 1 330 195" stroke="#8e24aa"/>
      </g>
      <g fill="#fff"><ellipse cx="60" cy="50" rx="34" ry="14"/><ellipse cx="85" cy="40" rx="24" ry="14"/><ellipse cx="300" cy="90" rx="30" ry="12"/><ellipse cx="322" cy="82" rx="20" ry="11"/><ellipse cx="170" cy="30" rx="28" ry="11"/></g>
      <rect y="195" width="400" height="105" fill="#2a7fc1"/>
      <path d="M0 215 Q25 205 50 215 T100 215 T150 215 T200 215 T250 215 T300 215 T350 215 T400 215 V300 H0Z" fill="#3a97dc"/>
      <path d="M0 250 Q25 240 50 250 T100 250 T150 250 T200 250 T250 250 T300 250 T350 250 T400 250 V300 H0Z" fill="#2672ae"/>
      <path d="M105 185 L295 185 L268 238 L132 238 Z" fill="#8d5524"/>
      <path d="M105 185 L295 185 L290 196 L110 196 Z" fill="#a8683a"/>
      <g stroke="#6b3f17" stroke-width="2"><path d="M125 205 H275"/><path d="M135 222 H265"/></g>
      <rect x="160" y="145" width="80" height="40" fill="#c68642"/>
      <polygon points="148,145 200,112 252,145" fill="#a0522d"/>
      <rect x="190" y="160" width="20" height="25" fill="#6b3f17"/>
      <circle cx="172" cy="162" r="7" fill="#fff6d0"/><circle cx="228" cy="162" r="7" fill="#fff6d0"/>
      <circle cx="172" cy="162" r="3" fill="#5b3a1a"/><circle cx="228" cy="162" r="3" fill="#5b3a1a"/>
      <circle cx="200" cy="130" r="6" fill="#fff6d0"/>
      <path d="M262 150 q8 -34 20 -42" stroke="#e9b34a" stroke-width="9" fill="none" stroke-linecap="round"/>
      <circle cx="286" cy="104" r="9" fill="#e9b34a"/><circle cx="289" cy="102" r="1.8" fill="#5b3a1a"/>
      <ellipse cx="100" cy="105" rx="16" ry="9" fill="#fff"/>
      <path d="M92 104 q-12 -14 -22 -8 q8 10 22 8Z" fill="#fff"/>
      <circle cx="113" cy="102" r="6" fill="#fff"/>
      <path d="M118 102 l8 2 l-8 2Z" fill="#ffb300"/>
      <path d="M100 112 q-30 14 -40 40" stroke="#6aa84f" stroke-width="3" fill="none"/>
      <ellipse cx="60" cy="150" rx="5" ry="3" fill="#6aa84f"/><ellipse cx="68" cy="136" rx="5" ry="3" fill="#6aa84f"/><ellipse cx="80" cy="124" rx="5" ry="3" fill="#6aa84f"/>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "belem",
    titulo: "A Estrela de Belém",
    emoji: "⭐",
    historia:
      "Uma estrela especial apareceu no céu e guiou os magos até Belém. Lá eles encontraram o menino Jesus com sua mãe Maria e o adoraram.",
    versiculo: "\"Vimos a sua estrela no Oriente e viemos adorá-lo.\" (Mateus 2:2)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1646"/><stop offset="1" stop-color="#4b3a8c"/></linearGradient>
        <radialGradient id="g"><stop offset="0" stop-color="#fff7b0"/><stop offset="1" stop-color="#fff7b0" stop-opacity="0"/></radialGradient>
        <linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7b0" stop-opacity=".7"/><stop offset="1" stop-color="#fff7b0" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#n)"/>
      <g fill="#fff">
        <circle cx="30" cy="30" r="2"/><circle cx="80" cy="60" r="1.6"/><circle cx="120" cy="25" r="2"/><circle cx="60" cy="110" r="1.5"/>
        <circle cx="300" cy="30" r="2"/><circle cx="350" cy="70" r="1.6"/><circle cx="270" cy="85" r="1.5"/><circle cx="380" cy="20" r="2"/>
        <circle cx="330" cy="120" r="1.5"/><circle cx="20" cy="150" r="1.6"/><circle cx="150" cy="95" r="1.4"/><circle cx="250" cy="20" r="1.5"/>
      </g>
      <polygon points="170,95 230,95 300,230 100,230" fill="url(#r)"/>
      <circle cx="200" cy="70" r="55" fill="url(#g)"/>
      <polygon points="200,38 207.6,59.5 230.4,60.1 212.4,74 218.8,95.9 200,83 181.2,95.9 187.6,74 169.6,60.1 192.4,59.5" fill="#ffe14d" stroke="#fff7b0" stroke-width="2"/>
      <path d="M0 230 Q80 190 170 225 T400 215 V300 H0Z" fill="#1d1f4d"/>
      <path d="M0 260 Q120 235 230 262 T400 250 V300 H0Z" fill="#14163b"/>
      <polygon points="140,222 200,185 260,222" fill="#7a4a21"/>
      <rect x="150" y="222" width="100" height="48" fill="#a8683a"/>
      <rect x="150" y="222" width="8" height="48" fill="#7a4a21"/><rect x="242" y="222" width="8" height="48" fill="#7a4a21"/>
      <rect x="168" y="232" width="64" height="38" fill="#ffd36b"/>
      <path d="M180 270 L186 255 H214 L220 270Z" fill="#8d5524"/>
      <ellipse cx="200" cy="254" rx="12" ry="5" fill="#f4e2b0"/>
      <circle cx="200" cy="248" r="6" fill="#f1c27d"/>
      <path d="M118 250 l6 -22 l6 22Z" fill="#6f4aa0"/><circle cx="124" cy="224" r="5" fill="#e0ac69"/><path d="M119 220 l5 -6 l5 6Z" fill="#ffd54f"/>
      <path d="M82 258 l6 -24 l6 24Z" fill="#c0392b"/><circle cx="88" cy="230" r="5" fill="#c68642"/><path d="M83 226 l5 -6 l5 6Z" fill="#ffd54f"/>
      <path d="M298 252 l6 -22 l6 22Z" fill="#2e8b57"/><circle cx="304" cy="226" r="5" fill="#8d5524"/><path d="M299 222 l5 -6 l5 6Z" fill="#ffd54f"/>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "eden",
    titulo: "O Jardim do Éden",
    emoji: "🌳",
    historia:
      "No começo, Deus criou um jardim lindo, cheio de árvores, flores e animais, e colocou ali Adão e Eva. Tudo o que Deus criou era muito bom.",
    versiculo: "\"E viu Deus tudo quanto tinha feito, e eis que era muito bom.\" (Gênesis 1:31)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e9f9ff"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#s)"/>
      <circle cx="60" cy="55" r="40" fill="#fff3a0" opacity=".6"/><circle cx="60" cy="55" r="27" fill="#ffd93b"/>
      <g fill="#fff"><ellipse cx="260" cy="45" rx="36" ry="13"/><ellipse cx="285" cy="35" rx="24" ry="13"/><ellipse cx="350" cy="90" rx="28" ry="10"/></g>
      <path d="M0 170 Q100 110 200 165 T400 150 V300 H0Z" fill="#7ac36a"/>
      <path d="M0 215 Q120 170 240 215 T400 205 V300 H0Z" fill="#5cae4f"/>
      <path d="M150 300 Q190 250 160 220 Q135 195 215 180 Q260 172 250 205" stroke="#4aa3e0" stroke-width="22" fill="none" stroke-linecap="round"/>
      <path d="M150 300 Q190 250 160 220 Q135 195 215 180 Q260 172 250 205" stroke="#9bd3f5" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="14 18"/>
      <rect x="296" y="120" width="22" height="90" fill="#7b4a1f"/>
      <path d="M300 160 q-24 -8 -34 -26" stroke="#7b4a1f" stroke-width="8" fill="none" stroke-linecap="round"/>
      <g fill="#2f8f3a"><circle cx="307" cy="95" r="48"/><circle cx="265" cy="115" r="32"/><circle cx="350" cy="118" r="34"/><circle cx="307" cy="60" r="28"/></g>
      <g fill="#3fae4b"><circle cx="290" cy="85" r="22"/><circle cx="335" cy="100" r="20"/><circle cx="270" cy="115" r="16"/></g>
      <g fill="#e53935"><circle cx="285" cy="100" r="7"/><circle cx="325" cy="82" r="7"/><circle cx="345" cy="125" r="7"/><circle cx="305" cy="125" r="7"/><circle cx="268" cy="125" r="6"/></g>
      <g>
        <circle cx="40" cy="250" r="7" fill="#ff6fa5"/><circle cx="40" cy="250" r="3" fill="#ffe14d"/><path d="M40 257 v18" stroke="#2f8f3a" stroke-width="3"/>
        <circle cx="85" cy="270" r="7" fill="#ffd93b"/><circle cx="85" cy="270" r="3" fill="#e5731f"/><path d="M85 277 v14" stroke="#2f8f3a" stroke-width="3"/>
        <circle cx="330" cy="258" r="7" fill="#9b6bff"/><circle cx="330" cy="258" r="3" fill="#ffe14d"/><path d="M330 265 v18" stroke="#2f8f3a" stroke-width="3"/>
        <circle cx="370" cy="275" r="7" fill="#ff6fa5"/><circle cx="370" cy="275" r="3" fill="#ffe14d"/><path d="M370 282 v12" stroke="#2f8f3a" stroke-width="3"/>
      </g>
      <g transform="translate(90 200)">
        <ellipse cx="0" cy="0" rx="22" ry="14" fill="#fff"/><circle cx="-18" cy="-8" r="9" fill="#fff"/>
        <circle cx="-21" cy="-9" r="1.8" fill="#333"/><ellipse cx="-27" cy="-14" rx="3" ry="5" fill="#fff"/>
        <rect x="-12" y="8" width="4" height="12" fill="#444"/><rect x="8" y="8" width="4" height="12" fill="#444"/>
      </g>
      <g transform="translate(205 120)">
        <ellipse rx="9" ry="4" fill="#f9a825" transform="rotate(-25)"/><ellipse rx="9" ry="4" fill="#ffca28" transform="rotate(25)"/>
        <circle r="2" fill="#333"/>
      </g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "jonas",
    titulo: "Jonas e o Grande Peixe",
    emoji: "🐋",
    historia:
      "Jonas fugiu da missão que Deus lhe deu e um grande peixe o engoliu. Dentro do peixe, Jonas orou a Deus, e depois de três dias foi salvo. Ele aprendeu a obedecer.",
    versiculo: "\"O Senhor fez que um grande peixe tragasse Jonas.\" (Jonas 1:17)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6c8ee"/><stop offset="1" stop-color="#e6f1fb"/></linearGradient>
        <linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f86d1"/><stop offset="1" stop-color="#0e3f78"/></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#a)"/>
      <g fill="#fff" opacity=".9"><ellipse cx="80" cy="45" rx="38" ry="14"/><ellipse cx="108" cy="36" rx="26" ry="13"/><ellipse cx="320" cy="60" rx="32" ry="12"/></g>
      <rect y="120" width="400" height="180" fill="url(#m)"/>
      <path d="M0 120 Q25 108 50 120 T100 120 T150 120 T200 120 T250 120 T300 120 T350 120 T400 120 V135 H0Z" fill="#59a6e6"/>
      <g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M240 62 q-10 -18 -26 -22"/><path d="M240 62 q10 -18 26 -22"/><path d="M240 62 v-26"/></g>
      <path d="M230 128 Q230 70 240 62 Q250 70 250 128Z" fill="#cfeaff" opacity=".9"/>
      <path d="M140 190 Q150 130 250 125 Q340 122 355 175 Q300 215 230 215 Q170 215 140 190Z" fill="#37474f"/>
      <path d="M150 195 Q220 235 345 182 Q300 215 230 218 Q175 218 150 195Z" fill="#e9f1f6"/>
      <path d="M355 175 q35 -35 38 -62 q-30 8 -54 30 q-30 -22 -66 -10Z" fill="#37474f" transform="translate(0 20)"/>
      <circle cx="195" cy="165" r="8" fill="#fff"/><circle cx="197" cy="166" r="4" fill="#111"/>
      <path d="M170 190 q18 12 40 4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M0 260 Q30 248 60 260 T120 260 T180 260 T240 260 T300 260 T360 260 T420 260 V300 H0Z" fill="#0e3f78" opacity=".7"/>
      <path d="M30 80 L100 80 L88 108 L42 108Z" fill="#8d5524" transform="translate(0 40) rotate(-8 65 94)"/>
      <rect x="64" y="45" width="3" height="62" fill="#5a3a18" transform="translate(0 40) rotate(-8 65 94)"/>
      <path d="M67 48 L67 98 L100 98Z" fill="#fff" transform="translate(0 40) rotate(-8 65 94)"/>
      <g transform="translate(104 168)">
        <circle cx="0" cy="-12" r="7" fill="#f1c27d"/><path d="M-7 -8 q7 -10 14 0 v-6 q-7 -8 -14 0Z" fill="#6b3f17"/>
        <path d="M-8 -4 L8 -4 L12 22 L-12 22Z" fill="#c0392b"/>
        <path d="M-8 0 l-12 -12 M8 0 l12 -12" stroke="#f1c27d" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g fill="#ffb74d" transform="translate(300 255)"><ellipse rx="12" ry="6"/><path d="M12 0 l10 -6 v12Z"/><circle cx="-6" cy="-1" r="1.5" fill="#333"/></g>
      <g fill="#ef9a9a" transform="translate(60 275)"><ellipse rx="10" ry="5"/><path d="M-10 0 l-9 -5 v10Z"/><circle cx="5" cy="-1" r="1.5" fill="#333"/></g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "pastor",
    titulo: "O Bom Pastor",
    emoji: "🐑",
    historia:
      "Jesus disse que é o Bom Pastor. Assim como um pastor cuida de suas ovelhas e vai procurar a que se perdeu, Jesus cuida de cada um de nós com muito amor.",
    versiculo: "\"O Senhor é o meu pastor; nada me faltará.\" (Salmo 23:1)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#f3fbff"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#s)"/>
      <circle cx="330" cy="55" r="38" fill="#fff3a0" opacity=".6"/><circle cx="330" cy="55" r="25" fill="#ffd93b"/>
      <g fill="#fff"><ellipse cx="90" cy="50" rx="36" ry="13"/><ellipse cx="115" cy="40" rx="24" ry="12"/><ellipse cx="220" cy="85" rx="28" ry="10"/></g>
      <path d="M0 160 Q90 100 190 150 T400 135 V300 H0Z" fill="#8ccf6f"/>
      <path d="M0 210 Q110 165 230 205 T400 195 V300 H0Z" fill="#62b350"/>
      <path d="M0 265 Q130 235 260 265 T400 255 V300 H0Z" fill="#4a9a3f"/>
      <g transform="translate(95 150)">
        <path d="M-34 8 q-8 -34 8 -40" stroke="#7b4a1f" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M-26 -32 q-16 -10 -26 4" stroke="#7b4a1f" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M-12 -22 L12 -22 L26 60 L-26 60Z" fill="#3b82c4"/>
        <path d="M-12 -22 L12 -22 L8 -10 L-8 -10Z" fill="#fff"/>
        <path d="M-14 -16 l-14 22 M14 -16 l14 22" stroke="#3b82c4" stroke-width="9" stroke-linecap="round"/>
        <circle cx="-28" cy="8" r="5" fill="#f1c27d"/><circle cx="28" cy="8" r="5" fill="#f1c27d"/>
        <circle cx="0" cy="-36" r="14" fill="#f1c27d"/>
        <path d="M-17 -38 q17 -22 34 0 v-4 q-17 -26 -34 0Z" fill="#fff"/>
        <path d="M-17 -36 q-4 14 2 20 M17 -36 q4 14 -2 20" stroke="#fff" stroke-width="5" fill="none"/>
        <circle cx="-5" cy="-35" r="1.6" fill="#333"/><circle cx="5" cy="-35" r="1.6" fill="#333"/>
        <path d="M-4 -28 q4 4 8 0" stroke="#a0522d" stroke-width="1.6" fill="none"/>
      </g>
      <g transform="translate(250 205)">
        <g fill="#fff" stroke="#e5e5e5" stroke-width="2"><circle cx="-18" cy="0" r="16"/><circle cx="0" cy="-8" r="18"/><circle cx="18" cy="0" r="16"/><circle cx="0" cy="8" r="18"/></g>
        <circle cx="-28" cy="-4" r="11" fill="#3d3d3d"/><circle cx="-31" cy="-6" r="1.8" fill="#fff"/>
        <ellipse cx="-36" cy="-12" rx="3" ry="6" fill="#3d3d3d"/>
        <rect x="-14" y="18" width="5" height="14" fill="#3d3d3d"/><rect x="10" y="18" width="5" height="14" fill="#3d3d3d"/>
      </g>
      <g transform="translate(335 245) scale(.7)">
        <g fill="#fff" stroke="#e5e5e5" stroke-width="2"><circle cx="-18" cy="0" r="16"/><circle cx="0" cy="-8" r="18"/><circle cx="18" cy="0" r="16"/><circle cx="0" cy="8" r="18"/></g>
        <circle cx="-28" cy="-4" r="11" fill="#3d3d3d"/><circle cx="-31" cy="-6" r="1.8" fill="#fff"/>
        <rect x="-14" y="18" width="5" height="14" fill="#3d3d3d"/><rect x="10" y="18" width="5" height="14" fill="#3d3d3d"/>
      </g>
      <g transform="translate(40 270) scale(.55)">
        <g fill="#fff" stroke="#e5e5e5" stroke-width="2"><circle cx="-18" cy="0" r="16"/><circle cx="0" cy="-8" r="18"/><circle cx="18" cy="0" r="16"/><circle cx="0" cy="8" r="18"/></g>
        <circle cx="-28" cy="-4" r="11" fill="#3d3d3d"/><circle cx="-31" cy="-6" r="1.8" fill="#fff"/>
      </g>
      <g>
        <circle cx="170" cy="250" r="6" fill="#ff6fa5"/><circle cx="170" cy="250" r="2.5" fill="#ffe14d"/>
        <circle cx="200" cy="275" r="6" fill="#ffd93b"/><circle cx="200" cy="275" r="2.5" fill="#e5731f"/>
        <circle cx="140" cy="280" r="6" fill="#9b6bff"/><circle cx="140" cy="280" r="2.5" fill="#ffe14d"/>
      </g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "mar",
    titulo: "A Travessia do Mar Vermelho",
    emoji: "🌊",
    historia:
      "O povo de Israel estava preso entre o exército do Faraó e o mar. Deus mandou Moisés levantar o cajado e o mar se abriu. O povo atravessou em terra seca. Deus cuida de quem confia nele.",
    versiculo: "\"Não temais; aquietai-vos e vede o livramento do Senhor.\" (Êxodo 14:13)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb36b"/><stop offset="1" stop-color="#ffe9b8"/></linearGradient>
        <linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3f0"/><stop offset="1" stop-color="#145a9a"/></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#d)"/>
      <circle cx="200" cy="70" r="42" fill="#fff3a0" opacity=".6"/><circle cx="200" cy="70" r="28" fill="#ffe14d"/>
      <path d="M0 110 Q40 90 80 105 Q110 85 140 100 L140 300 H0Z" fill="url(#w)"/>
      <path d="M400 110 Q360 90 320 105 Q290 85 260 100 L260 300 H400Z" fill="url(#w)"/>
      <g stroke="#bfe6ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8">
        <path d="M10 140 q20 -10 40 0 t40 0"/><path d="M15 180 q20 -10 40 0 t40 0"/><path d="M10 220 q20 -10 40 0 t40 0"/><path d="M20 260 q20 -10 40 0 t40 0"/>
        <path d="M290 140 q20 -10 40 0 t40 0"/><path d="M300 180 q20 -10 40 0 t40 0"/><path d="M290 220 q20 -10 40 0 t40 0"/><path d="M300 260 q20 -10 40 0 t40 0"/>
      </g>
      <g fill="#ffb74d"><ellipse cx="60" cy="160" rx="12" ry="6"/><path d="M72 160 l9 -6 v12Z"/></g>
      <g fill="#ef5350"><ellipse cx="335" cy="200" rx="11" ry="5"/><path d="M324 200 l-9 -6 v12Z"/></g>
      <g fill="#fff59d"><ellipse cx="95" cy="240" rx="10" ry="5"/><path d="M85 240 l-8 -5 v10Z"/></g>
      <path d="M140 100 L260 100 L330 300 L70 300Z" fill="#f2d28b" opacity="0"/>
      <path d="M140 120 L260 120 L290 300 L110 300Z" fill="#e9c56e"/>
      <path d="M140 120 L260 120 L250 160 L150 160Z" fill="#f4d98d"/>
      <g fill="#c9a24e" opacity=".8"><ellipse cx="200" cy="230" rx="10" ry="4"/><ellipse cx="170" cy="260" rx="9" ry="4"/><ellipse cx="230" cy="275" rx="9" ry="4"/><ellipse cx="205" cy="190" rx="7" ry="3"/></g>
      <g transform="translate(200 150)">
        <path d="M-12 -4 L12 -4 L18 56 L-18 56Z" fill="#8e5a2b"/>
        <path d="M-10 -4 L10 -4 L6 6 L-6 6Z" fill="#f5e6c8"/>
        <circle cx="0" cy="-18" r="12" fill="#f1c27d"/>
        <path d="M-12 -20 q12 -16 24 0 v-6 q-12 -14 -24 0Z" fill="#f5e6c8"/>
        <path d="M-6 -12 q6 14 12 0 q-6 -4 -12 0Z" fill="#cfcfcf"/>
        <path d="M-12 2 L-26 22" stroke="#f1c27d" stroke-width="6" stroke-linecap="round"/>
        <path d="M12 0 L28 -28" stroke="#f1c27d" stroke-width="6" stroke-linecap="round"/>
        <path d="M32 54 L28 -46" stroke="#7b4a1f" stroke-width="5" stroke-linecap="round"/>
        <path d="M28 -46 q-2 -10 8 -10" stroke="#7b4a1f" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
      <g transform="translate(150 255)"><circle cx="0" cy="0" r="6" fill="#f1c27d"/><path d="M-7 5 h14 l3 22 h-20Z" fill="#3b82c4"/></g>
      <g transform="translate(250 270)"><circle cx="0" cy="0" r="6" fill="#e0ac69"/><path d="M-7 5 h14 l3 22 h-20Z" fill="#c0392b"/></g>
      <g transform="translate(205 280) scale(.8)"><circle cx="0" cy="0" r="6" fill="#f1c27d"/><path d="M-7 5 h14 l3 22 h-20Z" fill="#2e8b57"/></g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "davi",
    titulo: "Davi e Golias",
    emoji: "🪨",
    historia:
      "O gigante Golias assustava o exército de Israel. O jovem Davi, pastor de ovelhas, confiou em Deus. Com uma funda e uma pedra, ele venceu o gigante.",
    versiculo: "\"Eu venho a ti em nome do Senhor dos Exércitos.\" (1 Samuel 17:45)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="dg-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7eb6f0"/><stop offset="1" stop-color="#fff0c2"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#dg-ceu)"/>
      <circle cx="55" cy="42" r="28" fill="#fff3a0" opacity=".7"/><circle cx="55" cy="42" r="18" fill="#ffd93b"/>
      <g fill="#fff"><ellipse cx="250" cy="38" rx="34" ry="12"/><ellipse cx="276" cy="30" rx="22" ry="11"/><ellipse cx="140" cy="58" rx="26" ry="10"/></g>
      <path d="M0 128 Q90 90 180 130 T360 118 L400 128 V300 H0Z" fill="#8d6b45"/>
      <path d="M0 168 Q120 130 230 168 T400 150 V300 H0Z" fill="#6aaa55"/>
      <path d="M0 230 Q140 195 260 230 T400 214 V300 H0Z" fill="#c6a15a"/>
      <g fill="#5d4037" opacity=".35">
        <path d="M18 150 l4 -16 l4 16Z"/><path d="M36 154 l4 -18 l4 18Z"/><path d="M54 148 l4 -14 l4 14Z"/><path d="M72 156 l4 -16 l4 16Z"/>
        <path d="M300 146 l5 -20 l5 20Z"/><path d="M322 150 l5 -18 l5 18Z"/><path d="M344 144 l5 -16 l5 16Z"/>
      </g>
      <g transform="translate(78 188)">
        <path d="M-16 8 L16 8 L22 62 L-22 62Z" fill="#3b6ea5"/>
        <path d="M-14 8 L14 8 L10 18 L-10 18Z" fill="#f4e2b0"/>
        <circle cx="0" cy="-8" r="13" fill="#f1c27d"/>
        <path d="M-14 -12 q14 -18 28 0 v-2 q-14 -16 -28 0Z" fill="#6b3f17"/>
        <circle cx="-4" cy="-8" r="1.5" fill="#333"/><circle cx="5" cy="-8" r="1.5" fill="#333"/>
        <path d="M-18 20 L-40 8" stroke="#f1c27d" stroke-width="5" stroke-linecap="round"/>
        <path d="M-40 8 q-16 10 -8 22 q12 -4 8 -16" stroke="#7b4a1f" stroke-width="3" fill="none"/>
        <circle cx="-46" cy="28" r="4" fill="#9aa0a6"/>
        <path d="M18 22 L34 40" stroke="#f1c27d" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g fill="#fff" stroke="#ddd" stroke-width="2" transform="translate(36 248)">
        <ellipse cx="0" cy="0" rx="16" ry="11"/><circle cx="-14" cy="-6" r="8"/>
        <circle cx="-17" cy="-7" r="1.4" fill="#333"/><rect x="-6" y="8" width="3" height="10" fill="#333" stroke="none"/>
      </g>
      <circle cx="168" cy="124" r="7" fill="#cfd4d8" stroke="#8d97a0" stroke-width="2"/>
      <path d="M150 132 q-18 8 -28 22" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="3 4" opacity=".8"/>
      <g transform="translate(292 78)">
        <path d="M-28 92 L-16 150 L28 150 L18 92Z" fill="#a56b32"/>
        <path d="M-34 70 L34 70 L42 112 L-40 112Z" fill="#c9843a"/>
        <path d="M-34 88 H34" stroke="#f0d78c" stroke-width="6"/>
        <circle cx="-46" cy="96" r="34" fill="#c0392b" stroke="#f0d78c" stroke-width="5"/>
        <circle cx="-46" cy="96" r="8" fill="#f0d78c"/>
        <circle cx="4" cy="28" r="24" fill="#e0ac69"/>
        <path d="M-24 22 q24 -28 48 0 v8 q-24 -18 -48 0Z" fill="#7a5a32"/>
        <path d="M-6 4 q18 -34 8 -8" stroke="#e53935" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M-8 36 q8 10 20 0" stroke="#6b3f17" stroke-width="3" fill="none"/>
        <circle cx="-6" cy="26" r="2" fill="#333"/><circle cx="8" cy="26" r="2" fill="#333"/>
        <path d="M30 78 L58 150" stroke="#f1c27d" stroke-width="8" stroke-linecap="round"/>
        <path d="M36 40 L78 -8" stroke="#8d6b45" stroke-width="6" stroke-linecap="round"/>
        <polygon points="78,-8 70,8 90,4" fill="#cfd4d8"/>
      </g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "daniel",
    titulo: "Daniel e os Leões",
    emoji: "🦁",
    historia:
      "Daniel continuou orando a Deus, e o rei mandou jogá-lo na cova dos leões. Deus enviou um anjo, fechou a boca dos leões, e Daniel saiu sem nenhum arranhão.",
    versiculo: "\"O meu Deus enviou o seu anjo e fechou a boca dos leões.\" (Daniel 6:22)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="dn-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ec9f0"/><stop offset="1" stop-color="#e7f3ff"/></linearGradient>
        <radialGradient id="dn-luz" cx="50%" cy="30%" r="60%"><stop offset="0" stop-color="#fff4c2"/><stop offset="1" stop-color="#fff4c2" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="400" height="300" fill="#6a4a32"/>
      <g fill="#7d5a3c">
        <rect x="0" y="0" width="80" height="36"/><rect x="100" y="0" width="90" height="36"/><rect x="210" y="0" width="80" height="36"/><rect x="310" y="0" width="90" height="36"/>
        <rect x="40" y="40" width="100" height="28"/><rect x="180" y="40" width="120" height="28"/><rect x="330" y="40" width="70" height="28"/>
      </g>
      <rect y="78" width="400" height="222" fill="#3e2c22"/>
      <ellipse cx="200" cy="210" rx="150" ry="70" fill="#2a1c16"/>
      <ellipse cx="200" cy="120" rx="120" ry="28" fill="none" stroke="#8d6b4a" stroke-width="10"/>
      <rect width="400" height="78" fill="url(#dn-ceu)"/>
      <rect y="70" width="400" height="16" fill="#8d5524"/>
      <polygon points="200,78 150,210 250,210" fill="url(#dn-luz)" opacity=".85"/>
      <g transform="translate(200 36)">
        <path d="M-16 18 L16 18 L22 34 L-22 34Z" fill="#6f42c1"/>
        <circle cy="6" r="12" fill="#e0ac69"/>
        <path d="M-14 2 h28 l-4 10 h-20Z" fill="#f0d78c"/>
        <circle cx="-8" cy="14" r="3" fill="#f0d78c"/><circle cx="8" cy="14" r="3" fill="#f0d78c"/><circle cy="4" r="3" fill="#f0d78c"/>
        <circle cx="-4" cy="6" r="1.3" fill="#333"/><circle cx="4" cy="6" r="1.3" fill="#333"/>
      </g>
      <g transform="translate(200 118)" fill="#fff" opacity=".95">
        <ellipse cx="-28" cy="8" rx="18" ry="8" transform="rotate(-30)"/><ellipse cx="28" cy="8" rx="18" ry="8" transform="rotate(30)"/>
      </g>
      <g transform="translate(200 168)">
        <path d="M-18 10 L18 10 L24 58 L-24 58Z" fill="#f7f1e3"/>
        <path d="M-16 10 L16 10 L12 22 L-12 22Z" fill="#6f42c1"/>
        <circle cy="-6" r="13" fill="#e0ac69"/>
        <path d="M-14 -8 q14 -16 28 0 v-4 q-14 -12 -28 0Z" fill="#5a3a18"/>
        <path d="M-16 16 L-30 -2 M16 16 L30 -2" stroke="#e0ac69" stroke-width="5" stroke-linecap="round"/>
        <circle r="18" fill="none" stroke="#ffe14d" stroke-width="3" cy="-6"/>
      </g>
      <g transform="translate(78 188)">
        <ellipse cx="10" cy="28" rx="42" ry="20" fill="#e09a3e"/>
        <circle cx="-20" cy="16" r="16" fill="#e09a3e"/>
        <g fill="#c47b28"><circle cx="-34" cy="6" r="12"/><circle cx="-18" cy="2" r="11"/><circle cx="-8" cy="14" r="10"/><circle cx="-30" cy="20" r="9"/></g>
        <circle cx="-24" cy="14" r="2" fill="#333"/>
        <path d="M-34 20 q6 3 12 0" stroke="#5a3a18" stroke-width="2" fill="none"/>
        <path d="M-46 12 q-10 -2 -8 8" stroke="#e09a3e" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M8 44 v16 M28 44 v16" stroke="#c47b28" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g transform="translate(318 176) scale(-1 1)">
        <ellipse cx="8" cy="30" rx="40" ry="18" fill="#d4a056"/>
        <circle cx="-16" cy="18" r="15" fill="#d4a056"/>
        <g fill="#a9743a"><circle cx="-30" cy="8" r="11"/><circle cx="-14" cy="4" r="10"/><circle cx="-6" cy="16" r="9"/></g>
        <circle cx="-20" cy="16" r="2" fill="#333"/>
        <path d="M-30 22 q6 3 11 0" stroke="#5a3a18" stroke-width="2" fill="none"/>
        <path d="M6 44 v14 M24 46 v14" stroke="#a9743a" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g transform="translate(150 236)">
        <ellipse cx="20" cy="8" rx="34" ry="14" fill="#efb14a"/>
        <circle cx="-8" cy="2" r="12" fill="#efb14a"/>
        <circle cx="-18" cy="-4" r="8" fill="#d4922e"/><circle cx="-4" cy="-6" r="7" fill="#d4922e"/>
        <circle cx="-10" cy="1" r="1.6" fill="#333"/>
        <path d="M48 6 q16 -16 10 6" stroke="#efb14a" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "tempestade",
    titulo: "Jesus acalma a tempestade",
    emoji: "⛵",
    historia:
      "Os discípulos estavam no barco quando veio uma tempestade forte. Eles acordaram Jesus, e ele mandou o vento e o mar se aquietarem. Em um instante, tudo ficou em paz.",
    versiculo: "\"Cala-te, aquieta-te!\" E o vento se aquietou. (Marcos 4:39)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs>
        <linearGradient id="tp-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2744"/><stop offset="1" stop-color="#4e6d93"/></linearGradient>
        <linearGradient id="tp-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d6aa5"/><stop offset="1" stop-color="#0c3a66"/></linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#tp-ceu)"/>
      <g fill="#243656">
        <ellipse cx="70" cy="40" rx="54" ry="20"/><ellipse cx="110" cy="28" rx="36" ry="18"/>
        <ellipse cx="300" cy="36" rx="60" ry="22"/><ellipse cx="250" cy="24" rx="34" ry="16"/>
        <ellipse cx="190" cy="58" rx="40" ry="14"/>
      </g>
      <polygon points="78,18 88,48 70,48 96,86 86,50 108,50" fill="#ffe14d"/>
      <g stroke="#d6e6f5" stroke-width="2" opacity=".55">
        <path d="M30 20 l-8 26 M60 70 l-8 24 M140 16 l-6 20 M230 64 l-8 22 M320 18 l-8 26 M360 72 l-6 20"/>
      </g>
      <rect y="150" width="400" height="150" fill="url(#tp-mar)"/>
      <path d="M0 168 Q40 140 80 170 T160 166 T240 176 T320 160 T400 172 V150 H0Z" fill="#8fd3ff" opacity=".35"/>
      <path d="M0 210 Q50 180 100 214 T200 200 T300 220 T400 196 V240 H0Z" fill="#145a92"/>
      <path d="M20 196 q30 -28 58 -6 q10 8 6 18 q-28 -8 -40 6Z" fill="#d7f0ff"/>
      <path d="M300 214 q36 -34 70 -4 q8 14 -4 20 q-30 -6 -44 8Z" fill="#d7f0ff"/>
      <path d="M90 214 Q200 262 320 206 L300 236 Q200 276 112 236Z" fill="#8d5524"/>
      <path d="M112 222 Q200 250 300 214 L292 226 Q200 248 124 226Z" fill="#a8683a"/>
      <rect x="198" y="132" width="7" height="86" fill="#5a3a18"/>
      <path d="M205 138 L268 168 L205 196Z" fill="#f7f1e1"/>
      <path d="M205 146 L186 176 L205 186Z" fill="#e7d7b8"/>
      <circle cx="168" cy="150" r="22" fill="#fff4c2" opacity=".85"/>
      <g transform="translate(168 156)">
        <path d="M-12 0 L12 0 L16 46 L-16 46Z" fill="#f7f4ea"/>
        <circle cy="-16" r="11" fill="#f1c27d"/>
        <path d="M-12 -18 q12 -14 24 0 v-3 q-12 -12 -24 0Z" fill="#6b3f17"/>
        <path d="M-10 8 L-24 -8" stroke="#f1c27d" stroke-width="5" stroke-linecap="round"/>
        <path d="M8 6 L22 -16" stroke="#f1c27d" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g transform="translate(230 196)"><circle cy="-8" r="7" fill="#e0ac69"/><path d="M-8 0 h16 l4 28 h-24Z" fill="#3b82c4"/></g>
      <g transform="translate(268 206)"><circle cy="-8" r="7" fill="#c68642"/><path d="M-8 0 h16 l4 26 h-24Z" fill="#c0392b"/><path d="M-6 -14 q6 -8 12 0" stroke="#c68642" stroke-width="3" fill="none"/></g>
      <g transform="translate(132 208)"><circle cy="-8" r="7" fill="#f1c27d"/><path d="M-8 0 h16 l4 26 h-24Z" fill="#2e8b57"/></g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "sinai",
    titulo: "O Monte Sinai",
    emoji: "⛰️",
    historia:
      "No monte Sinai, Deus falou com Moisés no meio do fogo e da nuvem. Ali entregou os Dez Mandamentos, para ensinar o povo a viver do seu jeito.",
    versiculo: "\"Eu sou o Senhor, teu Deus.\" (Êxodo 20:2)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="si-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4a35c"/><stop offset="1" stop-color="#ffe3b0"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#si-ceu)"/>
      <circle cx="54" cy="48" r="30" fill="#fff3a0" opacity=".7"/><circle cx="54" cy="48" r="18" fill="#ffe14d"/>
      <path d="M0 250 Q120 220 400 248 V300 H0Z" fill="#e6c07a"/>
      <path d="M20 246 L200 42 L380 246Z" fill="#5c6b7a"/>
      <path d="M200 42 L380 246 L200 246Z" fill="#7d8b99"/>
      <path d="M150 150 L200 92 L250 150Z" fill="#4e5c6a" opacity=".35"/>
      <g fill="#f7f4ea" opacity=".92">
        <ellipse cx="168" cy="58" rx="36" ry="16"/><ellipse cx="206" cy="46" rx="42" ry="18"/><ellipse cx="246" cy="62" rx="34" ry="15"/>
      </g>
      <g fill="#ff8a3d"><circle cx="198" cy="70" r="16"/><circle cx="214" cy="84" r="12"/><circle cx="184" cy="86" r="10"/></g>
      <g fill="#ffe14d"><circle cx="198" cy="70" r="8"/><circle cx="210" cy="82" r="5"/></g>
      <polygon points="198,40 204,68 190,68" fill="#fff6c2"/>
      <g transform="translate(168 132)">
        <path d="M-12 8 L12 8 L16 52 L-16 52Z" fill="#8d5524"/>
        <path d="M-10 8 L10 8 L7 16 L-7 16Z" fill="#f4e2b0"/>
        <circle cy="-6" r="11" fill="#e0ac69"/>
        <path d="M-12 -8 q12 -14 24 0 v-3 q-12 -12 -24 0Z" fill="#f7f4ea"/>
        <path d="M-4 -16 q-2 -16 6 -18" stroke="#7b4a1f" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M8 16 L26 -6" stroke="#e0ac69" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(30 -16)">
          <rect x="0" y="0" width="14" height="20" rx="2" fill="#fff" stroke="#f0d78c" stroke-width="2"/>
          <rect x="16" y="0" width="14" height="20" rx="2" fill="#fff" stroke="#f0d78c" stroke-width="2"/>
          <path d="M3 5 h8 M3 9 h8 M3 13 h8 M19 5 h8 M19 9 h8 M19 13 h8" stroke="#7aa2c4" stroke-width="1.4"/>
        </g>
      </g>
      <g fill="#f3e2b8" stroke="#c6a15a" stroke-width="2">
        <path d="M48 236 L78 206 L108 236Z"/><path d="M292 232 L326 198 L360 232Z"/>
      </g>
      <g>
        <g transform="translate(40 250)"><circle cy="-10" r="6" fill="#e0ac69"/><path d="M-7 0 h14 l3 20 h-20Z" fill="#c0392b"/></g>
        <g transform="translate(78 256)"><circle cy="-10" r="6" fill="#c68642"/><path d="M-7 0 h14 l3 18 h-20Z" fill="#3b82c4"/></g>
        <g transform="translate(118 252)"><circle cy="-10" r="6" fill="#f1c27d"/><path d="M-7 0 h14 l3 20 h-20Z" fill="#2e8b57"/></g>
        <g transform="translate(250 254)"><circle cy="-10" r="6" fill="#e0ac69"/><path d="M-7 0 h14 l3 18 h-20Z" fill="#6f42c1"/></g>
        <g transform="translate(286 258)"><circle cy="-10" r="6" fill="#c68642"/><path d="M-7 0 h14 l3 16 h-20Z" fill="#e09a3e"/></g>
        <g transform="translate(324 250)"><circle cy="-10" r="6" fill="#f1c27d"/><path d="M-7 0 h14 l3 20 h-20Z" fill="#1f7a4d"/></g>
      </g>
    </svg>`,
  },

  // ---------------------------------------------------
  {
    id: "tumulo",
    titulo: "O Túmulo vazio",
    emoji: "🌅",
    historia:
      "No domingo de manhã, as mulheres foram ao túmulo e acharam a pedra removida. Um anjo disse que Jesus não estava ali: ele havia ressuscitado e está vivo.",
    versiculo: "\"Ele não está aqui; ressuscitou.\" (Lucas 24:6)",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
      <defs><linearGradient id="tm-ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb087"/><stop offset="1" stop-color="#fff4df"/></linearGradient></defs>
      <rect width="400" height="300" fill="url(#tm-ceu)"/>
      <circle cx="330" cy="58" r="34" fill="#fff3a0" opacity=".8"/><circle cx="330" cy="58" r="22" fill="#ffe14d"/>
      <path d="M0 150 Q80 120 150 148 T260 140 V190 H0Z" fill="#8d9a62"/>
      <g stroke="#4a3b32" stroke-width="4" stroke-linecap="round">
        <path d="M48 150 v-28 M40 128 h16"/><path d="M70 152 v-34 M61 126 h18"/><path d="M94 150 v-24 M87 132 h14"/>
      </g>
      <path d="M0 188 Q140 150 400 196 V300 H0Z" fill="#7ac36a"/>
      <path d="M0 240 Q160 210 400 246 V300 H0Z" fill="#5cae4f"/>
      <path d="M210 118 Q250 70 340 108 Q390 140 372 210 Q300 250 230 214 Q188 184 210 118Z" fill="#8d7b6b"/>
      <path d="M236 126 Q268 92 328 122 Q360 160 338 198 Q292 214 248 186 Q214 164 236 126Z" fill="#a89888"/>
      <ellipse cx="292" cy="168" rx="28" ry="36" fill="#2c241c"/>
      <ellipse cx="286" cy="164" rx="10" ry="16" fill="#4a4036" opacity=".7"/>
      <g stroke="#6d5e52" stroke-width="3" fill="none" opacity=".7">
        <path d="M230 150 q20 10 10 28"/><path d="M340 140 q-10 24 6 40"/><path d="M250 200 q30 -8 48 6"/>
      </g>
      <circle cx="188" cy="196" r="34" fill="#d9c4a0" stroke="#b89a72" stroke-width="4"/>
      <path d="M168 186 q20 8 40 0 M170 200 q18 10 36 2 M174 214 q14 6 24 0" stroke="#b89a72" stroke-width="2" fill="none"/>
      <g transform="translate(188 178)">
        <ellipse cx="-16" cy="6" rx="14" ry="6" fill="#fff" transform="rotate(-28)"/><ellipse cx="16" cy="6" rx="14" ry="6" fill="#fff" transform="rotate(28)"/>
        <path d="M-10 8 L10 8 L14 40 L-14 40Z" fill="#fff"/>
        <circle cy="-8" r="9" fill="#f1c27d"/>
        <path d="M-10 -10 q10 -12 20 0 v-2 q-10 -10 -20 0Z" fill="#ffe9a8"/>
        <circle r="12" cy="-8" fill="none" stroke="#ffe14d" stroke-width="2"/>
      </g>
      <g transform="translate(62 214)">
        <circle cy="-16" r="8" fill="#f1c27d"/>
        <path d="M-10 -6 h20 l4 40 h-28Z" fill="#e25b8a"/>
        <path d="M-12 -18 q12 -12 24 0" stroke="#6b3f17" stroke-width="4" fill="none"/>
        <rect x="12" y="6" width="8" height="14" rx="2" fill="#c9843a"/>
      </g>
      <g transform="translate(112 224)">
        <circle cy="-16" r="8" fill="#e0ac69"/>
        <path d="M-10 -6 h20 l4 36 h-28Z" fill="#3b82c4"/>
        <path d="M-8 -20 q10 -8 18 2" stroke="#5a3a18" stroke-width="4" fill="none"/>
      </g>
      <g>
        <circle cx="40" cy="260" r="6" fill="#ff6fa5"/><circle cx="40" cy="260" r="2.4" fill="#ffe14d"/>
        <circle cx="150" cy="270" r="6" fill="#ffd93b"/><circle cx="150" cy="270" r="2.4" fill="#e5731f"/>
        <circle cx="360" cy="268" r="6" fill="#fff" /><circle cx="360" cy="268" r="2.4" fill="#ffe14d"/>
        <path d="M40 266 v12 M150 276 v10 M360 274 v12" stroke="#2f8f3a" stroke-width="2"/>
      </g>
    </svg>`,
  },
];
