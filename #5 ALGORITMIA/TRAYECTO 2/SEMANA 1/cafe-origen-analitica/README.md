# Café Origen · Analítica

Motor de analítica en JavaScript para las ventas de Café Origen. La versión v0.1 calcula indicadores, agrupa ventas por ciudad, clasifica productos y presenta un reporte por consola.

## Ejecución

```sh
node src/explorar.js
node src/verificar.js
node src/reporte.js
node src/medir.js
node src/medirRecurrentes.js
node src/perfil.js
node --test tests/analitica.test.js
```

El reporte responde cuánto se vendió, cuántas unidades salieron, cuál fue la mayor venta, cuál es el ticket promedio, cuánto aportó cada ciudad y qué productos lideran por unidades y valor. Muestra además un día con ventas y uno sin ventas.

Los datos de la muestra se conservan tal como fueron entregados. Las decisiones de limpieza y los casos borde se documentan en `bitacora.md`. Solo se requiere Node.js LTS; no hay dependencias externas.

El análisis de operaciones, tiempo y memoria de la versión v0.2 está en [RENDIMIENTO.md](./RENDIMIENTO.md).
