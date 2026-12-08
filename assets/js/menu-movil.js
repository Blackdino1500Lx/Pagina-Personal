// Abre y cierra el menú móvil (hamburguesa).

function iniciarMenuMovil() {
  const boton = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  const header = document.querySelector("header");
  if (!boton || !nav || !header) return;

  boton.addEventListener("click", () => header.classList.toggle("menu-open"));
  nav.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => header.classList.remove("menu-open"));
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarMenuMovil);
} else {
  iniciarMenuMovil();
}
