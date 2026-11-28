const form = document.querySelector("#greeting-form");
const nameInput = document.querySelector("#name-input");
const feedback = document.querySelector("#feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();

  if (!name) {
    feedback.textContent = "Escribe tu nombre para que pueda saludarte.";
    feedback.dataset.state = "error";
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }

  nameInput.removeAttribute("aria-invalid");
  feedback.textContent = `¡Hola, ${name}! Bienvenida.`;
  feedback.dataset.state = "success";
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameInput.removeAttribute("aria-invalid");
    if (feedback.dataset.state === "error") {
      feedback.textContent = "Listo. Cuando quieras, presiona Saludar.";
      feedback.dataset.state = "";
    }
  }
});
