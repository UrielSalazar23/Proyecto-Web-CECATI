/* Componente: tarjetas. Cada función "tarjeta" devuelve el HTML de una tarjeta
   y cada función "pintar" las coloca dentro de su contenedor. */

// ---------- ESPECIALIDADES ----------
function tarjetaEspecialidad(e) {
  return `
    <article class="tarjeta">
      <img src="${e.imagen}" alt="${e.nombre}">
      <div class="tarjeta-cuerpo">
        <h3>${e.nombre}</h3>
        <p>${e.descripcion}</p>
        <a class="btn btn-primario acciones" href="cursos.html?especialidad=${e.id}">Ver cursos</a>
      </div>
    </article>`;
}

function pintarEspecialidades(lista) {
  let html = "";
  for (const e of lista) {
    html += tarjetaEspecialidad(e);
  }
  document.getElementById("lista-especialidades").innerHTML = html;
}

// ---------- CURSOS ----------
function tarjetaCurso(c) {
  const especialidad = buscarEspecialidad(c.especialidadId);
  return `
    <article class="tarjeta">
      <img src="${c.imagen}" alt="${c.nombre}">
      <div class="tarjeta-cuerpo">
        <span class="etiqueta">${especialidad.nombre}</span>
        <h3>${c.nombre}</h3>
        <dl class="datos">
          <dt>Modalidad:</dt><dd>${c.modalidad}</dd>
          <dt>Instructor:</dt><dd>${c.instructor}</dd>
          <dt>Inicio:</dt><dd>${c.inicio}</dd>
          <dt>Duración:</dt><dd>${c.duracion}</dd>
          <dt>Costo:</dt><dd>${c.costo}</dd>
        </dl>
        <button class="btn btn-claro acciones" onclick="abrirCurso('${c.id}')">Más información</button>
      </div>
    </article>`;
}

function pintarCursos(lista) {
  let html = "";
  for (const c of lista) {
    html += tarjetaCurso(c);
  }
  document.getElementById("lista-cursos").innerHTML = html;
}

// ---------- ACTIVIDADES CULTURALES ----------
function tarjetaActividad(a) {
  return `
    <article class="tarjeta">
      <img src="${a.imagen}" alt="${a.titulo}">
      <div class="tarjeta-cuerpo">
        <h3>${a.titulo}</h3>
        <p>${a.descripcion}</p>
        <span class="etiqueta">${a.fecha || "Fecha por definir"}</span>
      </div>
    </article>`;
}

function pintarCultura(lista) {
  let html = "";
  for (const a of lista) {
    html += tarjetaActividad(a);
  }
  document.getElementById("lista-cultura").innerHTML = html;
}
