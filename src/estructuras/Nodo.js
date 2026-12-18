// Un nodo guarda una atención (dato) y la referencia a la siguiente atención.
class Nodo {
  constructor(dato) {
    this.dato = dato;       // la atención clínica
    this.siguiente = null;  // al crearse, todavía no apunta a nadie
  }
}

module.exports = Nodo;