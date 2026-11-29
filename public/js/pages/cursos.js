/* Página de Cursos: muestra los cursos recuperados desde MySQL y consulta en JSON
   el detalle del curso seleccionado al pulsar "Más información". */
const datosPaginaCursos = window.DATOS_PAGINA_CURSOS || { cursos: [], mensajeVacio: "" };
pintarCursos(datosPaginaCursos.cursos, datosPaginaCursos.mensajeVacio);

// Solicita en formato JSON la información del curso seleccionado en MySQL y abre el modal
async function abrirCurso(id) {
  try {
    const respuesta = await fetch(urlSitio("/cursos/" + id), {
      headers: { "Accept": "application/json" }
    });

    if (!respuesta.ok) {
      abrirModal("Información no disponible", "<p>No fue posible obtener los detalles del curso.</p>");
      return;
    }

    const datos = await respuesta.json();
    const curso = datos.curso;

    abrirModal(escaparHtml(curso.nombre), `
      <h3>¿Qué aprenderás?</h3>
      <p>${escaparHtml(curso.que_aprendera || "Contenido por definir.")}</p>
      <h3>¿Qué se realizará?</h3>
      <p>${escaparHtml(curso.que_se_realizara || "Contenido por definir.")}</p>
      <p style="margin-top:1rem"><button class="btn btn-primario" onclick="cerrarModal()">Cerrar</button></p>`);
  } catch (error) {
    abrirModal("Error de conexión", "<p>Ocurrió un problema al consultar la información del curso.</p>");
  }
}
