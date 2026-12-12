/* =========================================================================
   ESTE É O ÚNICO ARQUIVO QUE VOCÊ PRECISA EDITAR.
   Textos, coleções, obras, fotos, preços e contatos ficam todos aqui.

   FOTOS DAS OBRAS
   1. Fotografe cada tela de frente, com luz natural e sem flash.
   2. Recorte rente à pintura (sem parede em volta).
   3. Salve na pasta "imagens" (ex.: imagens/primeira-luz.jpg).
   4. Preencha  img: "imagens/primeira-luz.jpg"  na obra.
   Enquanto "img" estiver vazio, o site pinta uma imagem provisória
   com o "tipo" e a "paleta" da obra.
   ========================================================================= */

window.SITE = {
  artista: {
    nome: "Douglas Amaro",
    foto: "", // ex.: "imagens/eu.jpg"
    // TEXTO PROVISÓRIO: troque pelo seu
    frase: "Eu pinto para lembrar que a luz sempre volta.",
    historia: [
      "Este espaço é para a sua história: onde você cresceu, quando começou a pintar e o que te faz voltar para a tela todos os dias.",
      "Assim que você me mandar o seu texto, ele entra aqui."
    ],
    cidade: "",
    desde: "",
    // seus pigmentos preferidos (aparecem como manchas de tinta no "Sobre")
    pigmentos: [
      ["Amarelo de Nápoles", "#f6d48b"],
      ["Rosa quinacridona", "#ee7d8f"],
      ["Azul cerúleo", "#6fb0de"],
      ["Verde cinábrio claro", "#9cc97f"],
      ["Laranja cádmio", "#f59a55"],
      ["Branco de titânio", "#fbfaf6"]
    ]
  },

  contato: {
    whatsapp: "",            // só números, com DDI e DDD. ex.: "5511999998888"
    instagram: "",           // ex.: "seuperfil" (sem @)
    email: "douglasamarolaurindo@gmail.com"
  },

  destaque: "jesus-no-barco",  // id da obra que abre o site

  /* Cada coleção é uma "sala" da galeria. versiculo (opcional) aparece na entrada da sala.
     luz: cor da luz da sala (detalhes e pincelada de entrada)
     tom: cor clara da parede quando você está nessa sala */
  colecoes: [
    { id: "algo-novo", nome: "Algo novo", luz: "#eba938", tom: "#fbf2de",
      versiculo: { texto: "Eis que farei uma coisa nova, e, agora, sairá à luz.", ref: "Isaías 43:19" },
      texto: "Minha primeira coleção. Cinco telas sobre esperança, do barco à deriva às flores que brotam do vaso, cada uma com uma passagem bíblica." },
    { id: "depois-da-chuva", nome: "Depois da chuva", luz: "#5f9fd3", tom: "#ebf3fa",
      texto: "O ar lavado, o mar mais calmo, o céu limpo. Telas sobre o alívio." },
    { id: "respiro", nome: "Respiro", luz: "#e9806e", tom: "#fcebe6",
      texto: "Campos de cor para olhar devagar e respirar junto." }
  ],

  /* status: "disponivel" | "reservada" | "vendida"
     preco:  número em reais (ex.: 5800) ou texto (ex.: "Sob consulta")
     link:   opcional: link de pagamento (Mercado Pago, PagSeguro, Stripe…)
     tipo e paleta só servem para a imagem provisória.
     tipo: "aurora" | "mar" | "flor" | "campo" | "abstrato"
     versiculo: opcional: { texto: "...", ref: "Livro 1:2" } aparece junto da obra
     ano: pode ficar vazio ("") se não quiser mostrar */
  obras: [
    /* ----- Algo novo: a primeira coleção (obras reais) -----
       CONFIRA: tamanho em cm, ano, técnica, preço e status de cada uma. */
    { id: "a-deriva", colecao: "algo-novo", titulo: "À deriva", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/a-deriva.jpg", link: "",
      versiculo: { texto: "A qual temos como âncora da alma, segura e firme.", ref: "Hebreus 6:19" },
      texto: "Um barco sozinho, um céu em brasa e um mar escuro. Mesmo à deriva, quem tem esperança tem onde se firmar.",
      tipo: "mar", paleta: ["#c98a52", "#f0c49a", "#f3c35b", "#2f4f7a", "#d2552e"] },
    { id: "jesus-no-barco", colecao: "algo-novo", titulo: "Jesus no barco", ano: "",
      largura: 30, altura: 20, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/jesus-no-barco.jpg", link: "",
      versiculo: { texto: "E ele, despertando, repreendeu o vento e disse ao mar: Cala-te, aquieta-te. E o vento se aquietou, e houve grande bonança.", ref: "Marcos 4:39" },
      texto: "A tempestade é real, e as ondas também. Mas a luz já está rompendo as nuvens, porque ele está no barco.",
      tipo: "mar", paleta: ["#9aa3a8", "#ece2a8", "#f2e7b0", "#2f6b6a", "#6b4a3a"] },
    { id: "lampada", colecao: "algo-novo", titulo: "Lâmpada para os meus pés", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/lampada.jpg", link: "",
      versiculo: { texto: "Lâmpada para os meus pés é tua palavra, e luz para o meu caminho.", ref: "Salmos 119:105" },
      texto: "Uma lamparina de barro e uma chama do tamanho de um grão. Ela não ilumina a casa inteira, só o próximo passo. E o próximo passo basta.",
      tipo: "abstrato", paleta: ["#4a3a33", "#c4cde0", "#e8d24a", "#6b7a1e", "#2d221d"] },
    { id: "alabastro", colecao: "algo-novo", titulo: "Alabastro", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/alabastro-vaso.jpg", link: "",
      versiculo: { texto: "E encheu-se a casa do cheiro do unguento.", ref: "João 12:3" },
      texto: "O vaso guardava o perfume mais precioso da casa. Quebrado aos pés de Jesus, encheu tudo de aroma. Nada que é entregue a ele se perde.",
      tipo: "abstrato", paleta: ["#5a2a24", "#e6c08c", "#efe1c5", "#b8b2ab", "#3e1d19"] },
    { id: "alabastro-em-flor", colecao: "algo-novo", titulo: "Alabastro em flor", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/alabastro-flor.jpg", link: "",
      versiculo: { texto: "Porque eis que passou o inverno; a chuva cessou e se foi; aparecem as flores na terra.", ref: "Cantares 2:11-12" },
      texto: "Do mesmo vaso, agora, brotam flores. Depois do inverno, sempre vem algo novo.",
      tipo: "flor", paleta: ["#4a2622", "#efc7c8", "#d9a35c", "#3d9a4a", "#c9c4bc"] },

    /* ----- coleções de exemplo (pinturas provisórias): apague quando quiser ----- */
    { id: "depois-da-chuva", colecao: "depois-da-chuva", titulo: "Depois da chuva", ano: 2026,
      largura: 100, altura: 70, tecnica: "Óleo sobre tela", preco: 4900, status: "disponivel", img: "", link: "",
      texto: "O mar fica mais calmo depois da tempestade, e a luz parece mais limpa.",
      tipo: "mar", paleta: ["#b4d2ec", "#eaf0f1", "#fffaf0", "#6ea6c9", "#4a80a3"] },
    { id: "horizonte-aberto", colecao: "depois-da-chuva", titulo: "Horizonte aberto", ano: 2025,
      largura: 150, altura: 60, tecnica: "Óleo sobre tela", preco: 8900, status: "vendida", img: "", link: "",
      texto: "Uma linha longa entre o céu e a água, para lembrar que ainda há muito caminho, e que isso é bom.",
      tipo: "mar", paleta: ["#c6dbf1", "#f8d6cb", "#fff5e6", "#8ab5da", "#5687b2"] },
    { id: "ceu-lavado", colecao: "depois-da-chuva", titulo: "Céu lavado", ano: 2026,
      largura: 90, altura: 90, tecnica: "Óleo sobre tela", preco: 5400, status: "disponivel", img: "", link: "",
      texto: "Azul em cima de azul, e um amarelo que chega no fim, como quem pede licença.",
      tipo: "abstrato", paleta: ["#eaf2f9", "#a9cdea", "#ffffff", "#78aedb", "#f3c768"] },
    { id: "pocas-de-luz", colecao: "depois-da-chuva", titulo: "Poças de luz", ano: 2026,
      largura: 80, altura: 60, tecnica: "Óleo sobre tela", preco: 4200, status: "disponivel", img: "", link: "",
      texto: "O campo ainda molhado, e o céu inteiro refletido no chão.",
      tipo: "campo", paleta: ["#cfe4f4", "#eef4ea", "#fffbe8", "#91c2a2", "#6aa2c8"] },

    { id: "respiro", colecao: "respiro", titulo: "Respiro", ano: 2026,
      largura: 90, altura: 120, tecnica: "Óleo sobre tela", preco: 6500, status: "disponivel", img: "", link: "",
      texto: "Campos de cor que pedem silêncio. Uma pintura para olhar devagar, de preferência de manhã.",
      tipo: "abstrato", paleta: ["#f8efe5", "#f3a390", "#f8cf88", "#9fbcd8", "#e8786b"] },
    { id: "ainda-ha-tempo", colecao: "respiro", titulo: "Ainda há tempo", ano: 2026,
      largura: 80, altura: 80, tecnica: "Óleo sobre tela", preco: 5200, status: "disponivel", img: "", link: "",
      texto: "Uma flor acesa no meio do dia. Pintei esta quando precisava acreditar nisso.",
      tipo: "flor", paleta: ["#fbe9e1", "#f5cfc2", "#ffd27a", "#fb876a", "#78a78a"] },
    { id: "tarde-mansa", colecao: "respiro", titulo: "Tarde mansa", ano: 2025,
      largura: 100, altura: 80, tecnica: "Óleo sobre tela", preco: 5600, status: "disponivel", img: "", link: "",
      texto: "A hora em que tudo fica rosado e ninguém tem pressa de ir embora.",
      tipo: "abstrato", paleta: ["#fdf0e5", "#f8c1a6", "#fff6e8", "#ea9a8e", "#b9a7cc"] },
    { id: "jardim-de-dentro", colecao: "respiro", titulo: "Jardim de dentro", ano: 2026,
      largura: 50, altura: 70, tecnica: "Óleo sobre tela", preco: 2900, status: "disponivel", img: "", link: "",
      texto: "O que a gente cultiva quando ninguém está olhando.",
      tipo: "flor", paleta: ["#eef4e5", "#d9e9cc", "#fff0a6", "#f48e8e", "#5f9c77"] }
  ],

  /* "Uma tela nascendo": as etapas. img é opcional:
     coloque fotos reais do seu processo quando tiver. */
  processo: [
    { nome: "Linho cru", img: "", texto: "Tudo começa com o tecido esticado no chassi e preparado com gesso, camada por camada, até ficar pronto para receber a tinta." },
    { nome: "Esboço", img: "", texto: "Com carvão, desenho só o essencial: onde fica o horizonte, de onde vem a luz, onde o olho vai descansar." },
    { nome: "Camadas", img: "", texto: "As primeiras massas de cor entram largas e ralas. Cada camada precisa secar antes da próxima. Às vezes são semanas." },
    { nome: "Detalhes", img: "", texto: "Pincéis menores, tinta mais grossa. É aqui que a tela ganha textura, relevo e brilho." },
    { nome: "Verniz", img: "", texto: "Meses depois, o verniz protege a pintura e devolve a profundidade das cores. Passe a luz e veja o brilho." }
  ]
};
