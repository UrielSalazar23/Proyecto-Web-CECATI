/* Página de cursos: lee ?especialidad=ID de la URL para filtrar */
const idEsp = new URLSearchParams(location.search).get("especialidad");
const espSeleccionada = buscarEspecialidad(idEsp);

if (espSeleccionada) {
  document.getElementById("titulo-cursos").textContent = "Cursos: " + espSeleccionada.nombre;
  document.getElementById("aviso-filtro").innerHTML = '<a href="cursos.html">Ver todos los cursos</a>';
} else if (idEsp) {
  document.getElementById("aviso-filtro").textContent = "No se encontró la especialidad solicitada. Se muestran todos los cursos.";
}

const cursosMostrados = espSeleccionada ? cursosDeEspecialidad(espSeleccionada.id) : cursos;
pintarTarjetas("lista-cursos", cursosMostrados, tarjetaCurso);

// Un solo "escuchador" para todos los botones "Más información"
document.getElementById("lista-cursos").addEventListener("click", e => {
  const boton = e.target.closest("[data-curso]");
  if (!boton) return;
  const curso = cursos.find(c => c.id === boton.dataset.curso);
  abrirModal(curso.nombre, `
    <h3>¿Qué aprenderás?</h3>
    <p>${escapar(curso.aprenderas || "Contenido por definir.")}</p>
    <h3>¿Qué se realizará?</h3>
    <p>${escapar(curso.realizaras || "Contenido por definir.")}</p>
    <p style="margin-top:1rem"><button class="btn btn-primario" data-cerrar>Cerrar</button></p>`);
});
