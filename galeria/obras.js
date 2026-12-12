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
    foto: "imagens/artista.jpg",
    frase: "Eu pinto porque a arte é uma expressão da criatividade que o Senhor Deus colocou dentro de cada um de nós.",
    // biografia, em parágrafos, na seção "O pintor"
    bio: [
      "Nascido e criado em Tremembé, sempre cristão, cultivou desde cedo admiração pelas artes: música, pintura, escultura e todo tipo de expressão, mas inicialmente apenas como espectador. Em 2015, teve a oportunidade de experimentar a música de perto, e o glockenspiel conquistou um espaço muito grande em seu coração, assim como a música como um todo, além de alguns traumas de metrônomo.",
      "Desenvolvedor de aplicativos por formação, pôde tocar a alma de várias pessoas por meio de sua profissão. Apesar de atuar na área de tecnologia, usa a arte como escape: a tela como respiro em meio às telas. Decidiu, então, disponibilizar isso para o mundo, para que a mesma esperança, o descanso e a paz que sente ao pintar alcancem aqueles que quiserem sentir esse traço de silêncio."
    ],
    // a técnica, explicada no "Sobre"
    tecnica: {
      titulo: "A técnica: tinta a óleo",
      texto: [
        "A tinta a óleo é pigmento moído em óleo de linhaça. Ela seca devagar, pelo contato com o ar, e isso dá tempo de misturar as cores direto na tela, suavizar uma passagem de luz ou voltar a um detalhe no dia seguinte.",
        "A pintura cresce em camadas: primeiro um esboço e manchas finas, depois camadas cada vez mais encorpadas, cada uma com um pouco mais de óleo que a anterior, para que nada rache com o tempo. Cada camada precisa secar antes da próxima, por isso uma tela pode levar semanas.",
        "É essa construção em camadas que dá ao óleo a profundidade das cores e um brilho que dura gerações."
      ]
    }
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
    { id: "algo-novo", nome: "Surrender", capa: "jesus-no-barco", luz: "#eba938", tom: "#fbf2de",
      versiculo: { texto: "Eis que farei uma coisa nova, e, agora, sairá à luz.", ref: "Isaías 43:19" },
      texto: "A minha primeira coleção não foi algo pensado, com identidade bem estabelecida ou traços bem definidos. Foram apenas eu, um pincel e uma tela, tentando expressar aquilo que estava dentro de mim, e cada obra reflete isso: eu estava rendido, ouvindo a voz do Senhor e descansando em cada uma das telas." }
  ],

  /* status: "disponivel" | "reservada" | "vendida"
     preco:  número em reais (ex.: 5800) ou texto (ex.: "Sob consulta")
     link:   opcional: link de pagamento (Mercado Pago, PagSeguro, Stripe…)
     tipo e paleta só servem para a imagem provisória.
     tipo: "aurora" | "mar" | "flor" | "campo" | "abstrato"
     versiculo: opcional: { texto: "...", ref: "Livro 1:2" } aparece junto da obra
     ano: pode ficar vazio ("") se não quiser mostrar */
  obras: [
    /* ----- Surrender: a primeira coleção (obras reais) -----
       CONFIRA: tamanho em cm, ano, técnica, preço e status de cada uma. */
    { id: "a-deriva", colecao: "algo-novo", titulo: "À deriva", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "disponivel",
      img: "imagens/a-deriva.jpg", link: "",
      versiculo: { texto: "A qual temos como âncora da alma, segura e firme.", ref: "Hebreus 6:19" },
      texto: "Um barco sozinho, um céu em brasa e um mar escuro.",
      tipo: "mar", paleta: ["#c98a52", "#f0c49a", "#f3c35b", "#2f4f7a", "#d2552e"] },
    { id: "jesus-no-barco", colecao: "algo-novo", titulo: "Jesus no barco", ano: "",
      largura: 30, altura: 20, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "indisponivel",
      img: "imagens/jesus-no-barco.jpg", link: "",
      versiculo: { texto: "E ele, despertando, repreendeu o vento e disse ao mar: Cala-te, aquieta-te. E o vento se aquietou, e houve grande bonança.", ref: "Marcos 4:39" },
      texto: "Numa tempestade, é inevitável olharmos para os raios que cortam o céu, os ventos que atravessam as velas ou a violência do mar. Mas Jesus nos convida a entregar o controle a Ele, pois, sem Ele, até numa calmaria um barco pode naufragar.",
      tipo: "mar", paleta: ["#9aa3a8", "#ece2a8", "#f2e7b0", "#2f6b6a", "#6b4a3a"] },
    { id: "lampada", colecao: "algo-novo", titulo: "Lâmpada", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "indisponivel",
      img: "imagens/lampada.jpg", link: "",
      versiculo: { texto: "Mas as prudentes levaram azeite em suas vasilhas, com as suas lâmpadas.", ref: "Mateus 25:4" },
      texto: "A lâmpada acesa sem óleo transbordando é um convite a nos lembrarmos de que sempre há mais: há mais para conhecer da Palavra, há mais para aprofundar no relacionamento com Deus, há mais para viver. O relacionamento com Jesus não é uma meta que batemos e deixamos de lado. À medida que fazemos brilhar a chama que há em nós, precisamos estar sempre abastecidos de óleo, pois a chama que hoje queima, amanhã, sem óleo, se apaga.",
      tipo: "abstrato", paleta: ["#4a3a33", "#c4cde0", "#e8d24a", "#6b7a1e", "#2d221d"] },
    { id: "alabastro", colecao: "algo-novo", titulo: "Vaso de Alabastro", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "indisponivel",
      img: "imagens/alabastro-vaso.jpg", link: "",
      versiculo: { texto: "E encheu-se a casa do cheiro do unguento.", ref: "João 12:3" },
      texto: "É curioso um vaso de alabastro feito de barro, sendo que o alabastro é pedra. Mas o Senhor trocou o nosso coração de pedra por um de carne. O valor do alabastro é alto, mas o valor de ser moldado constantemente pelas mãos do Oleiro é imensurável. Nosso valor não está apenas no que carregamos, mas nas mãos que nos formaram do pó da terra.",
      tipo: "abstrato", paleta: ["#5a2a24", "#e6c08c", "#efe1c5", "#b8b2ab", "#3e1d19"] },
    { id: "alabastro-em-flor", colecao: "algo-novo", titulo: "Flor de Nardo", ano: "",
      largura: 20, altura: 30, tecnica: "Óleo sobre tela", preco: "Sob consulta", status: "indisponivel",
      img: "imagens/alabastro-flor.jpg", link: "",
      versiculo: { texto: "Porque eis que passou o inverno; a chuva cessou e se foi; aparecem as flores na terra.", ref: "Cantares 2:11-12" },
      texto: "A flor que ainda não brotou, a promessa que ainda não se cumpriu, a resposta que ainda não chegou. O perfume que esse botão vai produzir, por mais valioso que seja, não está imune ao processo do tempo: ele não tem o poder de acelerar nem de atrasar o curso natural da sua vida.",
      tipo: "flor", paleta: ["#4a2622", "#efc7c8", "#d9a35c", "#3d9a4a", "#c9c4bc"] }
  ],

  /* "Uma tela nascendo": as etapas. img é opcional:
     coloque fotos reais do seu processo quando tiver. */
  processo: [
    { nome: "Linho cru", img: "", texto: "Tudo começa com o tecido esticado no chassi e preparado com gesso, camada por camada, até ficar pronto para receber a tinta." },
    { nome: "Esboço", img: "", texto: "Com carvão, desenho só o essencial: onde fica o horizonte, de onde vem a luz, onde o olho vai descansar." },
    { nome: "Camadas", img: "", texto: "As primeiras massas de cor entram largas e ralas. Cada camada precisa secar antes da próxima. Às vezes são semanas." },
    { nome: "Detalhes", img: "", texto: "Pincéis menores, tinta mais grossa. É aqui que a tela ganha textura, relevo e brilho." },
    { nome: "Verniz", img: "", texto: "Meses depois, o verniz protege a pintura e devolve a profundidade das cores." }
  ]
};
