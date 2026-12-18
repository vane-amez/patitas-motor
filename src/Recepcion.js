const Cola = require('./Cola');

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

  // Atiende primero urgencias; si no hay, generales. Si no hay nadie, null
  llamarSiguiente() {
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