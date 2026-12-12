/* A luz: um único canvas WebGL desenha todas as pinturas por trás da página,
   no lugar exato de cada .tela. Luz rasante que segue o cursor, transições em
   pincelada (borda molhada), tinta arrastada na rolagem rápida e lupa.
   Sem WebGL, as imagens normais aparecem e as transições viram fades. */
{
const A = window.A = window.A || {};
const cv = document.getElementById('gl');
A.reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
// celular e tablet: imagens normais (o desenho por WebGL atrasa em relação à rolagem nativa)
A.toque = matchMedia('(hover: none), (pointer: coarse)').matches;
let gl = null, gl2 = false;
if (!A.toque) try {
  const o = { alpha: true, premultipliedAlpha: true, antialias: true };
  gl = cv.getContext('webgl2', o); gl2 = !!gl;
  if (!gl) gl = cv.getContext('webgl', o);
} catch (e) { gl = null; }

const planos = A.planos = [];
const luz = A.luz = { x: innerWidth * .72, y: innerHeight * .3 };
const mouse = A.mouse = { x: luz.x, y: luz.y, t: -1e9, toque: false };
A.gl = { ok: false, fundo: 1, vel: 0, velAlvo: 0, sol: true, relevo: false }; // relevo: efeito de luz sobre as obras (desligado: as fotos aparecem fiéis)
const parede = document.getElementById('luz-parede');

addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = performance.now(); mouse.toque = e.pointerType === 'touch'; }, { passive: true });
addEventListener('pointerdown', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.t = performance.now(); mouse.toque = e.pointerType === 'touch'; }, { passive: true });

const VS = `attribute vec2 p;uniform vec4 R;uniform vec2 V;varying vec2 v;
void main(){v=p;vec2 q=(R.xy+p*R.zw)/V;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`;
const FS = `precision highp float;varying vec2 v;
uniform sampler2D A,B;uniform vec2 S,M;uniform vec3 cor;
uniform float ka,kb,mx,rev,sai,luz,zoom,verniz,vel,seed,alfa,solido;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+1.),f.x),f.y);}
float pincel(vec2 u,float p,float s){
  if(p<=0.)return 0.;if(p>=1.)return 1.;
  float n=6.;float y=u.y*n+(ns(vec2(u.x*2.3,s))-.5)*.8;
  float b=clamp(floor(y),0.,n-1.);float r=hs(vec2(b,s));
  float x=mod(b,2.)<1.?u.x:1.-u.x;
  float fr=p*2.6-b/n*1.2-r*.3;
  float br=ns(vec2(fract(y)*38.,b+s*3.))*.09+ns(vec2(u.y*260.,s))*.05;
  return 1.-smoothstep(fr-.035,fr,x+br);
}
vec2 cob(vec2 u,float k){float pa=S.x/S.y;if(pa>k)u.y=(u.y-.5)*k/pa+.5;else u.x=(u.x-.5)*pa/k+.5;return u;}
vec3 col(vec2 u,float m){vec3 a=texture2D(A,cob(u,ka)).rgb;if(m<=0.)return a;return mix(a,texture2D(B,cob(u,kb)).rgb,m);}
float lu(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){
  vec2 u=v,px=v*S;float lz=0.,R=min(S.x,S.y)*.24,dm=length(px-M);
  if(zoom>0.){lz=1.-smoothstep(R-1.5,R,dm);u=mix(u,(M+(px-M)/(1.+zoom*2.5))/S,lz);}
  u.x+=vel*(ns(vec2(u.y*70.,seed))-.4)*.06*(1.-lz);
  u.y+=abs(vel)*ns(vec2(u.x*90.,seed+2.))*.012*(1.-lz);
  float m=pincel(v,mx,seed);
  vec3 c=cor;
  if(solido<.5){
    c=col(u,m);
    vec2 e=vec2(1.4/S.x,1.4/S.y)/(1.+zoom*2.5*lz);
    float hx=lu(col(u+vec2(e.x,0.),m))-lu(col(u-vec2(e.x,0.),m));
    float hy=lu(col(u+vec2(0.,e.y),m))-lu(col(u-vec2(0.,e.y),m));
    vec2 gr=vec2(hx,hy)*3.2;gr/=1.+length(gr)*2.2;
    vec3 N=normalize(vec3(-gr,1.));
    vec3 L=normalize(vec3(M-px,min(S.x,S.y)*.35));
    float dif=dot(N,L)-L.z;
    float d=length(M-px)/max(S.x,S.y),g=exp(-d*d*3.);
    float sp=pow(max(dot(N,normalize(L+vec3(0.,0.,1.))),0.),70.)*(.1+verniz*1.2);
    c*=1.+dif*1.5*luz;
    c*=mix(1.,.9+.18*g,luz);
    c+=vec3(1.,.94,.84)*sp*luz+vec3(1.,.82,.6)*g*.05*luz;
    c+=m*(1.-m)*4.*.09;
  }
  float rv=rev>=1.?1.:pincel(v,rev,seed+3.);
  float a=alfa*rv*(1.-(sai>0.?pincel(v,sai,seed+7.):0.));
  c+=rv*(1.-rv)*4.*.1;
  if(zoom>0.){float ring=smoothstep(R-3.5,R-1.5,dm)*(1.-smoothstep(R,R+1.5,dm));c=mix(c,vec3(1.),ring*.85*zoom);}
  gl_FragColor=vec4(clamp(c,0.,1.)*a,a);
}`;

let prog, U = {}, texs = new Map();
function compila() {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  gl.useProgram(prog);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  'R V S M cor ka kb mx rev sai luz zoom verniz vel seed alfa solido A B'.split(' ').forEach(n => U[n] = gl.getUniformLocation(prog, n));
  gl.uniform1i(U.A, 0); gl.uniform1i(U.B, 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
}
if (gl) { try { compila(); A.gl.ok = true; document.documentElement.classList.add('gl'); } catch (e) { console.warn('WebGL indisponível', e); gl = null; } }

function tamanho() {
  const d = Math.min(devicePixelRatio || 1, 2);
  cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d);
  cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  if (gl) gl.viewport(0, 0, cv.width, cv.height);
}
tamanho(); addEventListener('resize', tamanho);

function sobe(src) {
  if (texs.has(src)) return texs.get(src);
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (gl2) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
  else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  texs.set(src, t); return t;
}
A.texDe = src => gl ? sobe(src) : null;
const proporcao = s => (s.naturalWidth || s.width) / (s.naturalHeight || s.height);
function copia(src) {
  if (src.tagName === 'IMG') { const i = src.cloneNode(); i.alt = ''; return i; }
  const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; c.getContext('2d').drawImage(src, 0, 0); return c;
}

/* um "plano" é uma pintura ligada a um elemento .tela */
A.plano = (el, o = {}) => {
  const p = Object.assign({ el, src: null, tex: null, tex2: null, ka: 1, kb: 1, mx: 0, rev: 1, sai: 0, luz: .4, zoom: 0, verniz: 0, alfa: 1,
    solido: null, camada: 0, hide: false, seed: Math.random() * 50, luzFixa: null, luzMin: .4, _op: -1 }, o);
  planos.push(p); return p;
};
A.tirar = p => { const i = planos.indexOf(p); if (i >= 0) planos.splice(i, 1); };
A.por = (p, src) => {
  p.src = src; p.ka = proporcao(src);
  if (gl) { p.tex = sobe(src); }
  else { p.el.querySelector('canvas,img')?.remove(); p.el.prepend(copia(src)); }
  p.el.classList.add('pronta');
};
/* troca a pintura com uma pincelada por cima */
A.trocar = (p, src, dur = 1.3) => {
  if (!p.src || A.reduz || !window.gsap) { A.por(p, src); return Promise.resolve(); }
  gsap.killTweensOf(p, 'mx');
  if (p.tex2) { p.tex = p.tex2; p.ka = p.kb; p.src = p.src2; }
  p.src2 = src; p.kb = proporcao(src); p.mx = 0;
  if (gl) p.tex2 = sobe(src);
  else { const n = copia(src); n.style.cssText = 'position:absolute;inset:0;opacity:0'; p.el.append(n); gsap.to(n, { opacity: 1, duration: dur * .7 }); }
  return new Promise(ok => gsap.to(p, { mx: 1, duration: dur, ease: 'power2.inOut', onComplete() {
    if (gl) { p.tex = p.tex2; p.tex2 = null; }
    else { const v = p.el.querySelectorAll('canvas,img'); v.forEach((n, i) => { if (i < v.length - 1) n.remove(); else n.style.cssText = ''; }); }
    p.src = src; p.ka = p.kb; p.mx = 0; ok();
  } }));
};

const r0 = { left: 0, top: 0, width: 0, height: 0 };
A.render = () => {
  const W = innerWidth, H = innerHeight, agora = performance.now();
  // a luz: segue o cursor/dedo; parada, anda devagar como o sol
  let tx = mouse.x, ty = mouse.y;
  if (agora - mouse.t > 3500 && A.gl.sol) { const s = agora * .00011; tx = W * (.5 + .42 * Math.sin(s)); ty = H * (.22 + .12 * Math.cos(s * 1.3)); }
  const k = agora - mouse.t < 3500 ? .22 : .025;
  luz.x += (tx - luz.x) * k; luz.y += (ty - luz.y) * k;
  if (parede) { parede.style.setProperty('--mx', luz.x.toFixed(0) + 'px'); parede.style.setProperty('--my', luz.y.toFixed(0) + 'px'); }
  A.gl.vel += (A.gl.velAlvo - A.gl.vel) * .12;
  const perto = agora - mouse.t < 2500 && !mouse.toque;

  if (gl) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.V, W, H); gl.uniform1f(U.vel, A.reduz ? 0 : A.gl.vel);
  }
  for (const p of planos) {
    const solido = !!p.solido;
    const fundo = p.camada === 0 ? A.gl.fundo : 1;
    // a caixa (sombra no modo webgl, a imagem inteira sem webgl) acompanha a pintura
    const op = p.hide ? 0 : Math.min(1, p.rev * 1.4) * (1 - p.sai) * p.alfa * fundo;
    if (Math.abs(op - p._op) > .004) { p.el.style.opacity = op; p._op = op; }
    if (!gl || p.hide || (!p.tex && !solido) || !p.el.isConnected) continue;
    const r = p.el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > H || r.right < 0 || r.left > W) continue;
    const a = p.alfa * fundo; if (a <= .002 || p.rev <= 0 || p.sai >= 1) continue;
    const lx = p.luzFixa ? p.luzFixa.x : luz.x, ly = p.luzFixa ? p.luzFixa.y : luz.y;
    const dentro = perto && mouse.x > r.left && mouse.x < r.right && mouse.y > r.top && mouse.y < r.bottom;
    p.luz += ((p.luzFixa ? (p.forca ?? 1) : dentro ? 1 : p.luzMin) - p.luz) * .08;
    gl.uniform4f(U.R, r.left, r.top, r.width, r.height);
    gl.uniform2f(U.S, r.width, r.height);
    gl.uniform2f(U.M, (lx - r.left), (ly - r.top));
    gl.uniform1f(U.ka, p.ka); gl.uniform1f(U.kb, p.kb); gl.uniform1f(U.mx, p.mx);
    gl.uniform1f(U.rev, p.rev); gl.uniform1f(U.sai, p.sai); gl.uniform1f(U.luz, A.gl.relevo ? p.luz : 0);
    gl.uniform1f(U.zoom, p.zoom); gl.uniform1f(U.verniz, A.gl.relevo ? p.verniz : 0); gl.uniform1f(U.seed, p.seed);
    gl.uniform1f(U.alfa, a); gl.uniform1f(U.solido, solido ? 1 : 0);
    if (solido) { const c = A.hex(p.solido); gl.uniform3f(U.cor, c[0] / 255, c[1] / 255, c[2] / 255); }
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, p.tex || null);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, p.tex2 || p.tex || null);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
};
if (!window.gsap) { const loop = () => { A.render(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
