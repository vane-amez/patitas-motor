# Patitas Motor · v0.2

Motor de la veterinaria Patitas, hecho en JavaScript (Node.js). Guarda el historial clínico de cada mascota como una lista enlazada, organiza la sala de espera con colas (urgencias primero) y permite deshacer y rehacer cambios con pilas. La simulación de la mañana integra todo: llegan las mascotas, se atienden con la política de urgencias, cada atención queda en su historial y un error de registro se corrige con deshacer.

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
2. Ejecuta la simulación completa de la mañana (v0.2):
   ```bash
   node src/simulacion.js
   ```
3. Ejecuta el reporte de historiales (v0.1):
   ```bash
   node src/reporte.js
   ```

### Pruebas

```bash
node pruebas/nodos.js         # nodos enlazados a mano y enlace perdido
node pruebas/lista.js         # agregar al inicio y al final (seis casos)
node pruebas/casosBorde.js    # buscar, insertar después y eliminar (casos borde)
node pruebas/cola.js          # cola de turnos de la recepción (FIFO)
node pruebas/compararCola.js  # Cola vs. arreglo con 100.000 turnos
node pruebas/editor.js        # deshacer y rehacer con dos pilas
node pruebas/busquedas.js     # búsqueda, rutas, paquetes y rango de precios
node pruebas/recursiva.js     # recursiva vs. iterativa y desbordamiento de pila
```

## Funcionalidades

- Historial clínico por mascota, con búsqueda, inserción y eliminación de atenciones.
- Reporte de historiales con número de atenciones, costo total y última vacunación.
- Sala de espera con dos colas: urgencias primero y orden de llegada dentro de cada tipo.
- Simulación de la mañana con horas de atención, tiempos de espera y promedios.
- Deshacer y rehacer cambios en los historiales.
- Validación: llamar al siguiente con la sala vacía muestra un aviso y no falla.

## Estructuras que contiene

- `src/Nodo.js`: un dato y la referencia al siguiente nodo.
- `src/ListaEnlazada.js`: lista enlazada con cabeza, cola y tamanio (historial de una mascota).
- `src/RegistroClinico.js`: una ListaEnlazada por mascota, guardadas en un objeto por nombre.
- `src/Cola.js`: cola FIFO hecha con nodos. Encolar y desencolar en O(1).
- `src/Recepcion.js`: dos colas (urgencias y generales) con prioridad.
- `src/Pila.js`: pila LIFO hecha con nodos. Apilar y desapilar en O(1).
- `src/Editor.js`: envuelve al RegistroClinico y permite deshacer y rehacer con dos pilas.
- `src/simulacion.js`: simulación integrada de la mañana del sábado.
- `src/reporte.js`: reporte de historiales de la v0.1.
- `src/catalogo.js`: catálogo de servicios anidado y funciones recursivas para contar, listar y medir su profundidad.
- `bitacora.md`: diagramas, trazas, cálculos a mano, complejidades y tablas comparativas.