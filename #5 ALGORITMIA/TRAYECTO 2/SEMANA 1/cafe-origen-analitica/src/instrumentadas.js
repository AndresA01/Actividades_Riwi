const { valorVenta, normalizarCiudad } = require("./analitica");

function primeraVentaI(ventas, contador) {
  contador.operaciones++;
  return ventas[0] ?? null;
}

function totalVendidoI(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones++;
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorI(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    contador.operaciones++; // visita
    if (mayor !== null) contador.operaciones++; // comparación
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) mayor = venta;
  }
  return mayor;
}

function totalPorCiudadI(ventas, contador) {
  const totales = {};
  for (const venta of ventas) {
    contador.operaciones++;
    const ciudad = normalizarCiudad(venta.ciudad);
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
  }
  return totales;
}

module.exports = { primeraVentaI, totalVendidoI, ventaMayorI, totalPorCiudadI };
