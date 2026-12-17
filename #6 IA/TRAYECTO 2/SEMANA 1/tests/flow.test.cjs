const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'script.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function node(dataset = {}) {
  const classes = new Set();
  const listeners = {};
  const attributes = {};
  return {
    dataset,
    hidden: false,
    value: '',
    textContent: '',
    focused: false,
    classList: {
      contains: (name) => classes.has(name),
      toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name),
    },
    addEventListener: (name, handler) => { listeners[name] = handler; },
    setAttribute: (name, value) => { attributes[name] = value; },
    getAttribute: (name) => attributes[name],
    removeAttribute: (name) => { delete attributes[name]; },
    focus() { this.focused = true; },
    trigger(name) {
      assert.ok(listeners[name], `Falta el evento ${name}`);
      listeners[name]({ preventDefault() {} });
    },
  };
}

function setup() {
  const states = ['empty', 'loading', 'answer', 'error'];
  const buttons = states.map((state) => node({ state }));
  const panels = states.map((panel) => node({ panel }));
  const questions = [node(), node(), node()];
  const elements = {
    '#question-input': node(),
    '#question-form': node(),
    '#error-detail': node(),
    '#example-question': node(),
    '#show-error': node(),
    '#retry-button': node(),
    '#question-help': node(),
  };
  let nextTimer = 0;
  const timers = new Map();
  const document = {
    querySelector: (selector) => {
      assert.ok(elements[selector], `Selector desconocido: ${selector}`);
      return elements[selector];
    },
    querySelectorAll: (selector) => {
      if (selector === '[data-state]') return buttons;
      if (selector === '[data-panel]') return panels;
      if (selector === '[data-question]') return questions;
      throw new Error(`Selector desconocido: ${selector}`);
    },
  };
  const window = {
    setTimeout(handler) { const id = ++nextTimer; timers.set(id, handler); return id; },
    clearTimeout(id) { timers.delete(id); },
  };
  vm.runInNewContext(script, { document, window }, { filename: 'script.js' });
  return {
    buttons,
    panels,
    questions,
    elements,
    timers,
    active: () => states.filter((_, i) => !panels[i].hidden),
    flush() { for (const [id, handler] of [...timers]) { timers.delete(id); handler(); } },
  };
}

test('inicia vacío y permite recorrer los cuatro estados', () => {
  const app = setup();
  assert.deepEqual(app.active(), ['empty']);
  for (const [index, state] of ['loading', 'answer', 'error', 'empty'].entries()) {
    const buttonIndex = [1, 2, 3, 0][index];
    app.buttons[buttonIndex].trigger('click');
    assert.deepEqual(app.active(), [state]);
    assert.equal(app.buttons[buttonIndex].getAttribute('aria-pressed'), 'true');
  }
});

test('pregunta de ejemplo: espera, respuesta y fuente local', () => {
  const app = setup();
  app.elements['#example-question'].trigger('click');
  assert.deepEqual(app.active(), ['loading']);
  app.flush();
  assert.deepEqual(app.active(), ['answer']);
  assert.match(html, /href="docs\/fuente\.html#estados"/);
  assert.ok(fs.existsSync(path.join(root, 'docs', 'fuente.html')));
});

test('pregunta fuera del ejemplo: error honesto y salida humana', () => {
  const app = setup();
  app.elements['#question-input'].value = '¿Cuál es mi nota?';
  app.elements['#question-form'].trigger('submit');
  assert.deepEqual(app.active(), ['loading']);
  app.flush();
  assert.deepEqual(app.active(), ['error']);
  assert.match(app.elements['#error-detail'].textContent, /No puedo responder otras preguntas/);
  assert.match(html, /href="#ayuda">Hablar con un coach/);
});

test('cambiar de estado cancela la respuesta pendiente', () => {
  const app = setup();
  app.elements['#example-question'].trigger('click');
  assert.equal(app.timers.size, 1);
  app.buttons[0].trigger('click');
  assert.equal(app.timers.size, 0);
  app.flush();
  assert.deepEqual(app.active(), ['empty']);
});

test('la pregunta vacía muestra una indicación visible', () => {
  const app = setup();
  app.elements['#question-form'].trigger('submit');
  assert.deepEqual(app.active(), ['empty']);
  assert.equal(app.timers.size, 0);
  assert.equal(app.elements['#question-input'].focused, true);
  assert.match(app.elements['#question-help'].textContent, /escribe una pregunta/i);
  assert.equal(app.elements['#question-input'].getAttribute('aria-invalid'), 'true');
  app.elements['#question-input'].value = '¿Qué estados debe tener la maqueta?';
  app.elements['#question-input'].trigger('input');
  assert.equal(app.elements['#question-input'].getAttribute('aria-invalid'), undefined);
  assert.doesNotMatch(app.elements['#question-help'].textContent, /escribe una pregunta/i);
});

test('los enlaces internos apuntan a secciones y archivos existentes', () => {
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('http')) continue;
    const [file, fragment] = href.split('#');
    const target = file ? path.join(root, file) : path.join(root, 'index.html');
    assert.ok(fs.existsSync(target), `No existe ${href}`);
    if (fragment) {
      const targetHtml = fs.readFileSync(target, 'utf8');
      assert.ok(targetHtml.includes(`id="${fragment}"`), `Falta #${fragment} en ${href}`);
    }
  }
});

test('el aviso de límites aparece junto al campo de pregunta', () => {
  const form = html.match(/<form class="composer"[\s\S]*?<\/form>/)?.[0];
  assert.ok(form, 'Falta el formulario de preguntas');
  assert.match(form, /Respuestas simuladas: no consulta fuentes en vivo ni reemplaza a un coach/);
});
