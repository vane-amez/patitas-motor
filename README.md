# Patitas Motor · v0.1

Motor de historiales clínicos de la veterinaria Patitas, hecho en JavaScript (Node.js). Cada historial es una lista enlazada: cada atención apunta a la siguiente, en orden cronológico. El motor guarda los historiales de varias mascotas y genera un reporte con sus atenciones, su costo total y su última vacunación.

Proyecto de Algoritmia 2 · Semana 7.

## Requisitos

- [Node.js](https://nodejs.org) instalado.
- No necesita instalar librerías.

## Cómo ejecutarlo

1. Descarga el proyecto:
   ```bash
   git clone https://github.com/vane-amez/patitas-motor.git
   cd patitas-motor
   ```
2. Ejecuta el reporte de historiales:
   ```bash
   node src/reporte.js
   ```

### Pruebas

```bash
node pruebas/nodos.js       # nodos enlazados a mano y enlace perdido
node pruebas/lista.js       # agregar al inicio y al final (seis casos)
node pruebas/casosBorde.js  # buscar, insertar después y eliminar (casos borde)
node pruebas/cola.js          # cola de turnos de la recepción (FIFO)
node pruebas/compararCola.js  # Cola vs. arreglo con 100.000 turnos
node src/simulacion.js        # simulación de la mañana con urgencias y generales
node pruebas/editor.js        # deshacer y rehacer con dos pilas
```

## Estructuras que contiene

- `src/Nodo.js`: clase Nodo, con un dato (la atención) y la referencia al siguiente nodo.
- `src/ListaEnlazada.js`: lista enlazada con cabeza, cola y tamanio. Agrega al inicio y al final en O(1), recorre, busca, inserta después de un nodo y elimina.
- `src/RegistroClinico.js`: guarda una ListaEnlazada por mascota, usando un objeto donde la clave es el nombre de la mascota.
- `src/reporte.js`: carga los datos de la clínica y muestra el reporte de historiales.
- `src/Cola.js`: cola FIFO con frente y final, hecha con nodos. Encolar y desencolar en O(1).
- `src/Recepcion.js`: dos colas (urgencias y generales). Atiende primero urgencias y respeta el orden de llegada en cada una.
- `src/simulacion.js`: simula la mañana del sábado y muestra el orden, las esperas y los promedios.
- `src/Pila.js`: pila LIFO hecha con nodos. Apilar, desapilar y verTope en O(1).
- `src/Editor.js`: envuelve al RegistroClinico y permite deshacer y rehacer con dos pilas.
- `bitacora.md`: diagramas, casos borde, complejidades y la comparación lista vs. arreglo.