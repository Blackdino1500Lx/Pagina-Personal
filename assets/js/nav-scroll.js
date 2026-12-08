// Marca la barra de navegación cuando la página tiene scroll.
// El estilo (vidrio más opaco) está en assets/style/nav-glass.css.

const UMBRAL_SCROLL = 20; // px de scroll antes de marcar la barra

function actualizarBarra(barra) {
  barra.classList.toggle("is-scrolled", window.scrollY > UMBRAL_SCROLL);
}

function iniciarNavScroll() {
  const barra = document.querySelector(".top");
  if (!barra) return;

  actualizarBarra(barra);
  window.addEventListener("scroll", () => actualizarBarra(barra), { passive: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarNavScroll);
} else {
  iniciarNavScroll();
}
