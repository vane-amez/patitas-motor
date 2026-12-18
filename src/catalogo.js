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


// Contador para comprobar que buscarServicio se detiene al encontrar
const estadisticas = { visitas: 0 };

// Devuelve el servicio con ese nombre, o null. Se detiene apenas lo encuentra
function buscarServicio(categoria, nombre) {
  estadisticas.visitas++; // cuenta cuántas categorías revisó
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio; // retorno temprano: ya no revisa nada más
    }
  }
  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; // lo encontró más abajo: se detiene y lo pasa hacia arriba
    }
  }
  return null; // no está en esta rama
}

// Devuelve la ruta completa hasta el servicio, o null
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre]; // caso base: está aquí
    }
  }
  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta !== null) {
      ruta.unshift(categoria.nombre); // agrega esta categoría al inicio de la ruta
      return ruta;
    }
  }
  return null;
}

// Auxiliar recursiva: suma todos los precios, SIN descuento
function sumarServicios(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }
  for (const sub of categoria.subcategorias) {
    total += sumarServicios(sub);
  }
  return total;
}

// Principal: suma todo y aplica el 10 % de descuento una sola vez, al final
function precioPaquete(categoria) {
  const total = sumarServicios(categoria);
  return Math.round(total * 0.9);
}

// Auxiliar recursiva: va guardando en "resultado" los servicios del rango
function recolectarEnRango(categoria, min, max, resultado) {
  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }
  for (const sub of categoria.subcategorias) {
    recolectarEnRango(sub, min, max, resultado);
  }
}

// Principal: crea el arreglo y llama a la auxiliar
function serviciosEnRango(categoria, min, max) {
  const resultado = [];
  recolectarEnRango(categoria, min, max, resultado);
  return resultado;
}

module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  estadisticas,
  buscarServicio,
  rutaDeServicio,
  sumarServicios,
  precioPaquete,
  serviciosEnRango,
};