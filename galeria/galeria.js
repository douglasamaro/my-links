/* A galeria: abertura, destaque, salas por coleção, parede que se tinge e acervo. */
{
const A = window.A, S = window.SITE, root = document.documentElement;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const temGsap = !!(window.gsap && window.ScrollTrigger && window.Flip);
const anima = temGsap && !A.reduz;
if (!anima) root.classList.add('sem-anim');
const pinar = anima && !A.toque; // só no computador: seções que prendem a tela e rolagem suave
if (A.toque) root.classList.add('toque');
if (temGsap) { gsap.registerPlugin(ScrollTrigger, Flip); ScrollTrigger.config({ ignoreMobileResize: true }); }
A.esc = esc; A.anima = anima; A.$ = $; A.$$ = $$;

/* dados e formatos */
const cols = S.colecoes || [];
const colDe = id => cols.find(c => c.id === id) || cols[0];
const obras = cols.flatMap(c => S.obras.filter(o => o.colecao === c.id)).concat(S.obras.filter(o => !cols.some(c => c.id === o.colecao)));
A.colDe = colDe; A.obras = obras; A.obra = id => obras.find(o => o.id === id);
A.preco = o => typeof o.preco === 'number' ? 'R$ ' + o.preco.toLocaleString('pt-BR') : (o.preco || 'Sob consulta');
A.statusTxt = o => ({ disponivel: 'Disponível', reservada: 'Reservada', vendida: 'Vendida', indisponivel: 'Indisponível' }[o.status] || '');
A.linhaStatus = o => o.status === 'disponivel' ? `Disponível · ${A.preco(o)}` : A.statusTxt(o);
A.medida = o => `${o.largura} × ${o.altura} cm`;
A.ano = o => o.ano ? ` · ${o.ano}` : '';
const verso = v => v?.texto ? `<blockquote class="verso">“${esc(v.texto)}”<cite>${esc(v.ref || '')}</cite></blockquote>` : '';
A.verso = verso;
A.TAM = innerWidth < 700 ? 900 : 1200;
const misturar = (a, b, t = .5) => '#' + A.mixCor(A.hex(a), A.hex(b), t).map(v => (v | 0).toString(16).padStart(2, '0')).join('');
A.misturar = misturar;
A.tomObra = o => A.tom(o.paleta?.[1] || '#efe9e0', .84);
A.parede = c => { if (A._parede !== c) { A._parede = c; root.style.setProperty('--parede', c); } };
A.luzCor = c => root.style.setProperty('--luz', c);
const BRANCO = '#fbfaf7';

/* telas: cada .tela[data-id] ganha um plano de luz e a sua pintura */
const planoDe = A.planoDe = new Map();
A.telaHTML = o => `<div class="tela" data-id="${esc(o.id)}" role="img" tabindex="0" aria-label="${esc(o.titulo)}, ${A.medida(o)}" style="--r:${o.largura / o.altura};--a:${o.altura};--ph:${esc(o.paleta?.[0] || '#eee8de')}"></div>`;
function ligar(el, extra = {}) {
  const o = A.obra(el.dataset.id); if (!o) return;
  const p = A.plano(el, Object.assign({ rev: anima ? 0 : 1 }, extra));
  planoDe.set(el, p);
  A.textura(o, A.TAM).then(src => A.por(p, src));
  return p;
}

/* a abertura acontece no topo: o site sempre começa do início */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (anima && !location.hash) scrollTo(0, 0);

/* Lenis + GSAP: um só relógio para rolagem, animações e a luz */
let lenis = null;
if (pinar && window.Lenis) {
  lenis = A.lenis = new Lenis({ lerp: .085 });
  lenis.on('scroll', e => { ScrollTrigger.update(); A.gl.velAlvo = Math.max(-1, Math.min(1, (e.velocity || 0) / 45)); });
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
if (temGsap) gsap.ticker.add(() => { A.gl.velAlvo *= .9; A.render(); });

/* destaque */
const dest = A.obra(S.destaque) || obras[0];
const telaD = $('#tela-destaque');
telaD.dataset.id = dest.id;
telaD.style.setProperty('--r', dest.largura / dest.altura);
telaD.style.setProperty('--ph', dest.paleta?.[0] || '#eee');
telaD.setAttribute('aria-label', `${dest.titulo}, ${A.medida(dest)}`);
$('#legenda-destaque').innerHTML = `<i>${esc(dest.titulo)}</i> · ${A.medida(dest)}${A.ano(dest)}`;
if (cols[0]?.versiculo) $('#verso-destaque').innerHTML = `“${esc(cols[0].versiculo.texto)}”<cite>${esc(cols[0].versiculo.ref || '')}</cite>`;
const pd = ligar(telaD, { luzMin: .65 });

/* salas */
const letras = t => t.split(' ').map(w => `<span class="w">${[...w].map(l => `<span class="l">${esc(l)}</span>`).join('')}</span>`).join(' ');
$('#salas').innerHTML = cols.map(c => {
  const os = obras.filter(o => o.colecao === c.id);
  return `<section class="sala" id="sala-${esc(c.id)}" style="--c:${esc(c.luz)}" aria-label="Coleção ${esc(c.nome)}">
  <div class="sala-pin">
    <div class="mancha"></div>
    <div class="intervalo"><div><h2 class="titulo-pintado" aria-label="${esc(c.nome)}"><span aria-hidden="true">${letras(c.nome)}</span></h2><div class="sub">${verso(c.versiculo)}<p>${esc(c.texto)}</p></div></div></div>
    <p class="rotulo">${esc(c.nome)} <small>${os.length} obras</small></p>
    <div class="trilho">${os.map(o => `<figure class="quadro">${A.telaHTML(o)}<figcaption class="cartela"><b>${esc(o.titulo)}</b>${o.versiculo?.ref ? `<i class="ref">${esc(o.versiculo.ref)}</i>` : ''}<span>${A.medida(o)}${A.ano(o)}</span><span class="st ${esc(o.status)}">${esc(A.linhaStatus(o))}</span></figcaption></figure>`).join('')}<div class="trilho-fim"></div></div>
  </div></section>`;
}).join('');
$('#salas-nav').innerHTML = cols.map(c => `<a href="#sala-${esc(c.id)}" data-ir="sala-${esc(c.id)}" style="--c:${esc(c.luz)}">${esc(c.nome)}</a>`).join('');
$$('.sala .tela').forEach(el => ligar(el, { luzMin: .45 }));
const marcarNav = id => $$('#salas-nav a').forEach(a => a.classList.toggle('on', a.dataset.ir === 'sala-' + id));

/* acervo */
const tamDe = o => { const m = Math.max(o.largura, o.altura); return m <= 70 ? 'p' : m <= 100 ? 'm' : 'g'; };
$('#grade').innerHTML = obras.map(o => `<article class="card" data-col="${esc(o.colecao)}" data-disp="${esc(o.status)}" data-tam="${tamDe(o)}">
  ${A.telaHTML(o)}<div class="cartela"><b>${esc(o.titulo)}</b>${o.versiculo?.ref ? `<i class="ref">${esc(o.versiculo.ref)}</i>` : ''}<span>${A.medida(o)} · ${esc(colDe(o.colecao)?.nome || '')}</span><span class="st ${esc(o.status)}">${esc(A.linhaStatus(o))}</span></div></article>`).join('');
$$('#grade .tela').forEach(el => ligar(el, { luzMin: .3 }));
const grupos = [
  ['col', 'Coleção', [['todas', 'Todas'], ...cols.map(c => [c.id, c.nome, c.luz])]],
  ['disp', 'Disponibilidade', [['todas', 'Todas'], ['disponivel', 'Disponíveis'], ['reservada', 'Reservadas'], ['vendida', 'Vendidas'], ['indisponivel', 'Indisponíveis']]],
  ['tam', 'Tamanho (maior lado)', [['todos', 'Todos'], ['p', 'Até 70 cm'], ['m', '71 a 100 cm'], ['g', 'Acima de 100 cm']]]
];
const filtro = { col: 'todas', disp: 'todas', tam: 'todos' };
// só mostra um filtro se ele separa alguma coisa
const valores = g => new Set(obras.map(o => g === 'col' ? o.colecao : g === 'disp' ? o.status : tamDe(o))).size;
const uteis = grupos.filter(([g]) => valores(g) > 1);
$('#filtros').hidden = !uteis.length;
$('#filtros').innerHTML = uteis.map(([g, nome, ops]) => `<div class="grupo" role="group" aria-label="${nome}"><span>${nome}</span>${ops.filter(([v], i) => !i || g !== 'disp' || obras.some(o => o.status === v)).map(([v, t, c], i) =>
  `<button type="button" class="chip" data-g="${g}" data-v="${esc(v)}" aria-pressed="${i === 0}" ${c ? `style="--c:${esc(c)}"` : ''}>${c ? '<i></i>' : ''}${esc(t)}</button>`).join('')}</div>`).join('');
const cards = $$('#grade .card');
const passa = c => (filtro.col === 'todas' || c.dataset.col === filtro.col) && (filtro.disp === 'todas' || c.dataset.disp === filtro.disp) && (filtro.tam === 'todos' || c.dataset.tam === filtro.tam);
const contar = () => { const n = cards.filter(passa).length; $('#conta').textContent = n ? `${n} ${n === 1 ? 'obra' : 'obras'}` : 'Nenhuma obra com esses filtros. Experimente outro tamanho ou coleção.'; };
contar();
$('#filtros').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  filtro[b.dataset.g] = b.dataset.v;
  $$(`.chip[data-g="${b.dataset.g}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
  const p = c => planoDe.get($('.tela', c));
  if (!temGsap || A.reduz) { cards.forEach(c => c.classList.toggle('fora', !passa(c))); contar(); return; }
  const antes = Flip.getState(cards);
  cards.forEach(c => c.classList.toggle('fora', !passa(c)));
  contar();
  Flip.from(antes, {
    duration: .9, ease: 'power3.inOut', stagger: .03, absolute: true, nested: true,
    onEnter: els => els.forEach((c, i) => { const q = p(c); q.sai = 0; gsap.fromTo(q, { rev: 0 }, { rev: 1, duration: 1.1, delay: .25 + i * .06, ease: 'power2.inOut' }); }),
    onLeave: els => els.forEach(c => { const q = p(c); gsap.to(q, { sai: 1, duration: .6, ease: 'power1.in' }); })
  });
});

/* rolar até um lugar (menu fixo) */
const salasPos = new Map();
A.ir = alvo => {
  let y = 0;
  if (alvo === 'salas') alvo = 'sala-' + cols[0]?.id;
  if (salasPos.has(alvo)) y = salasPos.get(alvo)();
  else if (alvo !== 'inicio') { const el = document.getElementById(alvo); if (!el) return; y = el.getBoundingClientRect().top + scrollY - 10; }
  if (lenis) lenis.scrollTo(y, { duration: 1.8, easing: t => 1 - Math.pow(1 - t, 4) });
  else scrollTo({ top: y, behavior: A.reduz ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => { const a = e.target.closest('[data-ir]'); if (!a) return; e.preventDefault(); A.ir(a.dataset.ir); });

/* abrir uma obra */
document.addEventListener('click', e => { const t = e.target.closest('.tela[data-id]'); if (t && !t.closest('#palco,.comodo')) A.abrir?.(t.dataset.id, t); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('.tela[data-id]')) A.abrir?.(e.target.dataset.id, e.target); });

/* coreografia de rolagem */
function tingir(c, t, qs) {
  if (t < 1.75) return;
  if (t < 2.7) { A.parede(c.tom); return; }
  let melhor = null, d = 1e9; const cx = innerWidth / 2;
  for (const q of qs) { const r = q.firstElementChild.getBoundingClientRect(), dd = Math.abs(r.left + r.width / 2 - cx); if (dd < d) { d = dd; melhor = q; } }
  const o = melhor && A.obra(melhor.firstElementChild.dataset.id);
  A.parede(o && d < innerWidth * .35 ? misturar(c.tom, A.tomObra(o), .55) : c.tom);
}
function secaoNeutra(sel, cor = BRANCO) {
  ScrollTrigger.create({ trigger: sel, start: 'top 55%', end: 'bottom 45%', onToggle: s => { if (s.isActive) { A.parede(cor); A.luzCor('#eba938'); marcarNav(null); } } });
}

if (anima) A.parede(A.tomObra(dest));
if (pinar) {
  // destaque: a câmera entra no quadro e ele se desfaz em pinceladas
  gsap.timeline({ scrollTrigger: { trigger: '#inicio', start: 'top top', end: '+=120%', pin: true, scrub: .6, invalidateOnRefresh: true, refreshPriority: 10,
    onToggle: s => { if (s.isActive) { A.parede(A.tomObra(dest)); marcarNav(null); A.luzCor('#eba938'); } } } })
    .to('.destaque-texto', { y: -90, opacity: 0, duration: .45, ease: 'power1.in' }, 0)
    .to('#legenda-destaque', { opacity: 0, duration: .2 }, 0)
    .to(telaD, {
      x: () => innerWidth / 2 - (telaD.offsetLeft + telaD.offsetWidth / 2),
      y: () => innerHeight / 2 - (telaD.offsetTop + telaD.offsetHeight / 2),
      scale: () => Math.max(innerWidth / telaD.offsetWidth, innerHeight / telaD.offsetHeight) * 1.3,
      duration: 1, ease: 'power2.in' }, 0)
    .to(pd, { sai: 1, duration: .5, ease: 'power1.in' }, .58);

  // salas: pincelada gigante, título pintado, e as obras passando de lado
  $$('.sala').forEach((sec, i) => {
    const c = cols[i], trilho = $('.trilho', sec), mancha = $('.mancha', sec);
    const pm = A.plano(mancha, { solido: A.tom(c.luz, .22), rev: 0 });
    if (!A.gl.ok) mancha.style.background = pm.solido;
    const qs = $$('.quadro', trilho), ps = qs.map(q => planoDe.get($('.tela', q)));
    const x0 = () => innerWidth * .4, x1 = () => -(trilho.scrollWidth - innerWidth);
    const dur = Math.max(1.6, trilho.scrollWidth / innerHeight * .8), T = 2.6;
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(pm, { rev: 1, duration: 1, ease: 'power1.inOut' }, 0)
      .fromTo($$('.titulo-pintado .l', sec), { clipPath: 'inset(-30% 100% -30% -12%)', yPercent: 10 }, { clipPath: 'inset(-30% -12% -30% -12%)', yPercent: 0, duration: .45, stagger: .05, ease: 'power2.out' }, .55)
      .fromTo($('.intervalo .sub', sec), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .4 }, 1.05)
      .to(pm, { sai: 1, duration: .9, ease: 'power1.inOut' }, 1.8)
      .to($('.intervalo', sec), { opacity: 0, y: -60, duration: .6, ease: 'power1.in' }, 1.85)
      .to($('.rotulo', sec), { opacity: 1, duration: .4 }, 2.3)
      .fromTo(trilho, { x: x0 }, { x: x1, duration: dur }, T)
      .to({}, { duration: .5 });
    qs.forEach((q, k) => {
      const f = (x0() - (innerWidth * .95 - q.offsetLeft)) / (x0() - x1());
      const at = Math.max(1.95, T + f * dur - .25);
      tl.to(ps[k], { rev: 1, duration: .75, ease: 'power1.inOut' }, at)
        .fromTo($('.cartela', q), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 }, at + .35);
    });
    const st = ScrollTrigger.create({ animation: tl, trigger: sec, start: 'top top', end: () => '+=' + tl.duration() * innerHeight * .75,
      pin: true, scrub: .6, invalidateOnRefresh: true, refreshPriority: 9 - i,
      onUpdate: () => tingir(c, tl.time(), qs),
      onToggle: s => { if (s.isActive) { marcarNav(c.id); A.luzCor(c.luz); } } });
    salasPos.set(sec.id, () => st.start + (T / tl.duration()) * (st.end - st.start) + 2);
  });

}
if (anima && !pinar) {
  // celular: rolagem nativa, nada prende a tela; cada parte aparece ao entrar
  ScrollTrigger.create({ trigger: '#inicio', start: 'top top', end: 'bottom 40%', onToggle: s => { if (s.isActive) { A.parede(A.tomObra(dest)); marcarNav(null); } } });
  $$('.sala').forEach((sec, i) => {
    const c = cols[i], mancha = $('.mancha', sec);
    const pm = A.plano(mancha, { solido: A.tom(c.luz, .22), rev: 0 });
    if (!A.gl.ok) mancha.style.background = pm.solido;
    gsap.timeline({ scrollTrigger: { trigger: $('.intervalo', sec), start: 'top 75%', once: true } })
      .to(pm, { rev: 1, duration: 1.1, ease: 'power1.inOut' })
      .fromTo($$('.titulo-pintado .l', sec), { clipPath: 'inset(-30% 100% -30% -12%)' }, { clipPath: 'inset(-30% -12% -30% -12%)', duration: .5, stagger: .05, ease: 'power2.out' }, .4)
      .fromTo($('.intervalo .sub', sec), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .7 }, .8);
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: s => { if (s.isActive) { A.parede(c.tom); marcarNav(c.id); A.luzCor(c.luz); } } });
    $$('.quadro', sec).forEach(q => {
      const p = planoDe.get($('.tela', q));
      gsap.timeline({ scrollTrigger: { trigger: q, start: 'top 88%', once: true } })
        .to(p, { rev: 1, duration: 1, ease: 'power2.out' })
        .fromTo($('.cartela', q), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6 }, .3);
    });
  });
}
if (anima) {
  ['#acervo', '#processo', '#sobre', '#contato'].forEach(s => secaoNeutra(s));
  ScrollTrigger.batch('#grade .card', { start: 'top 92%', once: true,
    onEnter: b => b.forEach((c, i) => gsap.to(planoDe.get($('.tela', c)), { rev: 1, duration: 1.2, delay: i * .1, ease: 'power2.inOut' })) });
  $$('.cab, .contato h2').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
}

/* abertura: a assinatura se escreve e voa para o topo */
async function abertura() {
  const ab = $('#abertura'), sig = $('.assin-intro'), logo = $('.logo'), topo = $('#topo');
  if (!anima) { ab?.remove(); return; }
  lenis?.stop(); logo.classList.add('esconde');
  gsap.set(topo, { opacity: 0 });
  gsap.set(sig, { left: '50%', top: '50%', xPercent: -50, yPercent: -50, clipPath: 'inset(-40% 100% -40% -10%)' });
  await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]);
  const tl = gsap.timeline();
  // no celular a abertura é mais curta; e se a pessoa já tocar ou rolar, ela termina na hora
  if (A.toque) tl.timeScale(1.5);
  const pressa = () => tl.timeScale(6);
  ['touchstart', 'wheel', 'scroll', 'keydown'].forEach(ev => addEventListener(ev, pressa, { once: true, passive: true }));
  tl.to(sig, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 2.1, ease: 'power1.inOut' })
    .to(ab, { backgroundColor: 'rgba(255,255,255,0)', duration: 1, ease: 'power1.inOut' }, '-=.15')
    .to(pd, { rev: 1, duration: 2.2, ease: 'power2.inOut' }, '<')
    .add(() => { Flip.fit(sig, logo, { duration: 1.3, ease: 'expo.inOut', scale: true }); lenis?.start(); }, '<.5')
    .to(topo, { opacity: 1, duration: .8 }, '<1')
    .from('.destaque-texto > *', { y: 40, opacity: 0, stagger: .09, duration: 1, ease: 'power3.out' }, '<')
    .from('#legenda-destaque', { opacity: 0, duration: .8 }, '<.6')
    .add(() => { logo.classList.remove('esconde'); ab.remove(); }, '+=.2');
}
abertura();
if (temGsap) { document.fonts?.ready.then(() => ScrollTrigger.refresh()); addEventListener('load', () => ScrollTrigger.refresh()); }
}
