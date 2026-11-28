const form = document.querySelector("#shopping-form");
const productInput = document.querySelector("#product-input");
const feedback = document.querySelector("#form-feedback");
const list = document.querySelector("#shopping-list");
const emptyState = document.querySelector("#empty-state");
const itemCount = document.querySelector("#item-count");

function updateSummary() {
  const count = list.children.length;
  emptyState.hidden = count > 0;
  itemCount.textContent = `${count} ${count === 1 ? "producto" : "productos"}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const product = productInput.value.trim();

  if (!product) {
    feedback.textContent = "Escribe el nombre de un producto antes de agregarlo.";
    feedback.dataset.state = "error";
    productInput.setAttribute("aria-invalid", "true");
    productInput.focus();
    return;
  }

  const item = document.createElement("li");
  const name = document.createElement("span");
  const removeButton = document.createElement("button");
  name.className = "product-name";
  name.textContent = product;
  removeButton.className = "remove-button";
  removeButton.type = "button";
  removeButton.textContent = "Quitar";
  removeButton.setAttribute("aria-label", `Quitar ${product}`);
  removeButton.addEventListener("click", () => {
    item.remove();
    updateSummary();
    feedback.textContent = `Se quitó ${product} de la lista.`;
  });
  item.append(name, removeButton);
  list.append(item);
  productInput.value = "";
  productInput.removeAttribute("aria-invalid");
  feedback.textContent = `Se agregó ${product} a la lista.`;
  feedback.dataset.state = "";
  updateSummary();
  productInput.focus();
});

productInput.addEventListener("input", () => {
  if (productInput.value.trim()) productInput.removeAttribute("aria-invalid");
});
