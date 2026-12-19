const { ventas } = require("./datos");
const a = require("./analitica");

function verificar(nombre, ciclo, metodo) {
  const ok = ciclo === metodo;
  console.log(`${nombre}: ${ok ? "OK" : "DIFERENTE"} (ciclo=${ciclo}, método=${metodo})`);
  if (!ok) process.exitCode = 1;
}

for (const muestra of [ventas, [ventas[0]], []]) {
  console.log(`\nRegistros: ${muestra.length}`);
  verificar("Total vendido", a.totalVendido(muestra), a.totalVendidoM(muestra));
  verificar("Unidades", a.unidadesVendidas(muestra), a.unidadesVendidasM(muestra));
  verificar("Medellín", a.ventasPorCiudad(muestra, " Medellín "), a.ventasPorCiudadM(muestra, " Medellín "));
}
