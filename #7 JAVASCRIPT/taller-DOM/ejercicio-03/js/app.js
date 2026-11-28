const input = document.querySelector("#message-input");
const preview = document.querySelector("#preview-text");
const characterCount = document.querySelector("#character-count");
const emptyMessage = "Tu mensaje aparecerá aquí mientras escribes.";

function updatePreview() {
  const message = input.value;
  const hasMessage = message.length > 0;
  preview.textContent = hasMessage ? message : emptyMessage;
  preview.dataset.empty = String(!hasMessage);
  characterCount.textContent = `${message.length} / ${input.maxLength}`;
}

input.addEventListener("input", updatePreview);
