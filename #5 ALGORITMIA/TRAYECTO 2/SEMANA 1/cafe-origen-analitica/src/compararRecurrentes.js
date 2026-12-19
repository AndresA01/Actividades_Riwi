const { performance } = require("node:perf_hooks");
const { ventas } = require("./datos");
const { generarVentas } = require("./generador");
const r = require("./recurrentes");

const ordenados = (resultado) => [...resultado].sort();
function verificar(datos) {
  const esperado = ordenados(r.clientesRecurrentes(datos));
  for (const funcion of [r.clientesRecurrentesSet, r.clientesRecurrentesMap]) {
    if (JSON.stringify(ordenados(funcion(datos))) !== JSON.stringify(esperado)) {
      throw new Error(`Diferencia en ${funcion.name} con ${datos.length} ventas`);
    }
  }
}
verificar(ventas);
verificar(generarVentas(5000));
console.log("Tres versiones: OK con 12 y 5.000 ventas");

const filas = [];
for (const n of [1000, 10000, 100000]) {
  const datos = generarVentas(n);
  const fila = { n };
  for (const funcion of [r.clientesRecurrentes, r.clientesRecurrentesSet, r.clientesRecurrentesMap]) {
    if (n === 100000 && funcion === r.clientesRecurrentes) {
      fila[funcion.name] = "omitido (cuadrático)";
      continue;
    }
    const inicio = performance.now();
    console.time(`${funcion.name} ${n}`);
    funcion(datos);
    console.timeEnd(`${funcion.name} ${n}`);
    fila[funcion.name] = Number((performance.now() - inicio).toFixed(3));
  }
  filas.push(fila);
}
console.table(filas);
