const { generarVentas } = require("./generador");
const instrumentadas = require("./instrumentadas");

function operaciones(funcion, ventas) {
  const contador = { operaciones: 0 };
  funcion(ventas, contador);
  return contador.operaciones;
}

const filas = [];
for (const n of [100, 1000, 10000, 100000]) {
  const ventas = generarVentas(n);
  filas.push({
    n,
    primeraVenta: operaciones(instrumentadas.primeraVentaI, ventas),
    totalVendido: operaciones(instrumentadas.totalVendidoI, ventas),
    ventaMayor: operaciones(instrumentadas.ventaMayorI, ventas),
    totalPorCiudad: operaciones(instrumentadas.totalPorCiudadI, ventas),
  });
}
console.table(filas);
