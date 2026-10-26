/* Componente: ventana emergente (modal) */

// Abre el modal. titulo y contenido son texto HTML
function abrirModal(titulo, contenido) {
  cerrarModal(); // por si ya había uno abierto
  const fondo = document.createElement("div");
  fondo.id = "modal-fondo";
  fondo.className = "modal-fondo";
  fondo.innerHTML = `
    <div class="modal">
      <button class="modal-cerrar" aria-label="Cerrar" onclick="cerrarModal()">×</button>
      <h2>${titulo}</h2>
      ${contenido}
    </div>`;
  // Cerrar al hacer clic en el fondo oscuro (fuera de la ventana)
  fondo.onclick = function (e) {
    if (e.target === fondo) cerrarModal();
  };
  document.body.appendChild(fondo);
}

// Cierra el modal si existe
function cerrarModal() {
  const fondo = document.getElementById("modal-fondo");
  if (fondo) fondo.remove();
}

// Cerrar con la tecla Escape
document.onkeydown = function (e) {
  if (e.key === "Escape") cerrarModal();
};
