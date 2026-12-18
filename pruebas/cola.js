const Cola = require('../src/estructuras/Cola');

const recepcion = new Cola();

// Cinco turnos en orden de llegada
const turnos = [
  { mascota: 'Lola', tutor: 'Ana Pérez', horaLlegada: '08:00', motivo: 'Vacunación anual' },
  { mascota: 'Toby', tutor: 'Carlos Ruiz', horaLlegada: '08:10', motivo: 'Consulta por cojera' },
  { mascota: 'Mía', tutor: 'Laura Gil', horaLlegada: '08:15', motivo: 'Control posquirúrgico' },
  { mascota: 'Rocky', tutor: 'Pedro Mora', horaLlegada: '08:30', motivo: 'Desparasitación' },
  { mascota: 'Nala', tutor: 'Sofía León', horaLlegada: '08:45', motivo: 'Control de peso' },
];

console.log('--- Llegadas ---');
for (const turno of turnos) {
  recepcion.encolar(turno);
  console.log(`Llega ${turno.mascota} (${turno.horaLlegada}). Esperan: ${recepcion.tamanio()}`);
}

console.log(`\nSigue (sin sacarlo): ${recepcion.verFrente().mascota}`);
console.log(`Siguen esperando: ${recepcion.tamanio()}`);

console.log('\n--- Llamados ---');
const ordenAtencion = [];
while (!recepcion.estaVacia()) {
  const turno = recepcion.desencolar();
  ordenAtencion.push(turno.mascota);
  console.log(`Pasa ${turno.mascota} (${turno.motivo}). Quedan: ${recepcion.tamanio()}`);
}

// Verificar que salieron en el mismo orden en que llegaron
const ordenLlegada = turnos.map((t) => t.mascota);
const ordenBien = ordenAtencion.join(',') === ordenLlegada.join(',');
console.log(`\n${ordenBien ? 'OK   ' : 'ERROR'} | Salieron en el orden de llegada: ${ordenAtencion.join(' -> ')}`);

// Desencolar con la cola vacía
const resultado = recepcion.desencolar();
const vaciaBien = resultado === null && recepcion.frente === null && recepcion.final === null && recepcion.tamanio() === 0;
console.log(`${vaciaBien ? 'OK   ' : 'ERROR'} | Desencolar vacía devuelve ${resultado}, frente y final en null, tamanio ${recepcion.tamanio()}`);
console.log(`${recepcion.verFrente() === null ? 'OK   ' : 'ERROR'} | verFrente en cola vacía devuelve null`);