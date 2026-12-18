const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');
const {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require('./src/dominio/catalogo');

const DURACION = 20; // minutos por atención

function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// '8:05' -> 485 minutos
function aMinutos(hora) {
  const partes = hora.split(':');
  return Number(partes[0]) * 60 + Number(partes[1]);
}

// 485 -> '8:05'
function aHora(minutos) {
  const horas = Math.floor(minutos / 60);
  const mins = minutos % 60;
  return horas + ':' + String(mins).padStart(2, '0');
}

function titulo(texto) {
  console.log('\n==================================================');
  console.log(texto);
  console.log('==================================================');
}

console.log('PATITAS MOTOR v1.0 · DEMOSTRACIÓN');

// ---------------------------------------------------------------
titulo('1. CATÁLOGO DE SERVICIOS (recursión)');
listarCatalogo(catalogo);
console.log(`\nServicios en total: ${contarServicios(catalogo)}`);
console.log(`Niveles del catálogo: ${profundidad(catalogo)}`);

// ---------------------------------------------------------------
titulo('2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS (colas)');

const llegadas = [
  { horaLlegada: '8:00', mascota: 'Toby', tipo: 'General', motivo: 'Control de vacunas' },
  { horaLlegada: '8:05', mascota: 'Max', tipo: 'General', motivo: 'Revisión de piel' },
  { horaLlegada: '8:10', mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación' },
  { horaLlegada: '8:20', mascota: 'Simón', tipo: 'General', motivo: 'Corte de uñas' },
  { horaLlegada: '8:25', mascota: 'Kira', tipo: 'Urgencia', motivo: 'Herida en pata' },
  { horaLlegada: '8:40', mascota: 'Nala', tipo: 'General', motivo: 'Desparasitación' },
  { horaLlegada: '9:00', mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar' },
];

const recepcion = new Recepcion();
const editor = new Editor();

let reloj = aMinutos(llegadas[0].horaLlegada);
let siguienteLlegada = 0;
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

while (siguienteLlegada < llegadas.length || recepcion.hayEsperando()) {
  while (siguienteLlegada < llegadas.length && aMinutos(llegadas[siguienteLlegada].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }

  if (!recepcion.hayEsperando()) {
    reloj = aMinutos(llegadas[siguienteLlegada].horaLlegada);
    continue;
  }

  const turno = recepcion.llamarSiguiente();
  const espera = reloj - aMinutos(turno.horaLlegada);
  console.log(`${turno.mascota} (${turno.tipo}) | llegó ${turno.horaLlegada} | atendido ${aHora(reloj)} | espera ${espera} min`);

  if (turno.tipo === 'Urgencia') {
    esperaUrgencias += espera;
    cantidadUrgencias++;
  } else {
    esperaGenerales += espera;
    cantidadGenerales++;
  }

  // Cada atención queda en el historial de la mascota
  editor.agregar(turno.mascota, { fecha: 'Sábado', hora: aHora(reloj), motivo: turno.motivo, tipo: turno.tipo });

  reloj += DURACION;
}

console.log(`\nEspera promedio urgencias: ${(esperaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Espera promedio generales: ${(esperaGenerales / cantidadGenerales).toFixed(2)} min`);
recepcion.llamarSiguiente(); // sala vacía: muestra el aviso y no falla

// ---------------------------------------------------------------
titulo('3. CORRECCIÓN CON DESHACER Y REHACER (pilas)');

const cantidadToby = () => editor.registro.obtenerHistorial('Toby').obtenerTamanio();
const cantidadNala = () => editor.registro.obtenerHistorial('Nala').obtenerTamanio();

editor.eliminar('Toby', (a) => a.motivo === 'Control de vacunas');
console.log(`La recepcionista elimina por error la atención de Toby. Toby tiene ${cantidadToby()} atenciones.`);

editor.deshacer();
console.log(`Deshacer: vuelve la atención de Toby. Toby tiene ${cantidadToby()} atención.`);

editor.deshacer();
console.log(`Deshacer de más: se quita la atención de Nala. Nala tiene ${cantidadNala()} atenciones.`);

editor.rehacer();
console.log(`Rehacer: vuelve la atención de Nala. Nala tiene ${cantidadNala()} atención.`);

// ---------------------------------------------------------------
titulo('4. HISTORIALES FINALES (listas enlazadas)');

let total = 0;
for (const mascota of editor.registro.obtenerMascotas()) {
  const historial = editor.registro.obtenerHistorial(mascota);
  total += historial.obtenerTamanio();
  historial.recorrer((a) => {
    console.log(`${mascota}: ${a.fecha} ${a.hora} | ${a.motivo} | ${a.tipo}`);
  });
}
console.log(`\nAtenciones registradas: ${total}`);

// ---------------------------------------------------------------
titulo('5. BÚSQUEDA DE UN SERVICIO, RUTA Y PAQUETE (recursión)');

const nombre = 'Gata';
const servicio = buscarServicio(catalogo, nombre);
const ruta = rutaDeServicio(catalogo, nombre);
console.log(`Servicio: ${servicio.nombre} · ${pesos(servicio.precio)}`);
console.log(`Ruta: ${ruta.join(' > ')}`);

const cirugias = catalogo.subcategorias[1];
console.log(`Paquete completo de ${cirugias.nombre} (10 % de descuento): ${pesos(precioPaquete(cirugias))}`);

const inexistente = rutaDeServicio(catalogo, 'Peluquería');
console.log(`Ruta de Peluquería: ${inexistente === null ? 'no existe en el catálogo' : inexistente.join(' > ')}`);

console.log('\nFin de la demostración.');