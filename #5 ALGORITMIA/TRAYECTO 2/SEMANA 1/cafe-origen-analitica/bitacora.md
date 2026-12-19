# Bitácora · Café Origen

## MiniReto 1 · Datos y exploración

### Diccionario de datos

| Campo | Tipo | Significado |
| --- | --- | --- |
| id | number (entero) | Identificador de la venta |
| fecha | string, formato AAAA-MM-DD | Día de la venta |
| cliente | string | Código del comprador |
| producto | string | Nombre del artículo |
| ciudad | string | Ciudad registrada |
| cantidad | number (entero) | Unidades del artículo |
| precio | number (entero) | Precio unitario en COP |

### Casos borde detectados

1. La ciudad de la venta 5 es `medellín`, con distinta capitalización. Se conserva el dato original y se normaliza con `trim().toLowerCase()` al comparar o agrupar.
2. La venta 8 tiene cantidad cero. Se conserva para auditar el historial; aporta cero a unidades e ingresos y se excluye del denominador del ticket promedio.
3. Los clientes C01, C02 y C03 aparecen varias veces. Se conserva cada compra; para clientes recurrentes se devuelve cada código una sola vez.
4. Un arreglo vacío no tiene venta mayor ni ticket promedio. Las funciones devolverán `null` y `0`, respectivamente, sin producir `NaN`.

### Exploración

`node src/explorar.js` muestra 12 registros; el primero es la venta 1, el último la venta 12 y la posición 4 (índice 4) contiene «Origen Sierra 500 g».

## MiniReto 2 · Indicadores con ciclos

### Plan en pseudocódigo

| Función | Recorrido, condición y acumulación | Inicio |
| --- | --- | --- |
| valorVenta | Multiplicar cantidad por precio del registro | No hay recorrido |
| totalVendido | Por cada venta sumar valorVenta | total = 0 |
| unidadesVendidas | Por cada venta sumar cantidad | unidades = 0 |
| ventaMayor | Por cada venta comparar valorVenta con la mejor; conservar el registro | mayor = null |
| ticketPromedio | Por cada venta con cantidad > 0 sumar valorVenta y contar una compra | total = 0; contador = 0 |
| ventasPorCiudad | Por cada venta, comparar ciudad normalizada y sumar valorVenta si coincide | total = 0 |

La venta de cantidad cero sigue en el historial, pero no se cuenta como ticket. Se aceptan espacios y diferencias de mayúsculas en la búsqueda de ciudad. Un empate en ventaMayor conserva la primera venta.

### Trazas manuales

| id | valorVenta | total acumulado |
| --- | ---: | ---: |
| 1 | 84.000 | 84.000 |
| 2 | 26.000 | 110.000 |
| 3 | 95.000 | 205.000 |
| 4 | 42.000 | 247.000 |
| 5 | 135.000 | 382.000 |
| 6 | 52.000 | 434.000 |
| 7 | 120.000 | 554.000 |
| 8 | 0 | 554.000 |
| 9 | 90.000 | 644.000 |
| 10 | 168.000 | 812.000 |
| 11 | 95.000 | 907.000 |
| 12 | 78.000 | 985.000 |

Traza de Medellín, incluidos los nombres con distinta capitalización: ventas 1 (84.000), 4 (42.000), 5 (135.000) y 11 (95.000): **356.000**. El programa devuelve los mismos valores.

### Pruebas y vacíos

Se ejecutó `node --test tests/analitica.test.js` con el arreglo completo, uno de un elemento y uno vacío. Con el vacío, total, unidades, ticket y ciudad devuelven 0; ventaMayor devuelve null. El ticket de la muestra es 985.000 / 11 = 89.545,45 COP. Ningún resultado es NaN.

## MiniReto 3 · Métodos, agrupaciones y ranking

Las cinco preguntas para cada función:

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
| --- | --- | --- | --- | --- | --- |
| totalVendidoM | Ventas | Nada | Venta → cantidad × precio | Suma en COP | No aplica |
| unidadesVendidasM | Ventas | Nada | Toma cantidad | Suma de unidades | No aplica |
| ventasPorCiudadM | Ventas | Ciudad normalizada igual a la buscada | Venta → valor en COP | Suma en COP | Una ciudad |
| totalPorCiudad | Ventas | Nada | Ciudad a minúsculas y sin espacios exteriores | COP por clave | Ciudad normalizada |
| unidadesPorProducto | Ventas | Nada | Toma producto y cantidad | Unidades por clave | Producto |
| topProductosPorValor | Ventas | Nada | Venta → valor; entradas → nombres | COP por producto | Producto y orden descendente |

`node src/verificar.js` compara las versiones con ciclos y métodos para 12, 1 y 0 registros. Los nueve pares muestran **OK**. La prueba conserva el orden del arreglo original. La muestra agrupa exactamente cuatro ciudades; Medellín suma 356.000 COP. El top 3 por valor es Huila (294.000), Sierra (225.000) y Prensa francesa (190.000).

## MiniReto 4 · Reporte v0.1 y depuración

El reporte integra resumen general, ciudades, unidades por producto, top 3 por valor y dos cortes diarios. Los montos se muestran con `toLocaleString("es-CO")`.

### Error 1: Bogotá duplicada

| Paso | Registro |
| --- | --- |
| Síntoma | Bogotá aparece como dos grupos. |
| Entrada | Muestra más un registro con ciudad `" Bogotá "`. |
| Hipótesis | La agrupación usa el texto sin normalizar como clave. |
| Prueba | `Object.keys(totalPorCiudad(conEspacio)).length` debe ser 4. |
| Causa | Capitalización o espacios distintos producen claves distintas. |
| Corrección | `normalizarCiudad` aplica `trim().toLocaleLowerCase("es-CO")` antes de agrupar. La prueba obtiene cuatro ciudades y Bogotá suma 360.000 COP. |

### Error 2: ticket NaN en día vacío

| Paso | Registro |
| --- | --- |
| Síntoma | Ticket promedio `NaN` al filtrar un día sin ventas. |
| Entrada | `ventasDelDia(ventas, "2026-09-30")` devuelve `[]`. |
| Hipótesis | Una versión preliminar divide el total entre cero registros. |
| Prueba | `ticketPromedio([])` debe devolver 0. |
| Causa | `0 / 0` produce `NaN` en JavaScript. |
| Corrección | La función comprueba el contador de compras válidas antes de dividir. El reporte imprime «Sin ventas · $0». |

Prueba: `node --test tests/analitica.test.js` y `node src/reporte.js`. El reporte no contiene `NaN`, `undefined` ni grupos duplicados.

## MiniReto 5 · Contar el trabajo

### Predicción antes de medir

Si n crece diez veces, `primeraVentaI` seguirá haciendo una operación; `totalVendidoI` y `totalPorCiudadI` harán diez veces las operaciones; `ventaMayorI` hará casi diez veces. El contador suma una visita por registro y, para la mayor venta, una comparación adicional desde el segundo registro.

### Medición de operaciones

Ejecutar `node src/medir.js`; los conteos son deterministas aunque el generador elija productos y ciudades al azar.

| n | primeraVenta | totalVendido | ventaMayor | totalPorCiudad |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 1 | 100 | 199 | 100 |
| 1.000 | 1 | 1.000 | 1.999 | 1.000 |
| 10.000 | 1 | 10.000 | 19.999 | 10.000 |
| 100.000 | 1 | 100.000 | 199.999 | 100.000 |

La predicción coincide: la primera operación es O(1); las otras tres son O(n), porque cada venta se visita una vez y `ventaMayorI` añade a lo sumo una comparación por visita. El conteo no incluye costos internos del motor JavaScript; mide las operaciones definidas en este ejercicio.

## MiniReto 6 · Diagnóstico del reporte lento

La versión original compara cada venta con todas las posteriores. En la muestra devuelve C01, C02 y C03.

### Traza de cinco ventas

Con los clientes `[C01, C02, C01, C03, C02]`, los pares examinados son 4 + 3 + 2 + 1 = **10**. Los pares iguales son posiciones (1, 3) y (2, 5); el resultado es `[C01, C02]`. En general se hacen `n(n−1)/2` comparaciones: 1.000 → 499.500 y 16.000 → 127.992.000.

`recurrentes.includes` añade otra búsqueda lineal cada vez que encuentra un par con el mismo cliente. Su costo puede crecer con el número de clientes recurrentes y aumenta la constante de ejecución; una cota conservadora, si se analiza independientemente cada llamada dentro de los dos ciclos, es O(n³). El cuello de botella inequívoco ya es el doble ciclo O(n²).

### Medición y proyección

Se ejecutó `node src/medirRecurrentes.js` con `console.time` y `performance.now`. Los tiempos de pared varían por equipo y carga.

| n | Comparaciones | Tiempo medido |
| ---: | ---: | ---: |
| 1.000 | 499.500 | 4,0 ms |
| 2.000 | 1.999.000 | 14,0 ms |
| 4.000 | 7.998.000 | 55,3 ms |
| 8.000 | 31.996.000 | 232,3 ms |
| 16.000 | 127.992.000 | 925,7 ms |

Al duplicar n, el tiempo se acerca a cuatro veces: de 4.000 a 8.000 fue 4,2× y de 8.000 a 16.000 fue 4,0×. La proyección `t(16.000) × (n / 16.000)²` da **36,2 s** para 100.000 y **60,3 min** para 1.000.000. Como 36,2 s es menos de dos minutos, se ejecutó también 100.000: **40,8 s**, próximo a la estimación. No se ejecutó 1.000.000.

Para la gerente: cada nueva venta obliga a revisar más ventas anteriores. Con miles de compras, el reporte repite millones de comparaciones y deja de responder a tiempo.

## MiniReto 7 · Tiempo, memoria y cadenas

Con 10.000 ventas generadas, `totalCiudadCadena` y `totalCiudadUnaPasada` devuelven el mismo total para Bogotá; la prueba automatizada comprueba también el arreglo vacío y que los datos no mutan.

| Versión | Recorridos | Arreglos intermedios | Tiempo | Memoria adicional |
| --- | ---: | ---: | --- | --- |
| Cadena map → filter → map → reduce | 4 (los dos últimos sobre coincidencias) | 3 | O(4n) = O(n) | O(n) |
| Una pasada for...of | 1 | 0 | O(n) | O(1) |

Se elimina el factor constante en Big O: cuatro recorridos siguen siendo O(n). Dejamos la versión de una pasada en el reporte por su menor memoria y menor tiempo de pared; la versión encadenada queda como comparación legible.

### Espacio adicional del motor

| Funciones | Espacio | Motivo |
| --- | --- | --- |
| valorVenta, normalizarCiudad, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, primeraVentaI, totalVendidoI, ventaMayorI, totalCiudadUnaPasada | O(1) | Solo escalares o una referencia al registro |
| totalVendidoM, ventasPorCiudadM, totalCiudadCadena, ventasDelDia | O(n) | Crean uno o más arreglos derivados |
| unidadesVendidasM | O(1) | Reduce conserva un escalar |
| totalPorCiudad y totalPorCiudadI | O(c), hasta O(n) | Un acumulado por ciudad distinta |
| unidadesPorProducto, topProductosPorValor | O(p), hasta O(n) | Diccionario y, en el ranking, lista de productos distintos |
| clientesRecurrentes | O(r), hasta O(n) | Arreglo de clientes recurrentes |

`c` es el número de ciudades, `p` el de productos y `r` el de clientes recurrentes. No se cuenta el arreglo de entrada.

## MiniReto 8 · Informe v0.2

El informe [RENDIMIENTO.md](./RENDIMIENTO.md) clasifica las funciones de los Días 1 y 2, incluye mediciones a 10.000 ventas y proyecta 1.000.000. El mayor riesgo es clientes recurrentes: 351 ms a 10.000, frente a menos de 1 ms de los recorridos simples en esta ejecución. La optimización propuesta reemplaza comparaciones repetidas por búsqueda en Set o Map.

Revisión de consistencia: la primera proyección del ranking lo trataba como O(n) sin condición. Se corrigió a **O(n + p log p)**, donde `p` es el número de productos distintos; la proyección numérica se declara válida solo con el catálogo fijo de esta muestra.

## MiniReto 9 · Clientes recurrentes en tiempo lineal

1. **Entender:** entrada: ventas; salida: códigos que aparecen en dos o más registros, sin duplicados. El registro con cantidad 0 sigue siendo una compra registrada.
2. **Ejemplos:** `[] → []`, `[C01] → []`, `[C01,C02,C01] → [C01]`; la muestra produce C01, C02 y C03.
3. **Fuerza bruta:** el doble ciclo compara pares; O(n²) comparaciones y costo adicional de `includes`.
4. **Optimizar:** conservar los clientes vistos en un `Set` y los repetidos en otro; o contar apariciones en un `Map`.
5. **Implementar:** `clientesRecurrentesSet`, `comprasPorCliente` y `clientesRecurrentesMap` en `src/recurrentes.js`.
6. **Probar:** comparación ordenada entre las tres versiones para 12 y 5.000 ventas, además de vacíos y 100.000 ventas generadas. El orden de descubrimiento puede variar, así que se ordena solo para comparar.

Las soluciones nuevas son O(n) en tiempo y O(u) en memoria, donde `u` es el número de clientes únicos. Se compra memoria para evitar las comparaciones repetidas. Se ejecutó `node src/compararRecurrentes.js`:

| Ventas | Original | Set | Map |
| ---: | ---: | ---: | ---: |
| 1.000 | 2,9 ms | 0,5 ms | 0,1 ms |
| 10.000 | 370,7 ms | 1,7 ms | 0,9 ms |
| 100.000 | 40,8 s en medición previa | 13,5 ms | 13,9 ms |

Los tiempos individuales tienen ruido de calentamiento y carga, pero el crecimiento de Set y Map sigue el orden lineal; ambos cumplieron el límite de un segundo a 100.000. La versión original ya había tardado 40,8 s con 100.000 ventas y no se repitió aquí.

## MiniReto 10 · Complementos y frecuencias

El catálogo de ocho productos está en `src/catalogo.js`. `comboRegaloBruta` prueba pares en O(p²); `comboRegalo` guarda precios vistos en un Map y resuelve en O(p) tiempo y O(p) memoria. Cada producto solo puede combinarse con uno anterior, así que nunca se combina consigo mismo.

Traza para 87.000 COP: Nariño 26.000 necesita 61.000 (no visto); Huila 42.000 necesita 45.000 (no visto); Sierra 45.000 necesita 42.000 (sí visto: Huila). Devuelve Huila y Sierra. Para 61.000 devuelve Nariño y Taza de cerámica; para 1 devuelve null.

`productoEstrellaPorCiudad` usa un Map de productos por cada ciudad normalizada. Cada registro suma una aparición, incluso el de cantidad cero, porque aquí se pide frecuencia de registros, no unidades. En empate gana el producto que apareció primero en esa ciudad; por eso Cali devuelve «Prensa francesa». Tiempo O(n + c·p), acotado por las claves creadas O(n), y memoria O(n) en el peor caso. Con el catálogo fijo es O(n).

`primerClienteUnico` usa dos recorridos y un Map: uno cuenta y otro busca el primer cliente con conteo 1. Devuelve C04 con la muestra, o null si no existe. Tiempo O(n), memoria O(u). Las pruebas cubren vacíos y ausencia de combinación.

## MiniReto 11 · Ventana y dos punteros

Los totales diarios de septiembre se conservan en miles de COP en `src/diarias.js`. `mejorSemanaBruta` vuelve a sumar cada bloque: O(n·k) tiempo y O(1) memoria. `mejorSemana` suma la primera ventana y luego resta el día que sale y añade el que entra: O(n) tiempo y O(1) memoria.

Primeras tres ventanas, k=7:

| Días | Cálculo | Total (miles de COP) |
| --- | --- | ---: |
| 1–7 | 320+410+280+390+510+620+700 | 3.230 |
| 2–8 | 3.230−320+300 | 3.210 |
| 3–9 | 3.210−410+290 | 3.090 |

La mejor semana de septiembre inicia el **día 24** y suma **3.670 miles de COP**. Con 100.000 días generados al azar, las dos versiones devolvieron el mismo día de inicio y total. En esta ejecución de `node src/compararVentanas.js`, la versión bruta tardó 1,85 ms y la ventana 0,61 ms; con k fijo en 7 ambas son lineales, pero la ventana evita volver a sumar seis días por cada posición. Un empate conserva la primera ventana. Si k excede la longitud o no es positivo, devuelve null.

`parMasCercano` copia y ordena los precios: O(p log p) tiempo y O(p) memoria; el recorrido con dos punteros es O(p). Traza para 100.000 COP, precios en miles: 18+120=138 (bajar derecha); 18+95=113 (bajar derecha); 18+79=97 (guardar, subir izquierda); 26+79=105 (bajar derecha); 26+45=71 (subir izquierda); 35+45=80 (subir); 42+45=87 (subir, fin). Mejor: Filtros y Huila 1 kg, 97.000. Para 140.000 existe un par exacto de 140.000; para 40.000 devuelve null.

## MiniReto 12 · Lanzamiento v1.0

El reporte final integra todos los indicadores y los análisis nuevos; acepta la muestra original o `node src/reporte.js 100000`. La medición del comando completo con 100.000 ventas fue **131,8 ms**. La comparación calculada sobre los mismos datos en `RENDIMIENTO.md` registra 42.267 ms antes y 55,1 ms después para el núcleo analítico. Las funciones cuadráticas se conservan solo para comparación y no se llaman desde el reporte final.

### Cierre de los 12 MiniRetos

| MiniReto | Aporte | Estrategia |
| ---: | --- | --- |
| 1 | Datos y exploración | Arreglo de objetos, diccionario y casos borde |
| 2 | Indicadores | Recorridos, contadores, acumuladores y máximo |
| 3 | Agrupaciones y rankings | map, filter, reduce, diccionarios y sort |
| 4 | Reporte v0.1 | Integración, formato y depuración |
| 5 | Datos de carga | Generador y conteo de operaciones |
| 6 | Diagnóstico lento | Trazas de pares y medición O(n²) |
| 7 | Memoria | Comparación cadena vs una pasada |
| 8 | Informe v0.2 | Big O, proyección y plan |
| 9 | Recurrentes | Set y Map para evitar pares |
| 10 | Campaña comercial | Complementos y frecuencias en Map |
| 11 | Ventas en el tiempo | Ventana deslizante y dos punteros |
| 12 | Lanzamiento | Reporte v1.0, comparación y documentación |

Las pruebas cubren arreglos vacíos, datos repetidos, ciudades escritas de distintas formas, cantidad cero, presupuestos sin pareja y ventanas mayores que la serie. El informe distingue las mediciones de las proyecciones.
