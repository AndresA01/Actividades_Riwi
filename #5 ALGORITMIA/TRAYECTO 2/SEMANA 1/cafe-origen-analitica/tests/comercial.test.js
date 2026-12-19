const test = require("node:test");
const assert = require("node:assert/strict");
const { catalogo } = require("../src/catalogo");
const { ventas } = require("../src/datos");
const c = require("../src/comercial");

test("combos con complemento y sin solución", () => {
  for (const valor of [87000, 61000, 1]) {
    assert.deepEqual(c.comboRegalo(catalogo, valor), c.comboRegaloBruta(catalogo, valor));
  }
  assert.deepEqual(c.comboRegalo(catalogo, 87000), ["Origen Huila 500 g", "Origen Sierra 500 g"]);
  assert.equal(c.comboRegalo(catalogo, 1), null);
  assert.equal(c.comboRegalo([], 87000), null);
});

test("producto estrella y primer cliente único", () => {
  assert.deepEqual(c.productoEstrellaPorCiudad(ventas), {
    medellín: "Origen Huila 500 g",
    bogotá: "Origen Nariño 250 g",
    cali: "Prensa francesa",
    pereira: "Origen Huila 500 g",
  });
  assert.equal(c.primerClienteUnico(ventas), "C04");
  assert.deepEqual(c.productoEstrellaPorCiudad([]), {});
  assert.equal(c.primerClienteUnico([]), null);
});
