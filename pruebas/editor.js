const Editor = require('../src/dominio/Editor');

const editor = new Editor();

// Las tres atenciones de la prueba
const A = { fecha: '02/02', motivo: 'A', veterinario: 'Dra. Ríos', costo: 85000 };
const B = { fecha: '15/03', motivo: 'B', veterinario: 'Dr. Gómez', costo: 40000 };
const C = { fecha: '20/05', motivo: 'C', veterinario: 'Dra. Ríos', costo: 150000 };

// Texto de una pila, del tope hacia abajo
function textoPila(pila) {
  if (pila.estaVacia()) {
    return '(vacía)';
  }
  return pila.aArreglo().map((accion) => `${accion.tipo} ${accion.atencion.motivo}`).join(', ');
}

// Revisa que el historial y las pilas estén como se espera
function verificar(paso, esperado, tamDeshacer, tamRehacer) {
  const historial = editor.registro.obtenerHistorial('Lola');
  const actual = historial.aArreglo().map((a) => a.motivo);
  const todoBien =
    actual.join(',') === esperado.join(',') &&
    historial.obtenerTamanio() === esperado.length &&
    editor.pilaDeshacer.tamanio() === tamDeshacer &&
    editor.pilaRehacer.tamanio() === tamRehacer;

  console.log(`${todoBien ? 'OK   ' : 'ERROR'} | ${paso}`);
  console.log(`        historial: [${actual.join(', ')}]`);
  console.log(`        deshacer (tope primero): ${textoPila(editor.pilaDeshacer)}`);
  console.log(`        rehacer  (tope primero): ${textoPila(editor.pilaRehacer)}`);
}

// Antes de empezar: deshacer y rehacer con las pilas vacías no deben fallar
console.log(`Deshacer con pila vacía devuelve: ${editor.deshacer()}`);
console.log(`Rehacer con pila vacía devuelve: ${editor.rehacer()}\n`);

editor.agregar('Lola', A);
verificar('1. agregar A', ['A'], 1, 0);

editor.agregar('Lola', B);
verificar('2. agregar B', ['A', 'B'], 2, 0);

editor.eliminar('Lola', (a) => a.motivo === 'A');
verificar('3. eliminar A', ['B'], 3, 0);

editor.deshacer();
verificar('4. deshacer (vuelve A)', ['A', 'B'], 2, 1);

editor.deshacer();
verificar('5. deshacer (se quita B)', ['A'], 1, 2);

editor.rehacer();
verificar('6. rehacer (vuelve B)', ['A', 'B'], 2, 1);

editor.agregar('Lola', C);
verificar('7. agregar C (se vacía rehacer)', ['A', 'B', 'C'], 3, 0);

const pudo = editor.rehacer();
verificar('8. rehacer (no hace nada)', ['A', 'B', 'C'], 3, 0);
console.log(`        rehacer devolvió: ${pudo}`);