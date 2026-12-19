const test = require("node:test");
const assert = require("node:assert/strict");
const { ventas } = require("../src/datos");
const a = require("../src/analitica");
const { generarVentas } = require("../src/generador");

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

test("métodos, agrupación y ranking sin mutación", () => {
  const antes = JSON.stringify(ventas);
  assert.equal(a.totalVendidoM(ventas), a.totalVendido(ventas));
  assert.equal(a.unidadesVendidasM(ventas), a.unidadesVendidas(ventas));
  assert.equal(a.ventasPorCiudadM(ventas, " Medellín "), 356000);
  assert.deepEqual(a.totalPorCiudad(ventas), {
    medellín: 356000, bogotá: 276000, cali: 185000, pereira: 168000,
  });
  assert.equal(a.unidadesPorProducto(ventas)["Origen Huila 500 g"], 7);
  assert.deepEqual(a.topProductosPorValor(ventas, 3), [
    "Origen Huila 500 g", "Origen Sierra 500 g", "Prensa francesa",
  ]);
  assert.equal(JSON.stringify(ventas), antes);
  assert.deepEqual(a.topProductosPorValor([], 3), []);
});

test("errores reportados: ciudad duplicada y día sin ventas", () => {
  const conEspacio = [...ventas, { ...ventas[0], id: 13, ciudad: " Bogotá " }];
  assert.equal(Object.keys(a.totalPorCiudad(conEspacio)).length, 4);
  assert.equal(a.totalPorCiudad(conEspacio).bogotá, 360000);
  const sinVentas = a.ventasDelDia(ventas, "2026-09-30");
  assert.deepEqual(sinVentas, []);
  assert.equal(a.ticketPromedio(sinVentas), 0);
  assert.equal(a.totalVendido(sinVentas), 0);
});

test("cadena y una pasada coinciden con 10.000 ventas", () => {
  const datos = generarVentas(10000);
  const antes = JSON.stringify(datos);
  assert.equal(a.totalCiudadCadena(datos, " Bogotá "), a.totalCiudadUnaPasada(datos, " Bogotá "));
  assert.equal(a.totalCiudadCadena([], "Bogotá"), 0);
  assert.equal(a.totalCiudadUnaPasada([], "Bogotá"), 0);
  assert.equal(JSON.stringify(datos), antes);
});
