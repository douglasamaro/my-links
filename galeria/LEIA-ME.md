# Site da galeria: Algo novo

**O único arquivo que você precisa editar é `obras.js`.** Ele guarda textos, coleções,
obras, fotos, preços, contatos e as etapas do processo.

Os outros arquivos:

- `index.html`: a página
- `style.css`: o visual (claro, Instrument Serif)
- `pintura.js`: pinta as imagens provisórias enquanto não há fotos
- `luz.js`: a luz rasante, as transições em pincelada e a lupa (WebGL)
- `comodo.js`: a sala e o quarto ilustrados do "Na parede"
- `galeria.js`: abertura, destaque, salas por coleção e acervo
- `obra.js`: a obra aberta
- `extras.js`: processo, sobre e contato

## Fotos das obras

1. Fotografe de frente, com luz natural e sem flash, e recorte rente à pintura.
2. Salve em `imagens/` (ex.: `imagens/primeira-luz.jpg`, uns 2400 px no lado maior).
3. Em `obras.js`, preencha `img: "imagens/primeira-luz.jpg"`.

A luz rasante funciona com as fotos reais também: o relevo vem da própria imagem.
Se a foto saiu deitada, gire antes de salvar.

## Versículos

Cada obra pode ter `versiculo: { texto: "...", ref: "Salmos 119:105" }`, e cada coleção também
(aparece na entrada da sala).

## Coleções

Em `colecoes`, cada uma tem `nome`, `texto`, `luz` (cor de destaque) e `tom` (cor da parede).
Cada obra diz a qual coleção pertence com `colecao: "id-da-colecao"`.

## Sobre e processo

- `artista.frase`, `artista.historia`, `artista.foto` e `artista.pigmentos`
- `processo`: cinco etapas. Coloque `img` com fotos reais quando tiver.

## Contato

Com `contato.whatsapp` preenchido (só números, com 55 e DDD), o botão "Tenho interesse"
abre a conversa já escrita. Sem ele, abre um e-mail.

## Ver no computador

Na pasta, rode `python3 -m http.server` e abra http://localhost:8000
