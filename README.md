# Patitas Motor

Motor de historiales clínicos de la veterinaria Patitas, hecho en JavaScript (Node.js). Cada historial es una lista enlazada: cada atención apunta a la siguiente.

Proyecto de Algoritmia 2 · Semana 7.

## Requisitos

- [Node.js](https://nodejs.org) instalado.

## Cómo ejecutarlo

```bash
git clone https://github.com/vane-amez/patitas-motor.git
cd patitas-motor
node pruebas/nodos.js
node pruebas/lista.js
```

## Estructura del proyecto

- `src/Nodo.js`: clase `Nodo` (`dato` y `siguiente`).
- `pruebas/nodos.js`: historial de Lola enlazado a mano, recorrido, costo total y experimento del enlace perdido.
- `src/ListaEnlazada.js`: lista enlazada con cabeza, cola y tamanio; agregar al inicio y al final en O(1), recorrer y aArreglo.
- `pruebas/lista.js`: los seis casos de inserción, verificando cabeza, cola y tamanio.
- `bitacora.md`: diagramas y explicaciones de cada MiniReto.