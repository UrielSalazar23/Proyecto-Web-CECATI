/* Datos de demostración. ÚNICA fuente de datos del sitio:
   las páginas públicas y el panel de administración leen de aquí.
   Los valores "Por definir" son provisionales, NO son información oficial. */
const PENDIENTE = "Por definir";
const IMG = "assets/images/placeholder.svg"; // imagen provisional (no es oficial)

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

/* Especialidades (nombres tomados del diseño en PDF) */
const especialidades = [
  { id: "esp-enfermeria", nombre: "Auxiliar de Enfermería", descripcion: "Descripción por definir.", imagen: IMG },
  { id: "esp-optometria", nombre: "Auxiliar de Optometría", descripcion: "Descripción por definir.", imagen: IMG },
  { id: "esp-estilismo", nombre: "Estilismo y Bienestar Personal", descripcion: "Descripción por definir.", imagen: IMG },
  { id: "esp-cosmetologia", nombre: "Cuidados Cosmetológicos Faciales y Corporales", descripcion: "Descripción por definir.", imagen: IMG }
];

/* Cursos: cada uno guarda SOLO el id de su especialidad (especialidadId) */
function nuevoCurso(id, especialidadId, nombre) {
  return { id, especialidadId, nombre, modalidad: PENDIENTE, instructor: PENDIENTE, inicio: PENDIENTE,
           duracion: PENDIENTE, costo: PENDIENTE, imagen: IMG, aprenderas: "", realizaras: "" };
}
const cursos = [
  nuevoCurso("cur-01", "esp-enfermeria", "Curso de ejemplo 1 (Enfermería)"),
  nuevoCurso("cur-02", "esp-enfermeria", "Curso de ejemplo 2 con un título largo para probar el diseño de la tarjeta"),
  nuevoCurso("cur-03", "esp-optometria", "Curso de ejemplo 3 (Optometría)"),
  nuevoCurso("cur-04", "esp-optometria", "Curso de ejemplo 4 (Optometría)"),
  nuevoCurso("cur-05", "esp-estilismo", "Curso de ejemplo 5 (Estilismo)"),
  nuevoCurso("cur-06", "esp-estilismo", "Curso de ejemplo 6 (Estilismo)"),
  nuevoCurso("cur-07", "esp-cosmetologia", "Curso de ejemplo 7 (Cosmetología)"),
  nuevoCurso("cur-08", "esp-cosmetologia", "Curso de ejemplo 8 (Cosmetología)")
];

/* Actividades culturales (provisionales) */
const actividades = [
  { id: "cul-01", titulo: "Actividad cultural de ejemplo 1", descripcion: "Descripción breve por definir.", fecha: "", imagen: IMG },
  { id: "cul-02", titulo: "Actividad cultural de ejemplo 2", descripcion: "Descripción breve por definir.", fecha: "", imagen: IMG },
  { id: "cul-03", titulo: "Actividad cultural de ejemplo 3", descripcion: "Descripción breve por definir.", fecha: "", imagen: IMG }
];

/* Funciones de ayuda para relacionar especialidades y cursos */
function buscarEspecialidad(id) { return especialidades.find(e => e.id === id); }
function cursosDeEspecialidad(id) { return cursos.filter(c => c.especialidadId === id); }
function contarCursos(id) { return cursosDeEspecialidad(id).length; }
