// ============================================================
//  TODO o conteúdo do site mora aqui. Edite só entre as aspas.
// ============================================================
const CONTENT = {
  titulo: "Um cantinho para você",
  meuNome: "Pedro Samuel",          // <- troque
  nomeDela: "Maria Eduarda",        // <- troque

  // ---- 1. Abertura ----
  hero: {
    foto: "assets/fotos/primeira.jpeg",
    selo: "só para você",
    frase: "Fiz um cantinho online só para você.",
    intro: "Meu bem, estava com tanta saudade que resolvi deixar um pouquinho do meu amor por aqui, online, pra você visitar quando quiser.",
    botao: "Vem ver"
  },

  // ---- 2. Fotos ----  (uma linha por foto!)
  fotosTitulo: "Um pouquinho da gente",
  fotosSub: "Toque numa foto para ver maior.",
  fotos: [
    { src: "assets/fotos/zoologico.jpeg", caption: "Meu lugar favorito é ao seu lado." },
    { src: "assets/fotos/foto-02.jpeg", caption: "Esse sorriso deveria ser patrimônio." },
    { src: "assets/fotos/foto-03.jpeg", caption: "Dia comum, mas com você." },
    { src: "assets/fotos/foto-04.jpeg", caption: "Aqui eu já estava apaixonado(a) e fingindo que não." },
    { src: "assets/fotos/foto-05.jpeg", caption: "Pertinho é o melhor lugar." },
    { src: "assets/fotos/foto-06.jpeg", caption: "Guardada na memória e no coração." }
  ],

  poema1: ["Se a saudade tivesse um endereço,", "seria sempre o caminho até você."],

  // ---- 3. Recados ---- (use "oculto: true" para só aparecer ao tocar)
  recadosTitulo: "Coisinhas que eu queria te dizer",
  recados: [
    { texto: "Espero que você nunca esqueça o quanto é especial para mim." },
    { texto: "Meu dia fica melhor só de saber que tenho você." },
    { texto: "Tem dias em que tudo que eu queria era estar pertinho de você." },
    { texto: "Você é uma das minhas partes favoritas da vida." },
    { texto: "Toque aqui: tem um recado escondido.", oculto: "Obrigado(a) por ser o meu lugar seguro. Sempre." }
  ],

  poema2: ["Queria encurtar o mundo inteiro,", "só para transformar toda saudade em beijinhos."],

  // ---- 4. Nossas brincadeiras ----
  amoTitulo: "Quem ama mais?",
  amoDica: "Toque na conversa",
  amoFalas: [
    { quem: "eu",  texto: "Eu te amo." },
    { quem: "ela", texto: "Eu te amo mais." },
    { quem: "eu",  texto: "Impossível. Eu te amo mais." },
    { quem: "ela", texto: "Eu te amo mais ainda." },
    { quem: "eu",  texto: "Ok, vamos continuar isso pelo resto da vida." }
  ],
  saudade: {
    titulo: "Relatório de hoje",
    texto: "Estou oficialmente com saudade de você. Queria poder trocar essa tela por um abraço seu. Saudade é pouco para descrever a vontade de estar pertinho."
  },
  beijinho: {
    botao: "Estou com vontade de te dar beijinhos 💋",
    msg: "Pronto! Você acaba de receber uma quantidade ilimitada de beijinhos. Mas pessoalmente é muito melhor."
  },

  poema3: ["Teu abraço é o único lugar", "onde o mundo inteiro fica quieto."],

  // ---- 5. Carta ----
  carta: {
    abrir: "Abrir a cartinha",
    saudacao: "Meu amor,",
    paragrafos: [
      "Eu queria te escrever algo bonito, mas a verdade é que o que eu sinto é simples: eu sou muito feliz por ter você na minha vida.",
      "Quando a gente está longe, a saudade aparece nos detalhes. No celular que eu olho de novo, na vontade de te contar uma bobagem qualquer, no silêncio que fica quando você não está por perto.",
      "Eu queria estar junto, te abraçar apertado e te dar muitos beijinhos. Daqueles demorados, sem pressa nenhuma.",
      "Eu amo os nossos pequenos momentos. As risadas à toa, as mensagens no meio do dia, o jeito que você me faz sentir em casa. É nas coisas pequenas que eu percebo o quanto você é especial para mim.",
      "Obrigado(a) por existir do jeito que você é. Eu vou cuidar de você e de nós com todo o carinho que eu tenho."
    ],
    fecho: "Eu te amo. Mas eu te amo mais.",
    assinatura: "Com todo o meu coração,"   // seu nome vem logo abaixo
  },
  // ---- Recadinho especial +18 (protegido por senha) ----
  especial: {
    botao: "Recadinho especial",
    senha: "3105",                       // <- troque a senha aqui
    titulo: "Só para maiores de 18 (e só para você)",
    dica: "Digite a senha para abrir",
    erro: "Hmm, essa não é a senha. Tenta de novo, amor.",
    abrir: "Abrir",
    // Escreva aqui o seu textinho. Cada item é um parágrafo.
    texto: [
      "Essa parte é só pra você se lembrar que eu estou ansioso para...",
      "Te colocar no meu colo, puxar seu cabelo, beijar seu pescoço bem devagar, sussurrar no seu ouvido o quanto você é gosotosa e te bater do jeito que te da tesão. Eu vou estar sempre aqui pra te deixar molhada."
    ],
    assinatura: "Ass: Seu homem"
  },
  rodape: "Feito com carinho, para você."
};
