// Logos E+DEV flotando en el fondo del hero
function iniciarLogos(c) {
  const ctx = c.getContext('2d');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const contraste = { '#78d5ce': '#41337A', '#41337A': '#78d5ce', '#6ea4bf': '#41337A' };
  const colores = Object.keys(contraste);
  const azar = (min, max) => min + Math.random() * (max - min);
  const color = () => colores[Math.floor(Math.random() * colores.length)];
  let logos = [], previo = 0;

  const distancia = (otro, x, y) => Math.hypot(otro.x - x, otro.y - y);

  const lugarLibre = (l, w, h) => {
    let mejor = null, lejos = -1;
    for (let i = 0; i < 12; i++) {
      const x = azar(0, w * 0.82), y = azar(20, h * 0.88);
      const cerca = Math.min(...logos.filter((o) => o !== l).map((o) => distancia(o, x, y)), 9999);
      if (cerca > lejos) { lejos = cerca; mejor = { x: x, y: y }; }
    }
    return mejor;
  };

  const renacer = (l, w, h) => {
    Object.assign(l, lugarLibre(l, w, h), {
      angulo: azar(0, Math.PI * 2), rapidez: azar(14, 28),
      tam: azar(24, w < 700 ? 48 : 96), color: color(),
      vida: azar(6, 11), edad: 0, giro: azar(0, 6)
    });
  };

  const crearLogos = (w, h) => {
    const total = w < 700 ? 4 : 7;
    logos = [];
    for (let i = 0; i < total; i++) {
      const l = {};
      renacer(l, w, h);
      l.edad = (l.vida * i) / total;
      logos.push(l);
    }
  };

  const mover = (l, w, h, dt, t) => {
    l.angulo += (Math.random() - 0.5) * 1.6 * dt + Math.sin(t * 0.7 + l.giro) * 0.5 * dt;
    let vx = Math.cos(l.angulo), vy = Math.sin(l.angulo);
    l.x += vx * l.rapidez * dt;
    l.y += vy * l.rapidez * dt;
    ctx.font = '700 ' + l.tam + 'px Quicksand, sans-serif';
    const ancho = ctx.measureText('E+DEV').width;
    let reboto = false;
    if (l.x < 0 || l.x > w - ancho) { vx = -vx; l.x = Math.max(0, Math.min(l.x, w - ancho)); reboto = true; }
    if (l.y < 0 || l.y > h - l.tam) { vy = -vy; l.y = Math.max(0, Math.min(l.y, h - l.tam)); reboto = true; }
    if (reboto) l.angulo = Math.atan2(vy, vx);
  };

  const pintar = (l) => {
    const fundido = quieto ? 1 : Math.pow(Math.sin(Math.PI * Math.min(l.edad / l.vida, 1)), 2);
    ctx.font = '700 ' + l.tam + 'px Quicksand, sans-serif';
    ctx.textBaseline = 'top';
    ctx.globalAlpha = fundido * 0.55;
    ctx.strokeStyle = l.color;
    ctx.lineWidth = 1.2;
    const anchoE = ctx.measureText('E').width;
    const anchoMas = ctx.measureText('+').width;
    ctx.strokeText('E', l.x, l.y);
    ctx.strokeText('DEV', l.x + anchoE + anchoMas, l.y);
    ctx.globalAlpha = fundido * 0.9;
    ctx.fillStyle = contraste[l.color];
    ctx.fillText('+', l.x + anchoE, l.y);
    ctx.globalAlpha = 1;
  };

  const dibujar = (ms) => {
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; crearLogos(w, h); }
    const dt = Math.min((ms - previo) / 1000, 0.05);
    previo = ms;
    ctx.clearRect(0, 0, w, h);
    logos.forEach((l) => {
      if (!quieto) {
        l.edad += dt;
        if (l.edad > l.vida) renacer(l, w, h);
        mover(l, w, h, dt, ms / 1000);
      }
      pintar(l);
    });
    if (!quieto) requestAnimationFrame(dibujar);
  };
  requestAnimationFrame(dibujar);
}

const lienzoHero = document.getElementById('hero-logos');
if (lienzoHero) iniciarLogos(lienzoHero);
