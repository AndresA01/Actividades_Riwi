function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function normalizarCiudad(ciudad) {
  return ciudad.trim().toLocaleLowerCase("es-CO");
}

function totalVendido(ventas) {
  let total = 0;
  for (const venta of ventas) total += valorVenta(venta);
  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;
  for (const venta of ventas) unidades += venta.cantidad;
  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;
  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) mayor = venta;
  }
  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let cantidadValidas = 0;
  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadValidas++;
    }
  }
  return cantidadValidas === 0 ? 0 : total / cantidadValidas;
}

function ventasPorCiudad(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  let total = 0;
  for (const venta of ventas) {
    if (normalizarCiudad(venta.ciudad) === buscada) total += valorVenta(venta);
  }
  return total;
}

module.exports = {
  valorVenta, normalizarCiudad, totalVendido, unidadesVendidas,
  ventaMayor, ticketPromedio, ventasPorCiudad,
};
