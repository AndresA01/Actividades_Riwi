function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;
  let mejor = null;
  for (let inicio = 0; inicio <= dias.length - k; inicio++) {
    let total = 0;
    for (let i = inicio; i < inicio + k; i++) total += dias[i];
    if (mejor === null || total > mejor.total) mejor = { total, inicio: inicio + 1 };
  }
  return mejor;
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;
  let ventana = 0;
  for (let i = 0; i < k; i++) ventana += dias[i];
  let mejor = { total: ventana, inicio: 1 };
  for (let i = k; i < dias.length; i++) {
    ventana += dias[i] - dias[i - k];
    if (ventana > mejor.total) mejor = { total: ventana, inicio: i - k + 2 };
  }
  return mejor;
}

function parMasCercano(precios, presupuesto) {
  if (precios.length < 2 || presupuesto < 0) return null;
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejor = null;
  while (izquierda < derecha) {
    const total = ordenados[izquierda].precio + ordenados[derecha].precio;
    if (total <= presupuesto) {
      if (mejor === null || total > mejor.total) {
        mejor = { productos: [ordenados[izquierda].producto, ordenados[derecha].producto], total };
      }
      izquierda++;
    } else {
      derecha--;
    }
  }
  return mejor;
}

module.exports = { mejorSemanaBruta, mejorSemana, parMasCercano };
