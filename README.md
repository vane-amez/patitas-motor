# Patitas Motor · v1.0

Motor de gestión para la veterinaria Patitas, hecho en JavaScript (Node.js) sin librerías externas. Resuelve cuatro necesidades de la clínica con estructuras de datos hechas a mano:

- **Historiales clínicos:** cada mascota tiene su historial como una lista enlazada, en orden cronológico.
- **Recepción:** la sala de espera usa colas; las urgencias se atienden antes que las consultas generales.
- **Correcciones:** la recepcionista puede deshacer y rehacer cambios en los historiales con dos pilas.
- **Catálogo de servicios:** las categorías anidadas se recorren con recursión para listar, buscar rutas y calcular paquetes.

Proyecto de Algoritmia 2 · Semana 7.

## Requisitos

- [Node.js](https://nodejs.org) instalado (cualquier versión reciente).
- No necesita instalar librerías.

## Cómo ejecutar la demostración

```bash
git clone https://github.com/vane-amez/patitas-motor.git
cd patitas-motor
node demo.js
```

La demostración muestra cinco secciones:

1. Catálogo de servicios con su jerarquía.
2. Simulación de la mañana con urgencias (orden, horas y esperas).
3. Corrección con deshacer y rehacer.
4. Historiales finales de las mascotas atendidas.
5. Búsqueda de un servicio con su ruta y el precio del paquete.

## Cómo ejecutar las pruebas

Prueba final de todas las estructuras (caso normal y caso borde de cada una):

```bash
node pruebas/todo.js
```

Pruebas de cada MiniReto:

```bash
node pruebas/nodos.js         # nodos enlazados a mano y enlace perdido
node pruebas/lista.js         # agregar al inicio y al final
node pruebas/casosBorde.js    # buscar, insertar después y eliminar
node pruebas/cola.js          # cola de turnos (FIFO)
node pruebas/compararCola.js  # Cola vs. arreglo con 100.000 turnos
node pruebas/editor.js        # deshacer y rehacer con dos pilas
node pruebas/catalogo.js      # catálogo recursivo
node pruebas/busquedas.js     # búsquedas, rutas y paquetes
node pruebas/recursiva.js     # recursiva vs. iterativa y desbordamiento de pila
node src/reporte.js           # reporte de historiales (v0.1)
node src/simulacion.js        # simulación integrada (v0.2)
```

## Estructura del proyecto

```
patitas-motor/
├── demo.js
├── src/
│   ├── estructuras/   Nodo, ListaEnlazada, Cola, Pila
│   ├── dominio/       RegistroClinico, Recepcion, Editor, catalogo
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
├── bitacora.md
└── README.md
```

## Estructuras implementadas y su uso en Patitas

- **Nodo** (`src/estructuras/Nodo.js`): guarda un dato y la referencia al siguiente. Es la pieza de la lista, la cola y la pila.
- **ListaEnlazada** (`src/estructuras/ListaEnlazada.js`): secuencial, con cabeza, cola y tamaño. Es el historial clínico de cada mascota.
- **Cola** (`src/estructuras/Cola.js`): FIFO, con frente y final. Es la fila de turnos de la sala de espera.
- **Pila** (`src/estructuras/Pila.js`): LIFO, con tope. Guarda las acciones para deshacer y rehacer.
- **RegistroClinico** (`src/dominio/RegistroClinico.js`): guarda una ListaEnlazada por mascota, en un objeto donde la clave es el nombre.
- **Recepcion** (`src/dominio/Recepcion.js`): dos colas (urgencias y generales); atiende primero urgencias.
- **Editor** (`src/dominio/Editor.js`): envuelve al RegistroClinico y usa dos pilas para deshacer y rehacer.
- **catalogo** (`src/dominio/catalogo.js`): catálogo anidado con funciones recursivas para contar, listar, medir profundidad, buscar, armar rutas y calcular paquetes.

## Tabla de complejidades

| Estructura | Operación | Complejidad |
|---|---|---|
| ListaEnlazada | agregarAlFinal, agregarAlInicio | O(1) |
| ListaEnlazada | obtenerTamanio, estaVacia | O(1) |
| ListaEnlazada | buscar, insertarDespuesDe, eliminar | O(n) |
| ListaEnlazada | recorrer, aArreglo, costoTotal | O(n) |
| ListaEnlazada | versiones recursivas (tamaño, costo, buscar, imprimirAlReves) | O(n) tiempo y O(n) memoria |
| Cola | encolar, desencolar, verFrente, estaVacia, tamanio | O(1) |
| Pila | apilar, desapilar, verTope, estaVacia, tamanio | O(1) |
| RegistroClinico | registrarAtencion, obtenerHistorial | O(1) |
| Recepcion | registrarLlegada, llamarSiguiente | O(1) |
| Editor | agregar | O(1) |
| Editor | eliminar, deshacer, rehacer | O(n) (buscar la atención en la lista) |
| catalogo | contarServicios, listarCatalogo, profundidad, precioPaquete, serviciosEnRango | O(n), n = categorías y servicios |
| catalogo | buscarServicio, rutaDeServicio | O(n) en el peor caso; se detienen al encontrar |