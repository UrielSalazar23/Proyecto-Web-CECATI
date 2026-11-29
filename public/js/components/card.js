/* Componente: tarjetas reutilizables generadas a partir de los registros de MySQL. */

// ---------- ESPECIALIDADES ----------
function tarjetaEspecialidad(e) {
  const sinCursos = Number(e.cursos_count) === 0;
  const avisoSinCursos = sinCursos
    ? '<p class="etiqueta">Actualmente no tiene cursos registrados</p>'
    : `<p class="etiqueta">${Number(e.cursos_count)} curso(s) disponible(s)</p>`;

  return `
    <article class="tarjeta">
      <img src="${escaparHtml(rutaRecurso(e.imagen))}" alt="${escaparHtml(e.nombre)}">
      <div class="tarjeta-cuerpo">
        <h3>${escaparHtml(e.nombre)}</h3>
        <p>${escaparHtml(e.descripcion || "")}</p>
        ${avisoSinCursos}
        <a class="btn btn-primario acciones" href="${urlSitio("/cursos?especialidad=" + e.id)}">Ver cursos</a>
      </div>
    </article>`;
}

function pintarEspecialidades(lista) {
  const contenedor = document.getElementById("lista-especialidades");
  if (!lista || lista.length === 0) {
    contenedor.innerHTML = '<p class="aviso">No hay especialidades registradas por el momento.</p>';
    return;
  }
  let html = "";
  for (const e of lista) {
    html += tarjetaEspecialidad(e);
  }
  contenedor.innerHTML = html;
}

// ---------- CURSOS ----------
function tarjetaCurso(c) {
  const nombreEspecialidad = c.especialidad ? c.especialidad.nombre : "Sin especialidad";
  const bloqueDescripcion = c.descripcion
    ? `<p>${escaparHtml(c.descripcion)}</p>`
    : "";

  return `
    <article class="tarjeta">
      <img src="${escaparHtml(rutaRecurso(c.imagen))}" alt="${escaparHtml(c.nombre)}">
      <div class="tarjeta-cuerpo">
        <span class="etiqueta">${escaparHtml(nombreEspecialidad)}</span>
        <h3>${escaparHtml(c.nombre)}</h3>
        ${bloqueDescripcion}
        <dl class="datos">
          <dt>Modalidad:</dt><dd>${escaparHtml(c.modalidad)}</dd>
          <dt>Instructor:</dt><dd>${escaparHtml(c.instructor)}</dd>
          <dt>Inicio:</dt><dd>${escaparHtml(c.fecha_inicio)}</dd>
          <dt>Duración:</dt><dd>${escaparHtml(c.duracion)}</dd>
          <dt>Costo:</dt><dd>${escaparHtml(c.costo)}</dd>
        </dl>
        <button class="btn btn-claro acciones" onclick="abrirCurso(${Number(c.id)})">Más información</button>
      </div>
    </article>`;
}

function pintarCursos(lista, mensajeVacio) {
  const contenedor = document.getElementById("lista-cursos");
  if (!lista || lista.length === 0) {
    contenedor.innerHTML = `<p class="aviso">${escaparHtml(mensajeVacio || "No hay cursos registrados en este momento.")}</p>`;
    return;
  }
  let html = "";
  for (const c of lista) {
    html += tarjetaCurso(c);
  }
  contenedor.innerHTML = html;
}

// ---------- ACTIVIDADES CULTURALES ----------
function tarjetaActividad(a) {
  return `
    <article class="tarjeta">
      <img src="${escaparHtml(rutaRecurso(a.imagen))}" alt="${escaparHtml(a.titulo)}">
      <div class="tarjeta-cuerpo">
        <h3>${escaparHtml(a.titulo)}</h3>
        <p>${escaparHtml(a.descripcion)}</p>
        <span class="etiqueta">${escaparHtml(a.fecha || "Fecha por definir")}</span>
      </div>
    </article>`;
}

function pintarCultura(lista) {
  const contenedor = document.getElementById("lista-cultura");
  if (!lista || lista.length === 0) {
    contenedor.innerHTML = '<p class="aviso">No hay actividades culturales registradas por el momento.</p>';
    return;
  }
  let html = "";
  for (const a of lista) {
    html += tarjetaActividad(a);
  }
  contenedor.innerHTML = html;
}
