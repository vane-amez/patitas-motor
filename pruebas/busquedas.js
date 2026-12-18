const {
  catalogo,
  estadisticas,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require('../src/dominio/catalogo');

function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

function revisar(nombre, condicion) {
  console.log(`${condicion ? 'OK   ' : 'ERROR'} | ${nombre}`);
}

// Categorías para las pruebas
const consultas = catalogo.subcategorias[0];
const especializada = consultas.subcategorias[0];
const cirugias = catalogo.subcategorias[1];
const vacunas = catalogo.subcategorias[2];
const vacia = { nombre: 'Vacía', servicios: [], subcategorias: [] };

console.log('===== buscarServicio =====');
estadisticas.visitas = 0;
const s1 = buscarServicio(catalogo, 'Consulta general');
console.log(`Primer nivel (Consulta general): ${s1.nombre} ${pesos(s1.precio)} | categorías revisadas: ${estadisticas.visitas} de 7`);
revisar('Se detuvo al encontrarlo (solo revisó 2 categorías)', estadisticas.visitas === 2);

estadisticas.visitas = 0;
const s2 = buscarServicio(catalogo, 'Cardiología');
console.log(`Nivel más profundo (Cardiología): ${s2.nombre} ${pesos(s2.precio)} | categorías revisadas: ${estadisticas.visitas} de 7`);
revisar('Se detuvo al encontrarlo (solo revisó 3 categorías)', estadisticas.visitas === 3);

estadisticas.visitas = 0;
const s3 = buscarServicio(catalogo, 'Peluquería');
console.log(`No existe (Peluquería): ${s3} | categorías revisadas: ${estadisticas.visitas} de 7`);
revisar('Devuelve null y revisó todo el catálogo', s3 === null && estadisticas.visitas === 7);

console.log('\n===== rutaDeServicio =====');
const r1 = rutaDeServicio(catalogo, 'Consulta general');
console.log(`Primer nivel: ${r1.join(' > ')}`);
const r2 = rutaDeServicio(catalogo, 'Cardiología');
console.log(`Nivel más profundo: ${r2.join(' > ')}`);
const r3 = rutaDeServicio(catalogo, 'Gata');
console.log(`Gata: ${r3.join(' > ')}`);
revisar('Ruta de Gata completa', r3.join(',') === 'Patitas,Cirugías,Esterilización,Gata');
const r4 = rutaDeServicio(catalogo, 'Peluquería');
console.log(`No existe (Peluquería): ${r4}`);
revisar('Peluquería devuelve null', r4 === null);

console.log('\n===== precioPaquete (10 % de descuento) =====');
console.log(`Primer nivel (Vacunas): ${pesos(precioPaquete(vacunas))}`);
console.log(`Nivel más profundo (Especializada): ${pesos(precioPaquete(especializada))}`);
console.log(`Cirugías: ${pesos(precioPaquete(cirugias))}`);
revisar('Cirugías = $702.000', precioPaquete(cirugias) === 702000);
console.log(`Catálogo completo: ${pesos(precioPaquete(catalogo))}`);
console.log(`Categoría vacía: ${pesos(precioPaquete(vacia))}`);
revisar('Categoría vacía = $0', precioPaquete(vacia) === 0);

console.log('\n===== serviciosEnRango =====');
const rango = serviciosEnRango(catalogo, 80000, 150000);
console.log(`Entre $80.000 y $150.000: ${rango.map((s) => s.nombre + ' ' + pesos(s.precio)).join(', ')}`);
revisar('Devuelve los cinco servicios', rango.length === 5);
console.log(`Primer nivel ($40.000 a $50.000): ${serviciosEnRango(catalogo, 40000, 50000).map((s) => s.nombre).join(', ')}`);
console.log(`Nivel más profundo ($130.000 exacto): ${serviciosEnRango(catalogo, 130000, 130000).map((s) => s.nombre).join(', ')}`);
const nada = serviciosEnRango(catalogo, 500000, 900000);
console.log(`Sin resultados ($500.000 a $900.000): ${nada.length} servicios`);
revisar('Rango sin servicios devuelve arreglo vacío', nada.length === 0);