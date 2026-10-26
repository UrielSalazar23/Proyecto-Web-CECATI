/* Página de inicio: tarjetas de cultura y datos de contacto */
pintarCultura(actividades);

let redes = "";
for (const r of institucion.redes) {
  redes += `<a href="${r.url}">${r.nombre}</a> `;
}
document.getElementById("datos-contacto").innerHTML = `
  <li><strong>Correo electrónico:</strong> ${institucion.correo}</li>
  <li><strong>Dirección:</strong> ${institucion.direccion}</li>
  <li><strong>Teléfono:</strong> ${institucion.telefono}</li>
  <li><strong>Redes sociales:</strong> ${redes}</li>`;
