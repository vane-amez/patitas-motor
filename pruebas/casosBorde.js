const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

// Crea una lista con los datos en orden
function crearLista(datos) {
  const lista = new ListaEnlazada();
  for (const dato of datos) {
    lista.agregarAlFinal(dato);
  }
  return lista;
}

// Cuenta los nodos reales siguiendo las flechas
function contarNodos(lista) {
  let cantidad = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    cantidad++;
    actual = actual.siguiente;
  }
  return cantidad;
}

// Revisa cabeza, cola, tamanio y orden (también sirve para listas vacías)
function verificar(nombre, lista, esperado) {
  let todoBien;
  if (esperado.length === 0) {
    todoBien = lista.cabeza === null && lista.cola === null && lista.tamanio === 0;
  } else {
    todoBien =
      lista.aArreglo().join(',') === esperado.join(',') &&
      lista.cabeza.dato === esperado[0] &&
      lista.cola.dato === esperado[esperado.length - 1] &&
      lista.cola.siguiente === null &&
      lista.tamanio === esperado.length &&
      contarNodos(lista) === esperado.length;
  }
  const texto = lista.estaVacia() ? '(vacía)' : lista.aArreglo().join(' -> ');
  console.log(`${todoBien ? 'OK   ' : 'ERROR'} | ${nombre}`);
  console.log(`        lista: ${texto} | tamanio: ${lista.tamanio}`);
}

console.log('--- Los seis casos borde ---');

// 1. Eliminar en una lista vacía
const l1 = new ListaEnlazada();
const r1 = l1.eliminar((d) => d === 'Vacunación');
console.log(`        devolvió: ${r1}`);
verificar('1. Eliminar en lista vacía', l1, []);

// 2. Eliminar el único nodo
const l2 = crearLista(['Vacunación']);
const r2 = l2.eliminar((d) => d === 'Vacunación');
console.log(`        devolvió: ${r2}`);
verificar('2. Eliminar el único nodo', l2, []);

// 3. Eliminar la cabeza
const l3 = crearLista(['Vacunación', 'Control de peso', 'Limpieza dental']);
const r3 = l3.eliminar((d) => d === 'Vacunación');
console.log(`        devolvió: ${r3}`);
verificar('3. Eliminar la cabeza', l3, ['Control de peso', 'Limpieza dental']);

// 4. Eliminar la cola
const l4 = crearLista(['Vacunación', 'Control de peso', 'Limpieza dental']);
const r4 = l4.eliminar((d) => d === 'Limpieza dental');
console.log(`        devolvió: ${r4}`);
verificar('4. Eliminar la cola', l4, ['Vacunación', 'Control de peso']);
console.log(`        la nueva cola tiene siguiente = null: ${l4.cola.siguiente === null}`);

// 5. Eliminar algo que no existe
const l5 = crearLista(['Vacunación', 'Control de peso', 'Limpieza dental']);
const r5 = l5.eliminar((d) => d === 'Cirugía');
console.log(`        devolvió: ${r5}`);
verificar('5. Eliminar algo que no existe', l5, ['Vacunación', 'Control de peso', 'Limpieza dental']);

// 6. Insertar después de la cola
const l6 = crearLista(['Vacunación', 'Control de peso', 'Limpieza dental']);
l6.insertarDespuesDe((d) => d === 'Limpieza dental', 'Desparasitación');
verificar('6. Insertar después de la cola', l6, ['Vacunación', 'Control de peso', 'Limpieza dental', 'Desparasitación']);

console.log('\n--- Los errores de la digitalización ---');

// Atención registrada dos veces: se elimina una (nodo intermedio)
const h = crearLista(['Vacunación', 'Control de peso', 'Control de peso', 'Limpieza dental']);
h.eliminar((d) => d === 'Control de peso');
verificar('Eliminar el duplicado (nodo intermedio)', h, ['Vacunación', 'Control de peso', 'Limpieza dental']);

// Atención olvidada que va entre dos fechas
h.insertarDespuesDe((d) => d === 'Vacunación', 'Desparasitación');
verificar('Insertar la olvidada en medio', h, ['Vacunación', 'Desparasitación', 'Control de peso', 'Limpieza dental']);

// Buscar
console.log(`        buscar Vacunación: ${h.buscar((d) => d === 'Vacunación')}`);
console.log(`        buscar Cirugía: ${h.buscar((d) => d === 'Cirugía')}`);