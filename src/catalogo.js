// Catálogo de servicios de Patitas
const catalogo = {
  nombre: 'Patitas',
  servicios: [],
  subcategorias: [
    {
      nombre: 'Consultas',
      servicios: [
        { nombre: 'Consulta general', precio: 60000 },
        { nombre: 'Consulta a domicilio', precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: 'Especializada',
          servicios: [
            { nombre: 'Dermatología', precio: 110000 },
            { nombre: 'Cardiología', precio: 130000 },
          ],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Cirugías',
      servicios: [],
      subcategorias: [
        {
          nombre: 'Esterilización',
          servicios: [
            { nombre: 'Gata', precio: 280000 },
            { nombre: 'Perra', precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: 'Limpieza dental',
          servicios: [{ nombre: 'Con anestesia', precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: 'Vacunas',
      servicios: [
        { nombre: 'Rabia', precio: 45000 },
        { nombre: 'Triple felina', precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// Cuenta los servicios de la categoría y de todas sus subcategorías
function contarServicios(categoria) {
  let total = categoria.servicios.length; // sus propios servicios
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub); // llamada recursiva: un nivel más abajo
  }
  return total; // caso base: sin subcategorías, el for no da vueltas
}

// Imprime el catálogo con sangría según el nivel
function listarCatalogo(categoria, nivel = 0) {
  console.log('  '.repeat(nivel) + categoria.nombre);
  for (const servicio of categoria.servicios) {
    console.log('  '.repeat(nivel + 1) + '- ' + servicio.nombre + ': ' + pesos(servicio.precio));
  }
  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1); // llamada recursiva con más sangría
  }
}

// Devuelve cuántos niveles tiene el catálogo
function profundidad(categoria) {
  let mayor = 0; // la profundidad más grande de las subcategorías
  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub); // llamada recursiva
    if (p > mayor) {
      mayor = p;
    }
  }
  return 1 + mayor; // caso base: sin subcategorías devuelve 1
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad };