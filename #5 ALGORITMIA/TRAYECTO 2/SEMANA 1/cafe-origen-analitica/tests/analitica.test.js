const test = require("node:test");
const assert = require("node:assert/strict");
const { ventas } = require("../src/datos");
const a = require("../src/analitica");

test("muestra completa", () => {
  assert.equal(a.totalVendido(ventas), 985000);
  assert.equal(a.unidadesVendidas(ventas), 21);
  assert.equal(a.ventaMayor(ventas).id, 10);
  assert.equal(a.ticketPromedio(ventas), 985000 / 11);
  assert.equal(a.ventasPorCiudad(ventas, " Medellín "), 356000);
});

test("un registro y arreglo vacío", () => {
  assert.equal(a.totalVendido([ventas[0]]), 84000);
  assert.equal(a.unidadesVendidas([ventas[0]]), 2);
  assert.equal(a.ventaMayor([ventas[0]]), ventas[0]);
  assert.equal(a.ticketPromedio([ventas[0]]), 84000);
  assert.equal(a.ventasPorCiudad([ventas[0]], "medellín"), 84000);
  assert.equal(a.totalVendido([]), 0);
  assert.equal(a.unidadesVendidas([]), 0);
  assert.equal(a.ventaMayor([]), null);
  assert.equal(a.ticketPromedio([]), 0);
  assert.equal(a.ventasPorCiudad([], "Bogotá"), 0);
});
