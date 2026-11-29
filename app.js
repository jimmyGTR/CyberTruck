const gridCatalogo = document.getElementById("grid-catalogo");
const gridTorneos = document.getElementById("grid-torneos");
const gridTienda = document.getElementById("grid-tienda");
const botonesFiltro = document.querySelectorAll(".filtro-btn");

const modal = document.getElementById("modal-video");
const reproductor = document.getElementById("reproductor");
const btnCerrar = document.getElementById("cerrar-modal");

// Configurar enlaces directos globales
const msgGeneral = encodeURIComponent("Hola Gaming X, quiero información sobre sus juegos, sala y servicios.");
document.getElementById("btn-nav-ws").href = `https://wa.me/${CONFIG.telefonoWhatsApp}?text=${msgGeneral}`;

const msgSala = encodeURIComponent("Hola Gaming X, quiero reservar un puesto en la Sala de Videojuegos / Estrategia.");
document.getElementById("btn-reservar-sala").href = `https://wa.me/${CONFIG.telefonoWhatsApp}?text=${msgSala}`;
document.getElementById("btn-ver-canal").href = CONFIG.enlaceStreamEnVivo;

// Crear HTML de una tarjeta
function crearTarjetaHTML(item) {
  const mensaje = encodeURIComponent(
    `Hola Gaming X, me interesa: ${item.titulo} (${item.etiqueta}) - ${item.precio}`
  );
  const urlWs = `https://wa.me/${CONFIG.telefonoWhatsApp}?text=${mensaje}`;

  const btnVideo = item.video
    ? `<button class="btn-card btn-trailer" onclick="abrirVideo('${item.video}')">▶ Tráiler</button>`
    : "";

  return `
    <article class="card-cyber">
      <div class="card-img-wrap">
        <img src="${item.imagen}" alt="${item.titulo}" loading="lazy" onerror="this.src='https://placehold.co/600x400/1b1138/00f0ff?text=${encodeURIComponent(item.etiqueta)}'">
        <span class="card-etiqueta">${item.etiqueta}</span>
      </div>
      <div class="card-body">
        <h3>${item.titulo}</h3>
        <p class="card-desc">${item.descripcion}</p>
        <p class="card-precio">${item.precio}</p>
        <div class="card-acciones">
          ${btnVideo}
          <a href="${urlWs}" target="_blank" class="btn-card btn-pedir">${item.textoBoton}</a>
        </div>
      </div>
    </article>
  `;
}

// Renderizar catálogo principal con filtro
function renderizarCatalogo(filtro = "todos") {
  const filtrados = filtro === "todos"
    ? CATALOGO_DATA
    : CATALOGO_DATA.filter(item => item.modulo === filtro);

  gridCatalogo.innerHTML = filtrados.map(crearTarjetaHTML).join("");
}

// Renderizar secciones fijas inferiores
function renderizarSeccionesFijas() {
  const torneos = CATALOGO_DATA.filter(item => item.modulo === "torneos");
  const tienda = CATALOGO_DATA.filter(item => item.modulo === "tienda");

  gridTorneos.innerHTML = torneos.map(crearTarjetaHTML).join("");
  gridTienda.innerHTML = tienda.map(crearTarjetaHTML).join("");
}

// Eventos de filtros
botonesFiltro.forEach(boton => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
    renderizarCatalogo(boton.dataset.filtro);
  });
});

// Control modal de video
function abrirVideo(ruta) {
  reproductor.src = ruta;
  modal.style.display = "flex";
  reproductor.play();
}

function cerrarModal() {
  reproductor.pause();
  reproductor.src = "";
  modal.style.display = "none";
}

btnCerrar.addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarModal();
});

// Inicializar plataforma
renderizarCatalogo("todos");
renderizarSeccionesFijas();
