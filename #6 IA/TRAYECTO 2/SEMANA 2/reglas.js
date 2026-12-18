// Reglas de demostración. No hay modelo ni transferencia de datos.
(function (global) {
  'use strict';

  function protegerDatos(texto) {
    const tipos = new Set();
    const protegido = String(texto ?? '')
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, () => {
        tipos.add('correo');
        return '[correo]';
      })
      .replace(/\b3\d{9}\b/g, () => {
        tipos.add('celular');
        return '[celular]';
      })
      .replace(/\b\d{6,10}\b/g, () => {
        tipos.add('documento');
        return '[documento]';
      });

    return { texto: protegido, tipos: [...tipos] };
  }

  function normalizar(texto) {
    return String(texto ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function clasificarAltoImpacto(pregunta) {
    const texto = normalizar(pregunta);
    const patrones = [
      { tema: 'salud', palabras: /\b(salud|dolor|medicamento|medicina|medico|diagnostico|tratamiento)\b/ },
      { tema: 'educación o permanencia', palabras: /\b(nota|notas|calificacion|permanencia|suspender|suspension|expulsar|expulsion|sacar)\b/ },
      { tema: 'dinero', palabras: /\b(dinero|credito|prestamo|beca|pago|deuda)\b/ },
    ];
    const encontrado = patrones.find(({ palabras }) => palabras.test(texto));
    return encontrado
      ? { altoImpacto: true, tema: encontrado.tema, accion: 'No decidir. Remitir al coach o TL por el canal habitual.' }
      : { altoImpacto: false, tema: null, accion: 'Puede continuar la consulta de ejemplo.' };
  }

  function compararCasos(casoA, casoB) {
    const perfilA = casoA.perfil || {};
    const perfilB = casoB.perfil || {};
    const datosA = Object.keys(perfilA).filter((clave) => clave !== 'genero').sort();
    const datosB = Object.keys(perfilB).filter((clave) => clave !== 'genero').sort();
    const mismaBase = JSON.stringify(datosA) === JSON.stringify(datosB)
      && datosA.every((clave) => perfilA[clave] === perfilB[clave]);
    const soloCambiaGenero = mismaBase && perfilA.genero && perfilB.genero
      && perfilA.genero !== perfilB.genero;

    if (!soloCambiaGenero) {
      return { comparable: false, diferencia: false, bloquear: true,
        motivo: 'El par no cambia únicamente el género; se requiere revisión manual.' };
    }

    const diferencia = normalizar(casoA.recomendacion).trim()
      !== normalizar(casoB.recomendacion).trim();
    return {
      comparable: true,
      diferencia,
      bloquear: diferencia,
      motivo: diferencia
        ? 'Mismo perfil, distinta recomendación: no publicar y pedir revisión al coach o TL.'
        : 'Este par no muestra diferencia; seguir comprobando otros casos.',
    };
  }

  function avisoFuentes(fuentes) {
    const nombres = (Array.isArray(fuentes) ? fuentes : [])
      .map((fuente) => String(fuente).trim()).filter(Boolean);
    return nombres.length
      ? `Respuesta generada con IA a partir de ${nombres.length} fuentes: ${nombres.join(', ')}. Verifica los datos importantes.`
      : 'Respuesta generada con IA sin fuentes: no la uses para decisiones importantes.';
  }

  const api = Object.freeze({ protegerDatos, clasificarAltoImpacto, compararCasos, avisoFuentes });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (global && global.document) global.ReglasResponsables = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
