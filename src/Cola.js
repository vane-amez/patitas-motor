const Nodo = require('./Nodo');

// Cola FIFO: el primero que llega es el primero que sale
class Cola {
  constructor() {
    this.frente = null; // el que sigue para ser atendido
    this.final = null;  // el último que llegó
    this.cantidad = 0;  // cuántos esperan
  }

  // O(1): agrega al final, sin recorrer
  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.final === null) {
      // cola vacía: el nuevo es el frente y el final
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo; // el último de antes apunta al nuevo
      this.final = nuevo;           // el nuevo pasa a ser el final
    }
    this.cantidad++;
  }

  // O(1): saca al del frente y lo devuelve, sin recorrer
  desencolar() {
    if (this.frente === null) {
      return null; // cola vacía: no hay a quién llamar
    }
    const dato = this.frente.dato;
    this.frente = this.frente.siguiente; // el siguiente pasa a ser el frente
    if (this.frente === null) {
      this.final = null; // se vació: final también queda en null
    }
    this.cantidad--;
    return dato;
  }

  // O(1): muestra quién sigue sin sacarlo
  verFrente() {
    if (this.frente === null) {
      return null;
    }
    return this.frente.dato;
  }

  // O(1)
  estaVacia() {
    return this.cantidad === 0;
  }

  // O(1)
  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;