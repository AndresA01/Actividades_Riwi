const mainImage = document.querySelector("#main-image");
const imageTitle = document.querySelector("#image-title");
const galleryStatus = document.querySelector("#gallery-status");
const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach((thumbnail) => {
  thumbnail.addEventListener("click", () => {
    const title = thumbnail.dataset.title;
    mainImage.src = thumbnail.dataset.image;
    mainImage.alt = title;
    imageTitle.textContent = title;
    galleryStatus.textContent = `Imagen seleccionada: ${title}.`;
    thumbnails.forEach((item) => {
      const isActive = item === thumbnail;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-current", String(isActive));
    });
  });
});
