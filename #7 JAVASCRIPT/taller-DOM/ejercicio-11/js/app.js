const form = document.querySelector("#registration-form");
const nameInput = document.querySelector("#name-input");
const emailInput = document.querySelector("#email-input");
const ageInput = document.querySelector("#age-input");
const feedback = document.querySelector("#form-feedback");
const fields = [
  { input: nameInput, error: document.querySelector("#name-error"), label: "nombre" },
  { input: emailInput, error: document.querySelector("#email-error"), label: "correo" },
  { input: ageInput, error: document.querySelector("#age-error"), label: "edad" },
];

function validateField({ input, error, label }) {
  let message = "";
  if (!input.value.trim()) {
    message = `Escribe tu ${label}.`;
  } else if (input === emailInput && !input.validity.valid) {
    message = "Escribe un correo válido.";
  } else if (input === ageInput && (!Number.isInteger(input.valueAsNumber) || input.valueAsNumber < 18)) {
    message = "La edad debe ser un número entero de 18 o más.";
  }
  error.textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const results = fields.map(validateField);
  if (results.includes(false)) {
    feedback.textContent = "Revisa los campos marcados para continuar.";
    feedback.dataset.state = "error";
    fields[results.indexOf(false)].input.focus();
    return;
  }
  feedback.textContent = "Registro completado correctamente.";
  feedback.dataset.state = "success";
});

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.error.textContent) validateField(field);
    if (feedback.dataset.state) {
      feedback.textContent = "Revisa los datos y presiona Registrarme.";
      feedback.dataset.state = "";
    }
  });
});
