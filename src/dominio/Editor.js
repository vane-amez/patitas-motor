const RegistroClinico = require('./RegistroClinico');
const Pila = require('../estructuras/Pila');

// Envuelve al RegistroClinico y permite deshacer y rehacer
class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  // Acción nueva: agregar una atención al final del historial
  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    // Se guarda qué se hizo, para poder revertirlo
    this.pilaDeshacer.apilar({ tipo: 'agregar', mascota: mascota, atencion: atencion });
    // Regla: una acción nueva vacía la pila de rehacer
    this.pilaRehacer = new Pila();
  }

  // Acción nueva: eliminar la primera atención que cumpla la condición
  eliminar(mascota, condicion) {
    const historial = this.registro.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }

    // Buscar la atención y la que está antes (para devolverla a su lugar al deshacer)
    let anterior = null;
    let actual = historial.cabeza;
    while (actual !== null && !condicion(actual.dato)) {
      anterior = actual.dato;
      actual = actual.siguiente;
    }
    if (actual === null) {
      return null; // no existe: no es una acción, no se guarda
    }

    const atencion = actual.dato;
    historial.eliminar((dato) => dato === atencion);

    this.pilaDeshacer.apilar({ tipo: 'eliminar', mascota: mascota, atencion: atencion, anterior: anterior });
    this.pilaRehacer = new Pila(); // regla: acción nueva vacía rehacer
    return atencion;
  }

  // Revierte la última acción y la pasa a la pila de rehacer
  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return false; // no hay nada que deshacer
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === 'agregar') {
      // Lo contrario de agregar es quitar esa misma atención
      historial.eliminar((dato) => dato === accion.atencion);
    } else if (accion.anterior === null) {
      // Era la primera del historial: vuelve al inicio
      historial.agregarAlInicio(accion.atencion);
    } else {
      // Vuelve a quedar justo después de la que tenía antes
      historial.insertarDespuesDe((dato) => dato === accion.anterior, accion.atencion);
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  // Vuelve a aplicar la última acción deshecha
  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return false; // no hay nada que rehacer
    }

    const historial = this.registro.obtenerHistorial(accion.mascota);
    if (accion.tipo === 'agregar') {
      historial.agregarAlFinal(accion.atencion);
    } else {
      historial.eliminar((dato) => dato === accion.atencion);
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;