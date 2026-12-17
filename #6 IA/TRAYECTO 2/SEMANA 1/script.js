// Esta maqueta solo demuestra el recorrido. No envía preguntas a un servidor ni usa IA.
const stateButtons = [...document.querySelectorAll('[data-state]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const questionInput = document.querySelector('#question-input');
const questionForm = document.querySelector('#question-form');
const questionHelp = document.querySelector('#question-help');
const defaultQuestionHelp = questionHelp.textContent;
const errorDetail = document.querySelector('#error-detail');
const sampleQuestion = '¿Qué estados debe tener la maqueta?';

let currentQuestion = sampleQuestion;
let pendingTimer = null;

function showQuestion(question) {
  currentQuestion = question;
  document.querySelectorAll('[data-question]').forEach((element) => {
    element.textContent = question;
  });
}

function showState(state, cancelPending = true) {
  if (cancelPending && pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== state;
  });
  stateButtons.forEach((button) => {
    const active = button.dataset.state === state;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function isSampleQuestion(question) {
  const normalized = question.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return normalized.includes('estado') && (normalized.includes('maqueta') || normalized.includes('asistente'));
}

function ask(question) {
  const trimmed = question.trim();
  if (!trimmed) {
    questionInput.setAttribute('aria-invalid', 'true');
    questionHelp.textContent = 'Escribe una pregunta o selecciona la sugerencia para continuar.';
    questionInput.focus();
    return;
  }

  questionInput.removeAttribute('aria-invalid');
  questionHelp.textContent = defaultQuestionHelp;
  showQuestion(trimmed);
  showState('loading');
  pendingTimer = window.setTimeout(() => {
    pendingTimer = null;
    if (isSampleQuestion(trimmed)) {
      showState('answer', false);
    } else {
      errorDetail.textContent = 'Esta maqueta solo tiene una respuesta de ejemplo sobre los estados de la interfaz. No puedo responder otras preguntas sin un modelo y una fuente verificada. Puedes reformular o hablar con un coach.';
      showState('error', false);
    }
  }, 900);
}

stateButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.state === 'error') {
      errorDetail.textContent = 'No pude responder ahora. Puedes reformular la pregunta, revisar la fuente o hablar con un coach.';
    }
    showState(button.dataset.state);
  });
});

document.querySelector('#example-question').addEventListener('click', () => {
  questionInput.value = sampleQuestion;
  ask(sampleQuestion);
});

questionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  ask(questionInput.value);
});

questionInput.addEventListener('input', () => {
  if (questionInput.value.trim()) {
    questionInput.removeAttribute('aria-invalid');
    questionHelp.textContent = defaultQuestionHelp;
  }
});

document.querySelector('#show-error').addEventListener('click', () => {
  errorDetail.textContent = 'No pude responder ahora. Puedes intentar de nuevo, revisar la fuente o hablar con un coach.';
  showState('error');
});

document.querySelector('#retry-button').addEventListener('click', () => {
  ask(currentQuestion);
});

showState('empty');
