/* Uma tela nascendo, Sobre, Encomendas e Contato. */
{
const A = window.A, S = window.SITE, $ = A.$, $$ = A.$$, esc = A.esc;
const anima = A.anima, D = A.reduz ? 0 : 1;
const dest = A.obra(S.destaque) || A.obras[0];
const revela = (p, el) => {
  if (!anima) { p.rev = 1; return; }
  ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => gsap.to(p, { rev: 1, duration: 1.6, ease: 'power2.inOut' }) });
};

/* ---------- uma tela nascendo ---------- */
const etapas = S.processo || [];
$('#etapas').innerHTML = etapas.map((e, i) => `<li class="${i ? '' : 'on'}"><b>${esc(e.nome)}</b><p>${esc(e.texto)}</p></li>`).join('');
const tp = $('#tela-processo');
tp.style.setProperty('--r', dest.largura / dest.altura);
tp.style.setProperty('--ph', '#d6c7a8');
tp.setAttribute('role', 'img'); tp.setAttribute('aria-label', 'Uma tela em cinco etapas, do linho cru ao verniz');
tp.style.cursor = 'default';
const pp = A.plano(tp, { rev: anima ? 0 : 1, luzMin: .75 });
// fotos reais do processo, se houver; se não, as fases pintadas
const fases = Promise.all([0, 1, 2, 3].map(f => etapas[f]?.img ? A.carregarImg(etapas[f].img).catch(() => A.pintar(dest, 1000, f)) : A.textura(dest, 1000, f)));
const fotoVerniz = etapas[4]?.img ? A.carregarImg(etapas[4].img).catch(() => null) : Promise.resolve(null);
let T = null, ultimo = -1, etapa = 0;
if (anima && !A.toque) ScrollTrigger.create({
  trigger: '#processo', start: 'top top', end: '+=320%', pin: true, scrub: .5, refreshPriority: 5,
  onEnter: () => gsap.to(pp, { rev: 1, duration: 1.2, ease: 'power2.inOut' }),
  onUpdate: s => {
    if (!T) return;
    const x = Math.min(3.999, s.progress * 4.4), i = Math.floor(x), f = x - i;
    const m = gsap.parseEase('power1.inOut')(Math.min(1, f * 1.25));
    if (A.gl.ok) {
      pp.tex = A.texDe(T[i]); pp.ka = T[i].width / T[i].height;
      pp.tex2 = A.texDe(T[i + 1]); pp.kb = T[i + 1].width / T[i + 1].height;
      pp.mx = T[i] === T[i + 1] ? 0 : m;
    } else if (i !== ultimo) A.por(pp, T[Math.round(x)] || T[4]);
    pp.verniz = i === 3 ? m : 0;
    // no verniz, uma luz passa pela tela para mostrar o brilho
    if (i === 3) { const r = tp.getBoundingClientRect(); pp.luzFixa = { x: r.left + r.width * (m * 1.5 - .25), y: r.top + r.height * .25 }; }
    else pp.luzFixa = null;
    const ativo = Math.min(4, Math.round(x));
    if (ativo !== ultimo) { ultimo = ativo; $$('#etapas li').forEach((li, k) => li.classList.toggle('on', k === ativo)); }
  }
});
Promise.all([fases, fotoVerniz]).then(([F, V]) => {
  F[4] = V || F[3]; T = F;
  A.por(pp, anima ? T[etapa] || T[3] : T[3]);
  if (!anima) { pp.verniz = 1; $$('#etapas li').forEach(li => li.classList.add('on')); }
});

if (anima && A.toque) {
  $('#etapas').insertAdjacentHTML('afterend', '<p class="etapa-texto" id="etapa-texto" aria-live="polite"></p>');
  let auto = null;
  const mostrar = (k, manual) => {
    if (manual) { auto?.kill(); auto = null; }
    $$('#etapas li').forEach((li, i) => { li.classList.toggle('on', i === k); li.setAttribute('aria-pressed', i === k); });
    $('#etapa-texto').textContent = etapas[k]?.texto || '';
    if (k !== etapa) { etapa = k; if (T) A.trocar(pp, T[k] || T[3], .9); }
  };
  $$('#etapas li').forEach((li, k) => {
    li.tabIndex = 0; li.setAttribute('role', 'button');
    li.addEventListener('click', () => mostrar(k, true));
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mostrar(k, true); } });
  });
  mostrar(0);
  ScrollTrigger.create({ trigger: '#processo', start: 'top 55%', once: true, onEnter: () => {
    gsap.to(pp, { rev: 1, duration: 1 });
    auto = gsap.timeline({ delay: 1.4 });
    [1, 2, 3, 4].forEach((k, i) => auto.call(() => mostrar(k), null, i * 1.9));
  } });
}

/* ---------- sobre ---------- */
const ar = S.artista || {};
$('#frase').textContent = ar.frase || '';
$('#historia').innerHTML = (ar.historia || []).map(p => `<p>${esc(p)}</p>`).join('');
const blob = 'M8 30C4 12 26 2 42 8C60 14 70 26 62 40C54 54 30 56 18 48C10 43 10 36 8 30Z';
$('#pigmentos').innerHTML = (ar.pigmentos || []).map(([n, c], i) => `<li><svg viewBox="0 0 72 56" aria-hidden="true">
  <path d="${blob}" fill="${esc(c)}" stroke="rgba(0,0,0,.08)" transform="rotate(${i * 47 % 40 - 20} 36 28)"/>
  <ellipse cx="${30 + i % 3 * 4}" cy="20" rx="10" ry="4" fill="#fff" opacity=".55" transform="rotate(-18 36 28)"/></svg>${esc(n)}</li>`).join('');
const tf = $('#tela-foto');
tf.setAttribute('role', 'img'); tf.setAttribute('aria-label', ar.foto ? `Foto de ${ar.nome || 'artista'}` : 'Espaço para a foto do artista');
const pf = A.plano(tf, { rev: anima ? 0 : 1, luzMin: .6 });
if (ar.foto) A.carregarImg(ar.foto).then(i => A.por(pf, i)).catch(() => {});
else A.textura({ id: 'foto', largura: 80, altura: 100, tipo: 'abstrato', paleta: ['#eee', '#eee', '#fff', '#eee', '#ddd'] }, 900, 0).then(c => {
  const x = c.getContext('2d'); x.fillStyle = 'rgba(70,55,35,.55)'; x.textAlign = 'center';
  x.font = `italic ${c.width * .09}px "Instrument Serif", Georgia, serif`; x.fillText('Sua foto aqui', c.width / 2, c.height / 2);
  x.font = `${c.width * .032}px "Instrument Sans", sans-serif`; x.fillText('de preferência no ateliê, com luz natural', c.width / 2, c.height / 2 + c.width * .07);
  A.por(pf, c);
});
revela(pf, tf);
if (anima) gsap.from('.sobre-texto > *', { y: 40, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.sobre-texto', start: 'top 75%' } });

/* ---------- contato ---------- */
const ct = S.contato || {};
const itens = [];
if (ct.whatsapp) itens.push(`<li><a href="https://wa.me/${esc(ct.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">WhatsApp <small>${esc(ct.whatsapp)}</small></a></li>`);
if (ct.instagram) itens.push(`<li><a href="https://instagram.com/${esc(ct.instagram)}" target="_blank" rel="noopener">Instagram <small>@${esc(ct.instagram)}</small></a></li>`);
if (ct.email) itens.push(`<li><a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a></li>`);
$('#contatos').innerHTML = itens.join('');
if (anima) { ScrollTrigger.sort(); ScrollTrigger.refresh(); }
}
