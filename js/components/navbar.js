/* Componente: encabezado con menú. Se inserta en <header id="navbar"> */
function renderNavbar() {
  // Para agregar un enlace, añade un par [texto, ruta] a esta lista
  const enlaces = [
    ["Inicio", "index.html"],
    ["Conócenos", "index.html#conocenos"],
    ["Especialidades", "especialidades.html"],
    ["Cursos", "cursos.html"],
    ["Cultura", "index.html#cultura"],
    ["Contacto", "index.html#contacto"],
    ["AdminPage", "administrador.html"]
  ];
  const actual = location.pathname.split("/").pop() || "index.html";
  const items = enlaces.map(([texto, ruta]) => {
    const activo = ruta === actual ? ' class="activo" aria-current="page"' : "";
    return `<li><a href="${ruta}"${activo}>${texto}</a></li>`;
  }).join("");

  document.getElementById("navbar").innerHTML = `
    <div class="contenedor navbar-interior">
      <a class="marca" href="index.html">${institucion.nombre}</a>
      <button class="btn-menu" aria-label="Abrir menú" aria-expanded="false">☰</button>
      <ul class="menu">${items}</ul>
    </div>`;

  // Botón de menú para teléfonos
  const boton = document.querySelector(".btn-menu");
  boton.addEventListener("click", () => {
    const abierto = document.querySelector(".menu").classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto);
  });
}
renderNavbar();
