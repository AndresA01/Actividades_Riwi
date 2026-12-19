const test = require("node:test");
const assert = require("node:assert/strict");
const { generarVentas } = require("../src/generador");
const i = require("../src/instrumentadas");

test("generador e instrumentación", () => {
  for (const n of [0, 1, 100]) {
    const ventas = generarVentas(n);
    assert.equal(ventas.length, n);
    for (const venta of ventas) {
      assert.deepEqual(Object.keys(venta), ["id", "fecha", "cliente", "producto", "ciudad", "cantidad", "precio"]);
      assert.ok(venta.cantidad >= 1 && venta.cantidad <= 5);
    }
    const contador = { operaciones: 0 };
    i.totalVendidoI(ventas, contador);
    assert.equal(contador.operaciones, n);
  }
});
