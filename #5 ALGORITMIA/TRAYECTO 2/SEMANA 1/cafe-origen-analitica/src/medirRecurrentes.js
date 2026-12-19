const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./recurrentes");

const filas = [];
for (const n of [1000, 2000, 4000, 8000, 16000]) {
  const ventas = generarVentas(n);
  console.time(`clientesRecurrentes ${n}`);
  const inicio = performance.now();
  clientesRecurrentes(ventas);
  const milisegundos = performance.now() - inicio;
  console.timeEnd(`clientesRecurrentes ${n}`);
  filas.push({ n, comparaciones: n * (n - 1) / 2, milisegundos: Number(milisegundos.toFixed(3)) });
}
console.table(filas);
const base = filas[filas.length - 1];
for (const n of [100000, 1000000]) {
  const estimado = base.milisegundos * (n / base.n) ** 2;
  console.log(`Proyección ${n}: ${estimado.toFixed(0)} ms desde n=${base.n}`);
}
