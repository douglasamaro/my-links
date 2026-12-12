/* Cômodos ilustrados em escala real: 1 unidade = 1 cm. Chão em y = 270.
   sala (sofá), quarto (cama) e escritório (mesa), com luz da manhã pela janela. */
{
const A = window.A = window.A || {};
let n = 0;
const MOVEIS = {
  sala: `
    <g class="sofa">
      <rect x="188" y="172" width="224" height="58" rx="14" fill="#dcd5c6"/>
      <rect x="180" y="206" width="240" height="50" rx="12" fill="#e7e0d2"/>
      <rect x="196" y="200" width="102" height="26" rx="10" fill="#efe9dd"/>
      <rect x="302" y="200" width="102" height="26" rx="10" fill="#efe9dd"/>
      <rect x="172" y="190" width="30" height="66" rx="12" fill="#d6cebd"/>
      <rect x="398" y="190" width="30" height="66" rx="12" fill="#d6cebd"/>
      <rect x="214" y="186" width="34" height="26" rx="8" fill="#f2c56f" transform="rotate(-8 231 199)"/>
      <rect x="190" y="256" width="6" height="14" fill="#8d6a48"/><rect x="404" y="256" width="6" height="14" fill="#8d6a48"/>
    </g>
    <g class="mesinha"><ellipse cx="470" cy="214" rx="26" ry="4" fill="#cfa77c"/><rect x="467" y="214" width="6" height="56" fill="#b88d62"/><rect x="458" y="205" width="22" height="9" fill="#7fa3c7"/><rect x="460" y="201" width="18" height="4" fill="#f0d7a4"/></g>`,
  quarto: `
    <g class="cama">
      <path d="M212 262 V158 Q212 140 230 140 H370 Q388 140 388 158 V262 Z" fill="#ead9cb"/>
      <rect x="196" y="214" width="208" height="48" rx="8" fill="#fbf8f3"/>
      <rect x="196" y="232" width="208" height="30" rx="6" fill="#bcd3e6"/>
      <rect x="222" y="196" width="72" height="26" rx="12" fill="#fffdf8"/>
      <rect x="306" y="196" width="72" height="26" rx="12" fill="#fffdf8"/>
    </g>
    <g class="criado"><rect x="140" y="222" width="44" height="48" rx="3" fill="#d8b993"/><rect x="152" y="196" width="4" height="26" fill="#9a7b5c"/><path d="M142 196 h24 l-5 -18 h-14 Z" fill="#f6e4c2"/></g>
    <g class="criado"><rect x="416" y="222" width="44" height="48" rx="3" fill="#d8b993"/><rect x="444" y="196" width="4" height="26" fill="#9a7b5c"/><path d="M434 196 h24 l-5 -18 h-14 Z" fill="#f6e4c2"/></g>`,
  escritorio: `
    <g class="mesa">
      <rect x="208" y="196" width="184" height="6" rx="2" fill="#c89b6b"/>
      <rect x="216" y="202" width="5" height="68" fill="#a87d52"/><rect x="379" y="202" width="5" height="68" fill="#a87d52"/>
      <path d="M262 196 l6 -30 h44 l-6 30 Z" fill="#e6e8ea"/><rect x="250" y="194" width="70" height="3" fill="#cfd3d6"/>
      <rect x="338" y="176" width="10" height="20" rx="3" fill="#f2a28c"/><path d="M343 176 q-10 -14 -2 -24 q8 10 2 24" fill="#86b484"/>
      <path d="M300 270 v-36 h36 v36 M296 234 h44 v-6 h-44 Z" fill="none" stroke="#8a8f96" stroke-width="3"/>
    </g>`
};
const VASO = `<g class="planta"><path d="M520 270 l-6 -38 h40 l-6 38 Z" fill="#e5a98c"/>
  <g fill="#86b886"><ellipse cx="534" cy="196" rx="9" ry="30" transform="rotate(-24 534 222)"/><ellipse cx="534" cy="190" rx="9" ry="34"/><ellipse cx="534" cy="196" rx="9" ry="30" transform="rotate(26 534 222)"/></g>
  <g fill="#6aa36e"><ellipse cx="534" cy="206" rx="7" ry="24" transform="rotate(-48 534 228)"/><ellipse cx="534" cy="206" rx="7" ry="24" transform="rotate(50 534 228)"/></g></g>`;
const PAREDE = { sala: '#f6f2ea', quarto: '#f7f0ee', escritorio: '#f2f4f2' };
const BASE = { sala: 152, quarto: 130, escritorio: 150 }; // onde fica a borda de baixo do quadro (cm)

function cena(tipo, id) {
  return `<g class="cena" data-t="${tipo}" style="transition:opacity .8s">
    <rect x="-3000" y="-3000" width="6600" height="3270" fill="${PAREDE[tipo]}"/>
    <rect x="-3000" y="262" width="6600" height="8" fill="#fffdf9"/>
    <rect x="-3000" y="270" width="6600" height="900" fill="url(#piso${id})"/>
    <g stroke="rgba(110,70,30,.14)" stroke-width="1">${[278, 289, 304, 324, 352].map(y => `<line x1="-3000" x2="3600" y1="${y}" y2="${y}"/>`).join('')}</g>
    ${MOVEIS[tipo]}${tipo === 'escritorio' ? '' : VASO}
  </g>`;
}

A.comodo = (cont, tipo = 'sala', tipos = ['sala', 'quarto']) => {
  const id = ++n;
  cont.insertAdjacentHTML('afterbegin', `<svg class="sala-svg" aria-hidden="true">
    <defs>
      <linearGradient id="piso${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb995"/><stop offset=".5" stop-color="#cfa57a"/><stop offset="1" stop-color="#c0935f"/></linearGradient>
      <linearGradient id="ceu${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe5f6"/><stop offset="1" stop-color="#fff3df"/></linearGradient>
      <filter id="bl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <g class="g">
      ${tipos.map(t => cena(t, id)).join('')}
      <g class="janela">
        <rect x="18" y="36" width="110" height="178" fill="#fffefb"/>
        <rect x="26" y="44" width="94" height="162" fill="url(#ceu${id})"/>
        <path d="M73 44 v162 M26 118 h94" stroke="#fffefb" stroke-width="5"/>
        <path d="M26 206 h94" stroke="#efe6d8" stroke-width="3"/>
      </g>
      <g filter="url(#bl${id})" style="mix-blend-mode:soft-light">
        <path class="feixe" d="M128 50 L250 110 L250 300 L128 214 Z" fill="rgba(255,226,170,.85)"/>
        <path d="M30 270 L130 270 L330 340 L120 340 Z" fill="rgba(255,226,170,.9)"/>
      </g>
    </g>
  </svg>`);
  const svg = cont.querySelector('svg'), g = svg.querySelector('.g');
  let m = { s: 1, x: 0, y: 0 }, atual = tipo;
  function ajustar() {
    const w = cont.clientWidth, h = cont.clientHeight;
    let s = Math.max(w / 600, h / 340); s = Math.min(s, w / 300);
    m = { s, x: (w - 600 * s) / 2, y: h - 340 * s };
    g.setAttribute('transform', `translate(${m.x} ${m.y}) scale(${s})`);
    return m;
  }
  function trocar(t) {
    atual = t;
    svg.querySelectorAll('.cena').forEach(c => c.style.opacity = c.dataset.t === t ? 1 : 0);
  }
  trocar(tipo); ajustar();
  return {
    el: cont, ajustar, trocar, get tipo() { return atual; },
    // retângulo do quadro (px, relativo ao cômodo) para uma obra de largura x altura em cm
    quadro(largura, altura) {
      ajustar();
      let base = BASE[atual]; if (base - altura < 12) base = altura + 12;
      return { x: m.x + (300 - largura / 2) * m.s, y: m.y + (base - altura) * m.s, w: largura * m.s, h: altura * m.s };
    },
    janela() { const r = cont.getBoundingClientRect(); return { x: r.left + m.x + 73 * m.s, y: r.top + m.y + 110 * m.s }; }
  };
};
}
