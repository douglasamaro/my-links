/* base dos protótipos: lê os dados de ../obras.js */
const S = window.SITE, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const P = {
  obras: S.obras, col: S.colecoes[0], ar: S.artista, ct: S.contato || {},
  medida: o => `${o.largura} × ${o.altura} cm`,
  meta: o => [o.ano, o.tecnica, `${o.largura} × ${o.altura} cm`].filter(Boolean).join(' · '),
  status: o => `<span class="st ${esc(o.status)}">${o.status === 'disponivel' ? `Disponível · ${esc(o.preco || 'Sob consulta')}` : 'Indisponível'}</span>`,
  img: o => '../' + o.img.replace('imagens/', 'imagens/medio/'), // versão leve (1600 px)
  original: o => '../' + o.img,
  interesse: o => o.status !== 'disponivel' ? '' : `<a class="btn" href="mailto:${esc(P.ct.email)}?subject=${encodeURIComponent('Obra: ' + o.titulo)}&body=${encodeURIComponent(`Olá! Tenho interesse na obra "${o.titulo}" (${o.largura} × ${o.altura} cm). Ela ainda está disponível?`)}">Tenho interesse</a>`,
  verso: v => v?.texto ? `<blockquote class="verso">“${esc(v.texto)}”<cite>${esc(v.ref)}</cite></blockquote>` : '',
  topo: () => `<header class="topo"><a class="logo" href="#">${esc(P.ar.nome)}</a><nav><a href="#obras">Obras</a><a href="#sobre">Sobre</a><a href="#contato">Contato</a></nav></header>`,
  sobre: () => `<section class="sobre" id="sobre"><img class="surge" src="../${esc(P.ar.foto)}" alt="Foto de ${esc(P.ar.nome)}" loading="lazy"><div class="surge"><p class="rot">Sobre</p><blockquote class="frase">“${esc(P.ar.frase)}”</blockquote><h3>${esc(P.ar.tecnica?.titulo)}</h3>${(P.ar.tecnica?.texto || []).map(p => `<p>${esc(p)}</p>`).join('')}<p class="assin">${esc(P.ar.nome)}</p></div></section>`,
  contato: () => `<section class="contato" id="contato"><h2>Vamos conversar</h2><p>Para saber mais sobre uma obra, escreva para</p><a class="btn" href="mailto:${esc(P.ct.email)}">${esc(P.ct.email)}</a><p class="mini">Obras originais e assinadas · ${esc(P.ar.nome)}</p></section>`,
  aparecer() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    $$('.surge').forEach(el => io.observe(el));
  }
};
