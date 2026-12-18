const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

function revisar(nombre, condicion) {
  console.log(`${condicion ? 'OK   ' : 'ERROR'} | ${nombre}`);
}

function crearHistorial(atenciones) {
  const lista = new ListaEnlazada();
  for (const a of atenciones) {
    lista.agregarAlFinal(a);
  }
  return lista;
}

const historiales = {
  'Lola (gata)': crearHistorial([
    { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
    { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 },
    { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 },
  ]),
  'Toby (perro)': crearHistorial([
    { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
    { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 },
    { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
  ]),
  'Mía (gata)': crearHistorial([
    { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 },
    { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 },
  ]),
};

const esVacuna = (a) => a.motivo.includes('Vacunación');

console.log('===== RECURSIVA vs. ITERATIVA =====');
for (const mascota of Object.keys(historiales)) {
  const h = historiales[mascota];
  console.log(`\n${mascota}`);

  console.log(`  Tamaño: iterativo ${h.obtenerTamanio()} | recursivo ${h.tamanioRecursivo()}`);
  revisar('  tamaño igual', h.obtenerTamanio() === h.tamanioRecursivo());

  console.log(`  Costo: iterativo ${pesos(h.costoTotal())} | recursivo ${pesos(h.costoTotalRecursivo())}`);
  revisar('  costo igual', h.costoTotal() === h.costoTotalRecursivo());

  const v1 = h.buscar(esVacuna);
  const v2 = h.buscarRecursivo(esVacuna);
  console.log(`  Vacunación: iterativo ${v1 ? v1.fecha : 'null'} | recursivo ${v2 ? v2.fecha : 'null'}`);
  revisar('  búsqueda igual', v1 === v2);

  console.log('  Al revés (más reciente primero):');
  h.imprimirAlReves((a) => `    ${a.fecha} | ${a.motivo}`);
}

console.log('\n===== PRUEBA CON MUCHAS ATENCIONES =====');

function generarHistorial(n) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) {
    lista.agregarAlFinal({ fecha: '01/01', motivo: 'Atención ' + i, veterinario: 'Dra. Ríos', costo: 1000 });
  }
  return lista;
}

for (const n of [1000, 5000, 100000]) {
  const grande = generarHistorial(n);
  try {
    console.log(`${n} atenciones -> tamanioRecursivo: ${grande.tamanioRecursivo()}`);
  } catch (error) {
    console.log(`${n} atenciones -> ${error.name}: ${error.message}`);
  }
  console.log(`${n} atenciones -> obtenerTamanio (iterativo): ${grande.obtenerTamanio()}`);
}