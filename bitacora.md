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



## Día 1 · MiniReto 2 · El historial clínico como lista enlazada

### Dibujos antes de programar

Uso A, B, C para las atenciones que ya están y N para la nueva.

**Agregar al final**

1. Lista vacía

- Antes: cabeza = null, cola = null, tamanio = 0
- Después: cabeza -> [N] <- cola, tamanio = 1
- Cambian: cabeza y cola apuntan a N (el mismo nodo).

2. Lista con un nodo

- Antes: cabeza -> [A] <- cola
- Después: cabeza -> [A] -> [N] <- cola
- Cambian: A.siguiente apunta a N, y cola pasa a ser N.

3. Lista con varios nodos

- Antes: cabeza -> [A] -> [B] -> [C] <- cola
- Después: cabeza -> [A] -> [B] -> [C] -> [N] <- cola
- Cambian: C.siguiente apunta a N, y cola pasa a ser N. La cabeza no cambia.

**Agregar al inicio**

4. Lista vacía

- Antes: cabeza = null, cola = null, tamanio = 0
- Después: cabeza -> [N] <- cola, tamanio = 1
- Cambian: cabeza y cola apuntan a N (igual que en el caso 1).

5. Lista con un nodo

- Antes: cabeza -> [A] <- cola
- Después: cabeza -> [N] -> [A] <- cola
- Cambian: N.siguiente apunta a A, y cabeza pasa a ser N. La cola no cambia.

6. Lista con varios nodos

- Antes: cabeza -> [A] -> [B] -> [C] <- cola
- Después: cabeza -> [N] -> [A] -> [B] -> [C] <- cola
- Cambian: N.siguiente apunta a A, y cabeza pasa a ser N. La cola no cambia.

**Idea clave:** como guardo la cola, para agregar al final voy directo al último nodo sin recorrer la lista.

### Complejidad de cada método

- agregarAlFinal: O(1). Solo cambia 2 o 3 referencias, sin ciclos.
- agregarAlInicio: O(1). Solo cambia 2 o 3 referencias, sin ciclos.
- estaVacia: O(1). Solo revisa si tamanio es 0.
- obtenerTamanio: O(1). Devuelve el número guardado, no cuenta nodos.
- recorrer: O(n). Visita cada uno de los n nodos una vez.
- aArreglo: O(n). Visita cada nodo una vez para copiarlo al arreglo.

O(1) significa que tarda lo mismo con 3 atenciones o con 1 millón. O(n) significa que tarda más mientras más atenciones haya.