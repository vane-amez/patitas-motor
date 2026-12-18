const { catalogo, contarServicios, listarCatalogo, profundidad } = require('../src/dominio/catalogo');

console.log('===== CATÁLOGO ORIGINAL =====');
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)}`);
console.log(`Profundidad: ${profundidad(catalogo)} niveles`);

// Agregar Oftalmología dentro de Especializada (Patitas > Consultas > Especializada)
const consultas = catalogo.subcategorias[0];
const especializada = consultas.subcategorias[0];
especializada.subcategorias.push({
  nombre: 'Oftalmología',
  servicios: [{ nombre: 'Examen de ojos', precio: 95000 }],
  subcategorias: [],
});

console.log('\n===== CATÁLOGO CON OFTALMOLOGÍA =====');
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)}`);
console.log(`Profundidad: ${profundidad(catalogo)} niveles`);

// Verificación
const ok = contarServicios(catalogo) === 10 && profundidad(catalogo) === 4;
console.log(`\n${ok ? 'OK   ' : 'ERROR'} | Las funciones se actualizaron sin cambiar el código`);


