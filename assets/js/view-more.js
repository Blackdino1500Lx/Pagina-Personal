// /assets/js/view-more.js

// Proyectos sin "image" son privados: muestran un panel con candado
// y su "link" lleva al caso de estudio en proyectos.html.
const projectData = [
    {
        name: "Imperium",
        tag: "E-Commerce",
        description: "Perfumería en línea: catálogo de más de 500 fragancias con filtros, quiz de recomendación y pedidos por WhatsApp.",
        image: "assets/img/imperium.webp",
        link: "https://imperiumcr.com/"
    },
    {
        name: "Secret Garden",
        tag: "Sitio web + Reservas",
        description: "Estética y Yoshimi Nails en un solo sitio: servicios, productos, carrito y agenda de citas en línea.",
        image: "assets/img/secret-garden.webp",
        link: "https://sgestetica.beauty/"
    },
    {
        name: "OZ — Organizador",
        tag: "Sistema privado",
        description: "Organizador con categorías compartidas, agenda, notas y archivos adjuntos. Cada usuario ve solo lo suyo.",
        link: "proyectos.html#oz"
    },
    {
        name: "2Seller",
        tag: "Sistema privado · PWA",
        description: "App de pedidos para vendedores que funciona sin internet, con clientes, productos y reportes de ventas.",
        link: "proyectos.html#2seller"
    },
    {
        name: "KerryCare CR",
        tag: "App Web",
        description: "Servicios de Belleza y Estética. Gestión de citas, productos y servicios. Plataforma para clientes y administradores.",
        image: "assets/img/kerrycarecr.webp",
        link: "https://kerrycarecr.com/"
    },
    {
        name: "MoonGrow",
        tag: "App Web",
        description: "Fases lunares y riego inteligente de plantas. Calendario lunar interactivo con recomendaciones de riego según la fase de la luna.",
        image: "assets/img/moongrow.webp",
        link: "https://moongrow.edevcr.com/"
    },
    {
        name: "TeachNest",
        tag: "Plataforma EdTech",
        description: "Plataforma educativa para docentes independientes: gestión de alumnos, prácticas inteligentes y sandbox de matemáticas.",
        image: "assets/img/teachnest.webp",
        link: "https://teachnestcr.com"
    },
    {
        name: "Gestion Cultural Alajuelita",
        tag: "App Web",
        description: "Aplicación para la gestión de recursos culturales y administrativos.",
        image: "assets/img/GestAlajuelitaMuni.webp",
        link: "https://gestioncultural-alajuelita.netlify.app/"
    },
    {
        name: "Andrea's Body Skin",
        tag: "E-Commerce",
        description: "Sitio web de e-commerce centrado en el cuidado personal y la estética.",
        image: "assets/img/andrea-body-skin.webp",
        link: "https://blackdino1500lx.github.io/Andrea-s-Body-Skin/"
    }
    
];

let projectsLoaded = false;
const INITIAL_DISPLAY_COUNT = 2;

function createProjectElement(project) {
    const projectDiv = document.createElement('a');
    projectDiv.className = 'projects-child';
    projectDiv.href = project.link;
    if (project.link.startsWith('http')) {
        projectDiv.target = '_blank';
        projectDiv.rel = 'noopener';
    }

    const imagen = project.image
        ? `<div class="child-image vertical-image" style="background-image: url('${project.image}');"></div>`
        : `<div class="child-image child-image--privado" aria-hidden="true"><span>${project.name}</span></div>`;

    projectDiv.innerHTML = `
        <div class="child-info title-container">
            ${project.tag ? `<span class="project-tag">${project.tag}</span>` : ''}
            <h4 class="quicksand-font">${project.name}</h4>
        </div>
        ${imagen}
        <div class="child-info description-container">
            <p class="quicksand-font">${project.description}</p>
            <span class="project-cta">${project.image ? 'Ver proyecto →' : 'Ver cómo funciona →'}</span>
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
