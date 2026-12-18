const RegistroClinico = require('./dominio/RegistroClinico');

function pesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// Cargar los datos digitalizados
const registro = new RegistroClinico();

registro.registrarAtencion('Lola (gata)', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Lola (gata)', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
registro.registrarAtencion('Lola (gata)', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

registro.registrarAtencion('Toby (perro)', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
registro.registrarAtencion('Toby (perro)', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
registro.registrarAtencion('Toby (perro)', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });

registro.registrarAtencion('Mía (gata)', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 });
registro.registrarAtencion('Mía (gata)', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 });

// Reporte
console.log('===== PATITAS v0.1 · REPORTE DE HISTORIALES =====');

for (const mascota of registro.obtenerMascotas()) {
  const historial = registro.obtenerHistorial(mascota);

  console.log(`\n${mascota}`);

  // Historial y costo total en un solo recorrido
  let total = 0;
  historial.recorrer((a) => {
    console.log(`  ${a.fecha} | ${a.motivo} | ${a.veterinario} | ${pesos(a.costo)}`);
    total += a.costo;
  });

  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: ${pesos(total)}`);

  // Última vacunación con buscar
  const vacuna = historial.buscar((a) => a.motivo.includes('Vacunación'));
  if (vacuna !== null) {
    console.log(`  Última vacunación: ${vacuna.fecha} (${vacuna.veterinario})`);
  } else {
    console.log('  Última vacunación: sin registro');
  }
}