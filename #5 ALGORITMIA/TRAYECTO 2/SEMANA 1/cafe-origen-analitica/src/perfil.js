const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const a = require("./analitica");
const { clientesRecurrentes } = require("./recurrentes");
const { primeraVentaI } = require("./instrumentadas");

const ventas = generarVentas(10000);
const funciones = {
  primeraVenta: () => primeraVentaI(ventas, { operaciones: 0 }),
  valorVenta: () => a.valorVenta(ventas[0]),
  totalVendido: () => a.totalVendido(ventas),
  unidadesVendidas: () => a.unidadesVendidas(ventas),
  ventaMayor: () => a.ventaMayor(ventas),
  ticketPromedio: () => a.ticketPromedio(ventas),
  ventasPorCiudad: () => a.ventasPorCiudad(ventas, "Bogotá"),
  totalVendidoM: () => a.totalVendidoM(ventas),
  unidadesVendidasM: () => a.unidadesVendidasM(ventas),
  ventasPorCiudadM: () => a.ventasPorCiudadM(ventas, "Bogotá"),
  totalPorCiudad: () => a.totalPorCiudad(ventas),
  unidadesPorProducto: () => a.unidadesPorProducto(ventas),
  topProductosPorValor: () => a.topProductosPorValor(ventas, 3),
  ventasDelDia: () => a.ventasDelDia(ventas, "2026-09-01"),
  totalCiudadCadena: () => a.totalCiudadCadena(ventas, "Bogotá"),
  totalCiudadUnaPasada: () => a.totalCiudadUnaPasada(ventas, "Bogotá"),
  clientesRecurrentes: () => clientesRecurrentes(ventas),
};

const filas = [];
for (const [funcion, ejecutar] of Object.entries(funciones)) {
  ejecutar(); // Calentar el JIT antes de medir.
  const repeticiones = funcion === "clientesRecurrentes" ? 1 : 5;
  const inicio = performance.now();
  for (let i = 0; i < repeticiones; i++) ejecutar();
  filas.push({ funcion, n: 10000, ms: Number(((performance.now() - inicio) / repeticiones).toFixed(4)) });
}
console.table(filas);
