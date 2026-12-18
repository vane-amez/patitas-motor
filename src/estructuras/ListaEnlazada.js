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

    // O(n): devuelve el primer dato que cumple la condición, o null
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    // O(n): inserta un nodo nuevo después del primero que cumpla la condición
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente; // el nuevo apunta al que seguía
                actual.siguiente = nuevo;           // el encontrado apunta al nuevo
                if (actual === this.cola) {
                    this.cola = nuevo;                // si era la cola, el nuevo es la cola
                }
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false; // no encontró ninguno: la lista no cambia
    }

    // O(n): elimina el primer nodo que cumpla la condición y devuelve su dato
    eliminar(condicion) {
        // Caso lista vacía
        if (this.cabeza === null) {
            return null;
        }

        // Caso cabeza
        if (condicion(this.cabeza.dato)) {
            const dato = this.cabeza.dato;
            this.cabeza = this.cabeza.siguiente;
            if (this.cabeza === null) {
                this.cola = null; // era el único nodo: la lista queda vacía
            }
            this.tamanio--;
            return dato;
        }

        // Caso intermedio o cola: recorrido con anterior y actual
        let anterior = this.cabeza;
        let actual = this.cabeza.siguiente;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                anterior.siguiente = actual.siguiente; // salta el nodo eliminado
                if (actual === this.cola) {
                    this.cola = anterior; // la nueva cola es el anterior (su siguiente ya es null)
                }
                this.tamanio--;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }

        return null; // no existe: la lista no cambia
    }

    
  // ===== Versión iterativa de costo total (para comparar) =====

  // O(n) tiempo, O(1) memoria
  costoTotal() {
    let total = 0;
    this.recorrer((dato) => {
      total += dato.costo;
    });
    return total;
  }

  // ===== Versiones recursivas =====
  // Idea: una lista es un nodo seguido de otra lista más pequeña.
  // Caso base: el nodo es null (lista vacía).

  // Cuenta los nodos de forma recursiva
  tamanioRecursivo() {
    return this.contarDesde(this.cabeza);
  }

  contarDesde(nodo) {
    if (nodo === null) {
      return 0; // caso base: no hay más nodos
    }
    return 1 + this.contarDesde(nodo.siguiente); // este nodo + el resto
  }

  // Suma los costos de forma recursiva
  costoTotalRecursivo() {
    return this.sumarCostoDesde(this.cabeza);
  }

  sumarCostoDesde(nodo) {
    if (nodo === null) {
      return 0; // caso base
    }
    return nodo.dato.costo + this.sumarCostoDesde(nodo.siguiente);
  }

  // Busca de forma recursiva el primer dato que cumpla la condición
  buscarRecursivo(condicion) {
    return this.buscarDesde(this.cabeza, condicion);
  }

  buscarDesde(nodo, condicion) {
    if (nodo === null) {
      return null; // caso base: llegó al final sin encontrarlo
    }
    if (condicion(nodo.dato)) {
      return nodo.dato; // lo encontró: se detiene
    }
    return this.buscarDesde(nodo.siguiente, condicion);
  }

  // Imprime del último al primero, sin arreglos ni pilas
  // formato: función que convierte cada dato en texto
  imprimirAlReves(formato = (dato) => dato) {
    this.imprimirAlRevesDesde(this.cabeza, formato);
  }

  imprimirAlRevesDesde(nodo, formato) {
    if (nodo === null) {
      return; // caso base
    }
    this.imprimirAlRevesDesde(nodo.siguiente, formato); // primero imprime el resto...
    console.log(formato(nodo.dato));                    // ...y después este nodo
  }
}

module.exports = ListaEnlazada;
