const colorSelect = document.querySelector("#color-select");
const card = document.querySelector("#color-card");
const feedback = document.querySelector("#color-feedback");

colorSelect.addEventListener("change", () => {
  const selectedColor = colorSelect.value;
  card.dataset.color = selectedColor;
  feedback.textContent = `Color actual: ${selectedColor}.`;
});
