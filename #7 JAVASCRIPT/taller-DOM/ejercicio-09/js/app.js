const nameInput = document.querySelector("#name-input");
const professionInput = document.querySelector("#profession-input");
const photoInput = document.querySelector("#photo-input");
const profileName = document.querySelector("#profile-name");
const profileProfession = document.querySelector("#profile-profession");
const profilePhoto = document.querySelector("#profile-photo");
const feedback = document.querySelector("#photo-feedback");
const demoPhoto = "assets/retrato-demo.svg";
let currentPhotoUrl = demoPhoto;

function updateText(input, output, fallback) {
  output.textContent = input.value.trim() || fallback;
}

nameInput.addEventListener("input", () => {
  const name = nameInput.value.trim();
  updateText(nameInput, profileName, "Tu nombre");
  profilePhoto.alt = `Foto de ${name || "Tu nombre"}`;
});

professionInput.addEventListener("input", () => {
  updateText(professionInput, profileProfession, "Tu profesión");
});

photoInput.addEventListener("input", () => {
  const value = photoInput.value.trim();
  if (!value) {
    currentPhotoUrl = demoPhoto;
    profilePhoto.src = demoPhoto;
    feedback.textContent = "Se muestra la foto de ejemplo.";
    feedback.dataset.state = "";
    return;
  }

  try {
    const url = new URL(value);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error("Protocolo no permitido");
    currentPhotoUrl = url.href;
    profilePhoto.src = currentPhotoUrl;
    feedback.textContent = "Cargando la imagen indicada…";
    feedback.dataset.state = "";
  } catch {
    feedback.textContent = "Escribe una URL completa que empiece con http:// o https://.";
    feedback.dataset.state = "error";
  }
});

profilePhoto.addEventListener("load", () => {
  if (currentPhotoUrl !== demoPhoto) feedback.textContent = "La foto del perfil se actualizó.";
});

profilePhoto.addEventListener("error", () => {
  if (currentPhotoUrl === demoPhoto) return;
  profilePhoto.src = demoPhoto;
  currentPhotoUrl = demoPhoto;
  feedback.textContent = "No se pudo cargar esa imagen. Se conserva la foto de ejemplo.";
  feedback.dataset.state = "error";
});
