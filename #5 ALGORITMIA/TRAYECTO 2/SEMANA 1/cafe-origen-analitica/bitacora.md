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
