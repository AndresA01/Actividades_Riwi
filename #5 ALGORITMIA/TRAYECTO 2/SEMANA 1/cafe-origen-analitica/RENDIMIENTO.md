# Rendimiento · Café Origen v0.2 y v1.0

Medición local con Node.js: `node src/perfil.js`. Se generaron 10.000 ventas; cada tiempo es el promedio de cinco ejecuciones tras una de calentamiento, excepto `clientesRecurrentes` (una ejecución medida). Los tiempos son aproximaciones dependientes del equipo; las clases Big O se derivan del código. En la tabla, `n` es ventas, `c` ciudades distintas, `p` productos distintos y `r` clientes recurrentes.

| Función | Qué hace | Tiempo | Memoria extra | Justificación | 10.000 ventas |
| --- | --- | --- | --- | --- | ---: |
| primeraVentaI | Primer registro | O(1) | O(1) | Acceso al índice 0 | 0,0009 ms |
| valorVenta | Precio por cantidad | O(1) | O(1) | Una multiplicación | 0,0009 ms |
| totalVendido | Total con ciclo | O(n) | O(1) | Una visita por venta | 0,2682 ms |
| unidadesVendidas | Unidades con ciclo | O(n) | O(1) | Una visita por venta | 0,2184 ms |
| ventaMayor | Registro de mayor valor | O(n) | O(1) | Una comparación por venta | 0,2688 ms |
| ticketPromedio | COP por compra válida | O(n) | O(1) | Un recorrido y dos acumuladores | 0,2586 ms |
| ventasPorCiudad | Total de una ciudad | O(n) | O(1) | Compara la ciudad en cada registro | 0,2919 ms |
| totalVendidoM | Total con métodos | O(n) | O(n) | map crea n valores; reduce suma | 0,1376 ms |
| unidadesVendidasM | Unidades con reduce | O(n) | O(1) | reduce conserva un escalar | 0,0844 ms |
| ventasPorCiudadM | Total de una ciudad con métodos | O(n) | O(n) | filter y map crean arreglos | 0,3428 ms |
| totalPorCiudad | Total de todas las ciudades | O(n) | O(c) | Un recorrido, una clave por ciudad | 0,7380 ms |
| unidadesPorProducto | Unidades por artículo | O(n) | O(p) | Un recorrido, una clave por producto | 0,3326 ms |
| topProductosPorValor | Ranking por COP | O(n + p log p) | O(p) | Agrupa n ventas y ordena p productos | 0,3878 ms |
| ventasDelDia | Filtra por fecha | O(n) | O(n) | Recorre n y puede copiar n | 0,1794 ms |
| totalCiudadCadena | Total con cuatro métodos | O(n) | O(n) | map, filter, map, reduce; tres arreglos | 0,7152 ms |
| totalCiudadUnaPasada | Total en un ciclo | O(n) | O(1) | Un recorrido sin arreglo nuevo | 0,5903 ms |
| clientesRecurrentes | Clientes con compras repetidas | O(n²) por pares; cota O(n³) con includes | O(r) | Compara cada par y busca en el arreglo de recurrentes | 351,1248 ms |

Las versiones instrumentadas `totalVendidoI`, `ventaMayorI` y `totalPorCiudadI` conservan las clases de tiempo y memoria de sus equivalentes. Para 10.000 ventas contaron 10.000, 19.999 y 10.000 operaciones, respectivamente.

## Proyección a 1.000.000 de ventas

Se extrapola la medición de 10.000: O(n) ×100, O(1) ×1 y el reporte de pares ×10.000. Para el ranking, la proyección supone un catálogo fijo de cinco artículos; si crece el número de productos, también crece el ordenamiento.

| Reporte | Medido a 10.000 | Proyección a 1.000.000 |
| --- | ---: | ---: |
| Primer registro | 0,0009 ms | ≈0,0009 ms |
| Total vendido | 0,2682 ms | ≈26,8 ms |
| Unidades vendidas | 0,2184 ms | ≈21,8 ms |
| Venta mayor | 0,2688 ms | ≈26,9 ms |
| Ticket promedio | 0,2586 ms | ≈25,9 ms |
| Una ciudad con ciclo | 0,2919 ms | ≈29,2 ms |
| Todas las ciudades | 0,7380 ms | ≈73,8 ms |
| Ranking de productos | 0,3878 ms | ≈38,8 ms con catálogo fijo |
| Clientes recurrentes original | 351,1248 ms | ≈58,5 min |

El ensayo adicional de 100.000 ventas para el reporte original tardó **40,8 s**; la proyección desde 16.000 era 36,2 s. El costo de `includes` puede variar según las repeticiones.

## Riesgos

1. **Clientes recurrentes**: el doble ciclo compara casi todos los pares y la búsqueda `includes` agrega trabajo; falla primero al crecer los datos.
2. **Rankings**: el ordenamiento O(p log p) importa si el catálogo aumenta mucho; hoy p=5.
3. **Cadenas de métodos**: O(n) en tiempo, pero generan arreglos intermedios O(n) y presión de memoria.
4. **Recorridos simples**: O(n) con memoria constante o diccionarios pequeños; riesgo menor.

## Plan de optimización

Para clientes recurrentes, guardar en un `Set` los clientes ya vistos evita volver a buscar cada venta entre todas las siguientes. Otro `Set` conserva los repetidos sin duplicados. Alternativamente, un `Map` cuenta compras por cliente. Ambos métodos visitan cada venta una sola vez: O(n) tiempo y O(u) memoria, donde `u` es el número de clientes únicos. Esta mejora quedó implementada en el Día 3.

## Resultado de la optimización v1.0

| Función nueva | Tiempo | Memoria extra | Razón |
| --- | --- | --- | --- |
| clientesRecurrentesSet | O(n) | O(u) | Un recorrido, búsquedas en Set |
| comprasPorCliente / clientesRecurrentesMap | O(n) | O(u) | Cuenta en Map y recorre u clientes |
| comboRegalo | O(p) | O(p) | Una búsqueda de complemento por producto |
| comboRegaloBruta | O(p²) | O(1) | Compara todos los pares; no se usa en el reporte final |
| productoEstrellaPorCiudad | O(n) | O(n) peor caso | Una cuenta por combinación ciudad–producto |
| primerClienteUnico | O(n) | O(u) | Dos recorridos y Map |
| mejorSemana | O(d) | O(1) | Ventana de tamaño fijo |
| mejorSemanaBruta | O(d·k) | O(1) | Suma k días por ventana; no se usa en el reporte final |
| parMasCercano | O(p log p) | O(p) | Copia, ordena y recorre con dos punteros |

`d` es el número de días, `k` el tamaño de ventana y `u` los clientes únicos. El reporte final usa las versiones optimizadas. El ranking por productos también tiene ordenamiento O(p log p), pero evita comparar ventas por pares.

### Comparación con el mismo conjunto de análisis

`node src/compararVersiones.js` calcula indicadores, agrupaciones, top y clientes recurrentes sobre el mismo arreglo generado. La columna «antes» usa la función original del Día 2; «después» usa Set y además incluye los análisis comerciales nuevos. Se mide el cálculo, sin el costo variable de imprimir en consola.

| Ventas | Antes | v1.0 | Mejora |
| ---: | ---: | ---: | ---: |
| 10.000 | 347,276 ms | 5,838 ms | 59,5× |
| 100.000 | 42.267,185 ms | 55,115 ms | 766,9× |

`node src/reporte.js 100000` imprimió todas las secciones en **131,8 ms** en esta ejecución; el límite pedido es cinco segundos. No se observaron `NaN`, `undefined` ni ciudades duplicadas. Los resultados concretos de los datos aleatorios pueden variar entre ejecuciones.
