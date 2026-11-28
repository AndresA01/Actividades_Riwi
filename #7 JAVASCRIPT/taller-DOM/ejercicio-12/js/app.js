const form = document.querySelector("#table-form");
const numberInput = document.querySelector("#number-input");
const feedback = document.querySelector("#form-feedback");
const table = document.querySelector("#multiplication-table");
const caption = document.querySelector("#table-caption");
const tableBody = document.querySelector("#table-body");
const formatter = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 4 });

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const number = numberInput.valueAsNumber;
  if (numberInput.value === "" || !Number.isFinite(number)) {
    feedback.textContent = "Escribe un número válido para generar la tabla.";
    feedback.dataset.state = "error";
    numberInput.setAttribute("aria-invalid", "true");
    numberInput.focus();
    table.hidden = true;
    return;
  }

  numberInput.removeAttribute("aria-invalid");
  tableBody.replaceChildren();
  caption.textContent = `Tabla del ${formatter.format(number)}`;

  for (let multiplier = 1; multiplier <= 10; multiplier += 1) {
    const row = document.createElement("tr");
    const operationCell = document.createElement("td");
    const resultCell = document.createElement("td");
    operationCell.textContent = `${formatter.format(number)} × ${multiplier}`;
    resultCell.textContent = formatter.format(number * multiplier);
    row.append(operationCell, resultCell);
    tableBody.append(row);
  }

  table.hidden = false;
  feedback.textContent = "Tabla generada correctamente.";
  feedback.dataset.state = "success";
});

numberInput.addEventListener("input", () => {
  if (numberInput.value !== "") numberInput.removeAttribute("aria-invalid");
});
