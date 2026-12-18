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



## Día 1 · MiniReto 3 · Corregir el historial sin romper la cadena

### Dibujos antes de programar: los tres casos de eliminación

Para eliminar uso dos variables que avanzan juntas: anterior (el nodo de atrás) y actual (el nodo que estoy revisando).

**1. Eliminar la cabeza (A)**

- Antes: cabeza -> [A] -> [B] -> [C] <- cola
- Después: cabeza -> [B] -> [C] <- cola
- Cambia: cabeza pasa a ser B. Si A era el único nodo, cabeza y cola quedan en null.

**2. Eliminar un nodo intermedio (B)**

- Antes: cabeza -> [A] -> [B] -> [C] <- cola
- Después: cabeza -> [A] -> [C] <- cola
- Cambia: A.siguiente (el anterior) ahora apunta a C. Así B queda fuera sin cortar la cadena.

**3. Eliminar la cola (C)**

- Antes: cabeza -> [A] -> [B] -> [C] <- cola
- Después: cabeza -> [A] -> [B] <- cola
- Cambia: B.siguiente pasa a null y cola pasa a ser B.

En los tres casos el tamanio baja en 1.

### Complejidad de cada operación

- buscar: O(n). En el peor caso revisa todos los nodos.
- insertarDespuesDe: O(n). Primero tiene que buscar el nodo; insertar ya es O(1).
- eliminar: O(n). Primero tiene que buscar el nodo; quitarlo ya es O(1). Si es la cabeza, es O(1).

### ¿Por qué eliminar la cola requiere recorrer la lista?

- Para eliminar la cola, el nodo de atrás (el penúltimo) tiene que quedar apuntando a null y convertirse en la nueva cola.
- Pero cada nodo solo conoce al siguiente, no al anterior. La cola no sabe quién está detrás de ella.
- Por eso hay que empezar en la cabeza y recorrer hasta encontrar el penúltimo. Eso es O(n).
- Agregar al final es O(1) porque solo se necesita la cola. Eliminar al final necesita el penúltimo, y ese no lo tenemos guardado.



## Día 1 · MiniReto 4 · Patitas v0.1: historiales completos

### RegistroClinico

- RegistroClinico guarda un objeto donde la clave es el nombre de la mascota y el valor es su ListaEnlazada.
- registrarAtencion crea el historial si la mascota es nueva y agrega la atención al final (O(1)).
- El reporte recorre cada historial para mostrar las atenciones y sumar el costo, y usa buscar para la vacunación.

### Lista enlazada vs. arreglo

| Operación | ListaEnlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |

¿Por qué?

- Agregar al final: la lista va directo a la cola; el arreglo usa push.
- Agregar al inicio: la lista solo cambia la cabeza; el arreglo (unshift) tiene que correr todos los elementos un puesto.
- Acceder a la k: la lista tiene que avanzar nodo por nodo desde la cabeza; el arreglo va directo con arreglo[k].
- Buscar: en los dos hay que revisar uno por uno hasta encontrarlo.
- Eliminar la primera: la lista solo mueve la cabeza al siguiente; el arreglo (shift) tiene que correr todos los elementos un puesto.

Conclusión: la lista enlazada es mejor para agregar y quitar al inicio. El arreglo es mejor para ir directo a una posición.

## Día 2 · MiniReto 5 · La sala de espera: una cola de turnos

### Dibujo antes de programar

Una cola es FIFO: el primero que llega es el primero que sale. Se atiende por el frente y se llega por el final.

1. Cola vacía

- frente = null, final = null, tamanio = 0

2. Encolar a Lola

- frente -> [Lola] <- final
- tamanio = 1 (frente y final son el mismo nodo)

3. Encolar a Toby

- frente -> [Lola] -> [Toby] <- final
- tamanio = 2

4. Encolar a Mía

- frente -> [Lola] -> [Toby] -> [Mía] <- final
- tamanio = 3

5. Desencolar una vez (sale Lola)

- frente -> [Toby] -> [Mía] <- final
- tamanio = 2
- Cambia: frente pasa a ser Toby. El final no cambia.

**Idea clave:** encolar solo toca el final y desencolar solo toca el frente. Ninguno de los dos recorre la cola.



### Paso 5 · Medición con 100.000 turnos

Encolé y desencolé 100.000 turnos con las dos implementaciones (node pruebas/compararCola.js), midiendo con console.time:

- Cola (nodos): 13.979 ms
- Arreglo (push + shift): 7.720 s (7.720 ms)

Resultado: la Cola con nodos fue unas 550 veces más rápida.

### Paso 6 · Complejidad de cada operación

| Operación | Cola (nodos) | Arreglo (push / shift) |
|---|---|---|
| encolar | O(1) | O(1) con push |
| desencolar | O(1) | O(n) con shift |
| verFrente | O(1) | O(1) con arreglo[0] |
| estaVacia | O(1) | O(1) con length |
| tamanio | O(1) | O(1) con length |

### ¿Por qué la diferencia?

- En la Cola, desencolar solo mueve la referencia frente al siguiente nodo. No importa si esperan 5 o 100.000 turnos: siempre es un solo paso, O(1).
- En el arreglo, shift saca el elemento de la posición 0 y luego corre todos los demás un puesto hacia adelante (el 1 pasa al 0, el 2 al 1...). Con n turnos son n movimientos: O(n).
- Vaciar 100.000 turnos con shift es repetir un trabajo O(n) 100.000 veces. Por eso tardó casi 8 segundos.
- Con la Cola son 100.000 pasos de O(1). Por eso tardó solo 14 milisegundos.
- Encolar es O(1) en las dos: push agrega al final sin mover nada, y la Cola usa la referencia final.

Conclusión: para una fila de turnos, la Cola con nodos es la mejor opción, porque llamar al siguiente no depende de cuántos estén esperando.


## Día 2 · MiniReto 6 · Urgencias primero

### Regla de atención

- Las urgencias van antes que cualquier consulta general.
- Entre urgencias se respeta el orden de llegada, y entre generales también.
- Solo se puede atender a quien ya llegó.
- Cada atención dura 20 minutos y hay un solo consultorio.

### Cálculo a mano (antes de programar)

Cada vez que el consultorio queda libre, miro quién ya llegó y elijo:

- 8:00 · Llegó Toby (G). Es el único. Se atiende a Toby de 8:00 a 8:20.
- 8:20 · Esperan Max (G 8:05), Luna (U 8:10) y Simón (G 8:20, llega justo ahora). Hay urgencia: Luna, de 8:20 a 8:40.
- 8:40 · Esperan Max, Simón, Kira (U 8:25) y Nala (G 8:40, llega justo ahora). Hay urgencia: Kira, de 8:40 a 9:00.
- 9:00 · Llega Rocky (U 9:00). Es urgencia: Rocky, de 9:00 a 9:20.
- 9:20 · Ya no hay urgencias. Pasa el primer general que llegó: Max, de 9:20 a 9:40.
- 9:40 · Sigue Simón, de 9:40 a 10:00.
- 10:00 · Sigue Nala, de 10:00 a 10:20.

### Resultado a mano

- Toby · General · llegó 8:00 · atendido 8:00 · espera 0 min
- Luna · Urgencia · llegó 8:10 · atendida 8:20 · espera 10 min
- Kira · Urgencia · llegó 8:25 · atendida 8:40 · espera 15 min
- Rocky · Urgencia · llegó 9:00 · atendido 9:00 · espera 0 min
- Max · General · llegó 8:05 · atendido 9:20 · espera 75 min
- Simón · General · llegó 8:20 · atendido 9:40 · espera 80 min
- Nala · General · llegó 8:40 · atendida 10:00 · espera 80 min

Promedios:

- Urgencias: (10 + 15 + 0) / 3 = 8,33 min
- Generales: (0 + 75 + 80 + 80) / 4 = 58,75 min


### Comparación: programa vs. cálculo a mano

Resultado de node src/simulacion.js:

- Orden: Toby -> Luna -> Kira -> Rocky -> Max -> Simón -> Nala
- Esperas: Toby 0, Luna 10, Kira 15, Rocky 0, Max 75, Simón 80, Nala 80 minutos
- Promedio urgencias: 8,33 min
- Promedio generales: 58,75 min

El programa coincide con el cálculo a mano en el orden, en las horas de atención y en los promedios.

Revisión de las reglas:

- Nadie fue atendido antes de llegar: el programa solo registra a quien ya llegó a la hora del reloj.
- Ninguna consulta general pasó mientras había una urgencia esperando: Max, Simón y Nala pasaron solo cuando la cola de urgencias quedó vacía (9:20).
- Dentro de cada tipo se respetó la llegada: Luna, Kira, Rocky en urgencias, y Toby, Max, Simón, Nala en generales.

Caso que revisé con cuidado: Simón llega a las 8:20 y Nala a las 8:40, justo cuando el consultorio se libera. Por eso el programa registra primero las llegadas (con <= reloj) y después llama al siguiente. Si llamara primero, Simón y Nala quedarían por fuera de esa revisión.

Observación: las generales esperaron en promedio mucho más (58,75 min) porque las tres urgencias pasaron adelante.



## Día 2 · MiniReto 7 · Deshacer y rehacer: la pila

### ¿Pila con nodos o con arreglo?

La hice con nodos. Razones:

- Ya tengo la clase Nodo y la reutilizo, igual que en la Cola.
- Apilar y desapilar solo cambian la referencia tope: siempre O(1), sin depender del tamaño.
- Con un arreglo también funcionaría (push y pop son O(1) en promedio), porque solo se trabaja por un extremo. Pero elegí nodos para mantener todo el motor con la misma idea.

Cómo funciona: el tope es el último que entró. Cada nodo nuevo apunta al que estaba arriba.

- tope -> [C] -> [B] -> [A] -> null (C fue el último en entrar, sale primero)

### Complejidad de la Pila

- apilar: O(1). Solo cambia tope.
- desapilar: O(1). Solo mueve tope al siguiente.
- verTope: O(1). Mira el dato de tope.
- estaVacia: O(1). Revisa cantidad.
- tamanio: O(1). Devuelve cantidad.

### Cómo funciona deshacer y rehacer

- Cada acción se guarda en la pila de deshacer como un objeto: qué se hizo (agregar o eliminar), a qué mascota y con qué atención.
- Al eliminar también guardo la atención que estaba antes, para devolverla a su mismo lugar.
- Deshacer: saco la última acción de la pila de deshacer, hago lo contrario y la paso a la pila de rehacer.
- Rehacer: saco la última de la pila de rehacer, la vuelvo a hacer y la paso a la pila de deshacer.
- Regla: si hago una acción nueva, la pila de rehacer se vacía.

### Traza de la secuencia (mascota: Lola)

Las pilas se muestran con el tope primero.

1. agregar A
- Historial: [A]
- Deshacer: agregar A
- Rehacer: (vacía)

2. agregar B
- Historial: [A, B]
- Deshacer: agregar B, agregar A
- Rehacer: (vacía)

3. eliminar A
- Historial: [B]
- Deshacer: eliminar A, agregar B, agregar A
- Rehacer: (vacía)

4. deshacer (se revierte "eliminar A": A vuelve al inicio)
- Historial: [A, B]
- Deshacer: agregar B, agregar A
- Rehacer: eliminar A

5. deshacer (se revierte "agregar B": se quita B)
- Historial: [A]
- Deshacer: agregar A
- Rehacer: agregar B, eliminar A

6. rehacer (se vuelve a hacer "agregar B")
- Historial: [A, B]
- Deshacer: agregar B, agregar A
- Rehacer: eliminar A

7. agregar C (acción nueva: se vacía rehacer)
- Historial: [A, B, C]
- Deshacer: agregar C, agregar B, agregar A
- Rehacer: (vacía)

8. rehacer (no hace nada porque la pila de rehacer está vacía)
- Historial: [A, B, C]
- Deshacer: agregar C, agregar B, agregar A
- Rehacer: (vacía)

### Verificación

- node pruebas/editor.js muestra OK en los ocho pasos: el historial y el tamaño de las dos pilas son los esperados.
- El último rehacer devuelve false y no cambia nada, porque "eliminar A" se perdió al hacer la acción nueva (agregar C).
- Deshacer y rehacer con las pilas vacías devuelven false sin errores.



## Día 2 · MiniReto 8 · Patitas v0.2: la recepción completa

### Qué hace la simulación integrada

- La Recepcion (dos colas) decide a quién atender: urgencias primero y, dentro de cada tipo, por orden de llegada.
- Cada atención terminada se registra en el historial de la mascota a través del Editor, que usa el RegistroClinico y sus listas enlazadas.
- Error simulado: al atender a Kira, la recepcionista registra la atención en Luna.
- Detección: después de registrar reviso el tope de la pila de deshacer. Si la mascota de esa acción no es la que se atendió, hay un error.
- Corrección: deshacer quita la atención de Luna (vuelve a tener 1) y luego se registra en Kira.
- Seguridad: si se llama al siguiente con la sala vacía, la Recepcion muestra un aviso y devuelve null, sin fallar.

### Resultado

- Orden y esperas iguales al MiniReto 6: promedio urgencias 8,33 min y generales 58,75 min.
- Las siete atenciones quedaron en el historial correcto, una por mascota.
- Llamar con la sala vacía muestra el aviso y no produce errores.

### Estructuras del motor

| Estructura | Principio | Uso en Patitas | Complejidad principal |
|---|---|---|---|
| Nodo | Secuencial | Guarda una atención o un turno y la referencia al siguiente | Crear: O(1) |
| ListaEnlazada | Secuencial | Historial clínico de cada mascota, en orden cronológico | agregar al inicio/final O(1), buscar O(n), insertarDespuesDe O(n), eliminar O(n), recorrer O(n) |
| RegistroClinico | Secuencial (una lista por mascota) | Guarda los historiales de todas las mascotas por nombre | registrarAtencion O(1), obtenerHistorial O(1) |
| Cola | FIFO | Fila de turnos de la sala de espera | encolar O(1), desencolar O(1), verFrente O(1) |
| Recepcion | FIFO (dos colas con prioridad) | Atiende urgencias antes que generales | registrarLlegada O(1), llamarSiguiente O(1) |
| Pila | LIFO | Guarda las acciones para deshacer y rehacer | apilar O(1), desapilar O(1), verTope O(1) |
| Editor | LIFO (dos pilas) | Deshacer y rehacer cambios en los historiales | agregar O(1), eliminar O(n), deshacer/rehacer O(n) (sacar de la pila es O(1), pero ajustar la lista puede recorrerla) |



## Día 3 · MiniReto 9 · El catálogo de servicios anidado

### ¿Qué es la recursión?

Una función recursiva se llama a sí misma con un problema más pequeño. Cada categoría tiene subcategorías con la misma forma, así que la misma función sirve para todos los niveles.

Cada función recursiva tiene tres partes:

- Caso base: cuándo se detiene sin volver a llamarse.
- Reducción: con qué problema más pequeño se vuelve a llamar.
- Combinación: cómo junta los resultados.

### Diseño de contarServicios(categoria)

- Caso base: si la categoría no tiene subcategorías, devuelve solo la cantidad de sus servicios. El for...of no da ninguna vuelta, así que no se vuelve a llamar.
- Reducción: se llama a sí misma con cada subcategoría (un nivel más abajo).
- Combinación: suma sus propios servicios más lo que devuelve cada subcategoría.

### Diseño de listarCatalogo(categoria, nivel)

- Caso base: si no tiene subcategorías, imprime su nombre y sus servicios y termina.
- Reducción: se llama con cada subcategoría y nivel + 1.
- Combinación: no suma nada; imprime en orden (primero el nombre, luego los servicios, luego las subcategorías). La sangría es "  ".repeat(nivel).

### Diseño de profundidad(categoria)

- Caso base: si no tiene subcategorías, devuelve 1 (ella misma es un nivel).
- Reducción: se llama con cada subcategoría.
- Combinación: 1 + la profundidad más grande de sus subcategorías.

### Resultados

Catálogo original (node pruebas/catalogo.js):

- contarServicios: 9
- profundidad: 3 niveles (Patitas -> Consultas -> Especializada)
- listarCatalogo muestra cada nivel con 2 espacios más de sangría.

Después de agregar Oftalmología dentro de Especializada:

- contarServicios: 10
- profundidad: 4 niveles (Patitas -> Consultas -> Especializada -> Oftalmología)
- listarCatalogo muestra Oftalmología más adentro que Especializada.

No cambié el código de las funciones. Se actualizaron solas porque la recursión baja por todas las subcategorías que haya, sin importar cuántos niveles tenga el catálogo.

### Traza de la pila de llamadas: contarServicios(Cirugías)

Cirugías tiene 0 servicios propios y dos subcategorías: Esterilización (2 servicios) y Limpieza dental (1 servicio).

La pila se muestra de abajo hacia arriba (la última llamada queda a la derecha).

1. Se llama contarServicios(Cirugías). total = 0.
- Pila: [Cirugías]

2. Cirugías llama contarServicios(Esterilización). total = 2. No tiene subcategorías (caso base).
- Pila: [Cirugías, Esterilización]

3. Esterilización devuelve 2 y sale de la pila. Cirugías suma: total = 0 + 2 = 2.
- Pila: [Cirugías]

4. Cirugías llama contarServicios(Limpieza dental). total = 1. No tiene subcategorías (caso base).
- Pila: [Cirugías, Limpieza dental]

5. Limpieza dental devuelve 1 y sale de la pila. Cirugías suma: total = 2 + 1 = 3.
- Pila: [Cirugías]

6. Cirugías devuelve 3 y sale de la pila.
- Pila: (vacía)

Resultado: contarServicios(Cirugías) = 3.

La pila nunca tuvo más de 2 llamadas a la vez porque Cirugías solo tiene 2 niveles. Cada llamada espera a que termine la de arriba antes de seguir (LIFO, como la Pila del MiniReto 7).



## Día 3 · MiniReto 10 · Buscar en profundidad: rutas y paquetes

### Diseño de cada función

**buscarServicio(categoria, nombre)**

- Caso base: si el servicio está en esta categoría, lo devuelve. Si no hay subcategorías y no lo encontró, devuelve null.
- Reducción: busca en cada subcategoría.
- Combinación: apenas una subcategoría lo encuentra, lo devuelve y no revisa las demás (retorno temprano).

**rutaDeServicio(categoria, nombre)**

- Caso base: si el servicio está aquí, devuelve [categoría, servicio].
- Reducción: busca la ruta en cada subcategoría.
- Combinación: si una subcategoría devuelve una ruta, le agrega el nombre de esta categoría al inicio (unshift).

**precioPaquete(categoria)**

- Separo en dos funciones: sumarServicios (recursiva, solo suma) y precioPaquete (principal, aplica el descuento una vez).
- Caso base de sumarServicios: sin subcategorías, devuelve la suma de sus servicios.
- Combinación: sus precios + la suma de cada subcategoría.

**serviciosEnRango(categoria, min, max)**

- La principal crea un arreglo vacío y llama a la auxiliar recolectarEnRango.
- La auxiliar guarda los servicios de esta categoría que están en el rango y se llama con cada subcategoría.
- Caso base: sin subcategorías, solo revisa sus servicios.

### Resultados de las pruebas

- buscarServicio: Consulta general (primer nivel) revisó 2 de 7 categorías; Cardiología (más profunda) revisó 3; Peluquería devuelve null después de revisar las 7. Esto demuestra que se detiene apenas encuentra el servicio.
- rutaDeServicio: Gata -> Patitas > Cirugías > Esterilización > Gata. Cardiología -> Patitas > Consultas > Especializada > Cardiología. Peluquería -> null.
- precioPaquete: Vacunas $117.000, Especializada $216.000, Cirugías $702.000, catálogo completo $1.170.000, categoría vacía $0.
- serviciosEnRango($80.000 a $150.000): Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina (5 servicios).

### El error más común: aplicar el descuento en cada llamada

Si el descuento se pone dentro de la función recursiva, cada nivel vuelve a descontar 10 %:

    return total * 0.9; // dentro de la recursiva: MAL

Con Cirugías:

- Esterilización: (280.000 + 350.000) x 0,9 = 567.000
- Limpieza dental: 150.000 x 0,9 = 135.000
- Cirugías: (567.000 + 135.000) x 0,9 = 631.800

Resultado incorrecto: $631.800. El correcto es $702.000.

¿Por qué está mal?

- Los servicios de Esterilización y Limpieza dental recibieron el descuento dos veces: una en su categoría y otra en Cirugías. Eso es casi 19 % de descuento, no 10 %.
- Mientras más niveles tenga el catálogo, más veces se repite. Con el catálogo completo daría $970.380 en vez de $1.170.000.

Corrección: separar la suma del descuento. sumarServicios suma todo sin descuento (780.000) y precioPaquete aplica el 10 % una sola vez al final (780.000 x 0,9 = 702.000).



## Día 3 · MiniReto 11 · El historial, de forma recursiva

### La lista como estructura recursiva

Una lista enlazada es un nodo seguido de otra lista más pequeña (la que empieza en nodo.siguiente). Por eso cada operación se puede escribir así:

- Caso base: el nodo es null (lista vacía).
- Reducción: llamar con nodo.siguiente.
- Combinación: juntar el dato del nodo con el resultado del resto.

Cada método recursivo usa una función auxiliar que recibe un nodo:

- tamanioRecursivo -> contarDesde(nodo): 0 si es null; si no, 1 + contarDesde(siguiente).
- costoTotalRecursivo -> sumarCostoDesde(nodo): 0 si es null; si no, costo + sumarCostoDesde(siguiente).
- buscarRecursivo -> buscarDesde(nodo, condicion): null si es null; el dato si cumple; si no, buscarDesde(siguiente).
- imprimirAlReves -> imprimirAlRevesDesde(nodo): si es null no hace nada; si no, primero imprime el resto y después este nodo.

### ¿Por qué imprimirAlReves funciona sin arreglos ni pilas?

Con Lola: [02/02] -> [15/03] -> [20/05] -> null

- La función se llama con 02/02, que antes de imprimir se llama con 15/03, que se llama con 20/05, que se llama con null.
- Pila de llamadas en ese momento: [02/02, 15/03, 20/05, null]
- null es el caso base y termina. Entonces termina 20/05: imprime 20/05.
- Después termina 15/03: imprime 15/03. Por último 02/02: imprime 02/02.

La pila de llamadas de JavaScript guarda cada llamada pendiente, y las va cerrando de la última a la primera (LIFO). Es como si usara una Pila sin que yo la escriba.

### Resultados: recursiva vs. iterativa

Con los historiales de Lola, Toby y Mía, las versiones recursivas dan lo mismo que las iterativas:

- Tamaño: Lola 3, Toby 3, Mía 2
- Costo: Lola $275.000, Toby $265.000, Mía $280.000
- Vacunación: Lola 02/02, Toby 05/04, Mía null

### Desbordamiento de pila con 100.000 atenciones

- 1.000 y 5.000 atenciones: tamanioRecursivo funciona.
- 100.000 atenciones: RangeError: Maximum call stack size exceeded.
- La versión iterativa (obtenerTamanio) da 100000 sin problema.

¿Por qué?

- Cada llamada recursiva queda guardada en la pila de llamadas hasta que termina la siguiente. Con 100.000 nodos habría 100.000 llamadas pendientes al mismo tiempo: eso es memoria O(n).
- La pila de llamadas de Node.js tiene un tamaño limitado. En mi computador se llena con unas 10.000 llamadas, y por eso falla.
- La versión iterativa usa un solo while con una variable (actual): memoria O(1). No importa cuántos nodos haya.

### Tabla comparativa

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(1) con obtenerTamanio (O(n) si se cuenta con while) | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) (necesita un arreglo o una Pila) | O(n) | O(n) (pila de llamadas) |

### Decisión: versión oficial del motor

- Tamaño: iterativa (obtenerTamanio). Es O(1) porque el tamaño ya está guardado; la recursiva es O(n) y además puede desbordar la pila.
- Costo total: iterativa (costoTotal). Mismo tiempo O(n), pero memoria O(1) y nunca desborda.
- Buscar: iterativa (buscar). Mismo tiempo, memoria O(1) y no tiene límite de tamaño.
- Imprimir al revés: recursiva (imprimirAlReves). Las dos usan memoria O(n), y la recursiva es la más corta y clara. El historial de una mascota tiene pocas atenciones (muy lejos de 10.000), así que no hay riesgo de desbordar. Si algún día los historiales fueran enormes, la cambiaría por una versión iterativa con la Pila del MiniReto 7.

Conclusión: la recursión hace el código más claro, pero cada llamada ocupa memoria en la pila. Para recorrer una lista, el while es más seguro.



## Día 3 · MiniReto 12 · Patitas v1.0: lanzamiento

### Qué hice en este reto

- demo.js muestra en un solo comando las cinco partes del motor: catálogo, simulación, deshacer/rehacer, historiales y búsqueda con ruta y paquete.
- Organicé src/ en dos carpetas: estructuras/ (Nodo, ListaEnlazada, Cola, Pila) y dominio/ (RegistroClinico, Recepcion, Editor, catalogo). Actualicé las rutas de los require.
- pruebas/todo.js prueba un caso normal y un caso borde de cada estructura. Resultado: 27 OK, 0 FALLA.
- El README quedó como documentación del producto, con la tabla de complejidades.

## Cierre de la semana: resumen de los 12 MiniRetos

1. La consulta cero: creé la clase Nodo y enlacé a mano las atenciones de Lola. Aprendí que si se pierde un enlace se pierde todo lo que sigue.
2. El historial como lista: ListaEnlazada con cabeza y cola, para agregar al inicio y al final en O(1).
3. Corregir el historial: buscar, insertarDespuesDe y eliminar, cuidando los casos de cabeza, cola y lista vacía.
4. Patitas v0.1: RegistroClinico con una lista por mascota y el reporte de historiales. Comparé lista vs. arreglo.
5. La sala de espera: Cola FIFO con nodos. Desencolar es O(1); con shift el arreglo tardó casi 8 segundos con 100.000 turnos.
6. Urgencias primero: Recepcion con dos colas y simulación por minutos. El programa coincidió con mi cálculo a mano.
7. Deshacer y rehacer: Pila LIFO y Editor con dos pilas de acciones reversibles.
8. Patitas v0.2: simulación integrada; cada atención va al historial y un error se corrige con deshacer.
9. El catálogo anidado: funciones recursivas para contar, listar con sangría y medir la profundidad.
10. Rutas y paquetes: búsquedas recursivas con retorno temprano, rutas y paquetes con el descuento aplicado una sola vez.
11. El historial recursivo: versiones recursivas de la lista. Con 100.000 nodos se desborda la pila de llamadas.
12. Patitas v1.0: demostración final, carpetas, pruebas automáticas y documentación.

### Qué estructura elegí para cada problema y por qué

- Historial clínico -> ListaEnlazada: las atenciones llegan en orden y se agregan al final en O(1). Corregir el historial (insertar o eliminar en medio) solo cambia enlaces, sin mover los demás elementos.
- Sala de espera -> Cola: la regla es "el primero que llega es el primero que sale" (FIFO). Con nodos, encolar y desencolar son O(1).
- Urgencias -> dos Colas: así la prioridad es solo revisar primero la cola de urgencias, y dentro de cada cola se respeta la llegada.
- Deshacer y rehacer -> dos Pilas: siempre se deshace la última acción (LIFO), y la pila de rehacer guarda lo deshecho.
- Catálogo de servicios -> recursión: cada categoría tiene subcategorías con la misma forma, así que una sola función recorre cualquier profundidad.
- Operaciones del historial -> versión iterativa: tienen el mismo tiempo que las recursivas, pero memoria O(1) y no desbordan la pila.

Conclusión: no hay una estructura mejor para todo. Cada problema de Patitas tiene una regla (orden, prioridad, deshacer, jerarquía) y elegí la estructura que cumple esa regla con el menor costo.