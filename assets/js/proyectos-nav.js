// Nav de proyectos: muestra una ficha a la vez según el #enlace.
// Sin JavaScript se ven todas las fichas, una debajo de otra.

function obtenerFichas() {
  return Array.from(document.querySelectorAll(".ficha"));
}

function idDesdeHash(fichas) {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return fichas.some((ficha) => ficha.id === id) ? id : fichas[0].id;
}

function marcarPildora(id) {
  document.querySelectorAll(".proyecto-pill").forEach((pill) => {
    const activa = pill.getAttribute("href") === `#${id}`;
    if (activa) {
      pill.setAttribute("aria-current", "true");
      pill.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    } else {
      pill.removeAttribute("aria-current");
    }
  });
}

function mostrarFicha(id, fichas) {
  fichas.forEach((ficha) => ficha.classList.toggle("is-activa", ficha.id === id));
  marcarPildora(id);
}

function subirAlInicioDeFichas() {
  const contenedor = document.querySelector(".fichas");
  const nav = document.querySelector(".proyectos-nav");
  const destino = contenedor.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 110;
  if (window.scrollY > destino) window.scrollTo({ top: destino, behavior: "smooth" });
}

function iniciarProyectosNav() {
  const fichas = obtenerFichas();
  const contenedor = document.querySelector(".fichas");
  if (!fichas.length || !contenedor) return;

  contenedor.classList.add("una-a-la-vez");
  mostrarFicha(idDesdeHash(fichas), fichas);

  document.querySelectorAll(".proyecto-pill").forEach((pill) => {
    pill.addEventListener("click", (evento) => {
      evento.preventDefault();
      const id = pill.getAttribute("href").slice(1);
      history.pushState(null, "", `#${id}`);
      mostrarFicha(id, fichas);
      subirAlInicioDeFichas();
    });
  });

  window.addEventListener("popstate", () => mostrarFicha(idDesdeHash(fichas), fichas));
  window.addEventListener("hashchange", () => mostrarFicha(idDesdeHash(fichas), fichas));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarProyectosNav);
} else {
  iniciarProyectosNav();
}
