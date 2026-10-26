/* Componente: tarjetas. Cada función recibe un objeto de datos-demo.js y devuelve un elemento */

// Escapa texto para insertarlo de forma segura en HTML
function escapar(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Crea un <article class="tarjeta"> con el contenido HTML indicado
function crearTarjeta(imagen, alt, cuerpoHTML) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta";
  tarjeta.innerHTML = `<img src="${escapar(imagen)}" alt="${escapar(alt)}"><div class="tarjeta-cuerpo">${cuerpoHTML}</div>`;
  return tarjeta;
}

function tarjetaEspecialidad(e) {
  return crearTarjeta(e.imagen, e.nombre, `
    <h3>${escapar(e.nombre)}</h3>
    <p>${escapar(e.descripcion)}</p>
    <a class="btn btn-primario acciones" href="cursos.html?especialidad=${encodeURIComponent(e.id)}">Ver cursos</a>`);
}

function tarjetaCurso(c) {
  const esp = buscarEspecialidad(c.especialidadId);
  return crearTarjeta(c.imagen, c.nombre, `
    <span class="etiqueta">${escapar(esp ? esp.nombre : "Sin especialidad")}</span>
    <h3>${escapar(c.nombre)}</h3>
    <dl class="datos">
      <dt>Modalidad:</dt><dd>${escapar(c.modalidad)}</dd>
      <dt>Instructor:</dt><dd>${escapar(c.instructor)}</dd>
      <dt>Inicio:</dt><dd>${escapar(c.inicio)}</dd>
      <dt>Duración:</dt><dd>${escapar(c.duracion)}</dd>
      <dt>Costo:</dt><dd>${escapar(c.costo)}</dd>
    </dl>
    <button class="btn btn-claro acciones" data-curso="${escapar(c.id)}">Más información</button>`);
}

function tarjetaActividad(a) {
  return crearTarjeta(a.imagen, a.titulo, `
    <h3>${escapar(a.titulo)}</h3>
    <p>${escapar(a.descripcion)}</p>
    <span class="etiqueta">${escapar(a.fecha || "Fecha por definir")}</span>`);
}

// Muestra una lista de datos como tarjetas dentro de un contenedor
function pintarTarjetas(idContenedor, datos, crearFn) {
  const contenedor = document.getElementById(idContenedor);
  contenedor.innerHTML = "";
  datos.forEach(d => contenedor.appendChild(crearFn(d)));
}
