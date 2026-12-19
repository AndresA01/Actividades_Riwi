# Café Origen · Analítica

Motor de analítica en JavaScript para las ventas de Café Origen. La versión v1.0 calcula indicadores, agrupa ventas por ciudad, clasifica productos, encuentra clientes recurrentes en tiempo lineal y responde preguntas comerciales.

## Ejecución

```sh
node src/explorar.js
node src/verificar.js
node src/reporte.js
node src/reporte.js 100000
node src/medir.js
node src/medirRecurrentes.js
node src/perfil.js
node src/compararRecurrentes.js
node src/compararVentanas.js
node src/compararVersiones.js
node --test tests/*.test.js
```

El reporte responde cuánto se vendió, cuántas unidades salieron, cuál fue la mayor venta, cuál es el ticket promedio, cuánto aportó cada ciudad y qué productos lideran por unidades y valor. Muestra además un día con ventas y uno sin ventas, clientes recurrentes, producto estrella por ciudad, un combo de regalo, un cliente para cupón y la mejor semana.

Los datos de la muestra se conservan tal como fueron entregados. Las decisiones de limpieza y los casos borde se documentan en `bitacora.md`. Solo se requiere Node.js LTS; no hay dependencias externas.

El análisis de operaciones, tiempo y memoria de la versión v0.2 está en [RENDIMIENTO.md](./RENDIMIENTO.md).

## Estructura

- `src/datos.js`, `src/catalogo.js` y `src/diarias.js`: entradas originales.
- `src/analitica.js`, `src/recurrentes.js`, `src/comercial.js` y `src/rachas.js`: funciones.
- `src/reporte.js`: comando final, con muestra real o n ventas generadas.
- `src/generador.js`, `src/medir.js`, `src/perfil.js` y `src/comparar*.js`: medición y comparación.
- `tests/`: verificaciones de resultados y casos borde.
- `bitacora.md` y `RENDIMIENTO.md`: decisiones, trazas y rendimiento.
