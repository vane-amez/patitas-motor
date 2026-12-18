const Nodo = require('../src/estructuras/Nodo');

// Formato de pesos colombianos: 85000 -> $85.000
function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// Paso 3: tres atenciones de Lola (gata, 4 años), cada una en su nodo
const nodo1 = new Nodo({ fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000 });
const nodo2 = new Nodo({ fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
const nodo3 = new Nodo({ fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

// Paso 4: enlazar en orden cronológico y guardar la cabeza
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
// nodo3.siguiente se queda en null: es el final de la cadena
const cabeza = nodo1;

// Paso 5a: recorrer e imprimir cada atención
console.log('Historial clínico de Lola');
let actual = cabeza;
while (actual !== null) {
  const a = actual.dato;
  console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${pesos(a.costo)}`);
  actual = actual.siguiente; // avanzar al siguiente nodo
}

// Paso 5b: segundo recorrido para el costo total
let total = 0;
actual = cabeza;
while (actual !== null) {
  total += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total del historial: ${pesos(total)}`);

// Paso 6: perder un enlace a propósito
console.log('\n--- Experimento: se pierde el enlace del primer nodo ---');
cabeza.siguiente = null;
let total2 = 0;
actual = cabeza;
while (actual !== null) {
  console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
  total2 += actual.dato.costo;
  actual = actual.siguiente;
}
console.log(`Costo total visible: ${pesos(total2)}`);