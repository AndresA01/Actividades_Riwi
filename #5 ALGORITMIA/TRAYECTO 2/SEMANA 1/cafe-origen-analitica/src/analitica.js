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

function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .filter((venta) => normalizarCiudad(venta.ciudad) === buscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalPorCiudad(ventas) {
  return ventas.reduce((totales, venta) => {
    const ciudad = normalizarCiudad(venta.ciudad);
    totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
    return totales;
  }, {});
}

function unidadesPorProducto(ventas) {
  return ventas.reduce((unidades, venta) => {
    unidades[venta.producto] = (unidades[venta.producto] || 0) + venta.cantidad;
    return unidades;
  }, {});
}

function topProductosPorValor(ventas, k) {
  const totales = ventas.reduce((porProducto, venta) => {
    porProducto[venta.producto] = (porProducto[venta.producto] || 0) + valorVenta(venta);
    return porProducto;
  }, {});
  return [...Object.entries(totales)]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"))
    .slice(0, Math.max(0, k))
    .map(([producto]) => producto);
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

function totalCiudadCadena(ventas, ciudad) {
  const buscada = normalizarCiudad(ciudad);
  return ventas
    .map((venta) => ({ ciudad: normalizarCiudad(venta.ciudad), venta }))
    .filter((item) => item.ciudad === buscada)
    .map((item) => valorVenta(item.venta))
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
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
  totalVendidoM, unidadesVendidasM, ventasPorCiudadM,
  totalPorCiudad, unidadesPorProducto, topProductosPorValor, ventasDelDia,
  totalCiudadCadena, totalCiudadUnaPasada,
};
