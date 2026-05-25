const OBSERVATION_TIME = 8000;
const POINTS_PER_PHASE = 100;

const artworks = [
  {
    artist: "Rembrandt van Rijn",
    title: "A Ronda Noturna",
    year: "1642",
    room: "Sala I - Movimento",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Night%20Watch.jpg?width=1800",
    source: "https://commons.wikimedia.org/wiki/File:The_Night_Watch.jpg",
    alt: "A Ronda Noturna, de Rembrandt, com um grupo de guardas em movimento iluminados dramaticamente.",
    curiosity:
      "Apesar do nome popular, a cena não se passa à noite: o escurecimento do verniz reforçou essa impressão ao longo do tempo.",
    question: "Na cena observada, o que domina o primeiro plano iluminado?",
    options: [
      "Dois homens conduzindo o grupo",
      "Uma paisagem vazia ao amanhecer",
      "Uma mesa coberta de frutas"
    ],
    correct: 0
  },
  {
    artist: "Caravaggio",
    title: "A Vocação de São Mateus",
    year: "1599-1600",
    room: "Sala II - Luz",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Caravaggio%27s%20The%20Calling%20of%20St%20Matthew.jpg?width=1800",
    source:
      "https://commons.wikimedia.org/wiki/File:Caravaggio%27s_The_Calling_of_St_Matthew.jpg",
    alt: "A Vocação de São Mateus, de Caravaggio, com figuras ao redor de uma mesa atingidas por um feixe de luz.",
    curiosity:
      "A obra permanece na Capela Contarelli, em Roma, para onde foi concebida como parte de um conjunto sobre São Mateus.",
    question: "De qual direção entra o intenso feixe de luz que recorta as figuras?",
    options: [
      "Da esquerda, junto ao chão",
      "Da direita, na parte superior da cena",
      "Do centro, vindo de uma vela"
    ],
    correct: 1
  },
  {
    artist: "Johannes Vermeer",
    title: "Moça com Brinco de Pérola",
    year: "c. 1665",
    room: "Sala III - Intimidade",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Girl%20with%20a%20Pearl%20Earring.jpg?width=1300",
    source:
      "https://commons.wikimedia.org/wiki/File:Girl_with_a_Pearl_Earring.jpg",
    alt: "Moça com Brinco de Pérola, de Vermeer, retrato de uma jovem com turbante contra fundo escuro.",
    curiosity:
      "A pintura é uma tronie: um estudo expressivo de personagem e vestimenta, não um retrato encomendado tradicional.",
    question: "Qual detalhe luminoso aparece suspenso junto ao rosto da jovem?",
    options: [
      "Uma chave dourada",
      "Uma flor branca",
      "Um brinco de pérola"
    ],
    correct: 2
  },
  {
    artist: "Peter Paul Rubens",
    title: "A Descida da Cruz",
    year: "1612-1614",
    room: "Sala IV - Diagonal",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Descent%20from%20the%20Cross%20%28Rubens%29.jpg?width=1800",
    source:
      "https://commons.wikimedia.org/wiki/File:The_Descent_from_the_Cross_(Rubens).jpg",
    alt: "Tríptico A Descida da Cruz, de Rubens, com o corpo de Cristo descendo por um pano branco em diagonal.",
    curiosity:
      "O tríptico foi encomendado para a Catedral de Nossa Senhora, em Antuérpia, e transforma a cena religiosa em ação coletiva.",
    question: "Qual elemento claro conduz o olhar no painel central?",
    options: [
      "Um pano branco em diagonal",
      "Uma coluna azul isolada",
      "Uma escadaria vazia"
    ],
    correct: 0
  },
  {
    artist: "Diego Velázquez",
    title: "As Meninas",
    year: "1656",
    room: "Sala V - Presença",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Las%20Meninas%20%281656%29%2C%20by%20Velazquez.jpg?width=1600",
    source:
      "https://commons.wikimedia.org/wiki/File:Las_Meninas_(1656),_by_Velazquez.jpg",
    alt: "As Meninas, de Velázquez, com a infanta no centro, acompanhantes, o pintor e um espelho ao fundo.",
    curiosity:
      "Velázquez incluiu a própria figura trabalhando diante de uma grande tela, envolvendo quem observa na cena da corte espanhola.",
    question: "O que aparece à esquerda da jovem iluminada no centro?",
    options: [
      "Um altar com velas",
      "O pintor diante de uma grande tela",
      "Uma janela aberta para um jardim"
    ],
    correct: 1
  },
  {
    artist: "Artemisia Gentileschi",
    title: "Judite Decapitando Holofernes",
    year: "c. 1620",
    room: "Sala VI - Coragem",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Judit%20decapitando%20a%20Holofernes%2C%20por%20Artemisia%20Gentileschi.jpg?width=1500",
    source:
      "https://commons.wikimedia.org/wiki/File:Judit_decapitando_a_Holofernes,_por_Artemisia_Gentileschi.jpg",
    alt: "Judite Decapitando Holofernes, de Artemisia Gentileschi, com duas mulheres realizando a ação sob luz intensa.",
    curiosity:
      "Artemisia constrói uma composição de grande tensão física, na qual duas mulheres ocupam o centro ativo da narrativa.",
    question: "Quantas mulheres participam diretamente da ação principal observada?",
    options: [
      "Uma",
      "Duas",
      "Quatro"
    ],
    correct: 1
  },
  {
    artist: "Frans Hals",
    title: "O Cavaleiro Sorridente",
    year: "1624",
    room: "Sala VII - Expressão",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Frans%20Hals%20%E2%80%93%20The%20Laughing%20Cavalier.jpg?width=1400",
    source:
      "https://commons.wikimedia.org/wiki/File:Frans_Hals_%E2%80%93_The_Laughing_Cavalier.jpg",
    alt: "O Cavaleiro Sorridente, de Frans Hals, retrato de um homem com bigode, chapéu e manga bordada.",
    curiosity:
      "O título pelo qual o retrato ficou conhecido surgiu séculos depois; o modelo exibe sobretudo um sorriso confiante.",
    question: "Qual peça escura emoldura o rosto do personagem?",
    options: [
      "Um capuz monástico",
      "Um elmo metálico",
      "Um chapéu de abas largas"
    ],
    correct: 2
  },
  {
    artist: "Antônio Francisco Lisboa, o Aleijadinho",
    title: "Profeta Daniel",
    year: "1800-1805",
    room: "Sala VIII - Pedra",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Profeta%20Daniel%20-%20Aleijadinho%20-%20Congonhas.jpg?width=1300",
    source:
      "https://commons.wikimedia.org/wiki/File:Profeta_Daniel_-_Aleijadinho_-_Congonhas.jpg",
    alt: "Escultura em pedra-sabão do Profeta Daniel, de Aleijadinho, no Santuário do Bom Jesus de Matosinhos em Congonhas.",
    curiosity:
      "Daniel integra o conjunto de doze profetas em pedra-sabão diante do santuário de Congonhas, marco do barroco mineiro.",
    question: "Qual animal aparece associado aos pés do profeta?",
    options: [
      "Um leão",
      "Um cavalo",
      "Uma águia"
    ],
    correct: 0
  },
  {
    artist: "Aleijadinho e Manuel da Costa Ataíde",
    title: "Igreja de São Francisco de Assis",
    year: "século XVIII",
    room: "Sala IX - Minas Gerais",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Igreja%20S%C3%A3o%20Francisco%20de%20Assis%20em%20Ouro%20Preto.jpg?width=1300",
    source:
      "https://commons.wikimedia.org/wiki/File:Igreja_S%C3%A3o_Francisco_de_Assis_em_Ouro_Preto.jpg",
    alt: "Fachada da Igreja de São Francisco de Assis em Ouro Preto, com duas torres arredondadas e portal ornamentado.",
    curiosity:
      "A igreja de Ouro Preto reúne arquitetura e talha associadas a Aleijadinho, além da pintura de teto de Mestre Ataíde.",
    question: "Como a fachada enquadra seu corpo central?",
    options: [
      "Com uma torre única ao fundo",
      "Com duas torres laterais arredondadas",
      "Com uma sequência de arcos sem torres"
    ],
    correct: 1
  },
  {
    artist: "Artífices do barroco baiano",
    title: "Interior da Igreja de São Francisco, Salvador",
    year: "séculos XVII-XVIII",
    room: "Sala X - Bahia",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Interior%20da%20Igreja%20de%20S%C3%A3o%20Francisco%2C%20Salvador.jpg?width=1800",
    source:
      "https://commons.wikimedia.org/wiki/File:Interior_da_Igreja_de_S%C3%A3o_Francisco,_Salvador.jpg",
    alt: "Interior da Igreja de São Francisco em Salvador, densamente revestido por talha dourada.",
    curiosity:
      "O interior da igreja franciscana de Salvador é reconhecido pela abundância de talha dourada, característica marcante do barroco luso-brasileiro.",
    question: "Qual aspecto visual domina o interior observado?",
    options: [
      "Superfícies brancas quase sem ornamento",
      "Vitrais azuis de grandes dimensões",
      "Talha dourada cobrindo amplas áreas"
    ],
    correct: 2
  }
];

const elements = {
  welcome: document.querySelector("#welcome-screen"),
  gallery: document.querySelector("#gallery-screen"),
  result: document.querySelector("#result-screen"),
  start: document.querySelector("#start-button"),
  restart: document.querySelector("#restart-button"),
  phase: document.querySelector("#phase-label"),
  score: document.querySelector("#score"),
  exhibition: document.querySelector("#exhibition"),
  artwork: document.querySelector("#artwork"),
  fallback: document.querySelector("#image-fallback"),
  room: document.querySelector("#room-label"),
  title: document.querySelector("#art-title"),
  artist: document.querySelector("#artist"),
  curiosity: document.querySelector("#curiosity"),
  source: document.querySelector("#art-source"),
  timer: document.querySelector("#timer-fill"),
  panel: document.querySelector("#question-panel"),
  question: document.querySelector("#question-title"),
  options: document.querySelector("#options"),
  feedback: document.querySelector("#feedback"),
  curtain: document.querySelector("#transition-curtain"),
  transitionMessage: document.querySelector("#transition-message"),
  finalScore: document.querySelector("#final-score"),
  maximumScore: document.querySelector("#maximum-score")
};

let currentPhase = 0;
let score = 0;
let observationTimeout;
let answerLocked = false;

function showScreen(activeScreen) {
  [elements.welcome, elements.gallery, elements.result].forEach((screen) => {
    screen.classList.toggle("is-active", screen === activeScreen);
  });
}

function resetTimer() {
  elements.timer.classList.remove("is-running");
  void elements.timer.offsetWidth;
  elements.timer.classList.add("is-running");
}

function renderArtwork() {
  const phase = artworks[currentPhase];

  clearTimeout(observationTimeout);
  answerLocked = false;
  elements.phase.textContent = `Fase ${String(currentPhase + 1).padStart(2, "0")} / ${String(artworks.length).padStart(2, "0")}`;
  elements.score.textContent = score;
  elements.room.textContent = phase.room;
  elements.title.textContent = phase.title;
  elements.artist.textContent = `${phase.artist} | ${phase.year}`;
  elements.curiosity.textContent = phase.curiosity;
  elements.source.href = phase.source;
  elements.question.textContent = phase.question;
  elements.feedback.textContent = "";
  elements.feedback.className = "feedback";
  elements.panel.hidden = true;
  elements.panel.classList.remove("is-visible");
  elements.exhibition.hidden = false;
  elements.exhibition.classList.remove("is-fading");
  elements.fallback.hidden = true;
  elements.artwork.hidden = false;
  elements.artwork.classList.remove("is-loaded");
  elements.artwork.alt = phase.alt;
  elements.artwork.src = phase.image;
  resetTimer();

  observationTimeout = window.setTimeout(revealQuestion, OBSERVATION_TIME);
}

function revealQuestion() {
  const phase = artworks[currentPhase];
  elements.exhibition.classList.add("is-fading");

  window.setTimeout(() => {
    elements.exhibition.hidden = true;
    elements.options.replaceChildren();

    phase.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.textContent = option;
      button.addEventListener("click", () => selectAnswer(index, button));
      elements.options.append(button);
    });

    elements.panel.hidden = false;
    elements.panel.classList.add("is-visible");
    elements.options.querySelector("button").focus();
  }, 650);
}

function selectAnswer(selectedIndex, button) {
  if (answerLocked) {
    return;
  }

  const phase = artworks[currentPhase];
  if (selectedIndex !== phase.correct) {
    button.classList.add("incorrect");
    button.disabled = true;
    elements.feedback.textContent = "Observe a lembrança da luz e tente novamente.";
    elements.feedback.className = "feedback error";
    return;
  }

  answerLocked = true;
  score += POINTS_PER_PHASE;
  elements.score.textContent = score;
  button.classList.add("correct");
  elements.options.querySelectorAll("button").forEach((option) => {
    option.disabled = true;
  });
  elements.feedback.textContent = "Acerto. Seu olhar abre a próxima sala.";
  elements.feedback.className = "feedback success";

  window.setTimeout(advanceTrail, 950);
}

function advanceTrail() {
  const completedTrail = currentPhase === artworks.length - 1;
  elements.transitionMessage.textContent = completedTrail
    ? "Fim da visita"
    : `Abrindo ${artworks[currentPhase + 1].room}`;
  elements.curtain.classList.add("is-visible");

  window.setTimeout(() => {
    if (completedTrail) {
      elements.finalScore.textContent = score;
      showScreen(elements.result);
    } else {
      currentPhase += 1;
      renderArtwork();
    }

    window.setTimeout(() => {
      elements.curtain.classList.remove("is-visible");
    }, 420);
  }, 540);
}

function startTrail() {
  currentPhase = 0;
  score = 0;
  elements.maximumScore.textContent = artworks.length * POINTS_PER_PHASE;
  showScreen(elements.gallery);
  renderArtwork();
}

elements.artwork.addEventListener("load", () => {
  elements.artwork.classList.add("is-loaded");
});

elements.artwork.addEventListener("error", () => {
  elements.artwork.hidden = true;
  elements.fallback.hidden = false;
});

elements.start.addEventListener("click", startTrail);
elements.restart.addEventListener("click", startTrail);
elements.maximumScore.textContent = artworks.length * POINTS_PER_PHASE;
