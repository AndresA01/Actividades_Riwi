const test = require("node:test");
const assert = require("node:assert/strict");
const { ventas } = require("../src/datos");
const { clientesRecurrentes, clientesRecurrentesSet, comprasPorCliente, clientesRecurrentesMap } = require("../src/recurrentes");
const { generarVentas } = require("../src/generador");

test("clientes recurrentes en la muestra y bordes", () => {
  assert.deepEqual(clientesRecurrentes(ventas).sort(), ["C01", "C02", "C03"]);
  assert.deepEqual(clientesRecurrentes([]), []);
  assert.deepEqual(clientesRecurrentes([ventas[0]]), []);
});

test("Set y Map coinciden con la versión original", () => {
  for (const datos of [ventas, generarVentas(5000), []]) {
    const esperado = clientesRecurrentes(datos).sort();
    assert.deepEqual(clientesRecurrentesSet(datos).sort(), esperado);
    assert.deepEqual(clientesRecurrentesMap(datos).sort(), esperado);
  }
  assert.equal(comprasPorCliente(ventas).get("C01"), 3);
});
