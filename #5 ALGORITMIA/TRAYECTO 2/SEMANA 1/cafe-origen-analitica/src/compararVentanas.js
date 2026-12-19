const { performance } = require("node:perf_hooks");
const { ventasDiarias } = require("./diarias");
const { mejorSemanaBruta, mejorSemana } = require("./rachas");

const diasGrandes = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 900) + 100);
for (const dias of [ventasDiarias, diasGrandes]) {
  const fila = { dias: dias.length };
  for (const funcion of [mejorSemanaBruta, mejorSemana]) {
    const inicio = performance.now();
    console.time(`${funcion.name} ${dias.length}`);
    const resultado = funcion(dias, 7);
    console.timeEnd(`${funcion.name} ${dias.length}`);
    fila[funcion.name] = Number((performance.now() - inicio).toFixed(3));
    fila[`${funcion.name}Resultado`] = JSON.stringify(resultado);
  }
  if (fila.mejorSemanaBrutaResultado !== fila.mejorSemanaResultado) throw new Error("Las ventanas difieren");
  console.table([fila]);
}
