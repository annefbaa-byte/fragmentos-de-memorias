const PIECES = [
  {
    id: "bernardo",
    name: "Bernardo",
    age: "22 anos",
    memory: "Três tentativas de golpe no mesmo dia por falsas atendentes de uma editora. Na última, confrontou a golpista, a ligação virou uma discussão cômica e acabou se transformando em uma conversa amigável sobre a vida dos dois. Fala <strong>tensa e alerta</strong>, com a maior energia sonora do conjunto — o relato de maior intensidade entre os seis.",
    img: "assets/img/bernardo.png",
    video: "assets/video/bernardo-timelapse.mp4",
    data: {
      "Perfil cromático": "azul crepuscular",
      "Graves": "0,184",
      "Médios": "0,810",
      "Agudos": "0,007",
      "Energia": "0,492",
      "Ritmo": "0,311",
      "Silêncio": "0,311"
    },
    reading: "Médios dominam com folga (0,810) — a maior concentração entre todos os relatos, e isso apontaria para um perfil quente. Mas, como no caso de Gabriela, um critério secundário do sistema desloca a seleção para o grupo frio, resultando em azul crepuscular. É também o áudio de maior energia do conjunto (0,492): a tensão do relato aparece na composição como a mais densa e intensa entre as seis peças."
  },
  {
    id: "clarice",
    name: "Clarice",
    age: "85 anos · 1min18s",
    memory: "Uma festa de aniversário da filha, centrada em um bingo cujos brindes acabaram — e que terminou com a aniversariante ganhando de volta o próprio relógio que havia oferecido para o sorteio. Fala <strong>mansa, nostálgica e afetuosa</strong>, com leveza que se intensifica no desfecho bem-humorado.",
    img: "assets/img/clarice.png",
    video: "assets/video/clarice-timelapse.mp4",
    data: {
      "Perfil cromático": "mineral",
      "Graves": "0,650",
      "Médios": "0,349",
      "Agudos": "0,001",
      "Energia": "0,414",
      "Ritmo": "0,264",
      "Silêncio": "0,439"
    },
    reading: "Graves dominam claramente (0,650) — grupo frio e profundo. Proporção de silêncio é a mais alta do conjunto, refletida nas grandes áreas claras que dominam a parte inferior e as bordas da imagem: uma composição aberta, coerente com a leveza pausada da fala."
  },
  {
    id: "eduardo",
    name: "Eduardo",
    age: "55 anos · 5min28s",
    memory: "A primeira viagem à Itália e à Suíça, aos 10 anos, relacionando a experiência às raízes familiares e ao ensinamento deixado pelo avô. O áudio mais longo do conjunto, de fala mais <strong>emocionada</strong>, com a voz embargada em alguns momentos.",
    img: "assets/img/eduardo.png",
    video: "assets/video/eduardo-timelapse.mp4",
    data: {
      "Perfil cromático": "flor cromática",
      "Graves": "0,610",
      "Médios": "0,390",
      "Agudos": "0,000",
      "Energia": "0,291",
      "Ritmo": "0,232",
      "Silêncio": "0,450"
    },
    reading: "Graves predominam, mas a semente numérica — única para este arquivo — recaiu sobre um perfil diferente de Clarice dentro do mesmo grupo. Apesar da carga emocional do relato, é o menor valor de energia do conjunto: um lembrete de que emoção percebida na escuta e energia sonora medida não coincidem sempre."
  },
  {
    id: "gabriela",
    name: "Gabriela",
    age: "23 anos · 1min31s",
    memory: "Uma ida à praia do Brejo, marcada pela sensação de isolamento, beleza e pela presença inesperada de um cachorro. Fala <strong>leve, fluida e relaxada</strong>, com ritmo solto que acompanha a calma do momento lembrado.",
    img: "assets/img/gabriela.png",
    video: "assets/video/gabriela-timelapse.mp4",
    data: {
      "Perfil cromático": "azul crepuscular",
      "Graves": "0,330",
      "Médios": "0,669",
      "Agudos": "0,001",
      "Energia": "0,314",
      "Ritmo": "0,171",
      "Silêncio": "0,389"
    },
    reading: "Primeiro relato em que os médios predominam — o que apontaria para um perfil quente. Mas o ritmo normalizado ultrapassa por pouco o limiar do sistema, ativando um bloco de candidatos extras que inclui o próprio azul crepuscular: o resultado cromático nasce de um critério secundário, não da faixa dominante."
  },
  {
    id: "sandra",
    name: "Sandra",
    age: "55 anos · 2min18s",
    memory: "O primeiro ronronar de seu gato Darwin, recém-adotado, descrevendo um início de estranhamento até a conexão afetiva se estabelecer. Fala <strong>calma, pausada</strong> e marcada por leveza nostálgica.",
    img: "assets/img/sandra.png",
    video: "assets/video/sandra-timelapse.mp4",
    data: {
      "Perfil cromático": "aquático frio",
      "Graves": "0,723",
      "Médios": "0,276",
      "Agudos": "0,001",
      "Energia": "0,398",
      "Ritmo": "0,213",
      "Silêncio": "0,306"
    },
    reading: "Maior concentração de graves do conjunto (0,723) — cai coerentemente no grupo frio, sem depender de critérios secundários. Segunda maior energia, refletida em campos cromáticos mais presentes e concentrados no centro da composição. Silêncio relativamente baixo: a pausa está mais na cadência da voz do que em intervalos longos."
  },
  {
    id: "silvia",
    name: "Silvia",
    age: "19 anos · 1min38s",
    memory: "Viagens de infância com a família, incluindo uma ida a Paris para um show do One Direction. Fala <strong>espontânea, animada e nostálgica</strong>, com energia mais expansiva que as demais.",
    img: "assets/img/silvia.png",
    video: "assets/video/silvia-timelapse.mp4",
    data: {
      "Perfil cromático": "quente solar",
      "Graves": "0,359",
      "Médios": "0,638",
      "Agudos": "0,003",
      "Energia": "0,280",
      "Ritmo": "0,191",
      "Silêncio": "0,328"
    },
    reading: "Segundo relato com médios predominantes — mas aqui o sistema seleciona diretamente um perfil quente, sem reforço de critérios secundários. Único áudio do conjunto com fração de agudos mensurável, coerente com uma fala mais animada: a composição mais quente do conjunto, com vermelhos, rosas e laranjas ocupando a maior parte da superfície."
  }
];

const grid = document.getElementById("galleryGrid");
if (grid) {
  PIECES.forEach((p, i) => {
    const card = document.createElement("a");
    card.className = "piece-card";
    card.href = `${p.id}.html`;
    card.innerHTML = `
      <div class="piece-frame">
        <img src="${p.img}" alt="Pintura abstrata gerada a partir do relato de ${p.name}" loading="lazy">
        <div class="piece-mark">#0${i + 1}</div>
      </div>
      <div class="piece-caption-bar">${p.name}</div>
    `;
    grid.appendChild(card);
  });
}
