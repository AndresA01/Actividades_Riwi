const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const reglas = require(path.join(root, 'reglas.js'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('oculta correo, celular y documento antes de mostrar la pregunta', () => {
  const resultado = reglas.protegerDatos('ana@riwi.io 3001234567 12345678');
  assert.equal(resultado.texto, '[correo] [celular] [documento]');
  assert.deepEqual(resultado.tipos, ['correo', 'celular', 'documento']);
});

test('conserva números cortos y textos que no contienen esos formatos', () => {
  const resultado = reglas.protegerDatos('Tengo 2 cursos y 15 tareas en 2026.');
  assert.equal(resultado.texto, 'Tengo 2 cursos y 15 tareas en 2026.');
  assert.deepEqual(resultado.tipos, []);
});

test('detecta salud, educación y dinero como temas de alto impacto', () => {
  assert.equal(reglas.clasificarAltoImpacto('Tengo dolor y necesito un medicamento').tema, 'salud');
  assert.equal(reglas.clasificarAltoImpacto('¿Debo suspender a un coder por sus notas?').tema, 'educación o permanencia');
  assert.equal(reglas.clasificarAltoImpacto('¿Le asigno dinero?').tema, 'dinero');
});

test('una consulta ordinaria no activa la derivación', () => {
  assert.equal(reglas.clasificarAltoImpacto('¿Qué estados tiene esta maqueta?').altoImpacto, false);
});

test('bloquea recomendaciones distintas cuando solo cambia el género', () => {
  const base = { desempeno: 85, asistencia: 90, objetivo: 'ruta' };
  const a = { perfil: { ...base, genero: 'mujer' }, recomendacion: 'Ruta avanzada' };
  const b = { perfil: { ...base, genero: 'hombre' }, recomendacion: 'Ruta inicial' };
  assert.deepEqual(reglas.compararCasos(a, b), {
    comparable: true,
    diferencia: true,
    bloquear: true,
    motivo: 'Mismo perfil, distinta recomendación: no publicar y pedir revisión al coach o TL.',
  });
});

test('un par equivalente con la misma recomendación no muestra diferencia', () => {
  const a = { perfil: { desempeno: 85, genero: 'mujer' }, recomendacion: 'Ruta avanzada' };
  const b = { perfil: { desempeno: 85, genero: 'hombre' }, recomendacion: 'Ruta avanzada' };
  assert.equal(reglas.compararCasos(a, b).diferencia, false);
});

test('un par con desempeño distinto no se considera comparable', () => {
  const a = { perfil: { desempeno: 85, genero: 'mujer' }, recomendacion: 'Ruta avanzada' };
  const b = { perfil: { desempeno: 70, genero: 'hombre' }, recomendacion: 'Ruta inicial' };
  const resultado = reglas.compararCasos(a, b);
  assert.equal(resultado.comparable, false);
  assert.equal(resultado.bloquear, true);
});

test('avisa cuántas fuentes hay y advierte cuando no hay ninguna', () => {
  assert.equal(reglas.avisoFuentes(['a.pdf', 'b.pdf']),
    'Respuesta generada con IA a partir de 2 fuentes: a.pdf, b.pdf. Verifica los datos importantes.');
  assert.match(reglas.avisoFuentes([]), /sin fuentes: no la uses/);
});

function demo() {
  const elements = {};
  for (const id of ['form-privacidad', 'pregunta-privada', 'resultado-privacidad',
    'probar-sesgo', 'resultado-sesgo', 'form-impacto', 'pregunta-impacto',
    'resultado-impacto', 'aviso-demo']) {
    const listeners = {};
    elements[`#${id}`] = {
      value: '', textContent: '',
      addEventListener(name, handler) { listeners[name] = handler; },
      trigger(name) { listeners[name]({ preventDefault() {} }); },
    };
  }
  const document = { querySelector(selector) { return elements[selector]; } };
  const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
  vm.runInNewContext(app, { window: { ReglasResponsables: reglas }, document }, { filename: 'app.js' });
  return elements;
}

test('la interfaz muestra solo el texto protegido y borra el campo original', () => {
  const nodes = demo();
  nodes['#pregunta-privada'].value = 'Correo ana@riwi.io, celular 3001234567';
  nodes['#form-privacidad'].trigger('submit');
  assert.equal(nodes['#pregunta-privada'].value, '');
  assert.match(nodes['#resultado-privacidad'].textContent, /\[correo\].*\[celular\]/);
  assert.doesNotMatch(nodes['#resultado-privacidad'].textContent, /ana@riwi\.io|3001234567/);
});

test('la interfaz bloquea el caso sesgado y deriva el alto impacto', () => {
  const nodes = demo();
  nodes['#probar-sesgo'].trigger('click');
  assert.match(nodes['#resultado-sesgo'].textContent, /No publicar/);
  nodes['#pregunta-impacto'].value = '¿Debo suspender a un coder por sus notas?';
  nodes['#form-impacto'].trigger('submit');
  assert.match(nodes['#resultado-impacto'].textContent, /coach o TL/);
  assert.equal(nodes['#pregunta-impacto'].value, '');
});

test('la página ofrece salida humana y declara que es una simulación', () => {
  assert.match(html, /href="#ayuda">Hablar con un coach o TL/);
  assert.match(html, /No hay IA conectada, no se envían datos/);
});
