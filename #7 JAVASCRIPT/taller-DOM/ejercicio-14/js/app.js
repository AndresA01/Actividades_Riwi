const budgetForm = document.querySelector("#budget-form");
const budgetInput = document.querySelector("#budget-input");
const budgetFeedback = document.querySelector("#budget-feedback");
const expenseForm = document.querySelector("#expense-form");
const expenseFields = document.querySelector("#expense-fields");
const nameInput = document.querySelector("#expense-name");
const amountInput = document.querySelector("#expense-amount");
const expenseFeedback = document.querySelector("#expense-feedback");
const expenseList = document.querySelector("#expense-list");
const emptyState = document.querySelector("#empty-state");
const budgetTotal = document.querySelector("#budget-total");
const spentTotal = document.querySelector("#spent-total");
const remainingTotal = document.querySelector("#remaining-total");
const balanceCard = document.querySelector(".balance-card");
const warning = document.querySelector("#budget-warning");
const expenseCount = document.querySelector("#expense-count");
const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
let budget = null;
let expenses = [];
let nextExpenseId = 1;

function renderSummary() {
  const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remaining = (budget ?? 0) - spent;
  budgetTotal.textContent = money.format(budget ?? 0);
  spentTotal.textContent = money.format(spent);
  remainingTotal.textContent = money.format(remaining);
  const isOverBudget = budget !== null && remaining < 0;
  balanceCard.dataset.negative = String(isOverBudget);
  warning.hidden = !isOverBudget;
  emptyState.hidden = expenses.length > 0;
  expenseCount.textContent = `${expenses.length} ${expenses.length === 1 ? "gasto" : "gastos"}`;
}

function renderExpenses() {
  expenseList.replaceChildren();
  expenses.forEach((expense) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const value = document.createElement("span");
    const removeButton = document.createElement("button");
    name.className = "expense-name";
    name.textContent = expense.name;
    value.className = "expense-value";
    value.textContent = money.format(expense.amount);
    removeButton.className = "remove-button";
    removeButton.type = "button";
    removeButton.textContent = "Quitar";
    removeButton.setAttribute("aria-label", `Quitar gasto ${expense.name}`);
    removeButton.addEventListener("click", () => {
      expenses = expenses.filter((itemToKeep) => itemToKeep.id !== expense.id);
      renderExpenses();
      renderSummary();
      expenseFeedback.textContent = `Se quitó el gasto ${expense.name}.`;
    });
    item.append(name, value, removeButton);
    expenseList.append(item);
  });
}

budgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredBudget = budgetInput.valueAsNumber;
  if (!Number.isFinite(enteredBudget) || enteredBudget <= 0) {
    budgetFeedback.textContent = "Escribe un presupuesto mayor que cero.";
    budgetFeedback.dataset.state = "error";
    budgetInput.setAttribute("aria-invalid", "true");
    budgetInput.focus();
    return;
  }
  budget = enteredBudget;
  expenseFields.disabled = false;
  budgetInput.removeAttribute("aria-invalid");
  budgetFeedback.textContent = "Presupuesto guardado. Ya puedes registrar gastos.";
  budgetFeedback.dataset.state = "";
  renderSummary();
});

expenseForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const amount = amountInput.valueAsNumber;
  const nameError = document.querySelector("#expense-name-error");
  const amountError = document.querySelector("#expense-amount-error");
  nameError.textContent = name ? "" : "Escribe el nombre del gasto.";
  amountError.textContent = Number.isFinite(amount) && amount > 0 ? "" : "Ingresa un valor mayor que cero.";
  nameInput.setAttribute("aria-invalid", String(Boolean(nameError.textContent)));
  amountInput.setAttribute("aria-invalid", String(Boolean(amountError.textContent)));
  if (nameError.textContent || amountError.textContent) {
    expenseFeedback.textContent = "Completa correctamente los datos del gasto.";
    expenseFeedback.dataset.state = "error";
    (nameError.textContent ? nameInput : amountInput).focus();
    return;
  }

  expenses.push({ id: nextExpenseId, name, amount });
  nextExpenseId += 1;
  expenseForm.reset();
  nameInput.removeAttribute("aria-invalid");
  amountInput.removeAttribute("aria-invalid");
  expenseFeedback.textContent = `Se agregó ${name} a tus gastos.`;
  expenseFeedback.dataset.state = "";
  renderExpenses();
  renderSummary();
  nameInput.focus();
});

budgetForm.addEventListener("input", () => {
  if (budgetInput.value) budgetInput.removeAttribute("aria-invalid");
});
nameInput.addEventListener("input", () => {
  if (!nameInput.value.trim()) return;
  document.querySelector("#expense-name-error").textContent = "";
  nameInput.removeAttribute("aria-invalid");
});

amountInput.addEventListener("input", () => {
  if (!Number.isFinite(amountInput.valueAsNumber) || amountInput.valueAsNumber <= 0) return;
  document.querySelector("#expense-amount-error").textContent = "";
  amountInput.removeAttribute("aria-invalid");
});

