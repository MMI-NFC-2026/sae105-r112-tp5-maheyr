// *** LIGHTBOX ***

// Le dialogue et l'image qu'il contient
const lightBox = document.querySelector("#lightbox");

const lightBoxImg = document.querySelector("#lightbox img");

// Un clic sur le dialogue (ou sur le fond) le ferme
lightBox?.addEventListener("click", () => lightBox.close());

// Un clic sur une miniature ouvre son image en grand
document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;
  lightBoxImg.src = evt.target.dataset.fullImg;
  lightBox.showModal();
});