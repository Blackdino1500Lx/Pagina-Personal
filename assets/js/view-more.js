// /assets/js/view-more.js

// Cada tarjeta abre la ficha del proyecto en proyectos.html (#ficha).
const projectData = [
    {
        name: "Imperium",
        tag: "E-Commerce",
        description: "Perfumería en línea: catálogo de más de 500 fragancias con filtros, quiz de recomendación y pedidos por WhatsApp.",
        image: "assets/img/imperium.webp",
        ficha: "imperium"
    },
    {
        name: "Secret Garden",
        tag: "Sitio web + Reservas",
        description: "Estética y Yoshimi Nails en un solo sitio: servicios, productos, carrito y agenda de citas en línea.",
        image: "assets/img/secret-garden.webp",
        ficha: "secret-garden"
    },
    {
        name: "TeachNest",
        tag: "Plataforma educativa",
        description: "Plataforma para una tutora independiente: alumnos, material privado, prácticas y retroalimentación en un solo lugar.",
        image: "assets/img/teachnest.webp",
        ficha: "teachnest"
    },
    {
        name: "OZ — Organizador",
        tag: "Sistema privado",
        description: "Organizador con categorías compartidas, agenda, notas y archivos adjuntos. Cada usuario ve solo lo suyo.",
        image: "assets/img/oz.webp",
        logo: "logo-oz",
        ficha: "oz"
    },
    {
        name: "2Seller",
        tag: "Sistema privado · PWA",
        description: "App de pedidos para vendedores que funciona sin internet, con clientes, productos y reportes de ventas.",
        image: "assets/img/2seller.webp",
        logo: "logo-2seller",
        ficha: "2seller"
    },
    {
        name: "KerryCare CR",
        tag: "Sitio web + Reservas",
        description: "Estudio de belleza con más de 18 servicios y reservas en línea según los horarios reales.",
        image: "assets/img/kerrycarecr.webp",
        ficha: "kerrycare"
    },
    {
        name: "MoonGrow",
        tag: "App Web",
        description: "Calendario lunar interactivo con recomendaciones de riego según la fase de la luna.",
        image: "assets/img/moongrow.webp",
        ficha: "moongrow"
    }
];

let projectsLoaded = false;
const INITIAL_DISPLAY_COUNT = 2;

function createProjectElement(project) {
    const projectDiv = document.createElement('a');
    projectDiv.className = 'projects-child';
    projectDiv.href = `proyectos.html#${project.ficha}`;

    // Los proyectos con "logo" muestran su logo centrado sobre su color de marca
    const clases = project.logo ? `child-image child-image--logo ${project.logo}` : 'child-image vertical-image';
    const imagen = `<div class="${clases}" style="background-image: url('${project.image}');"></div>`;

    projectDiv.innerHTML = `
        <div class="child-info title-container">
            ${project.tag ? `<span class="project-tag">${project.tag}</span>` : ''}
            <h4 class="quicksand-font">${project.name}</h4>
        </div>
        ${imagen}
        <div class="child-info description-container">
            <p class="quicksand-font">${project.description}</p>
            <span class="project-cta">Ver proyecto →</span>
        </div>
    `;

    return projectDiv;
}

function renderProjectsItems(startIndex, count) {
    const container = document.getElementById('projects-list');
    
    if (startIndex === 0) {
        container.innerHTML = '';
    }

    const endIndex = Math.min(startIndex + count, projectData.length);
    const itemsToRender = projectData.slice(startIndex, endIndex);

    itemsToRender.forEach(project => {
        const element = createProjectElement(project);
        container.appendChild(element);
    });
}

function showRemainingProjects() {
    const button = document.getElementById('loadProjectsButton');
    if (projectsLoaded) return;
    renderProjectsItems(INITIAL_DISPLAY_COUNT, projectData.length - INITIAL_DISPLAY_COUNT);
    projectsLoaded = true;
    button.classList.add('hidden'); 
}

function initializeProjects() {
    const button = document.getElementById('loadProjectsButton');
    const body = document.body;
    
    setTimeout(() => {
        body.classList.add('loaded');
    }, 10);

    if (projectData.length === 0) {
        const container = document.getElementById('projects-list');
        container.innerHTML = '<p style="text-align: center; color: var(--jet);">No hay proyectos disponibles para mostrar.</p>';
        if (button) button.classList.add('hidden'); 
        return;
    }

    if (projectData.length <= INITIAL_DISPLAY_COUNT) {
        renderProjectsItems(0, projectData.length);
        projectsLoaded = true;
        if (button) button.classList.add('hidden');
    } else {
        renderProjectsItems(0, INITIAL_DISPLAY_COUNT);
        if (button) {
            button.addEventListener('click', showRemainingProjects);
        }
    }
}

document.addEventListener("DOMContentLoaded", initializeProjects);
