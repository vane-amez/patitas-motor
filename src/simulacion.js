const Recepcion = require('./Recepcion');

const DURACION = 20; // minutos por atención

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
let reloj = aMinutos(llegadas[0].horaLlegada); // hora actual en minutos
let siguienteLlegada = 0; // posición de la próxima mascota por llegar

// Acumuladores para los promedios
let esperaUrgencias = 0;
let cantidadUrgencias = 0;
let esperaGenerales = 0;
let cantidadGenerales = 0;

console.log('===== MAÑANA DEL SÁBADO · ORDEN DE ATENCIÓN =====');

while (siguienteLlegada < llegadas.length || recepcion.hayEsperando()) {
  // 1. Registrar a todos los que ya llegaron hasta la hora actual
  while (siguienteLlegada < llegadas.length && aMinutos(llegadas[siguienteLlegada].horaLlegada) <= reloj) {
    recepcion.registrarLlegada(llegadas[siguienteLlegada]);
    siguienteLlegada++;
  }

  // 2. Si no hay nadie esperando, el reloj salta a la próxima llegada
  if (!recepcion.hayEsperando()) {
    reloj = aMinutos(llegadas[siguienteLlegada].horaLlegada);
    continue;
  }

  // 3. El consultorio está libre: llamar al siguiente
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

  // 4. El consultorio queda ocupado 20 minutos
  reloj += DURACION;
}

console.log('\n===== TIEMPOS DE ESPERA PROMEDIO =====');
console.log(`Urgencias: ${(esperaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Generales: ${(esperaGenerales / cantidadGenerales).toFixed(2)} min`);