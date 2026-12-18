const Recepcion = require('./dominio/Recepcion');
const Editor = require('./dominio/Editor');

const DURACION = 20; // minutos por atención

// Error de la recepcionista: al atender a Kira, lo registra en Luna
const ERROR_AL_ATENDER = 'Kira';
const MASCOTA_EQUIVOCADA = 'Luna';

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

// Mañana del sábado, en orden de llegada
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
const editor = new Editor(); // aquí quedan los historiales (con deshacer)

let reloj = aMinutos(llegadas[0].horaLlegada);
let siguienteLlegada = 0;

// Acumuladores para los promedios
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

// Aquí se guardan las líneas del reporte para mostrarlas al final
const reporte = [];

console.log('===== EVENTOS DE LA MAÑANA =====');

while (siguienteLlegada < llegadas.length || recepcion.hayEsperando()) {
  // 1. Registrar a todos los que ya llegaron
  while (siguienteLlegada < llegadas.length && aMinutos(llegadas[siguienteLlegada].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }

  // 2. Si no hay nadie, el reloj salta a la próxima llegada
  if (!recepcion.hayEsperando()) {
    reloj = aMinutos(llegadas[siguienteLlegada].horaLlegada);
    continue;
  }

  // 3. Llamar al siguiente y calcular su espera
  const turno = recepcion.llamarSiguiente();
  const espera = reloj - aMinutos(turno.horaLlegada);
  reporte.push(`${turno.mascota} (${turno.tipo}) | llegó ${turno.horaLlegada} | atendido ${aHora(reloj)} | espera ${espera} min`);

  if (turno.tipo === 'Urgencia') {
    esperaUrgencias += espera;
    cantidadUrgencias++;
  } else {
    esperaGenerales += espera;
    cantidadGenerales++;
  }

  // 4. Registrar la atención en el historial a través del Editor
  const atencion = { fecha: 'Sábado', hora: aHora(reloj), motivo: turno.motivo, tipo: turno.tipo };

  if (turno.mascota === ERROR_AL_ATENDER) {
    // Simulación del error: se registra en la mascota equivocada
    editor.agregar(MASCOTA_EQUIVOCADA, atencion);
    console.log(`Error: la atención de ${turno.mascota} se registró en ${MASCOTA_EQUIVOCADA}.`);
  } else {
    editor.agregar(turno.mascota, atencion);
  }

  // 5. Detectar el error: la última acción debe ser de la mascota atendida
  const ultima = editor.pilaDeshacer.verTope();
  if (ultima.mascota !== turno.mascota) {
    console.log(`Detectado: la última acción quedó en ${ultima.mascota}, pero se atendió a ${turno.mascota}.`);
    editor.deshacer();
    console.log(`Corregido con deshacer. Historial de ${ultima.mascota}: ${editor.registro.obtenerHistorial(ultima.mascota).obtenerTamanio()} atención(es).`);
    editor.agregar(turno.mascota, atencion);
    console.log(`Atención registrada correctamente en ${turno.mascota}.`);
  }

  // 6. El consultorio queda ocupado 20 minutos
  reloj += DURACION;
}

// Reporte de atención
console.log('\n===== REPORTE DE ATENCIÓN =====');
for (const linea of reporte) {
  console.log(linea);
}
console.log(`\nEspera promedio urgencias: ${(esperaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Espera promedio generales: ${(esperaGenerales / cantidadGenerales).toFixed(2)} min`);

// Historiales actualizados
console.log('\n===== HISTORIALES ACTUALIZADOS =====');
let totalAtenciones = 0;
for (const mascota of editor.registro.obtenerMascotas()) {
  const historial = editor.registro.obtenerHistorial(mascota);
  totalAtenciones += historial.obtenerTamanio();
  console.log(`${mascota} (${historial.obtenerTamanio()} atención):`);
  historial.recorrer((a) => {
    console.log(`  ${a.fecha} ${a.hora} | ${a.motivo} | ${a.tipo}`);
  });
}
console.log(`\nTotal de atenciones registradas: ${totalAtenciones}`);

// Validación de seguridad: llamar con la sala vacía
console.log('\n===== PRUEBA: LLAMAR CON LA SALA VACÍA =====');
const nadie = recepcion.llamarSiguiente();
console.log(`llamarSiguiente devolvió: ${nadie}`);