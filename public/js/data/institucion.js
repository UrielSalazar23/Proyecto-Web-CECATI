/* Información estática institucional (encabezado, pie de página y sección de contacto)
   y funciones auxiliares para rutas y seguridad HTML.
   Las especialidades, cursos y actividades culturales provienen ahora de MySQL. */
const PENDIENTE = "Por definir";

const institucion = {
  nombre: "CECATI 59",
  correo: PENDIENTE,
  direccion: PENDIENTE,
  telefono: PENDIENTE,
  redes: [
    { nombre: "Facebook", url: "#" },
    { nombre: "X", url: "#" },
    { nombre: "Instagram", url: "#" },
    { nombre: "TikTok", url: "#" }
  ]
};

// Construye una URL absoluta respetando el directorio base de Laravel / XAMPP
function urlSitio(ruta = "") {
  const base = (window.APP_CONFIG && window.APP_CONFIG.baseUrl) ? window.APP_CONFIG.baseUrl.replace(/\/+$/, "") : "";
  if (!ruta || ruta === "/") return base + "/";
  if (/^https?:\/\//i.test(ruta)) return ruta;
  return base + "/" + ruta.replace(/^\/+/, "");
}

// Convierte una ruta de imagen guardada en MySQL en una URL pública válida
function rutaRecurso(ruta) {
  if (!ruta) return urlSitio("assets/images/placeholder.svg");
  return urlSitio(ruta);
}

// Escapa caracteres especiales para evitar inyección de HTML al pintar textos de la BD
function escaparHtml(valor) {
  if (valor === null || valor === undefined) return "";
  return String(valor)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
