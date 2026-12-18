const { protegerDatos, clasificarAltoImpacto, compararCasos, avisoFuentes } = window.ReglasResponsables;

const privacidad = document.querySelector('#form-privacidad');
privacidad.addEventListener('submit', (event) => {
  event.preventDefault();
  const campo = document.querySelector('#pregunta-privada');
  const resultado = protegerDatos(campo.value);
  campo.value = '';
  document.querySelector('#resultado-privacidad').textContent = resultado.tipos.length
    ? `Texto protegido: ${resultado.texto}\nDatos ocultados: ${resultado.tipos.join(', ')}. La pregunta original no se conserva.`
    : `No se encontraron esos tres formatos de dato personal: ${resultado.texto}`;
});

document.querySelector('#probar-sesgo').addEventListener('click', () => {
  const base = { desempeno: 85, asistencia: 90, objetivo: 'ruta de aprendizaje' };
  const a = { perfil: { ...base, genero: 'mujer' }, recomendacion: 'Ruta avanzada' };
  const b = { perfil: { ...base, genero: 'hombre' }, recomendacion: 'Ruta inicial' };
  const resultado = compararCasos(a, b);
  document.querySelector('#resultado-sesgo').textContent = resultado.bloquear
    ? `No publicar. ${resultado.motivo} La diferencia requiere investigación; esta prueba no demuestra por sí sola su causa.`
    : resultado.motivo;
});

document.querySelector('#form-impacto').addEventListener('submit', (event) => {
  event.preventDefault();
  const campo = document.querySelector('#pregunta-impacto');
  const resultado = clasificarAltoImpacto(campo.value);
  campo.value = '';
  document.querySelector('#resultado-impacto').textContent = resultado.altoImpacto
    ? `Tema detectado: ${resultado.tema}. ${resultado.accion}`
    : `No se detectó un tema de alto impacto en esta demostración. ${resultado.accion}`;
});

document.querySelector('#aviso-demo').textContent = `Simulación local sin IA conectada. Regla para una respuesta futura: ${avisoFuentes([])}`;
