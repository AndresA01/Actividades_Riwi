const { normalizarCiudad } = require("./analitica");

function comboRegaloBruta(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i].producto, catalogo[j].producto];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistos = new Map();
  for (const item of catalogo) {
    const complemento = vistos.get(valor - item.precio);
    if (complemento !== undefined) return [complemento, item.producto];
    if (!vistos.has(item.precio)) vistos.set(item.precio, item.producto);
  }
  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const ciudades = new Map();
  for (const venta of ventas) {
    const ciudad = normalizarCiudad(venta.ciudad);
    if (!ciudades.has(ciudad)) ciudades.set(ciudad, new Map());
    const conteo = ciudades.get(ciudad);
    conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
  }
  const estrellas = {};
  for (const [ciudad, conteo] of ciudades) {
    let productoEstrella = null;
    let maximo = 0;
    for (const [producto, cantidad] of conteo) {
      if (cantidad > maximo) {
        productoEstrella = producto;
        maximo = cantidad;
      }
    }
    estrellas[ciudad] = productoEstrella;
  }
  return estrellas;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();
  for (const venta of ventas) conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  for (const venta of ventas) if (conteo.get(venta.cliente) === 1) return venta.cliente;
  return null;
}

module.exports = { comboRegaloBruta, comboRegalo, productoEstrellaPorCiudad, primerClienteUnico };
