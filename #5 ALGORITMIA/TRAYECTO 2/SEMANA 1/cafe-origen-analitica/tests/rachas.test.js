const test = require("node:test");
const assert = require("node:assert/strict");
const { ventasDiarias } = require("../src/diarias");
const { catalogo } = require("../src/catalogo");
const r = require("../src/rachas");

test("ventana coincide con fuerza bruta", () => {
  for (const dias of [ventasDiarias, Array.from({ length: 100000 }, (_, i) => (i * 13) % 101)]) {
    assert.deepEqual(r.mejorSemana(dias, 7), r.mejorSemanaBruta(dias, 7));
  }
  assert.equal(r.mejorSemana([], 7), null);
  assert.equal(r.mejorSemana([1, 2], 3), null);
  assert.equal(r.mejorSemana([1, 2], 0), null);
});

test("dos punteros nunca superan el presupuesto", () => {
  for (const presupuesto of [100000, 140000]) {
    const par = r.parMasCercano(catalogo, presupuesto);
    assert.ok(par.total <= presupuesto);
  }
  assert.equal(r.parMasCercano(catalogo, 100000).total, 97000);
  assert.equal(r.parMasCercano(catalogo, 140000).total, 140000);
  assert.equal(r.parMasCercano(catalogo, 40000), null);
  assert.equal(r.parMasCercano([], 100000), null);
});
