/* A obra aberta: o quadro voa até a tela cheia, a próxima é pintada por cima,
   "De perto" (lupa) e "Na parede" (sala ou quarto em escala real). */
{
const A = window.A, S = window.SITE, $ = A.$, $$ = A.$$, esc = A.esc;
if (!window.gsap) { A.abrir = () => {}; }
else {
const palco = $('#palco'), ui = $('#palco-ui'), tela = $('#tela-aberta'), cv = $('#gl'), comodoEl = $('#comodo');
const lista = A.obras, D = A.reduz ? 0 : 1;
const plano = A.plano(tela, { camada: 1, luzMin: 1, hide: true });
let atual = 0, aberto = false, ocupado = false, modo = 'ver', lupa = false, escondido = null, comodo = null, origem = null;
ui.setAttribute('role', 'dialog'); ui.setAttribute('aria-modal', 'true'); ui.setAttribute('aria-labelledby', 'f-titulo');

const letras = t => t.split(' ').map(w => `<span class="w" style="display:inline-block;white-space:nowrap">${[...w].map(l => `<span class="l">${esc(l)}</span>`).join('')}</span>`).join(' ');
A.linkContato = msg => {
  const c = S.contato || {};
  if (c.whatsapp) return 'https://wa.me/' + c.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  if (c.email) return 'mailto:' + c.email + '?subject=' + encodeURIComponent('Obras') + '&body=' + encodeURIComponent(msg);
  return '#contato';
};
const dica = t => { const d = $('#dica'); if (t) d.textContent = t; d.classList.toggle('on', !!t); };
const visivel = el => { const r = el.getBoundingClientRect(); return r.width > 4 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; };

function caixa(o) {
  const W = innerWidth, H = innerHeight, mob = W < 900;
  const a = mob ? { x: 20, y: 74, w: W - 40, h: H * .54 - 84 } : { x: W * .06, y: H * .1, w: W * .5, h: H * .8 };
  const r = o.largura / o.altura; let w = a.w, h = w / r; if (h > a.h) { h = a.h; w = h * r; }
  return { x: a.x + (a.w - w) / 2, y: a.y + (a.h - h) / 2, w, h };
}
function naParede(o) {
  const q = comodo.quadro(o.largura, o.altura), r = comodoEl.getBoundingClientRect();
  return { x: r.left + q.x, y: r.top + q.y, w: q.w, h: q.h };
}
const lugar = () => modo === 'parede' ? naParede(lista[atual]) : caixa(lista[atual]);

function preencher(o) {
  const c = A.colDe(o.colecao);
  const fc = $('#f-col'); fc.textContent = c ? `Coleção ${c.nome}` : ''; fc.style.setProperty('--c', c?.luz || '#ccc');
  $('#f-meta').textContent = [o.ano, o.tecnica, A.medida(o)].filter(Boolean).join(' · ');
  const fv = $('#f-verso'); fv.hidden = !o.versiculo?.texto;
  if (o.versiculo?.texto) fv.innerHTML = `“${esc(o.versiculo.texto)}”<cite>${esc(o.versiculo.ref || '')}</cite>`;
  $('#f-preco').textContent = A.linhaStatus(o);
  $('#f-texto').textContent = o.texto || '';
  const vendida = o.status === 'vendida';
  const bi = $('#b-interesse');
  bi.hidden = vendida;
  bi.href = A.linkContato(`Olá! Tenho interesse na obra "${o.titulo}" (${A.medida(o)}${A.ano(o)}). Ela ainda está disponível?`);
  const bc = $('#b-comprar'); bc.hidden = !(o.link && o.status === 'disponivel'); if (o.link) bc.href = o.link;
  const ct = S.contato || {};
  $('#f-contato').textContent = !vendida && !ct.whatsapp && ct.email ? `Ou escreva para ${ct.email}` : '';
  $('#contador').textContent = `${atual + 1} / ${lista.length}`;
  palco.style.setProperty('--pal', A.tomObra(o));
}

A.abrir = (id, src) => {
  if (aberto || ocupado) return;
  const i = lista.findIndex(o => o.id === id); if (i < 0) return;
  const o = lista[i], ps = A.planoDe.get(src);
  aberto = ocupado = true; atual = i; origem = src; modo = 'ver';
  A.lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  palco.hidden = ui.hidden = false; cv.classList.add('alto');
  preencher(o);
  $('#f-titulo').innerHTML = letras(o.titulo);
  plano.hide = false; plano.mx = 0; plano.tex2 = null; plano.zoom = 0; plano.sai = 0; plano.luzFixa = null;
  if (ps?.src) A.por(plano, ps.src); else A.textura(o, A.TAM).then(s => A.por(plano, s));
  if (ps) { ps.hide = true; escondido = ps; }
  const b = caixa(o), r0 = src.getBoundingClientRect();
  gsap.set(tela, { width: b.w, height: b.h });
  gsap.timeline({ onComplete: () => { ocupado = false; $('#fechar').focus({ preventScroll: true }); } })
    .fromTo(palco, { opacity: 0 }, { opacity: 1, duration: .7 * D }, 0)
    .to(A.gl, { fundo: 0, duration: .7 * D }, 0)
    .fromTo(tela, { x: r0.left, y: r0.top, scaleX: r0.width / b.w, scaleY: r0.height / b.h },
      { x: b.x, y: b.y, scaleX: 1, scaleY: 1, duration: 1.15 * D, ease: 'expo.inOut' }, 0)
    .fromTo(['.fechar', '.ficha > *', '.passos'], { opacity: 0, y: 26 }, { opacity: 1, y: 0, stagger: .05 * D, duration: .7 * D, ease: 'power3.out' }, .55 * D);
};

async function passar(d) {
  if (!aberto || ocupado || modo !== 'ver') return;
  if (lupa) perto(false);
  ocupado = true;
  if (escondido) { escondido.hide = false; escondido = null; }
  atual = (atual + d + lista.length) % lista.length;
  const o = lista[atual];
  const src = await A.textura(o, A.TAM);
  // título letra por letra
  const h = $('#f-titulo');
  gsap.to($$('.l', h), { yPercent: -110 * d, opacity: 0, stagger: .018 * D, duration: .3 * D, ease: 'power2.in', onComplete() {
    h.innerHTML = letras(o.titulo);
    gsap.from($$('.l', h), { yPercent: 110 * d, opacity: 0, stagger: .025 * D, duration: .55 * D, ease: 'power3.out' });
  } });
  gsap.to(['#f-col', '#f-verso', '#f-meta', '#f-preco', '#f-texto'], { opacity: 0, duration: .25 * D, onComplete() {
    preencher(o);
    gsap.to(['#f-col', '#f-verso', '#f-meta', '#f-preco', '#f-texto'], { opacity: 1, stagger: .05 * D, duration: .5 * D });
  } });
  const b = caixa(o);
  gsap.to(tela, { x: b.x, y: b.y, width: b.w, height: b.h, duration: 1.25 * D, ease: 'power3.inOut' });
  await A.trocar(plano, src, 1.35 * D || .01);
  ocupado = false;
}

async function perto(on = !lupa) {
  lupa = on; $('#b-perto').classList.toggle('on', on); palco.classList.toggle('lupa', on);
  if (!A.gl.ok) { dica(on ? 'Arraste o dedo sobre a tela' : ''); return; }
  gsap.to(plano, { zoom: on ? 1 : 0, duration: .45 * D });
  dica(on ? (A.mouse.toque ? 'Arraste o dedo sobre a tela' : 'Passe o cursor sobre a tela para ver a textura') : '');
  const o = lista[atual];
  if (on && !o.img) { const hi = await A.textura(o, 2400); if (lupa && lista[atual] === o && !plano.tex2) A.por(plano, hi); }
}

function parede(on) {
  if (!aberto || ocupado) return;
  if (lupa) perto(false);
  if (!comodo) comodo = A.comodo(comodoEl, 'sala');
  modo = on ? 'parede' : 'ver';
  ui.classList.toggle('na-parede', on); palco.classList.toggle('na-parede', on);
  $('#b-parede').classList.toggle('on', on);
  const o = lista[atual], b = lugar();
  gsap.to(comodoEl, { opacity: on ? 1 : 0, duration: .9 * D });
  gsap.to(tela, { x: b.x, y: b.y, width: b.w, height: b.h, duration: 1.3 * D, ease: 'expo.inOut' });
  plano.luzFixa = on ? comodo.janela() : null; plano.forca = .45;
  legendaParede(o);
}
function legendaParede(o) {
  if (modo !== 'parede') return dica('');
  dica(`${o.titulo}, ${A.medida(o)}, em escala real ${comodo.tipo === 'sala' ? 'sobre um sofá de 2,5 m' : 'sobre uma cama de casal'}`);
}

function fechar() {
  if (!aberto || ocupado) return;
  ocupado = true;
  if (lupa) perto(false);
  if (modo === 'parede') { modo = 'ver'; ui.classList.remove('na-parede'); palco.classList.remove('na-parede'); $('#b-parede').classList.remove('on'); gsap.to(comodoEl, { opacity: 0, duration: .5 * D }); plano.luzFixa = null; dica(''); }
  const o = lista[atual];
  const alvo = $$(`.tela[data-id="${CSS.escape(o.id)}"]`).find(el => !el.closest('#palco,.comodo') && visivel(el));
  const pa = alvo && A.planoDe.get(alvo);
  if (escondido && escondido !== pa) escondido.hide = false;
  const tl = gsap.timeline({ onComplete: fim });
  tl.to(['.fechar', '.ficha', '.passos'], { opacity: 0, duration: .3 * D }, 0);
  if (alvo && pa) {
    pa.hide = true;
    const r = alvo.getBoundingClientRect();
    tl.to(tela, { x: r.left, y: r.top, scaleX: r.width / tela.offsetWidth, scaleY: r.height / tela.offsetHeight, duration: 1 * D, ease: 'expo.inOut' }, 0);
  } else tl.to(plano, { sai: 1, duration: .8 * D, ease: 'power1.in' }, 0);
  tl.to(palco, { opacity: 0, duration: .6 * D }, .4 * D).to(A.gl, { fundo: 1, duration: .6 * D }, .4 * D);
  function fim() {
    if (pa) pa.hide = false;
    escondido = null;
    palco.hidden = ui.hidden = true; cv.classList.remove('alto');
    plano.hide = true; plano.sai = 0; plano.zoom = 0;
    gsap.set(tela, { clearProps: 'transform' });
    gsap.set(['.fechar', '.ficha', '.passos'], { clearProps: 'opacity,transform' });
    document.documentElement.style.overflow = '';
    A.lenis?.start();
    aberto = ocupado = false;
    (alvo || origem)?.focus?.({ preventScroll: true });
  }
}

tela.addEventListener('pointermove', e => {
  if (!lupa || A.gl.ok) return;
  const r = tela.getBoundingClientRect();
  tela.style.setProperty('--ox', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
  tela.style.setProperty('--oy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
});
$('#fechar').addEventListener('click', fechar);
$('#ant').addEventListener('click', () => passar(-1));
$('#prox').addEventListener('click', () => passar(1));
$('#b-perto').addEventListener('click', () => perto());
$('#b-parede').addEventListener('click', () => parede(modo !== 'parede'));
$('#sair-parede').addEventListener('click', () => parede(false));
$$('[data-comodo]').forEach(b => b.addEventListener('click', () => {
  $$('[data-comodo]').forEach(x => x.classList.toggle('on', x === b));
  comodo.trocar(b.dataset.comodo);
  const p = lugar(); gsap.to(tela, { x: p.x, y: p.y, width: p.w, height: p.h, duration: .9 * D, ease: 'power3.inOut' });
  legendaParede(lista[atual]);
}));
addEventListener('keydown', e => {
  if (!aberto) return;
  if (e.key === 'Escape') { if (modo === 'parede') parede(false); else if (lupa) perto(false); else fechar(); }
  else if (e.key === 'ArrowRight') passar(1);
  else if (e.key === 'ArrowLeft') passar(-1);
});
// deslizar o dedo para trocar de obra
let x0 = null;
palco.addEventListener('pointerdown', e => { x0 = lupa ? null : e.clientX; });
palco.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60) passar(dx < 0 ? 1 : -1); });
addEventListener('resize', () => {
  if (!aberto) return;
  if (comodo) { comodo.ajustar(); if (modo === 'parede') plano.luzFixa = comodo.janela(); }
  const b = lugar(); gsap.set(tela, { x: b.x, y: b.y, width: b.w, height: b.h });
});
}
}
