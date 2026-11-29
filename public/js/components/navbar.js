/* Componente: encabezado con menú. Se inserta en <header id="navbar"> */
function renderNavbar() {
  const autenticado = window.APP_CONFIG && window.APP_CONFIG.adminAutenticado;
  const enlaces = [
    ["Inicio", urlSitio("/"), "/"],
    ["Conócenos", urlSitio("/#conocenos"), null],
    ["Especialidades", urlSitio("/especialidades"), "/especialidades"],
    ["Cursos", urlSitio("/cursos"), "/cursos"],
    ["Cultura", urlSitio("/#cultura"), null],
    ["Contacto", urlSitio("/#contacto"), null],
    [
      autenticado ? "Panel Admin" : "Iniciar sesión",
      autenticado ? urlSitio("/administrador") : urlSitio("/login"),
      autenticado ? "/administrador" : "/login"
    ]
  ];

  const rutaActual = (window.APP_CONFIG && window.APP_CONFIG.rutaActual) || "/";
  const items = enlaces.map(([texto, url, claveRuta]) => {
    const esActivo = claveRuta && claveRuta === rutaActual;
    const atributoActivo = esActivo ? ' class="activo" aria-current="page"' : "";
    return `<li><a href="${url}"${atributoActivo}>${texto}</a></li>`;
  }).join("");

  document.getElementById("navbar").innerHTML = `
    <div class="contenedor navbar-interior">
      <a class="marca" href="${urlSitio("/")}">${escaparHtml(institucion.nombre)}</a>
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
