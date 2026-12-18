const Nodo = require('./Nodo');

// Pila LIFO: el último que entra es el primero que sale
class Pila {
  constructor() {
    this.tope = null;   // el de arriba (el último que entró)
    this.cantidad = 0;
  }

  // O(1): el nuevo queda arriba y apunta al que estaba arriba
  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }

  // O(1): saca el de arriba y lo devuelve
  desapilar() {
    if (this.tope === null) {
      return null; // pila vacía
    }
    const dato = this.tope.dato;
    this.tope = this.tope.siguiente;
    this.cantidad--;
    return dato;
  }

  // O(1): muestra el de arriba sin sacarlo
  verTope() {
    if (this.tope === null) {
      return null;
    }
    return this.tope.dato;
  }

  // O(1)
  estaVacia() {
    return this.cantidad === 0;
  }

  // O(1)
  tamanio() {
    return this.cantidad;
  }

  // O(n): solo para mostrar la pila en las pruebas (del tope hacia abajo)
  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.push(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;