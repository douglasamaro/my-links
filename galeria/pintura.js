/* Pinturas provisórias: cada obra é pintada com pinceladas (cerdas, direção, camadas)
   a partir de uma composição simples. A mesma obra sai igual em qualquer resolução.
   fase: 0 linho cru · 1 esboço · 2 camadas · 3 completa */
{
const A = window.A = window.A || {};
const hashStr = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
A.hex = hex; A.mixCor = mix;
A.tom = (h, t = .82) => { const c = mix(hex(h), [255, 255, 255], t); return '#' + c.map(v => (v | 0).toString(16).padStart(2, '0')).join(''); };

function tela(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function grad(x, y0, y1, stops) { const g = x.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c, a]) => g.addColorStop(o, rgba(c, a ?? 1))); return g; }
function brilho(x, cx, cy, r, c, a) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
function colina(x, W, H, base, amp, fase, cor) {
  x.fillStyle = rgba(cor); x.beginPath(); x.moveTo(0, H);
  for (let i = 0; i <= 40; i++) { const t = i / 40; x.lineTo(t * W, H * (base - amp * (Math.sin(t * 3.1 + fase) * .6 + Math.sin(t * 7.3 + fase * 2) * .25))); }
  x.lineTo(W, H); x.fill();
}

/* composições: desenham a "ideia" da obra em baixa resolução */
const COMP = {
  aurora(x, W, H, P, r, f) {
    const hz = .58 + r() * .08; f.hz = hz;
    x.fillStyle = grad(x, 0, H * hz, [[0, P[0]], [.55, mix(P[0], P[1], .7)], [1, P[2]]]); x.fillRect(0, 0, W, H);
    f.sol = [W * (.28 + r() * .44), H * (hz - .05)];
    brilho(x, f.sol[0], f.sol[1], H * .55, P[1], .55);
    brilho(x, f.sol[0], f.sol[1], H * .16, P[2], 1);
    brilho(x, f.sol[0], f.sol[1], H * .07, [255, 255, 250], 1);
    colina(x, W, H, hz + .04, .05, r() * 6, mix(P[3], P[0], .45));
    colina(x, W, H, hz + .14, .06, r() * 6, P[3]);
    colina(x, W, H, hz + .28, .07, r() * 6, mix(P[4], P[3], .35));
  },
  mar(x, W, H, P, r, f) {
    const hz = .46 + r() * .12; f.hz = hz;
    x.fillStyle = grad(x, 0, H * hz, [[0, P[0]], [1, P[1]]]); x.fillRect(0, 0, W, H * hz + 1);
    f.sol = [W * (.25 + r() * .5), H * (hz - .08)];
    brilho(x, f.sol[0], f.sol[1], H * .5, P[2], .7);
    for (let i = 0; i < 4; i++) { x.fillStyle = rgba(mix(P[2], P[1], r() * .5), .55); x.beginPath(); x.ellipse(W * r(), H * hz * (.15 + r() * .55), W * (.12 + r() * .15), H * .025, 0, 0, 7); x.fill(); }
    x.fillStyle = grad(x, H * hz, H, [[0, mix(P[3], P[2], .35)], [.35, P[3]], [1, P[4]]]); x.fillRect(0, H * hz, W, H);
    const g = x.createLinearGradient(0, H * hz, 0, H); g.addColorStop(0, rgba(P[2], .9)); g.addColorStop(1, rgba(P[2], 0));
    x.fillStyle = g; x.beginPath(); x.moveTo(f.sol[0] - W * .04, H * hz); x.lineTo(f.sol[0] + W * .04, H * hz); x.lineTo(f.sol[0] + W * .16, H); x.lineTo(f.sol[0] - W * .16, H); x.fill();
  },
  flor(x, W, H, P, r, f) {
    x.fillStyle = grad(x, 0, H, [[0, P[0]], [1, P[1]]]); x.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) brilho(x, W * r(), H * r(), H * (.2 + r() * .3), i % 2 ? P[2] : P[1], .35);
    const n = 2 + (r() * 3 | 0); f.flores = [];
    for (let i = 0; i < n; i++) {
      const fx = W * (.2 + .6 * ((i + r() * .7) / n)), fy = H * (.22 + r() * .38), R = Math.min(W, H) * (.09 + r() * .07);
      f.flores.push([fx, fy, R]);
      x.strokeStyle = rgba(P[4]); x.lineWidth = Math.max(2, W * .012); x.beginPath(); x.moveTo(fx, fy); x.quadraticCurveTo(fx + (r() - .5) * W * .2, (fy + H) / 2, fx + (r() - .5) * W * .1, H); x.stroke();
      x.fillStyle = rgba(mix(P[4], P[1], .2)); x.beginPath(); x.ellipse(fx + R * .9, fy + R * 2.3, R * .7, R * .25, -.5, 0, 7); x.fill();
    }
    f.flores.forEach(([fx, fy, R]) => {
      const np = 7 + (r() * 4 | 0), c = mix(P[3], P[2], r() * .3);
      for (let k = 0; k < np; k++) { const a = k / np * 6.283 + r() * .2; x.fillStyle = rgba(mix(c, [255, 255, 255], r() * .2)); x.beginPath(); x.ellipse(fx + Math.cos(a) * R * .6, fy + Math.sin(a) * R * .6, R * .62, R * .3, a, 0, 7); x.fill(); }
      brilho(x, fx, fy, R * .45, P[2], 1); x.fillStyle = rgba(mix(P[2], P[3], .35)); x.beginPath(); x.arc(fx, fy, R * .22, 0, 7); x.fill();
    });
  },
  campo(x, W, H, P, r, f) {
    const hz = .42 + r() * .12; f.hz = hz;
    x.fillStyle = grad(x, 0, H * hz, [[0, P[0]], [1, P[1]]]); x.fillRect(0, 0, W, H);
    f.sol = [W * (.2 + r() * .6), H * hz * .55];
    brilho(x, f.sol[0], f.sol[1], H * .4, P[2], .8);
    colina(x, W, H, hz + .02, .03, r() * 6, mix(P[3], P[0], .5));
    x.fillStyle = grad(x, H * (hz + .03), H, [[0, mix(P[3], P[2], .3)], [1, mix(P[3], P[4], .15)]]); x.fillRect(0, H * (hz + .03), W, H);
    for (let i = 0; i < 260; i++) {
      const t = r(), y = H * (hz + .05 + t * t * (1 - hz)), s = 1 + t * t * W * .018;
      x.fillStyle = rgba(r() < .7 ? P[4] : P[2], .9); x.beginPath(); x.arc(W * r(), y, s, 0, 7); x.fill();
    }
  },
  abstrato(x, W, H, P, r, f) {
    x.fillStyle = rgba(P[0]); x.fillRect(0, 0, W, H);
    const blocos = r() < .5 ? [[.07, .46, P[1]], [.52, .9, P[3]]] : [[.06, .3, P[3]], [.36, .62, P[1]], [.68, .92, P[2]]];
    blocos.forEach(([a, b, c]) => { for (let k = 0; k < 6; k++) { const m = k * W * .008; x.fillStyle = rgba(c, .24); x.fillRect(W * .08 + m, H * a + m, W * .84 - 2 * m, H * (b - a) - 2 * m); } });
    x.fillStyle = rgba(P[4], .85); const y = H * (blocos[0][1] + .015); x.fillRect(W * .12, y, W * .76, H * .02);
    brilho(x, W * (.3 + r() * .4), H * (.3 + r() * .4), H * .4, P[2], .35);
  }
};

function direcao(tipo, f, W, H) {
  return (x, y, r) => {
    const v = y / H;
    if (tipo === 'flor') {
      for (const [fx, fy, R] of f.flores) { const dx = x - fx, dy = y - fy; if (dx * dx + dy * dy < R * R * 2.6) return Math.atan2(dy, dx) + (r() - .5) * .3; }
      return .7 + (r() - .5) * .8;
    }
    if (tipo === 'campo' && v > f.hz + .03) return -1.5708 + (r() - .5) * .7;
    if (tipo === 'mar' && v > f.hz) return (r() - .5) * .08;
    if (tipo === 'abstrato') return r() < .25 ? 1.5708 + (r() - .5) * .4 : (r() - .5) * .35;
    return (r() - .5) * .3 + Math.sin(x / W * 4) * .08;
  };
}

function pincelada(x, px, py, len, wid, ang, c, r, alfa) {
  x.save(); x.translate(px, py); x.rotate(ang);
  const nb = Math.max(3, Math.min(9, wid / 2.2 | 0)), curva = (r() - .5) * wid * .9;
  for (let i = 0; i < nb; i++) {
    const o = (i / (nb - 1) - .5) * wid, j = (r() - .5) * 16;
    x.strokeStyle = rgba([c[0] + j, c[1] + j, c[2] + j * .7], alfa * (.55 + r() * .45));
    x.lineWidth = wid / nb * 1.8;
    const l0 = -len / 2 + r() * len * .18, l1 = len / 2 - r() * len * .25;
    x.beginPath(); x.moveTo(l0, o); x.quadraticCurveTo(0, o + curva, l1, o + curva * .3); x.stroke();
  }
  x.restore();
}

function trama(x, W, H, base, forca) {
  x.fillStyle = rgba(base); x.fillRect(0, 0, W, H);
  const r = rng(7), p = Math.max(2, W / 380);
  for (let y = 0; y < H; y += p) { x.fillStyle = r() < .5 ? `rgba(90,70,40,${forca * r()})` : `rgba(255,255,255,${forca * 1.4 * r()})`; x.fillRect(0, y, W, p * .5); }
  for (let X = 0; X < W; X += p) { x.fillStyle = r() < .5 ? `rgba(90,70,40,${forca * r()})` : `rgba(255,255,255,${forca * 1.4 * r()})`; x.fillRect(X, 0, p * .5, H); }
  for (let i = 0; i < W * H / 900; i++) { x.fillStyle = `rgba(80,60,30,${.12 * r()})`; x.fillRect(r() * W, r() * H, p * (r() * 3), p * .6); }
}

function referencia(o, img) {
  const ar = o.largura / o.altura, rw = ar >= 1 ? 220 : Math.round(220 * ar), rh = ar >= 1 ? Math.round(220 / ar) : 220;
  const c = tela(rw, rh), x = c.getContext('2d', { willReadFrequently: true }), r = rng(hashStr(o.id || 'x')), f = {};
  if (img) { x.drawImage(img, 0, 0, rw, rh); f.hz = .5; f.flores = []; }
  else (COMP[o.tipo] || COMP.abstrato)(x, rw, rh, o.paleta.map(hex), r, f);
  return { c, x, rw, rh, f, dados: x.getImageData(0, 0, rw, rh).data };
}

function pintarObra(o, max = 1200, fase = 3, img = null) {
  const ar = o.largura / o.altura, W = Math.round(ar >= 1 ? max : max * ar), H = Math.round(ar >= 1 ? max / ar : max);
  const c = tela(W, H), x = c.getContext('2d');
  if (fase === 0) { trama(x, W, H, [214, 199, 168], .09); return c; }
  const ref = referencia(o, img), k = ref.rw / W;
  const cor = (px, py) => { const i = (Math.min(ref.rh - 1, Math.max(0, py * k | 0)) * ref.rw + Math.min(ref.rw - 1, Math.max(0, px * k | 0))) * 4; return [ref.dados[i], ref.dados[i + 1], ref.dados[i + 2]]; };
  if (fase === 1) {
    trama(x, W, H, [244, 240, 232], .035);
    const r = rng(11), g = W / 110; x.lineCap = 'round';
    const lum = (px, py) => { const c = cor(px, py); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; };
    for (let py = g; py < H - g; py += g) for (let px = g; px < W - g; px += g) {
      const jx = px + (r() - .5) * g, jy = py + (r() - .5) * g;
      const dx = lum(jx + g, jy) - lum(jx - g, jy), dy = lum(jx, jy + g) - lum(jx, jy - g), m = Math.hypot(dx, dy);
      if (m > .045) {
        const a = Math.atan2(dy, dx) + 1.5708, l = g * (1.2 + r());
        x.strokeStyle = `rgba(52,46,40,${Math.min(.75, m * 5)})`; x.lineWidth = 1 + W / 900 * (1 + r());
        x.beginPath(); x.moveTo(jx - Math.cos(a) * l, jy - Math.sin(a) * l); x.lineTo(jx + Math.cos(a) * l, jy + Math.sin(a) * l); x.stroke();
      } else if (lum(jx, jy) < .62 && r() < .5) {
        x.strokeStyle = 'rgba(60,52,44,.16)'; x.lineWidth = W / 1100 + .6;
        x.beginPath(); x.moveTo(jx - g * .7, jy + g * .7); x.lineTo(jx + g * .7, jy - g * .7); x.stroke();
      }
    }
    return c;
  }
  // fundo: a composição esticada vira a "imprimadura" colorida
  x.imageSmoothingQuality = 'high'; x.drawImage(ref.c, 0, 0, W, H);
  const r = rng(hashStr(o.id || 'x') ^ 0x9e3779b9), dir = direcao(img ? 'abstrato' : o.tipo, scale(ref.f, 1 / k), W, H);
  const area = Math.max(ar, 1 / ar);
  const passes = fase === 2 ? [[110, 1 / 9, 2.6, .9]] : [[110, 1 / 9, 2.6, .9], [700, 1 / 32, 2.4, .85], [2600, 1 / 85, 2.2, .8], [500, 1 / 150, 3, .9]];
  x.lineCap = 'round';
  for (const [n, s, l, alfa] of passes) {
    const wid = Math.max(W, H) * s, tot = Math.round(n * Math.sqrt(area));
    for (let i = 0; i < tot; i++) {
      const px = r() * W, py = r() * H, c = cor(px, py);
      pincelada(x, px, py, wid * l * (.7 + r() * .6), wid * (.7 + r() * .6), dir(px, py, r), c, r, alfa);
    }
  }
  if (fase === 2) { x.globalAlpha = .35; x.drawImage(ref.c, 0, 0, W, H); x.globalAlpha = 1; }
  return c;
}
function scale(f, s) {
  const o = { ...f };
  if (f.sol) o.sol = [f.sol[0] * s, f.sol[1] * s];
  if (f.flores) o.flores = f.flores.map(([a, b, c]) => [a * s, b * s, c * s]);
  return o;
}

/* fila: gera uma pintura por vez para não travar a página */
const cache = new Map();
let fila = Promise.resolve();
const respira = () => new Promise(ok => (window.requestIdleCallback || setTimeout)(ok, { timeout: 120 }));
function carregarImg(src) { return new Promise((ok, erro) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = erro; i.src = src; }); }

A.pintar = pintarObra;
A.textura = (o, max = 1200, fase = 3) => {
  const chave = `${o.id}|${max}|${fase}|${o.img || ''}`;
  if (cache.has(chave)) return cache.get(chave);
  const p = fila = fila.then(respira).then(() => o.img ? carregarImg(o.img).then(i => fase === 3 ? i : pintarObra(o, max, fase, i)).catch(() => pintarObra(o, max, fase)) : pintarObra(o, max, fase));
  cache.set(chave, p);
  return p;
};
A.carregarImg = carregarImg;
}
