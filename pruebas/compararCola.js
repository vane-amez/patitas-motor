const Cola = require('../src/estructuras/Cola');

const N = 100000;

// Con la Cola de nodos
console.time('Cola (nodos)');
const cola = new Cola();
for (let i = 0; i < N; i++) {
  cola.encolar({ mascota: 'Mascota ' + i });
}
while (!cola.estaVacia()) {
  cola.desencolar();
}
console.timeEnd('Cola (nodos)');

// Con un arreglo: push y shift
console.time('Arreglo (push + shift)');
const arreglo = [];
for (let i = 0; i < N; i++) {
  arreglo.push({ mascota: 'Mascota ' + i });
}
while (arreglo.length > 0) {
  arreglo.shift();
}
console.timeEnd('Arreglo (push + shift)');