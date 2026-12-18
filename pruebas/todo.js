const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const { catalogo, contarServicios, profundidad, rutaDeServicio, precioPaquete } = require('../src/dominio/catalogo');

let pasaron = 0;
let fallaron = 0;

function probar(nombre, condicion) {
  if (condicion) {
    pasaron++;
    console.log(`OK    | ${nombre}`);
  } else {
    fallaron++;
    console.log(`FALLA | ${nombre}`);
  }
}

function crearLista(datos) {
  const lista = new ListaEnlazada();
  for (const d of datos) {
    lista.agregarAlFinal(d);
  }
  return lista;
}

console.log('===== Nodo =====');
const n = new Nodo('A');
probar('Normal: guarda el dato', n.dato === 'A');
probar('Borde: siguiente empieza en null', n.siguiente === null);

console.log('\n===== ListaEnlazada =====');
const lista = crearLista(['A', 'B', 'C']);
probar('Normal: agrega en orden', lista.aArreglo().join(',') === 'A,B,C' && lista.obtenerTamanio() === 3);
lista.agregarAlInicio('Z');
probar('Normal: agregar al inicio', lista.cabeza.dato === 'Z');
probar('Normal: buscar', lista.buscar((d) => d === 'B') === 'B');
probar('Normal: eliminar la cola actualiza la cola', lista.eliminar((d) => d === 'C') === 'C' && lista.cola.dato === 'B' && lista.cola.siguiente === null);
probar('Normal: recursiva igual a iterativa', lista.tamanioRecursivo() === lista.obtenerTamanio());
const vacia = new ListaEnlazada();
probar('Borde: eliminar en lista vacía devuelve null', vacia.eliminar((d) => d === 'A') === null && vacia.estaVacia());
const unica = crearLista(['A']);
unica.eliminar((d) => d === 'A');
probar('Borde: eliminar el único nodo deja cabeza y cola en null', unica.cabeza === null && unica.cola === null && unica.obtenerTamanio() === 0);
probar('Borde: buscar algo que no existe devuelve null', lista.buscar((d) => d === 'X') === null);

console.log('\n===== Cola =====');
const cola = new Cola();
cola.encolar('Lola');
cola.encolar('Toby');
cola.encolar('Mía');
probar('Normal: FIFO (sale el primero que llegó)', cola.desencolar() === 'Lola' && cola.verFrente() === 'Toby' && cola.tamanio() === 2);
cola.desencolar();
cola.desencolar();
probar('Borde: desencolar vacía devuelve null', cola.desencolar() === null && cola.frente === null && cola.final === null);

console.log('\n===== Pila =====');
const pila = new Pila();
pila.apilar('A');
pila.apilar('B');
probar('Normal: LIFO (sale el último que entró)', pila.desapilar() === 'B' && pila.verTope() === 'A' && pila.tamanio() === 1);
pila.desapilar();
probar('Borde: desapilar vacía devuelve null', pila.desapilar() === null && pila.estaVacia());

console.log('\n===== RegistroClinico =====');
const registro = new RegistroClinico();
registro.registrarAtencion('Lola', { motivo: 'Vacunación', costo: 85000 });
registro.registrarAtencion('Lola', { motivo: 'Control', costo: 40000 });
probar('Normal: crea el historial y agrega al final', registro.obtenerHistorial('Lola').obtenerTamanio() === 2);
probar('Borde: mascota sin historial devuelve null', registro.obtenerHistorial('Nadie') === null);

console.log('\n===== Recepcion =====');
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
probar('Normal: urgencia antes que general', recepcion.llamarSiguiente().mascota === 'Luna' && recepcion.llamarSiguiente().mascota === 'Toby');
probar('Borde: llamar con la sala vacía devuelve null', recepcion.llamarSiguiente() === null);

console.log('\n===== Editor =====');
const editor = new Editor();
editor.agregar('Lola', 'A');
editor.agregar('Lola', 'B');
editor.deshacer();
probar('Normal: deshacer revierte la última acción', editor.registro.obtenerHistorial('Lola').aArreglo().join(',') === 'A');
editor.rehacer();
probar('Normal: rehacer la vuelve a aplicar', editor.registro.obtenerHistorial('Lola').aArreglo().join(',') === 'A,B');
editor.deshacer();
editor.agregar('Lola', 'C');
probar('Borde: después de una acción nueva, rehacer no hace nada', editor.rehacer() === false);
probar('Borde: deshacer con pila vacía no falla', new Editor().deshacer() === false);

console.log('\n===== Catálogo =====');
probar('Normal: 9 servicios y 3 niveles', contarServicios(catalogo) === 9 && profundidad(catalogo) === 3);
probar('Normal: ruta de Gata', rutaDeServicio(catalogo, 'Gata').join(',') === 'Patitas,Cirugías,Esterilización,Gata');
probar('Normal: paquete de Cirugías = $702.000', precioPaquete(catalogo.subcategorias[1]) === 702000);
probar('Borde: servicio inexistente devuelve null', rutaDeServicio(catalogo, 'Peluquería') === null);
probar('Borde: categoría vacía', contarServicios({ nombre: 'V', servicios: [], subcategorias: [] }) === 0);

console.log(`\nResultado: ${pasaron} OK, ${fallaron} FALLA`);