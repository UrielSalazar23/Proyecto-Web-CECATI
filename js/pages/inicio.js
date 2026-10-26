/* Página de inicio: genera las tarjetas de cultura y los datos de contacto */
pintarTarjetas("lista-cultura", actividades, tarjetaActividad);

document.getElementById("datos-contacto").innerHTML = `
  <li><strong>Correo electrónico:</strong> ${escapar(institucion.correo)}</li>
  <li><strong>Dirección:</strong> ${escapar(institucion.direccion)}</li>
  <li><strong>Teléfono:</strong> ${escapar(institucion.telefono)}</li>
  <li><strong>Redes sociales:</strong> ${institucion.redes.map(r => `<a href="${r.url}">${r.nombre}</a>`).join(" | ")}</li>`;
