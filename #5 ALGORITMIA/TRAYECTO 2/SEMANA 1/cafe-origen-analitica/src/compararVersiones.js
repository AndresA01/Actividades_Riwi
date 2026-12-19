const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador");
const a = require("./analitica");
const { clientesRecurrentes, clientesRecurrentesSet } = require("./recurrentes");
const c = require("./comercial");
const { catalogo } = require("./catalogo");
const { ventasDiarias } = require("./diarias");
const { mejorSemana } = require("./rachas");

function analizarAntes(ventas) {
  return {
    total: a.totalVendido(ventas),
    unidades: a.unidadesVendidas(ventas),
    ciudades: a.totalPorCiudad(ventas),
    top: a.topProductosPorValor(ventas, 3),
    recurrentes: clientesRecurrentes(ventas),
  };
}

function analizarDespues(ventas) {
  return {
    total: a.totalVendido(ventas),
    unidades: a.unidadesVendidas(ventas),
    ciudades: a.totalPorCiudad(ventas),
    top: a.topProductosPorValor(ventas, 3),
    recurrentes: clientesRecurrentesSet(ventas),
    estrellas: c.productoEstrellaPorCiudad(ventas),
    combo: c.comboRegalo(catalogo, 87000),
    clienteCupon: c.primerClienteUnico(ventas),
    semana: mejorSemana(ventasDiarias, 7),
  };
}

function medir(funcion, ventas) {
  const inicio = performance.now();
  const resultado = funcion(ventas);
  return { ms: Number((performance.now() - inicio).toFixed(3)), resultado };
}

const filas = [];
for (const n of [10000, 100000]) {
  const ventas = generarVentas(n);
  const antes = medir(analizarAntes, ventas);
  const despues = medir(analizarDespues, ventas);
  if (antes.resultado.total !== despues.resultado.total ||
      JSON.stringify([...antes.resultado.recurrentes].sort()) !== JSON.stringify([...despues.resultado.recurrentes].sort())) {
    throw new Error("Diferencia entre versiones");
  }
  filas.push({ n, antesMs: antes.ms, despuesMs: despues.ms, mejora: Number((antes.ms / despues.ms).toFixed(1)) });
}
console.table(filas);
