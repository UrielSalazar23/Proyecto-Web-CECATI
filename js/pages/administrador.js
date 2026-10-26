/* Panel de administración (DEMOSTRACIÓN): muestra tablas y formularios, pero NO guarda nada.
   Cada sección define: columnas de la tabla [título, función] y campos del formulario [nombre, etiqueta, tipo]. */
const secciones = {
  especialidades: {
    titulo: "Especialidades",
    datos: () => especialidades,
    columnas: [
      ["Imagen", e => `<img class="miniatura" src="${escapar(e.imagen)}" alt="">`],
      ["Nombre", e => escapar(e.nombre)],
      ["Descripción", e => escapar(e.descripcion)],
      ["Cursos asociados", e => contarCursos(e.id)]
    ],
    campos: [["nombre", "Nombre"], ["descripcion", "Descripción", "textarea"], ["imagen", "Imagen (ruta)"]]
  },
  cursos: {
    titulo: "Cursos",
    datos: () => cursos,
    columnas: [
      ["Nombre", c => escapar(c.nombre)],
      ["Especialidad", c => escapar(buscarEspecialidad(c.especialidadId)?.nombre)],
      ["Modalidad", c => escapar(c.modalidad)],
      ["Instructor", c => escapar(c.instructor)],
      ["Inicio", c => escapar(c.inicio)],
      ["Duración", c => escapar(c.duracion)],
      ["Costo", c => escapar(c.costo)]
    ],
    campos: [["nombre", "Nombre"], ["especialidadId", "Especialidad", "select"], ["modalidad", "Modalidad"],
             ["instructor", "Instructor"], ["inicio", "Fecha de inicio"], ["duracion", "Duración"], ["costo", "Costo"],
             ["imagen", "Imagen (ruta)"], ["aprenderas", "¿Qué aprenderás?", "textarea"], ["realizaras", "¿Qué se realizará?", "textarea"]]
  },
  cultura: {
    titulo: "Actividades culturales",
    datos: () => actividades,
    columnas: [
      ["Imagen", a => `<img class="miniatura" src="${escapar(a.imagen)}" alt="">`],
      ["Título", a => escapar(a.titulo)],
      ["Fecha", a => escapar(a.fecha || "Por definir")],
      ["Descripción", a => escapar(a.descripcion)]
    ],
    campos: [["titulo", "Título"], ["fecha", "Fecha"], ["descripcion", "Descripción", "textarea"], ["imagen", "Imagen (ruta)"]]
  }
};
let seccionActual = "especialidades";

// Dibuja las pestañas y la tabla de la sección elegida
function mostrarSeccion(clave) {
  seccionActual = clave;
  const s = secciones[clave];
  document.getElementById("pestanas").innerHTML = Object.entries(secciones).map(([k, v]) =>
    `<button class="btn btn-claro ${k === clave ? "activo" : ""}" data-seccion="${k}">${v.titulo}</button>`).join("");

  const encabezado = s.columnas.map(c => `<th>${c[0]}</th>`).join("") + "<th>Acción</th>";
  const filas = s.datos().map(d =>
    "<tr>" + s.columnas.map(c => `<td>${c[1](d)}</td>`).join("") +
    `<td><button class="btn btn-primario" data-editar="${escapar(d.id)}">Editar</button></td></tr>`).join("");
  document.getElementById("tabla").innerHTML = `<table><thead><tr>${encabezado}</tr></thead><tbody>${filas}</tbody></table>`;
}

// Crea un campo del formulario con el valor actual
function campoFormulario([nombre, etiqueta, tipo], valor) {
  let control;
  if (tipo === "textarea") control = `<textarea name="${nombre}" rows="3">${escapar(valor)}</textarea>`;
  else if (tipo === "select") control = `<select name="${nombre}">${especialidades.map(e =>
    `<option value="${e.id}" ${e.id === valor ? "selected" : ""}>${escapar(e.nombre)}</option>`).join("")}</select>`;
  else control = `<input name="${nombre}" value="${escapar(valor)}">`;
  return `<label>${etiqueta}${control}</label>`;
}

// Abre el modal de edición (solo visual)
function abrirEdicion(id) {
  const s = secciones[seccionActual];
  const item = s.datos().find(d => d.id === id);
  const form = document.createElement("form");
  form.className = "formulario";
  form.innerHTML = s.campos.map(c => campoFormulario(c, item[c[0]])).join("") + `
    <div class="botones">
      <button type="button" class="btn btn-claro" data-cerrar>Cancelar</button>
      <button type="submit" class="btn btn-primario">Guardar cambios</button>
    </div>
    <p class="mensaje" role="status"></p>`;
  // Guardar NO modifica los datos: solo informa
  form.addEventListener("submit", e => {
    e.preventDefault();
    form.querySelector(".mensaje").textContent = "Esta función estará disponible en una versión futura. No se guardó ningún cambio.";
  });
  abrirModal("Editar: " + (item.nombre || item.titulo), form);
}

document.getElementById("pestanas").addEventListener("click", e => {
  const b = e.target.closest("[data-seccion]");
  if (b) mostrarSeccion(b.dataset.seccion);
});
document.getElementById("tabla").addEventListener("click", e => {
  const b = e.target.closest("[data-editar]");
  if (b) abrirEdicion(b.dataset.editar);
});
mostrarSeccion(seccionActual);
