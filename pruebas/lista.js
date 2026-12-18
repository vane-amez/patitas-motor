const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

// Cuenta los nodos reales siguiendo las flechas (para comparar con tamanio)
function contarNodos(lista) {
  let cantidad = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    cantidad++;
    actual = actual.siguiente;
  }
  return cantidad;
}

// Revisa cabeza, cola, tamanio y el orden de los datos
function verificar(nombre, lista, esperado) {
  const arreglo = lista.aArreglo();
  const ordenBien = arreglo.join(',') === esperado.join(',');
  const cabezaBien = lista.cabeza.dato === esperado[0];
  const colaBien = lista.cola.dato === esperado[esperado.length - 1] && lista.cola.siguiente === null;
  const tamanioBien = lista.obtenerTamanio() === esperado.length && contarNodos(lista) === esperado.length;

  const todoBien = ordenBien && cabezaBien && colaBien && tamanioBien;
  console.log(`${todoBien ? 'OK   ' : 'ERROR'} | ${nombre}`);
  console.log(`        lista: ${arreglo.join(' -> ')} | cabeza: ${lista.cabeza.dato} | cola: ${lista.cola.dato} | tamanio: ${lista.tamanio}`);
}

console.log('--- Agregar al final ---');

// Caso 1: lista vacía
const l1 = new ListaEnlazada();
console.log(`Lista nueva vacía: ${l1.estaVacia()}`);
l1.agregarAlFinal('Vacunación');
verificar('Caso 1: final en lista vacía', l1, ['Vacunación']);
console.log(`        cabeza y cola son el mismo nodo: ${l1.cabeza === l1.cola}`);

// Caso 2: lista con un nodo
const l2 = new ListaEnlazada();
l2.agregarAlFinal('Vacunación');
verificar('Caso 2 (paso 1)', l2, ['Vacunación']);
l2.agregarAlFinal('Control de peso');
verificar('Caso 2: final en lista con un nodo', l2, ['Vacunación', 'Control de peso']);

// Caso 3: lista con varios nodos
const l3 = new ListaEnlazada();
l3.agregarAlFinal('Vacunación');
verificar('Caso 3 (paso 1)', l3, ['Vacunación']);
l3.agregarAlFinal('Control de peso');
verificar('Caso 3 (paso 2)', l3, ['Vacunación', 'Control de peso']);
l3.agregarAlFinal('Limpieza dental');
verificar('Caso 3 (paso 3)', l3, ['Vacunación', 'Control de peso', 'Limpieza dental']);
l3.agregarAlFinal('Desparasitación');
verificar('Caso 3: final en lista con varios nodos', l3, ['Vacunación', 'Control de peso', 'Limpieza dental', 'Desparasitación']);

console.log('\n--- Agregar al inicio ---');

// Caso 4: lista vacía
const l4 = new ListaEnlazada();
l4.agregarAlInicio('Esterilización');
verificar('Caso 4: inicio en lista vacía', l4, ['Esterilización']);
console.log(`        cabeza y cola son el mismo nodo: ${l4.cabeza === l4.cola}`);

// Caso 5: lista con un nodo
const l5 = new ListaEnlazada();
l5.agregarAlInicio('Vacunación');
verificar('Caso 5 (paso 1)', l5, ['Vacunación']);
l5.agregarAlInicio('Esterilización');
verificar('Caso 5: inicio en lista con un nodo', l5, ['Esterilización', 'Vacunación']);

// Caso 6: lista con varios nodos (atención antigua digitalizada desde papel)
const l6 = new ListaEnlazada();
l6.agregarAlFinal('Vacunación');
verificar('Caso 6 (paso 1)', l6, ['Vacunación']);
l6.agregarAlFinal('Control de peso');
verificar('Caso 6 (paso 2)', l6, ['Vacunación', 'Control de peso']);
l6.agregarAlFinal('Limpieza dental');
verificar('Caso 6 (paso 3)', l6, ['Vacunación', 'Control de peso', 'Limpieza dental']);
l6.agregarAlInicio('Esterilización');
verificar('Caso 6: inicio en lista con varios nodos', l6, ['Esterilización', 'Vacunación', 'Control de peso', 'Limpieza dental']);

console.log(`\nLista con datos vacía: ${l6.estaVacia()}`);