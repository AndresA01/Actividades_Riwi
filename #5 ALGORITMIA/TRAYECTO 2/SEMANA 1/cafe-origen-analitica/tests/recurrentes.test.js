const test = require("node:test");
const assert = require("node:assert/strict");
const { ventas } = require("../src/datos");
const { clientesRecurrentes } = require("../src/recurrentes");

test("clientes recurrentes en la muestra y bordes", () => {
  assert.deepEqual(clientesRecurrentes(ventas).sort(), ["C01", "C02", "C03"]);
  assert.deepEqual(clientesRecurrentes([]), []);
  assert.deepEqual(clientesRecurrentes([ventas[0]]), []);
});
