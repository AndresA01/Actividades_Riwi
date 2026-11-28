const passwordInput = document.querySelector("#password-input");
const strengthMessage = document.querySelector("#strength-message");
const strengthFill = document.querySelector("#strength-fill");
const characterCount = document.querySelector("#character-count");

function updateStrength() {
  const length = passwordInput.value.length;
  let level = "empty";
  let message = "Escribe una contraseña para ver la pista.";
  let progress = 0;

  if (length > 0 && length < 6) {
    level = "short";
    message = "Contraseña muy corta";
    progress = 1;
  } else if (length >= 6 && length <= 9) {
    level = "acceptable";
    message = "Contraseña aceptable";
    progress = 2;
  } else if (length >= 10) {
    level = "strong";
    message = "Contraseña fuerte";
    progress = 3;
  }

  strengthMessage.textContent = message;
  strengthMessage.dataset.level = level;
  strengthFill.dataset.level = level;
  strengthFill.style.width = `${(progress / 3) * 100}%`;
  characterCount.textContent = `${length} ${length === 1 ? "carácter" : "caracteres"}`;
}

passwordInput.addEventListener("input", updateStrength);
