/* Panel de Administración funcional conectado con Laravel y MySQL.
   Conserva el diseño de tablas y modales existente e implementa INSERT, UPDATE y DELETE. */

let especialidades = (window.ADMIN_DATOS && window.ADMIN_DATOS.especialidades) || [];
let cursos = (window.ADMIN_DATOS && window.ADMIN_DATOS.cursos) || [];
let actividades = (window.ADMIN_DATOS && window.ADMIN_DATOS.actividades) || [];
let pestanaActiva = "especialidades";

// Actualiza qué botón de pestaña luce activo
function activarBotonPestana(nombre) {
  pestanaActiva = nombre;
  const botones = document.querySelectorAll(".pestanas .btn");
  botones.forEach(btn => {
    btn.classList.toggle("activo", btn.dataset.pestana === nombre);
  });
}

// Muestra mensajes globales de éxito o error encima de la tabla
function mostrarAvisoGlobal(texto, tipo = "exito") {
  const contenedor = document.getElementById("aviso-operacion");
  if (!contenedor) return;
  const clase = tipo === "error" ? "alerta alerta-error" : "alerta alerta-exito";
  contenedor.innerHTML = `<div class="${clase}">${escaparHtml(texto)}</div>`;
}

function limpiarAvisoGlobal() {
  const contenedor = document.getElementById("aviso-operacion");
  if (contenedor) contenedor.innerHTML = "";
}

// Recalcula el conteo de cursos por especialidad en memoria tras cambios en cursos
function recalcularConteoCursos() {
  especialidades = especialidades.map(esp => ({
    ...esp,
    cursos_count: cursos.filter(c => Number(c.especialidad_id) === Number(esp.id)).length
  }));
}

// ---------- TABLAS ----------

function mostrarEspecialidades() {
  activarBotonPestana("especialidades");
  recalcularConteoCursos();

  let filas = "";
  for (const e of especialidades) {
    filas += `
      <tr>
        <td><img class="miniatura" src="${escaparHtml(rutaRecurso(e.imagen))}" alt="${escaparHtml(e.nombre)}"></td>
        <td>${escaparHtml(e.nombre)}</td>
        <td>${escaparHtml(e.descripcion || "")}</td>
        <td>${Number(e.cursos_count || 0)}</td>
        <td>
          <div class="acciones-fila">
            <button class="btn btn-primario" onclick="editarEspecialidad(${e.id})">Editar</button>
            <button class="btn btn-peligro" onclick="confirmarEliminar('especialidades', ${e.id}, '${escaparJs(e.nombre)}')">Eliminar</button>
          </div>
        </td>
      </tr>`;
  }

  if (!filas) {
    filas = '<tr><td colspan="5">No hay especialidades registradas.</td></tr>';
  }

  document.getElementById("tabla").innerHTML = `
    <div class="encabezado-tabla">
      <h2>Especialidades (${especialidades.length})</h2>
      <button class="btn btn-primario" onclick="nuevaEspecialidad()">+ Agregar especialidad</button>
    </div>
    <table>
      <tr><th>Imagen</th><th>Nombre</th><th>Descripción</th><th>Cursos asociados</th><th>Acciones</th></tr>
      ${filas}
    </table>`;
}

function mostrarCursos() {
  activarBotonPestana("cursos");

  let filas = "";
  for (const c of cursos) {
    const esp = especialidades.find(e => Number(e.id) === Number(c.especialidad_id));
    const nombreEsp = esp ? esp.nombre : (c.especialidad ? c.especialidad.nombre : "Sin especialidad");
    filas += `
      <tr>
        <td><img class="miniatura" src="${escaparHtml(rutaRecurso(c.imagen))}" alt="${escaparHtml(c.nombre)}"></td>
        <td>${escaparHtml(c.nombre)}</td>
        <td>${escaparHtml(nombreEsp)}</td>
        <td>${escaparHtml(c.modalidad)}</td>
        <td>${escaparHtml(c.instructor)}</td>
        <td>${escaparHtml(c.fecha_inicio)}</td>
        <td>${escaparHtml(c.duracion)}</td>
        <td>${escaparHtml(c.costo)}</td>
        <td>
          <div class="acciones-fila">
            <button class="btn btn-primario" onclick="editarCurso(${c.id})">Editar</button>
            <button class="btn btn-peligro" onclick="confirmarEliminar('cursos', ${c.id}, '${escaparJs(c.nombre)}')">Eliminar</button>
          </div>
        </td>
      </tr>`;
  }

  if (!filas) {
    filas = '<tr><td colspan="9">No hay cursos registrados.</td></tr>';
  }

  document.getElementById("tabla").innerHTML = `
    <div class="encabezado-tabla">
      <h2>Cursos (${cursos.length})</h2>
      <button class="btn btn-primario" onclick="nuevoCursoModal()">+ Agregar curso</button>
    </div>
    <table>
      <tr><th>Imagen</th><th>Nombre</th><th>Especialidad</th><th>Modalidad</th><th>Instructor</th>
          <th>Inicio</th><th>Duración</th><th>Costo</th><th>Acciones</th></tr>
      ${filas}
    </table>`;
}

function mostrarCultura() {
  activarBotonPestana("actividades");

  let filas = "";
  for (const a of actividades) {
    filas += `
      <tr>
        <td><img class="miniatura" src="${escaparHtml(rutaRecurso(a.imagen))}" alt="${escaparHtml(a.titulo)}"></td>
        <td>${escaparHtml(a.titulo)}</td>
        <td>${escaparHtml(a.fecha || "Por definir")}</td>
        <td>${escaparHtml(a.descripcion)}</td>
        <td>
          <div class="acciones-fila">
            <button class="btn btn-primario" onclick="editarActividad(${a.id})">Editar</button>
            <button class="btn btn-peligro" onclick="confirmarEliminar('actividades', ${a.id}, '${escaparJs(a.titulo)}')">Eliminar</button>
          </div>
        </td>
      </tr>`;
  }

  if (!filas) {
    filas = '<tr><td colspan="5">No hay actividades culturales registradas.</td></tr>';
  }

  document.getElementById("tabla").innerHTML = `
    <div class="encabezado-tabla">
      <h2>Actividades culturales (${actividades.length})</h2>
      <button class="btn btn-primario" onclick="nuevaActividad()">+ Agregar actividad cultural</button>
    </div>
    <table>
      <tr><th>Imagen</th><th>Título</th><th>Fecha</th><th>Descripción</th><th>Acciones</th></tr>
      ${filas}
    </table>`;
}

// ---------- MODALES DE CREACIÓN Y EDICIÓN ----------

function nuevaEspecialidad() {
  abrirFormulario(
    "Nueva especialidad",
    campo("Nombre *", "nombre", "") +
    campoGrande("Descripción breve *", "descripcion", "") +
    campoArchivoImagen(null),
    (formData) => enviarFormulario("/admin/especialidades", "POST", formData, "especialidades")
  );
}

function editarEspecialidad(id) {
  const e = especialidades.find(x => Number(x.id) === Number(id));
  if (!e) return;

  abrirFormulario(
    "Editar especialidad",
    campo("Nombre *", "nombre", e.nombre) +
    campoGrande("Descripción breve *", "descripcion", e.descripcion || "") +
    campoArchivoImagen(e.imagen),
    (formData) => enviarFormulario(`/admin/especialidades/${e.id}`, "PUT", formData, "especialidades")
  );
}

function nuevoCursoModal() {
  if (especialidades.length === 0) {
    mostrarAvisoGlobal("Primero registra al menos una especialidad antes de agregar cursos.", "error");
    return;
  }

  abrirFormulario(
    "Nuevo curso",
    campo("Nombre del curso *", "nombre", "") +
    selectEspecialidades(especialidades[0].id) +
    campoGrande("Descripción breve", "descripcion", "") +
    campo("Modalidad *", "modalidad", "Presencial") +
    campo("Instructor *", "instructor", "Por definir") +
    campo("Fecha de inicio *", "fecha_inicio", "Por definir") +
    campo("Duración *", "duracion", "Por definir") +
    campo("Costo *", "costo", "Por definir") +
    campoGrande("¿Qué aprenderás?", "que_aprendera", "") +
    campoGrande("¿Qué se realizará?", "que_se_realizara", "") +
    campoArchivoImagen(null),
    (formData) => enviarFormulario("/admin/cursos", "POST", formData, "cursos")
  );
}

function editarCurso(id) {
  const c = cursos.find(x => Number(x.id) === Number(id));
  if (!c) return;

  abrirFormulario(
    "Editar curso",
    campo("Nombre del curso *", "nombre", c.nombre) +
    selectEspecialidades(c.especialidad_id) +
    campoGrande("Descripción breve", "descripcion", c.descripcion || "") +
    campo("Modalidad *", "modalidad", c.modalidad) +
    campo("Instructor *", "instructor", c.instructor) +
    campo("Fecha de inicio *", "fecha_inicio", c.fecha_inicio) +
    campo("Duración *", "duracion", c.duracion) +
    campo("Costo *", "costo", c.costo) +
    campoGrande("¿Qué aprenderás?", "que_aprendera", c.que_aprendera || "") +
    campoGrande("¿Qué se realizará?", "que_se_realizara", c.que_se_realizara || "") +
    campoArchivoImagen(c.imagen),
    (formData) => enviarFormulario(`/admin/cursos/${c.id}`, "PUT", formData, "cursos")
  );
}

function nuevaActividad() {
  abrirFormulario(
    "Nueva actividad cultural",
    campo("Título *", "titulo", "") +
    campo("Fecha o periodo", "fecha", "") +
    campoGrande("Descripción *", "descripcion", "") +
    campoArchivoImagen(null),
    (formData) => enviarFormulario("/admin/actividades", "POST", formData, "actividades")
  );
}

function editarActividad(id) {
  const a = actividades.find(x => Number(x.id) === Number(id));
  if (!a) return;

  abrirFormulario(
    "Editar actividad cultural",
    campo("Título *", "titulo", a.titulo) +
    campo("Fecha o periodo", "fecha", a.fecha || "") +
    campoGrande("Descripción *", "descripcion", a.descripcion || "") +
    campoArchivoImagen(a.imagen),
    (formData) => enviarFormulario(`/admin/actividades/${a.id}`, "PUT", formData, "actividades")
  );
}

// ---------- CONFIRMACIÓN Y ELIMINACIÓN (DELETE) ----------

function confirmarEliminar(tipo, id, etiqueta) {
  abrirModal("Confirmar eliminación", `
    <p>¿Estás seguro de que deseas eliminar <strong>${escaparHtml(etiqueta)}</strong>?</p>
    <p style="margin-top:.5rem; font-size:.9rem; color:#555;">Esta operación eliminará el registro directamente en MySQL.</p>
    <div id="errores-modal"></div>
    <div class="formulario">
      <div class="botones">
        <button type="button" class="btn btn-claro" onclick="cerrarModal()">Cancelar</button>
        <button type="button" class="btn btn-peligro" id="btn-confirmar-eliminar" onclick="ejecutarEliminar('${tipo}', ${Number(id)})">Sí, eliminar</button>
      </div>
    </div>`);
}

async function ejecutarEliminar(tipo, id) {
  const boton = document.getElementById("btn-confirmar-eliminar");
  if (boton) boton.disabled = true;

  try {
    const respuesta = await fetch(urlSitio(`/admin/${tipo}/${id}`), {
      method: "DELETE",
      headers: {
        "Accept": "application/json",
        "X-CSRF-TOKEN": window.APP_CONFIG.csrfToken
      }
    });

    const json = await respuesta.json();

    if (!respuesta.ok || !json.ok) {
      cerrarModal();
      mostrarAvisoGlobal(json.mensaje || "No fue posible eliminar el registro.", "error");
      return;
    }

    if (tipo === "especialidades") {
      especialidades = especialidades.filter(x => Number(x.id) !== Number(id));
      mostrarEspecialidades();
    } else if (tipo === "cursos") {
      cursos = cursos.filter(x => Number(x.id) !== Number(id));
      mostrarCursos();
    } else if (tipo === "actividades") {
      actividades = actividades.filter(x => Number(x.id) !== Number(id));
      mostrarCultura();
    }

    cerrarModal();
    mostrarAvisoGlobal(json.mensaje, "exito");
  } catch (error) {
    cerrarModal();
    mostrarAvisoGlobal("Error de conexión al intentar eliminar el registro.", "error");
  }
}

// ---------- ENVÍO DE FORMULARIOS (INSERT / UPDATE CON IMÁGENES Y JSON) ----------

async function enviarFormulario(ruta, metodo, formData, tipo) {
  const cajaErrores = document.getElementById("errores-formulario");
  const botonGuardar = document.getElementById("btn-guardar-modal");
  if (cajaErrores) cajaErrores.innerHTML = "";
  if (botonGuardar) botonGuardar.disabled = true;

  // En PHP/Laravel el envío de archivos multipart con PUT requiere POST + _method=PUT
  if (metodo === "PUT") {
    formData.append("_method", "PUT");
  }

  try {
    const respuesta = await fetch(urlSitio(ruta), {
      method: "POST",
      headers: {
        "Accept": "application/json",
        "X-CSRF-TOKEN": window.APP_CONFIG.csrfToken
      },
      body: formData
    });

    const json = await respuesta.json();

    // Si existe un error de validación (422), el modal permanece abierto conservando los datos escritos
    if (respuesta.status === 422 && json.errors) {
      const items = Object.values(json.errors)
        .flat()
        .map(msg => `<li>${escaparHtml(msg)}</li>`)
        .join("");
      if (cajaErrores) {
        cajaErrores.innerHTML = `<ul class="lista-errores">${items}</ul>`;
      }
      if (botonGuardar) botonGuardar.disabled = false;
      return;
    }

    if (!respuesta.ok || !json.ok) {
      if (cajaErrores) {
        cajaErrores.innerHTML = `<div class="alerta alerta-error" style="margin-top:.75rem">${escaparHtml(json.mensaje || "Error al guardar los datos.")}</div>`;
      }
      if (botonGuardar) botonGuardar.disabled = false;
      return;
    }

    // Actualiza la lista local con el registro devuelto por MySQL y refresca la tabla
    const reg = json.registro;
    if (tipo === "especialidades") {
      const idx = especialidades.findIndex(x => Number(x.id) === Number(reg.id));
      if (idx >= 0) {
        especialidades[idx] = reg;
        // Actualiza también el nombre de especialidad en cursos relacionados en memoria
        cursos = cursos.map(c => Number(c.especialidad_id) === Number(reg.id) ? { ...c, especialidad: reg } : c);
      } else {
        especialidades.push(reg);
      }
      mostrarEspecialidades();
    } else if (tipo === "cursos") {
      const idx = cursos.findIndex(x => Number(x.id) === Number(reg.id));
      if (idx >= 0) {
        cursos[idx] = reg;
      } else {
        cursos.push(reg);
      }
      mostrarCursos();
    } else if (tipo === "actividades") {
      const idx = actividades.findIndex(x => Number(x.id) === Number(reg.id));
      if (idx >= 0) {
        actividades[idx] = reg;
      } else {
        actividades.unshift(reg);
      }
      mostrarCultura();
    }

    cerrarModal();
    mostrarAvisoGlobal(json.mensaje, "exito");
  } catch (error) {
    if (cajaErrores) {
      cajaErrores.innerHTML = '<div class="alerta alerta-error" style="margin-top:.75rem">Error de red al comunicarse con el servidor.</div>';
    }
    if (botonGuardar) botonGuardar.disabled = false;
  }
}

// ---------- AYUDAS PARA ARMAR FORMULARIOS ----------

function campo(etiqueta, nombre, valor) {
  return `<label>${etiqueta}<input type="text" name="${nombre}" value="${escaparHtml(valor)}"></label>`;
}

function campoGrande(etiqueta, nombre, valor) {
  return `<label>${etiqueta}<textarea name="${nombre}" rows="3">${escaparHtml(valor)}</textarea></label>`;
}

function selectEspecialidades(idActual) {
  let opciones = "";
  for (const e of especialidades) {
    const seleccionada = Number(e.id) === Number(idActual) ? "selected" : "";
    opciones += `<option value="${Number(e.id)}" ${seleccionada}>${escaparHtml(e.nombre)}</option>`;
  }
  return `<label>Especialidad *<select name="especialidad_id">${opciones}</select></label>`;
}

function campoArchivoImagen(rutaActual) {
  const previa = rutaActual
    ? `<div class="vista-previa-actual">
         <img class="miniatura" src="${escaparHtml(rutaRecurso(rutaActual))}" alt="Imagen actual">
         <span>Imagen actual (sube otra solo si deseas reemplazarla)</span>
       </div>`
    : "";
  return `
    <label>Imagen (JPG, PNG, WEBP o SVG, máx. 2 MB)
      <input type="file" name="imagen" accept=".jpg,.jpeg,.png,.webp,.svg,image/*">
    </label>
    ${previa}`;
}

function escaparJs(texto) {
  return String(texto || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

function abrirFormulario(titulo, camposHTML, alEnviar) {
  limpiarAvisoGlobal();
  abrirModal(titulo, `
    <form class="formulario" id="form-modal-admin" enctype="multipart/form-data" novalidate>
      ${camposHTML}
      <div id="errores-formulario"></div>
      <div class="botones">
        <button type="button" class="btn btn-claro" onclick="cerrarModal()">Cancelar</button>
        <button type="submit" class="btn btn-primario" id="btn-guardar-modal">Guardar cambios</button>
      </div>
    </form>`);

  const form = document.getElementById("form-modal-admin");
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    alEnviar(new FormData(form));
  });
}

// Al abrir la página se muestra la pestaña de Especialidades
mostrarEspecialidades();
