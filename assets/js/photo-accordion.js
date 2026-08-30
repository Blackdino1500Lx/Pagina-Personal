// /assets/js/photo-accordion.js
// Controla el acordeón "Ver más" de las categorías en fotografia.html

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");

    const sections = document.querySelectorAll(".photo-section");

    sections.forEach(section => {
        const header = section.querySelector(".photo-section-header");
        const toggleLabel = section.querySelector(".photo-section-toggle");
        if (!header) return;

        header.addEventListener("click", () => {
            const isOpen = section.classList.toggle("open");
            header.setAttribute("aria-expanded", String(isOpen));
            if (toggleLabel) {
                toggleLabel.textContent = isOpen ? "Ver menos −" : "Ver más +";
            }
        });
    });
});
