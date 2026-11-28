const form = document.querySelector("#bmi-form");
const weightInput = document.querySelector("#weight-input");
const heightInput = document.querySelector("#height-input");
const weightError = document.querySelector("#weight-error");
const heightError = document.querySelector("#height-error");
const result = document.querySelector("#result");

function showFieldError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const weight = weightInput.valueAsNumber;
  const height = heightInput.valueAsNumber;
  const weightMessage = Number.isFinite(weight) && weight > 0
    ? ""
    : weightInput.value === "" ? "Ingresa tu peso en kilogramos." : "El peso debe ser un número mayor que cero.";
  const heightMessage = Number.isFinite(height) && height > 0
    ? ""
    : heightInput.value === "" ? "Ingresa tu estatura en metros." : "La estatura debe ser un número mayor que cero.";

  showFieldError(weightInput, weightError, weightMessage);
  showFieldError(heightInput, heightError, heightMessage);

  if (weightMessage || heightMessage) {
    result.dataset.state = "error";
    result.querySelector("p").textContent = "Revisa los campos marcados antes de calcular.";
    (weightMessage ? weightInput : heightInput).focus();
    return;
  }

  const bmi = weight / (height * height);
  result.dataset.state = "success";
  result.querySelector("p").textContent = `Tu IMC es ${bmi.toFixed(2)}.`;
});

for (const [input, errorElement] of [[weightInput, weightError], [heightInput, heightError]]) {
  input.addEventListener("input", () => {
    if (input.value !== "") showFieldError(input, errorElement, "");
  });
}

