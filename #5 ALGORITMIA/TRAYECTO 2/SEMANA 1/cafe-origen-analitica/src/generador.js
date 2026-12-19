const opciones = [
  ["Origen Nariño 250 g", 26000], ["Origen Huila 500 g", 42000],
  ["Origen Sierra 500 g", 45000], ["Prensa francesa", 95000],
  ["Molino manual", 120000],
];
const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];
const azar = (maximo) => Math.floor(Math.random() * maximo);

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) throw new RangeError("n debe ser un entero no negativo");
  const ventas = [];
  const clientes = Math.max(1, Math.ceil(n / 3));
  for (let i = 0; i < n; i++) {
    const [producto, precio] = opciones[azar(opciones.length)];
    ventas.push({
      id: i + 1,
      fecha: `2026-09-${String(azar(30) + 1).padStart(2, "0")}`,
      cliente: `C${String(azar(clientes) + 1).padStart(2, "0")}`,
      producto,
      ciudad: ciudades[azar(ciudades.length)],
      cantidad: azar(5) + 1,
      precio,
    });
  }
  return ventas;
}

module.exports = { generarVentas };
