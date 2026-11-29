/* Página de Inicio: pinta las actividades culturales recuperadas desde MySQL
   y mantiene los datos estáticos institucionales de contacto. */
pintarCultura(window.DATOS_CULTURA || []);

let redes = "";
for (const r of institucion.redes) {
  redes += `<a href="${escaparHtml(r.url)}">${escaparHtml(r.nombre)}</a> `;
}
document.getElementById("datos-contacto").innerHTML = `
  <li><strong>Correo electrónico:</strong> ${escaparHtml(institucion.correo)}</li>
  <li><strong>Dirección:</strong> ${escaparHtml(institucion.direccion)}</li>
  <li><strong>Teléfono:</strong> ${escaparHtml(institucion.telefono)}</li>
  <li><strong>Redes sociales:</strong> ${redes}</li>`;
