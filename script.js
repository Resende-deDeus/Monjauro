/* ===== 1. PERGUNTAS =====
   vf = verdadeiro/falso: ["pergunta", true ou false]
   mc = alternativas: ["pergunta", "resposta CERTA", "errada1", "errada2", "errada3"]
   (o código embaralha as alternativas, então a certa não fica sempre na mesma letra) */
const PERGUNTAS = {
  facil: {
    vf: [
      ["Deus criou o mundo em seis dias e descansou no sétimo.", true],
      ["Noé construiu uma arca.", true],
      ["Jesus nasceu em Roma.", false],
      ["Davi derrotou o gigante Golias.", true],
      ["A Bíblia tem 66 livros.", true],
      ["Moisés abriu o Mar Vermelho com a ajuda de Deus.", true],
      ["Jesus tinha 20 apóstolos.", false],
      ["Adão e Eva viveram no Jardim do Éden.", true],
      ["Jonas foi engolido por um grande peixe.", true],
      ["O primeiro livro da Bíblia é Êxodo.", false],
      ["Jesus transformou água em vinho.", true],
      ["Os Dez Mandamentos foram dados a Abraão.", false],
      ["Judas traiu Jesus.", true],
      ["Maria foi a mãe de Jesus.", true],
      ["A força de Sansão estava no cabelo.", true]
    ],
    mc: [
      ["Quem construiu a arca?", "Noé", "Abraão", "Moisés", "Davi"],
      ["Quantos apóstolos Jesus escolheu?", "12", "10", "7", "40"],
      ["Em qual cidade Jesus nasceu?", "Belém", "Nazaré", "Jerusalém", "Roma"],
      ["Qual é o primeiro livro da Bíblia?", "Gênesis", "Êxodo", "Salmos", "Mateus"],
      ["Quem foi jogado na cova dos leões?", "Daniel", "José", "Elias", "Pedro"],
      ["Quem foi o primeiro homem?", "Adão", "Caim", "Abel", "Sete"],
      ["Quem foi vendido pelos irmãos?", "José", "Benjamim", "Isaque", "Jacó"],
      ["Quantas pragas caíram sobre o Egito?", "10", "7", "12", "3"],
      ["Quem batizou Jesus?", "João Batista", "Pedro", "Paulo", "Tiago"],
      ["Qual animal falou com Eva?", "Serpente", "Jumenta", "Corvo", "Leão"],
      ["Quem negou Jesus três vezes?", "Pedro", "João", "André", "Tomé"],
      ["Qual é o último livro da Bíblia?", "Apocalipse", "Judas", "Atos", "Malaquias"],
      ["Quantos dias Jesus jejuou no deserto?", "40", "7", "12", "3"],
      ["Qual rei ficou famoso pela sabedoria?", "Salomão", "Saul", "Davi", "Herodes"],
      ["Quem ressuscitou ao terceiro dia?", "Jesus", "Lázaro", "João", "Elias"]
    ]
  },
  medio: {
    vf: [
      ["Abel foi morto por seu irmão Caim.", true],
      ["Paulo escreveu o livro de Atos.", false],
      ["Salmos é o livro com mais capítulos da Bíblia.", true],
      ["Mateus era cobrador de impostos.", true],
      ["Isaque era filho de Abraão e Sara.", true],
      ["Elias foi levado ao céu em um redemoinho.", true],
      ["Rute era moabita.", true],
      ["Salomão construiu o templo em Jerusalém.", true],
      ["Jacó e Esaú eram gêmeos.", true],
      ["Ester foi rainha da Babilônia.", false],
      ["O apóstolo Pedro era pescador.", true],
      ["Jesus ressuscitou Lázaro.", true],
      ["Os israelitas ficaram 40 anos no deserto.", true],
      ["Tomé foi o apóstolo que traiu Jesus.", false],
      ["Salomão escreveu grande parte de Provérbios.", true]
    ],
    mc: [
      ["Quem interpretou os sonhos do faraó?", "José", "Moisés", "Daniel", "Arão"],
      ["Quem era o pai de João Batista?", "Zacarias", "José", "Eli", "Simeão"],
      ["Qual mulher foi juíza de Israel?", "Débora", "Rute", "Ester", "Miriã"],
      ["Quem foi o sucessor de Moisés?", "Josué", "Calebe", "Arão", "Samuel"],
      ["Quem liderou a queda dos muros de Jericó?", "Josué", "Gideão", "Davi", "Sansão"],
      ["Em qual monte Moisés recebeu a Lei?", "Sinai", "Carmelo", "Sião", "Oliveiras"],
      ["Quem foi o primeiro rei de Israel?", "Saul", "Davi", "Salomão", "Samuel"],
      ["Qual evangelista era médico?", "Lucas", "Marcos", "João", "Mateus"],
      ["Quem foi a mãe do profeta Samuel?", "Ana", "Sara", "Raquel", "Lia"],
      ["Qual profeta desafiou os profetas de Baal?", "Elias", "Eliseu", "Isaías", "Jeremias"],
      ["Quantas tribos tinha Israel?", "12", "10", "7", "40"],
      ["Quem foi o pai do rei Davi?", "Jessé", "Obede", "Boaz", "Saul"],
      ["Quem escreveu a maioria das cartas do Novo Testamento?", "Paulo", "Pedro", "João", "Tiago"],
      ["Qual sogra Rute acompanhou?", "Noemi", "Ana", "Sara", "Lia"],
      ["Qual rei mandou Daniel para a cova dos leões?", "Dario", "Nabucodonosor", "Herodes", "Ciro"]
    ]
  },
  dificil: {
    vf: [
      ["Obadias é o menor livro do Antigo Testamento.", true],
      ["Melquisedeque era rei de Salém.", true],
      ["Matusalém viveu 969 anos.", true],
      ["Habacuque escreveu uma carta aos Romanos.", false],
      ["O Evangelho de Marcos é o mais longo dos quatro.", false],
      ["Zaqueu subiu em um sicômoro para ver Jesus.", true],
      ["Jó morava na terra de Uz.", true],
      ["Timóteo foi companheiro de Paulo.", true],
      ["O livro de Ester cita o nome de Deus claramente.", false],
      ["Êutico caiu de uma janela durante a pregação de Paulo.", true],
      ["Neemias reconstruiu os muros de Jerusalém.", true],
      ["Gideão venceu os midianitas com 300 homens.", true],
      ["O livro de Salmos tem 120 capítulos.", false],
      ["Barnabé viajou com Paulo.", true],
      ["Josué foi o primeiro juiz de Israel.", false]
    ],
    mc: [
      ["Quantos capítulos tem o livro de Salmos?", "150", "100", "120", "66"],
      ["Em qual livro está o versículo \"Jesus chorou\"?", "João", "Lucas", "Mateus", "Marcos"],
      ["Quem foi o pai de Matusalém?", "Enoque", "Lameque", "Noé", "Sete"],
      ["Qual profeta viu serafins no templo?", "Isaías", "Jeremias", "Ezequiel", "Amós"],
      ["Qual rei sonhou com uma grande estátua?", "Nabucodonosor", "Dario", "Belsazar", "Ciro"],
      ["Qual sacerdote criou o jovem Samuel?", "Eli", "Zadoque", "Arão", "Abiatar"],
      ["Qual é a carta de Paulo mais curta?", "Filemom", "Tito", "Filipenses", "Colossenses"],
      ["Quantos livros tem o Antigo Testamento?", "39", "27", "46", "66"],
      ["Em qual ilha João recebeu o Apocalipse?", "Patmos", "Creta", "Malta", "Chipre"],
      ["Quem entrou na fornalha com Sadraque?", "Mesaque e Abede-Nego", "Daniel e José", "Pedro e João", "Ló e Noé"],
      ["Qual profeta se casou com Gômer?", "Oseias", "Joel", "Amós", "Miqueias"],
      ["Quantas moedas de prata Judas recebeu?", "30", "20", "12", "10"],
      ["Em qual monte a arca de Noé pousou?", "Ararate", "Sinai", "Hermom", "Nebo"],
      ["Qual apóstolo era chamado Dídimo?", "Tomé", "Pedro", "Filipe", "Tiago"],
      ["Quem escreveu Lamentações, segundo a tradição?", "Jeremias", "Isaías", "Ezequiel", "Daniel"]
    ]
  }
};


/* ===== PERGUNTAS EXTRAS: +15 V/F e +15 alternativas em cada nível ===== */
PERGUNTAS.facil.vf.push(
  ["Jesus foi batizado no rio Jordão.", true],
  ["Eva foi criada a partir da costela de Adão.", true],
  ["No dilúvio, choveu 40 dias e 40 noites.", true],
  ["Pedro era um dos apóstolos de Jesus.", true],
  ["Jesus multiplicou cinco pães e dois peixes.", true],
  ["A Bíblia é dividida em Antigo e Novo Testamento.", true],
  ["Caim era irmão de Abel.", true],
  ["Jesus foi colocado numa manjedoura ao nascer.", true],
  ["Moisés nasceu em uma família egípcia.", false],
  ["Abraão foi o pai de Isaque.", true],
  ["O gigante Golias era amigo de Davi.", false],
  ["No primeiro dia da criação, Deus criou a luz.", true],
  ["O Sermão do Monte foi pregado por Pedro.", false],
  ["Jesus morreu na cruz.", true],
  ["O apóstolo João escreveu o Apocalipse.", true]
);
PERGUNTAS.facil.mc.push(
  ["Quem foi a esposa de Abraão?", "Sara", "Rebeca", "Raquel", "Lia"],
  ["Em qual rio Jesus foi batizado?", "Jordão", "Nilo", "Eufrates", "Tigre"],
  ["Quantos dias choveu no dilúvio?", "40", "7", "12", "100"],
  ["Qual era a profissão de Pedro?", "Pescador", "Carpinteiro", "Médico", "Soldado"],
  ["Qual era a profissão de José, pai de Jesus?", "Carpinteiro", "Pescador", "Pastor", "Soldado"],
  ["Quem foi a mãe de Jesus?", "Maria", "Marta", "Isabel", "Ana"],
  ["Quem encontrou o bebê Moisés no rio?", "A filha do faraó", "Miriã", "Sara", "Débora"],
  ["Quem foi o pai de Isaque?", "Abraão", "Jacó", "Noé", "Ló"],
  ["Qual ave Noé soltou da arca?", "Pomba", "Águia", "Coruja", "Pardal"],
  ["Quantos mandamentos Deus deu a Moisés?", "10", "7", "12", "5"],
  ["Quem foi a esposa de Isaque?", "Rebeca", "Sara", "Raquel", "Lia"],
  ["Qual era o nome do gigante derrotado por Davi?", "Golias", "Sansão", "Ló", "Nimrode"],
  ["Em que dia da semana Jesus ressuscitou?", "Domingo", "Sábado", "Sexta", "Quarta"],
  ["Quem abriu o Mar Vermelho com a ajuda de Deus?", "Moisés", "Josué", "Elias", "Arão"],
  ["Como se chamava o jardim onde viveram Adão e Eva?", "Éden", "Getsêmani", "Gósen", "Canaã"]
);
PERGUNTAS.medio.vf.push(
  ["Jonas pregou na cidade de Nínive.", true],
  ["Rebeca foi esposa de Jacó.", false],
  ["Paulo antes se chamava Saulo.", true],
  ["Herodes mandou matar os meninos de Belém.", true],
  ["Raquel foi esposa de Jacó.", true],
  ["Samuel ungiu Davi como rei.", true],
  ["Pedro andou sobre as águas ao encontro de Jesus.", true],
  ["Maria Madalena viu Jesus ressuscitado.", true],
  ["O Salmo 23 começa com \"O Senhor é o meu pastor\".", true],
  ["Moisés morreu sem entrar na Terra Prometida.", true],
  ["Abraão nasceu em Ur dos caldeus.", true],
  ["Barrabás foi solto no lugar de Jesus.", true],
  ["O Pentecostes aconteceu antes da ressurreição de Jesus.", false],
  ["Os israelitas atravessaram o rio Jordão a pé enxuto.", true],
  ["Caim era pastor de ovelhas e Abel era lavrador.", false]
);
PERGUNTAS.medio.mc.push(
  ["Quem foi o filho mais novo de Jacó?", "Benjamim", "José", "Judá", "Rúben"],
  ["Quem foi o homem mais forte da Bíblia?", "Sansão", "Golias", "Saul", "Gideão"],
  ["Quem traiu Sansão?", "Dalila", "Jezabel", "Ester", "Raabe"],
  ["Qual rei foi casado com Jezabel?", "Acabe", "Davi", "Saul", "Jeú"],
  ["Quem escreveu a maior parte dos Salmos?", "Davi", "Moisés", "Asafe", "Salomão"],
  ["Quem ajudou Jesus a carregar a cruz?", "Simão de Cirene", "José de Arimateia", "Barrabás", "Nicodemos"],
  ["Quem pediu o corpo de Jesus para sepultá-lo?", "José de Arimateia", "Pilatos", "Pedro", "Tomé"],
  ["Qual profeta foi sucedido por Eliseu?", "Elias", "Samuel", "Natã", "Isaías"],
  ["Qual cidade foi destruída junto com Sodoma?", "Gomorra", "Nínive", "Jericó", "Babel"],
  ["Quem foi a esposa de Boaz?", "Rute", "Noemi", "Ester", "Ana"],
  ["Qual apóstolo duvidou da ressurreição?", "Tomé", "Filipe", "André", "Mateus"],
  ["Qual rei mandou matar os meninos de Belém?", "Herodes", "Pilatos", "Nero", "Saul"],
  ["Qual governador romano condenou Jesus?", "Pilatos", "Herodes", "Félix", "Festo"],
  ["Quem escondeu os espias em Jericó?", "Raabe", "Rute", "Débora", "Ester"],
  ["Qual livro vem logo depois de Salmos?", "Provérbios", "Jó", "Isaías", "Eclesiastes"]
);
PERGUNTAS.dificil.vf.push(
  ["Eclesiastes é atribuído a Salomão.", true],
  ["Jonas fugiu em direção a Társis.", true],
  ["Matias foi escolhido para ocupar o lugar de Judas.", true],
  ["Ezequiel viu um vale de ossos secos.", true],
  ["Daniel foi levado cativo para o Egito.", false],
  ["Esdras era sacerdote e escriba.", true],
  ["O Evangelho de João começa com \"No princípio era o Verbo\".", true],
  ["Lameque foi o pai de Moisés.", false],
  ["O livro de Hebreus tem Paulo como autor declarado no texto.", false],
  ["Estêvão foi o primeiro mártir cristão.", true],
  ["Jeremias é conhecido como o profeta chorão.", true],
  ["O rei Josias encontrou o livro da Lei no templo.", true],
  ["Jó teve sete filhos e três filhas.", true],
  ["Abraão morreu com 175 anos.", true],
  ["A morte de Moisés é relatada no livro de Levítico.", false]
);
PERGUNTAS.dificil.mc.push(
  ["Quantos livros tem o Novo Testamento?", "27", "39", "66", "22"],
  ["Quem foi o primeiro rei de Judá após a divisão do reino?", "Roboão", "Jeroboão", "Acabe", "Asa"],
  ["Qual profeta recebeu ordem de comer um rolo?", "Ezequiel", "Jeremias", "Daniel", "Oseias"],
  ["Quem foi a mãe de Timóteo?", "Eunice", "Lídia", "Priscila", "Dorcas"],
  ["Quem era o sumo sacerdote no julgamento de Jesus?", "Caifás", "Eli", "Zadoque", "Arão"],
  ["Quem ficou cego a caminho de Damasco?", "Saulo (Paulo)", "Pedro", "Barnabé", "Silas"],
  ["Como se chamava a esposa de Zacarias?", "Isabel", "Ana", "Maria", "Marta"],
  ["Qual patriarca lutou com um anjo?", "Jacó", "Isaque", "Abraão", "Ló"],
  ["Qual carta de Paulo fala do escravo Onésimo?", "Filemom", "Tito", "Gálatas", "Efésios"],
  ["Quantos anos durou o cativeiro na Babilônia, segundo Jeremias?", "70", "40", "50", "100"],
  ["Qual juiz fez um voto que envolveu sua filha?", "Jefté", "Gideão", "Sansão", "Eli"],
  ["Qual profeta viu rodas e seres viventes?", "Ezequiel", "Isaías", "Joel", "Naum"],
  ["Qual rainha visitou o rei Salomão?", "A rainha de Sabá", "Jezabel", "Ester", "Atalia"],
  ["Qual é o capítulo mais longo da Bíblia?", "Salmos 119", "Salmos 23", "João 3", "Gênesis 1"],
  ["Qual profeta anunciou que o Messias nasceria em Belém?", "Miqueias", "Naum", "Sofonias", "Ageu"]
);

const EMOJIS = ["🕊️", "🌈", "⛵", "🦁", "🐑", "⭐", "🌅", "🍇", "🔥", "👑", "🏔️", "🌿", "✝️", "📜", "🙏"];
const PERGUNTAS_POR_JOGO = 10;

/* ===== 2. VARIÁVEIS DO JOGO ===== */
let nick = "", lista = [], atual = 0, acertos = 0, erros = 0, nivelEscolhido = "";

/* Atalho para pegar elementos do HTML pelo id */
const $ = (id) => document.getElementById(id);

/* ===== 3. FUNÇÕES AUXILIARES ===== */
// Mostra uma tela e esconde as outras
function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa"));
  $(id).classList.add("ativa");
}

// Embaralha uma lista (usado nas perguntas e nas alternativas)
function embaralhar(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// Monta a lista de perguntas do nível escolhido
function montarPerguntas(nivel) {
  const niveis = nivel === "variado" ? ["facil", "medio", "dificil"] : [nivel === "medio" ? "medio" : nivel];
  let todas = [];
  niveis.forEach((n) => {
    const p = PERGUNTAS[n];
    p.vf.forEach((q) => todas.push({ tipo: "vf", texto: q[0], certa: q[1] }));
    p.mc.forEach((q) => todas.push({ tipo: "mc", texto: q[0], certa: q[1], opcoes: q.slice(1) }));
  });
  return embaralhar(todas).slice(0, PERGUNTAS_POR_JOGO);
}

/* ===== 4. TELA 1: CADASTRO ===== */
$("btn-comecar").addEventListener("click", () => {
  const valor = $("campo-nick").value.trim();
  if (valor.length < 2) { $("erro-nick").textContent = "Escreva um nickname com pelo menos 2 letras."; return; }
  nick = valor;
  $("erro-nick").textContent = "";
  $("ola-nick").textContent = nick;
  mostrarTela("tela-nivel");
});

/* ===== 5. TELA 2: NÍVEL ===== */
document.querySelectorAll(".nivel").forEach((botao) => {
  botao.addEventListener("click", () => {
    nivelEscolhido = botao.dataset.nivel;
    lista = montarPerguntas(nivelEscolhido);
    atual = 0; acertos = 0; erros = 0;
    mostrarTela("tela-quiz");
    mostrarPergunta();
  });
});

/* ===== 6. TELA 3: PERGUNTAS ===== */
function mostrarPergunta() {
  const p = lista[atual];
  $("contador").textContent = "Pergunta " + (atual + 1) + " de " + lista.length;
  $("progresso").style.width = (atual / lista.length) * 100 + "%";
  $("emoji-pergunta").textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  $("texto-pergunta").textContent = p.texto;
  $("feedback").textContent = "";
  $("respostas").innerHTML = "";

  // Verdadeiro/Falso tem 2 botões; alternativas têm 4 (a, b, c, d)
  const opcoes = p.tipo === "vf" ? [true, false] : embaralhar(p.opcoes);
  opcoes.forEach((op, i) => {
    const b = document.createElement("button");
    b.className = "botao";
    b.textContent = p.tipo === "vf" ? (op ? "✅ Verdadeiro" : "❌ Falso") : "abcd"[i] + ") " + op;
    b.addEventListener("click", () => responder(b, op === p.certa));
    $("respostas").appendChild(b);
  });
}

function responder(botaoClicado, acertou) {
  // Trava todos os botões para não responder duas vezes
  document.querySelectorAll("#respostas .botao").forEach((b) => (b.disabled = true));
  botaoClicado.classList.add(acertou ? "certo" : "errado");
  if (acertou) { acertos++; $("feedback").textContent = "🎉 Acertou!"; }
  else { erros++; $("feedback").textContent = "😅 Errou! Mostrando a certa..."; destacarCerta(); }
  setTimeout(() => {
    atual++;
    atual < lista.length ? mostrarPergunta() : mostrarResultado();
  }, 1400);
}

// Pinta de verde o botão da resposta correta quando o usuário erra
function destacarCerta() {
  const p = lista[atual];
  document.querySelectorAll("#respostas .botao").forEach((b) => {
    const t = b.textContent;
    const ehCerta = p.tipo === "vf" ? t.includes(p.certa ? "Verdadeiro" : "Falso") : t.endsWith(") " + p.certa);
    if (ehCerta) b.classList.add("certo");
  });
}

/* ===== 7. TELA 4: RESULTADO E HISTÓRICO (localStorage) ===== */
function lerHistorico() {
  return JSON.parse(localStorage.getItem("biblianometro") || "[]");
}

function mostrarResultado() {
  // Salva o resultado no navegador (continua lá mesmo depois de fechar a página)
  const historico = lerHistorico();
  historico.push({ nick, acertos, erros, nivel: nivelEscolhido });
  localStorage.setItem("biblianometro", JSON.stringify(historico));

  $("titulo-resultado").textContent = acertos >= 7 ? "🏅 Parabéns, " + nick + "!" : "💪 Continue estudando, " + nick + "!";
  $("res-acertos").textContent = acertos;
  $("res-erros").textContent = erros;
  desenharHistorico();
  mostrarTela("tela-resultado");
}

function desenharHistorico() {
  const lista_ = $("lista-historico");
  lista_.innerHTML = "";
  // Ordena do maior para o menor número de acertos e mostra os 10 melhores
  lerHistorico().sort((a, b) => b.acertos - a.acertos).slice(0, 10).forEach((r) => {
    const li = document.createElement("li");
    li.textContent = r.nick + " — " + r.acertos + " acertos, " + r.erros + " erros (" + r.nivel + ")";
    lista_.appendChild(li);
  });
}

$("btn-jogar-de-novo").addEventListener("click", () => mostrarTela("tela-nivel"));
$("btn-limpar").addEventListener("click", () => {
  localStorage.removeItem("biblianometro");
  desenharHistorico();
});
