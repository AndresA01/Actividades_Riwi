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
