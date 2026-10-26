/* Componente: ventana emergente. Se cierra con ×, "Cancelar" (data-cerrar), clic fuera o Escape */
let fondoModal = null;

// contenido puede ser texto HTML o un elemento del DOM
function abrirModal(titulo, contenido) {
  cerrarModal();
  fondoModal = document.createElement("div");
  fondoModal.className = "modal-fondo";
  fondoModal.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${escapar(titulo)}">
      <button class="modal-cerrar" data-cerrar aria-label="Cerrar">×</button>
      <h2>${escapar(titulo)}</h2>
      <div class="modal-cuerpo"></div>
    </div>`;
  const cuerpo = fondoModal.querySelector(".modal-cuerpo");
  if (typeof contenido === "string") cuerpo.innerHTML = contenido; else cuerpo.appendChild(contenido);

  fondoModal.addEventListener("click", e => {
    if (e.target === fondoModal || e.target.closest("[data-cerrar]")) cerrarModal();
  });
  document.body.appendChild(fondoModal);
  fondoModal.querySelector(".modal-cerrar").focus();
}

function cerrarModal() {
  if (fondoModal) { fondoModal.remove(); fondoModal = null; }
}

document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarModal(); });
