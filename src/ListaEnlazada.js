const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null; // primer nodo
    this.cola = null;   // último nodo
    this.tamanio = 0;   // cuántos nodos hay
  }

  // O(1): no recorre, va directo a la cola
  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      // lista vacía: el nuevo es el primero y el último
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo; // el último de antes apunta al nuevo
      this.cola = nuevo;           // el nuevo pasa a ser el último
    }
    this.tamanio++;
  }

  // O(1): no recorre, solo cambia la cabeza
  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      // lista vacía: el nuevo es el primero y el último
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza; // el nuevo apunta al que era primero
      this.cabeza = nuevo;           // el nuevo pasa a ser el primero
    }
    this.tamanio++;
  }

  // O(n): ejecuta la función callback con cada dato
  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  // O(n): devuelve los datos en un arreglo (para las pruebas)
  aArreglo() {
    const resultado = [];
    this.recorrer((dato) => resultado.push(dato));
    return resultado;
  }

  // O(1)
  estaVacia() {
    return this.tamanio === 0;
  }

  // O(1)
  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
