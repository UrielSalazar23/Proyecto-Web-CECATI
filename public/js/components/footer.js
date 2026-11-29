/* Componente: pie de página. Se inserta en <footer id="footer"> */
function renderFooter() {
  const redes = institucion.redes
    .map(r => `<a href="${escaparHtml(r.url)}">${escaparHtml(r.nombre)}</a>`)
    .join("");

  document.getElementById("footer").innerHTML = `
    <div class="contenedor footer-interior">
      <div>
        <strong>${escaparHtml(institucion.nombre)}</strong>
        <p>Ubicación: ${escaparHtml(institucion.direccion)}</p>
        <p>Correo: ${escaparHtml(institucion.correo)}</p>
        <div class="redes">${redes}</div>
      </div>
      <ul>
        <li><a href="${urlSitio("/")}">Inicio</a></li>
        <li><a href="${urlSitio("/especialidades")}">Especialidades</a></li>
        <li><a href="${urlSitio("/cursos")}">Cursos</a></li>
        <li><a href="${urlSitio("/administrador")}">Administrador</a></li>
      </ul>
    </div>`;
}
renderFooter();
