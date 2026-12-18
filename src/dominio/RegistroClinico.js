const ListaEnlazada = require('../estructuras/ListaEnlazada');

// Guarda un historial (ListaEnlazada) por cada mascota
class RegistroClinico {
  constructor() {
    this.historiales = {}; // clave: nombre de la mascota, valor: su ListaEnlazada
  }

  // Crea el historial si no existe y agrega la atención al final
  registrarAtencion(mascota, atencion) {
    if (this.historiales[mascota] === undefined) {
      this.historiales[mascota] = new ListaEnlazada();
    }
    this.historiales[mascota].agregarAlFinal(atencion);
  }

  // Devuelve el historial de una mascota (o null si no existe)
  obtenerHistorial(mascota) {
    return this.historiales[mascota] || null;
  }

  // Devuelve los nombres de todas las mascotas
  obtenerMascotas() {
    return Object.keys(this.historiales);
  }
}

module.exports = RegistroClinico;