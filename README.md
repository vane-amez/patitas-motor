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
```

## Estructura del proyecto

- `src/Nodo.js`: clase `Nodo` (`dato` y `siguiente`).
- `pruebas/nodos.js`: historial de Lola enlazado a mano, recorrido, costo total y experimento del enlace perdido.
- `bitacora.md`: diagramas y explicaciones de cada MiniReto.