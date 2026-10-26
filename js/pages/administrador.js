/* Panel de administración (DEMOSTRACIÓN): muestra tablas y formularios, pero NO guarda cambios */

// ---------- TABLAS ----------

function mostrarEspecialidades() {
  let filas = "";
  for (const e of especialidades) {
    filas += `
      <tr>
        <td><img class="miniatura" src="${e.imagen}" alt=""></td>
        <td>${e.nombre}</td>
        <td>${e.descripcion}</td>
        <td>${contarCursos(e.id)}</td>
        <td><button class="btn btn-primario" onclick="editarEspecialidad('${e.id}')">Editar</button></td>
      </tr>`;
  }
  document.getElementById("tabla").innerHTML = `
    <table>
      <tr><th>Imagen</th><th>Nombre</th><th>Descripción</th><th>Cursos asociados</th><th>Acción</th></tr>
      ${filas}
    </table>`;
}

function mostrarCursos() {
  let filas = "";
  for (const c of cursos) {
    const especialidad = buscarEspecialidad(c.especialidadId);
    filas += `
      <tr>
        <td>${c.nombre}</td>
        <td>${especialidad.nombre}</td>
        <td>${c.modalidad}</td>
        <td>${c.instructor}</td>
        <td>${c.inicio}</td>
        <td>${c.duracion}</td>
        <td>${c.costo}</td>
        <td><button class="btn btn-primario" onclick="editarCurso('${c.id}')">Editar</button></td>
      </tr>`;
  }
  document.getElementById("tabla").innerHTML = `
    <table>
      <tr><th>Nombre</th><th>Especialidad</th><th>Modalidad</th><th>Instructor</th>
          <th>Inicio</th><th>Duración</th><th>Costo</th><th>Acción</th></tr>
      ${filas}
    </table>`;
}

function mostrarCultura() {
  let filas = "";
  for (const a of actividades) {
    filas += `
      <tr>
        <td><img class="miniatura" src="${a.imagen}" alt=""></td>
        <td>${a.titulo}</td>
        <td>${a.fecha || "Por definir"}</td>
        <td>${a.descripcion}</td>
        <td><button class="btn btn-primario" onclick="editarActividad('${a.id}')">Editar</button></td>
      </tr>`;
  }
  document.getElementById("tabla").innerHTML = `
    <table>
      <tr><th>Imagen</th><th>Título</th><th>Fecha</th><th>Descripción</th><th>Acción</th></tr>
      ${filas}
    </table>`;
}

// ---------- FORMULARIOS DE EDICIÓN ----------

function editarEspecialidad(id) {
  const e = especialidades.find(x => x.id === id);
  abrirFormulario("Editar: " + e.nombre,
    campo("Nombre", e.nombre) +
    campoGrande("Descripción", e.descripcion) +
    campo("Imagen (ruta)", e.imagen));
}

function editarCurso(id) {
  const c = cursos.find(x => x.id === id);
  abrirFormulario("Editar: " + c.nombre,
    campo("Nombre", c.nombre) +
    selectEspecialidades(c.especialidadId) +
    campo("Modalidad", c.modalidad) +
    campo("Instructor", c.instructor) +
    campo("Fecha de inicio", c.inicio) +
    campo("Duración", c.duracion) +
    campo("Costo", c.costo) +
    campoGrande("¿Qué aprenderás?", c.aprenderas) +
    campoGrande("¿Qué se realizará?", c.realizaras));
}

function editarActividad(id) {
  const a = actividades.find(x => x.id === id);
  abrirFormulario("Editar: " + a.titulo,
    campo("Título", a.titulo) +
    campo("Fecha", a.fecha) +
    campoGrande("Descripción", a.descripcion) +
    campo("Imagen (ruta)", a.imagen));
}

// ---------- AYUDAS PARA ARMAR FORMULARIOS ----------

// Campo de una línea
function campo(etiqueta, valor) {
  return `<label>${etiqueta}<input value="${valor}"></label>`;
}

// Campo de varias líneas
function campoGrande(etiqueta, valor) {
  return `<label>${etiqueta}<textarea rows="3">${valor}</textarea></label>`;
}

// Lista desplegable con las especialidades (marca la actual)
function selectEspecialidades(idActual) {
  let opciones = "";
  for (const e of especialidades) {
    const seleccionada = e.id === idActual ? "selected" : "";
    opciones += `<option ${seleccionada}>${e.nombre}</option>`;
  }
  return `<label>Especialidad<select>${opciones}</select></label>`;
}

// Abre el modal con el formulario y los botones
function abrirFormulario(titulo, camposHTML) {
  abrirModal(titulo, `
    <form class="formulario" onsubmit="return guardarDemo()">
      ${camposHTML}
      <div class="botones">
        <button type="button" class="btn btn-claro" onclick="cerrarModal()">Cancelar</button>
        <button type="submit" class="btn btn-primario">Guardar cambios</button>
      </div>
      <p class="mensaje" id="mensaje-demo"></p>
    </form>`);
}

// "Guardar" solo muestra un aviso, no cambia ningún dato
function guardarDemo() {
  document.getElementById("mensaje-demo").textContent =
    "Esta función estará disponible en una versión futura. No se guardó ningún cambio.";
  return false; // evita que la página se recargue
}

// Al abrir la página se muestra la primera tabla
mostrarEspecialidades();
