// Logos E+DEV flotando en el fondo del hero
function iniciarLogos(c) {
  const ctx = c.getContext('2d');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const contraste = { '#78d5ce': '#41337A', '#41337A': '#78d5ce', '#6ea4bf': '#41337A' };
  const colores = Object.keys(contraste);
  const azar = (min, max) => min + Math.random() * (max - min);
  const color = () => colores[Math.floor(Math.random() * colores.length)];
  let logos = [], previo = 0;

  // Lienzo a la densidad real de la pantalla para que el texto no se vea borroso
  const densidad = () => Math.min(window.devicePixelRatio || 1, 3);

  // Cada logo se dibuja una vez en un lienzo aparte. El contorno se traza al
  // doble de grosor y luego se borra el interior de las letras: así queda solo
  // el borde exterior, parejo, sin las líneas internas donde se cruzan las
  // piezas de la fuente.
  const crearSprite = (tam, col) => {
    const dpr = densidad(), grosor = 1.3, margen = 4;
    const fuente = '700 ' + tam + 'px Quicksand, sans-serif';
    ctx.font = fuente;
    const anchoE = ctx.measureText('E').width;
    const anchoMas = ctx.measureText('+').width;
    const ancho = ctx.measureText('E+DEV').width;
    const w = ancho + margen * 2, h = tam * 1.25 + margen * 2;
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.ceil(w * dpr); lienzo.height = Math.ceil(h * dpr);
    const s = lienzo.getContext('2d');
    s.scale(dpr, dpr);
    s.font = fuente;
    s.textBaseline = 'top';
    s.lineJoin = 'round';
    s.lineWidth = grosor * 2;
    s.strokeStyle = col;
    s.globalAlpha = 0.6;
    s.strokeText('E', margen, margen);
    s.strokeText('DEV', margen + anchoE + anchoMas, margen);
    s.globalAlpha = 1;
    s.globalCompositeOperation = 'destination-out';
    s.fillText('E', margen, margen);
    s.fillText('DEV', margen + anchoE + anchoMas, margen);
    s.globalCompositeOperation = 'source-over';
    s.fillStyle = contraste[col];
    s.fillText('+', margen + anchoE, margen);
    return { lienzo: lienzo, w: w, h: h, margen: margen, ancho: ancho };
  };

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
    l.sprite = crearSprite(l.tam, l.color);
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
    const ancho = l.sprite.ancho;
    let reboto = false;
    if (l.x < 0 || l.x > w - ancho) { vx = -vx; l.x = Math.max(0, Math.min(l.x, w - ancho)); reboto = true; }
    if (l.y < 0 || l.y > h - l.tam) { vy = -vy; l.y = Math.max(0, Math.min(l.y, h - l.tam)); reboto = true; }
    if (reboto) l.angulo = Math.atan2(vy, vx);
  };

  const pintar = (l) => {
    const fundido = quieto ? 1 : Math.pow(Math.sin(Math.PI * Math.min(l.edad / l.vida, 1)), 2);
    const sp = l.sprite;
    ctx.globalAlpha = fundido * 0.9;
    ctx.drawImage(sp.lienzo, l.x - sp.margen, l.y - sp.margen, sp.w, sp.h);
    ctx.globalAlpha = 1;
  };

  const dibujar = (ms) => {
    const w = c.clientWidth, h = c.clientHeight;
    const dpr = densidad();
    if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); crearLogos(w, h);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

// Se espera a la fuente para que los logos no se preparen con la de reserva
const lienzoHero = document.getElementById('hero-logos');
if (lienzoHero) {
  const fuente = document.fonts ? document.fonts.load('700 48px Quicksand') : Promise.resolve();
  const espera = new Promise((listo) => setTimeout(listo, 2500));
  Promise.race([fuente, espera]).catch(() => {}).then(() => iniciarLogos(lienzoHero));
}
