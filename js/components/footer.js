/* Componente: pie de página. Se inserta en <footer id="footer"> */
function renderFooter() {
  const redes = institucion.redes.map(r => `<a href="${r.url}">${r.nombre}</a>`).join("");
  document.getElementById("footer").innerHTML = `
    <div class="contenedor footer-interior">
      <div>
        <strong>${institucion.nombre}</strong>
        <p>Ubicación: ${institucion.direccion}</p>
        <p>Correo: ${institucion.correo}</p>
        <div class="redes">${redes}</div>
      </div>
    </div>`;
}
renderFooter();
