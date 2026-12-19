const { ventas } = require("./datos");
const a = require("./analitica");

const pesos = (valor) => `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 2 })}`;
const linea = (titulo) => console.log(`\n${titulo}\n${"─".repeat(titulo.length)}`);

function mostrarReporte(datos = ventas) {
  linea("CAFÉ ORIGEN · ANALÍTICA v0.1");
  console.log("Registros:", datos.length);

  linea("Resumen general");
  console.log("Total vendido:   ", pesos(a.totalVendido(datos)));
  console.log("Unidades vendidas:", a.unidadesVendidas(datos));
  console.log("Ticket promedio: ", pesos(a.ticketPromedio(datos)));
  const mayor = a.ventaMayor(datos);
  console.log("Venta mayor:     ", mayor ? `#${mayor.id} · ${mayor.producto} · ${pesos(a.valorVenta(mayor))}` : "Sin ventas");

  linea("Ventas por ciudad");
  console.table(Object.entries(a.totalPorCiudad(datos)).map(([ciudad, total]) => ({ ciudad, total: pesos(total) })));

  linea("Unidades por producto");
  console.table(Object.entries(a.unidadesPorProducto(datos)).map(([producto, unidades]) => ({ producto, unidades })));

  linea("Top 3 por valor vendido");
  console.table(a.topProductosPorValor(datos, 3).map((producto, i) => ({ posición: i + 1, producto })));

  for (const fecha of ["2026-09-03", "2026-09-30"]) {
    const dia = a.ventasDelDia(datos, fecha);
    linea(`Resumen del ${fecha}`);
    console.log(dia.length
      ? `${dia.length} registros · ${a.unidadesVendidas(dia)} unidades · ${pesos(a.totalVendido(dia))} · ticket ${pesos(a.ticketPromedio(dia))}`
      : "Sin ventas · $0");
  }
}

if (require.main === module) mostrarReporte();
module.exports = { mostrarReporte, pesos };
