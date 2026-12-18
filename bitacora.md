# Bitácora · Patitas Motor

## Día 1 · MiniReto 1 · La consulta cero: el repositorio y el nodo

### Diagrama de la cadena

cabeza -> [Vacunación 02/02] -> [Control de peso 15/03] -> [Limpieza dental 20/05] -> null

- Cada nodo guarda una atención (dato) y la flecha al siguiente nodo (siguiente).
- El último nodo apunta a null, que significa "aquí termina el historial".
- El recorrido empieza en la cabeza y sigue las flechas hasta llegar a null.

### Experimento: el enlace perdido

Hice esto: cabeza.siguiente = null

cabeza -> [Vacunación 02/02] -> null

[Control de peso 15/03] -> [Limpieza dental 20/05] -> null   (quedaron sueltos)

¿Qué pasó?

- El recorrido solo mostró la vacunación.
- El total bajó de $275.000 a $85.000.

¿Por qué?

- El while solo avanza siguiendo las flechas.
- Al cortar la flecha de la vacunación, el ciclo llega a null y se detiene.
- El control de peso y la limpieza dental siguen existiendo, pero desde la cabeza ya no hay forma de llegar a ellos.
- Es como sacar una hoja de la carpeta: lo que venía después se pierde.

Conclusión: en una lista enlazada, cada flecha es lo único que une el historial. Si se rompe una, se pierde todo lo que sigue.