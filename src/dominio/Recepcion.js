const Cola = require('../estructuras/Cola');

// Recepción con dos colas: urgencias primero, luego generales
class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  // Pone el turno en la cola que le corresponde según su tipo
  registrarLlegada(turno) {
    if (turno.tipo === 'Urgencia') {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

    // Atiende primero urgencias; si no hay, generales.
  // Si la sala está vacía, avisa y devuelve null sin fallar.
  llamarSiguiente() {
    if (!this.hayEsperando()) {
      console.log('Aviso: la sala está vacía, no hay a quién llamar.');
      return null;
    }
    if (!this.urgencias.estaVacia()) {
      return this.urgencias.desencolar();
    }
    return this.generales.desencolar();
  }

  // ¿Hay alguien esperando en alguna de las dos colas?
  hayEsperando() {
    return !this.urgencias.estaVacia() || !this.generales.estaVacia();
  }
}

module.exports = Recepcion;