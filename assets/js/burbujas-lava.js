// Burbujas tipo lámpara de lava en las tarjetas de servicios.
// Al tocarlas se dividen, flotan por la tarjeta y se vuelven a unir.

function moverGotas(gotas, w, h, dt) {
  gotas.forEach((g) => {
    g.espera = Math.max(0, g.espera - dt);
    g.t = (g.t || 0) + dt;
    // Deriva libre: cada gota pasea hacia un punto cualquiera de la tarjeta
    g.rumbo = (g.rumbo || 0) - dt;
    if (g.rumbo <= 0 || !g.meta) {
      g.meta = { x: w * Math.random(), y: h * Math.random() };
      g.rumbo = 2.5 + Math.random() * 3;
    }
    const mx = g.meta.x - g.x, my = g.meta.y - g.y, md = Math.hypot(mx, my) || 1;
    g.vx += (mx / md) * 30 * dt;
    g.vy += (my / md) * 30 * dt;
    gotas.forEach((o) => {
      if (o === g) return;
      const dx = o.x - g.x, dy = o.y - g.y, d = Math.hypot(dx, dy) || 1;
      if (g.espera === 0 && o.espera === 0) {
        g.vx += (dx / d) * 48 * dt;
        g.vy += (dy / d) * 48 * dt;
      } else if (d < g.r + o.r + 28) {
        g.vx -= (dx / d) * 85 * dt;
        g.vy -= (dy / d) * 85 * dt;
      }
    });
    // Viscosidad: el líquido frena y suaviza todo cambio
    const freno = Math.pow(0.45, dt);
    g.vx *= freno;
    g.vy *= freno;
    g.x += g.vx * dt;
    g.y += g.vy * dt;
    g.rv = (g.rv || g.r) + (g.r - (g.rv || g.r)) * Math.min(1, 3 * dt);
    g.ex = (g.ex || 0) + (g.vx - (g.ex || 0)) * Math.min(1, 2 * dt);
    g.ey = (g.ey || 0) + (g.vy - (g.ey || 0)) * Math.min(1, 2 * dt);
    const margen = Math.min(g.r * 0.9, w / 2);
    if (g.x < margen) g.vx += (margen - g.x) * 6 * dt;
    if (g.x > w - margen) g.vx -= (g.x - w + margen) * 6 * dt;
    if (g.y < margen) g.vy += (margen - g.y) * 6 * dt;
    if (g.y > h - margen) g.vy -= (g.y - h + margen) * 6 * dt;
  });
}
// La gota grande absorbe poco a poco a la pequeña
function unirGotas(gotas, dt) {
  for (let i = 0; i < gotas.length; i++) {
    for (let j = i + 1; j < gotas.length; j++) {
      const a = gotas[i], b = gotas[j];
      if (a.espera > 0 || b.espera > 0) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) > (a.r + b.r) * 0.85) continue;
      const grande = a.r >= b.r ? a : b, chica = grande === a ? b : a;
      const paso = Math.min(chica.r * chica.r, (900 + chica.r * chica.r * 1.6) * dt);
      grande.r = Math.sqrt(grande.r * grande.r + paso);
      chica.r = Math.sqrt(Math.max(0, chica.r * chica.r - paso));
      chica.x += (grande.x - chica.x) * Math.min(1, 1.5 * dt);
      chica.y += (grande.y - chica.y) * Math.min(1, 1.5 * dt);
      if (chica.r < 10) {
        grande.r = Math.sqrt(grande.r * grande.r + chica.r * chica.r);
        gotas.splice(gotas.indexOf(chica), 1);
        return;
      }
    }
  }
}
function pintarGotas(t, w, h, tiempo) {
  const ctx = t.ctx;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = t.color;
  t.gotas.forEach((g) => {
    const rv = g.rv || g.r;
    const rapidez = Math.hypot(g.ex || 0, g.ey || 0);
    const estira = 1 + Math.min(rapidez / 160, 0.28) + 0.05 * Math.sin(tiempo * 1.1 + g.fase);
    const rumbo = Math.atan2(g.ey || 0, g.ex || 1);
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(rumbo);
    ctx.scale(estira, 1 / estira);
    ctx.rotate(-rumbo);
    ctx.beginPath();
    for (let a = 0; a < 6.28; a += 0.08) {
      const r = rv * (1 + 0.11 * Math.sin(2 * a + tiempo * 0.9 + g.fase)
        + 0.07 * Math.sin(3 * a - tiempo * 0.7 + g.fase * 2)
        + 0.03 * Math.sin(5 * a + tiempo * 1.3));
      if (a === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
}

function tocarTarjeta(tarjeta, ev) {
  if (!tarjeta.gotas) return;
  const caja = tarjeta.lienzo.getBoundingClientRect();
  const conTeclado = ev.detail === 0;
  const x = ev.clientX - caja.left;
  const y = ev.clientY - caja.top;
  const lejania = (g) => (conTeclado ? -g.r : Math.hypot(g.x - x, g.y - y) - g.r);
  const gota = tarjeta.gotas.slice().sort((a, b) => lejania(a) - lejania(b))[0];
  if (!conTeclado && lejania(gota) > 30) return;
  dividir(tarjeta.gotas, gota);
}

function dividir(gotas, gota) {
  if (gota.r < 30) return;
  const partes = gota.r > 60 ? 3 : 2;
  const inicio = Math.random() * 6.28;
  gotas.splice(gotas.indexOf(gota), 1);
  for (let n = 0; n < partes; n++) {
    const a = inicio + (n * 6.28) / partes;
    gotas.push({
      x: gota.x + Math.cos(a) * gota.r * 0.4, y: gota.y + Math.sin(a) * gota.r * 0.4,
      r: gota.r / Math.sqrt(partes), vx: Math.cos(a) * 85, vy: Math.sin(a) * 85, rv: gota.r * 0.7,
      espera: 5 + Math.random() * 2, fase: Math.random() * 6
    });
  }
}

function crearTarjeta(boton) {
  const lienzo = boton.querySelector('canvas');
  const tarjeta = { lienzo: lienzo, ctx: lienzo.getContext('2d'), color: lienzo.dataset.color, gotas: null };
  boton.addEventListener('click', (ev) => tocarTarjeta(tarjeta, ev));
  return tarjeta;
}

function actualizarTarjeta(t, dt, tiempo) {
  const w = t.lienzo.clientWidth, h = t.lienzo.clientHeight;
  if (!w || !h) return;
  // El lienzo se dibuja a la densidad real de la pantalla (2x o 3x en celular)
  // para que las gotas no se vean borrosas; las cuentas siguen en px de CSS.
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const aw = Math.round(w * dpr), ah = Math.round(h * dpr);
  if (t.lienzo.width !== aw || t.lienzo.height !== ah) { t.lienzo.width = aw; t.lienzo.height = ah; }
  t.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!t.gotas) t.gotas = [{ x: w - 90, y: 100, r: 82, vx: -14, vy: 10, espera: 0, fase: Math.random() * 6 }];
  moverGotas(t.gotas, w, h, dt);
  unirGotas(t.gotas, dt);
  pintarGotas(t, w, h, tiempo);
}

function iniciarLava() {
  const tarjetas = Array.from(document.querySelectorAll('.lava'), crearTarjeta);
  if (!tarjetas.length) return;
  let previo = 0;
  const animar = (ms) => {
    const dt = Math.min((ms - (previo || ms)) / 1000, 0.033);
    previo = ms;
    tarjetas.forEach((t) => actualizarTarjeta(t, dt, ms / 1000));
    requestAnimationFrame(animar);
  };
  requestAnimationFrame(animar);
}

iniciarLava();
