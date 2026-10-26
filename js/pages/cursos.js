/* Página de cursos: lee ?especialidad=ID de la URL para filtrar */
const idEsp = new URLSearchParams(location.search).get("especialidad");
let listaCursos = cursos; // por defecto, todos

if (idEsp) {
  const esp = buscarEspecialidad(idEsp);
  if (esp) {
    listaCursos = cursosDeEspecialidad(idEsp);
    document.getElementById("titulo-cursos").textContent = "Cursos: " + esp.nombre;
    document.getElementById("aviso-filtro").innerHTML = '<a href="cursos.html">Ver todos los cursos</a>';
  } else {
    document.getElementById("aviso-filtro").textContent = "No se encontró la especialidad. Se muestran todos los cursos.";
  }
}

pintarCursos(listaCursos);

// Se llama desde el botón "Más información" de cada tarjeta
function abrirCurso(id) {
  const curso = cursos.find(c => c.id === id);
  abrirModal(curso.nombre, `
    <h3>¿Qué aprenderás?</h3>
    <p>${curso.aprenderas || "Contenido por definir."}</p>
    <h3>¿Qué se realizará?</h3>
    <p>${curso.realizaras || "Contenido por definir."}</p>
    <p style="margin-top:1rem"><button class="btn btn-primario" onclick="cerrarModal()">Cerrar</button></p>`);
}
