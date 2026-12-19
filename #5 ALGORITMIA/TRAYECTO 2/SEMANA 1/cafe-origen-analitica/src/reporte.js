const { ventas } = require("./datos");
const a = require("./analitica");
const { generarVentas } = require("./generador");
const { clientesRecurrentesSet } = require("./recurrentes");
const { catalogo } = require("./catalogo");
const { comboRegalo, productoEstrellaPorCiudad, primerClienteUnico } = require("./comercial");
const { ventasDiarias } = require("./diarias");
const { mejorSemana } = require("./rachas");

const pesos = (valor) => `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 2 })}`;
const linea = (titulo) => console.log(`\n${titulo}\n${"─".repeat(titulo.length)}`);

function mostrarReporte(datos = ventas) {
  linea("CAFÉ ORIGEN · ANALÍTICA v1.0");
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

  linea("Clientes recurrentes");
  const recurrentes = clientesRecurrentesSet(datos);
  console.log(`${recurrentes.length} clientes · muestra: ${recurrentes.slice(0, 5).join(", ") || "ninguno"}`);

  linea("Producto estrella por ciudad");
  console.table(Object.entries(productoEstrellaPorCiudad(datos)).map(([ciudad, producto]) => ({ ciudad, producto })));

  linea("Campaña comercial");
  const combo = comboRegalo(catalogo, 87000);
  console.log("Combo de regalo:", combo ? combo.join(" + ") : "Sin combinación");
  console.log("Primer cliente para cupón:", primerClienteUnico(datos) ?? "Ninguno");

  linea("Mejor semana de septiembre");
  const semana = mejorSemana(ventasDiarias, 7);
  console.log(semana ? `Inicia el día ${semana.inicio} · ${pesos(semana.total * 1000)}` : "Sin datos");

  for (const fecha of ["2026-09-03", "2026-09-30"]) {
    const dia = a.ventasDelDia(datos, fecha);
    linea(`Resumen del ${fecha}`);
    console.log(dia.length
      ? `${dia.length} registros · ${a.unidadesVendidas(dia)} unidades · ${pesos(a.totalVendido(dia))} · ticket ${pesos(a.ticketPromedio(dia))}`
      : "Sin ventas · $0");
  }
}

if (require.main === module) {
  const argumento = process.argv[2];
  const n = argumento === undefined ? null : Number(argumento);
  if (n !== null && (!Number.isSafeInteger(n) || n < 0)) {
    console.error("Uso: node src/reporte.js [número de ventas generadas]");
    process.exitCode = 1;
  } else {
    console.time("Tiempo total del reporte");
    mostrarReporte(n === null ? ventas : generarVentas(n));
    console.timeEnd("Tiempo total del reporte");
  }
}
module.exports = { mostrarReporte, pesos };
