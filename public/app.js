const screens = [
  { id: "inicio", title: "Inicio", file: "01-inicio.png", alt: "Pantallazo de la portada propuesta para Las Perseas" },
  { id: "alojamientos", title: "Alojamientos", file: "02-alojamientos.png", alt: "Pantallazo de la selección de alojamientos" },
  { id: "apartamento-5", title: "Apartamento 5", file: "03-apartamento-5.png", alt: "Pantallazo de la ficha del Apartamento 5" },
  { id: "apartamento-8", title: "Apartamento 8", file: "04-apartamento-8.png", alt: "Pantallazo de la ficha del Apartamento 8" },
  { id: "contacto", title: "Contacto", file: "05-contacto.png", alt: "Pantallazo de la sección de contacto por WhatsApp" }
];

const list = document.querySelector(".screen-list");
const image = document.querySelector(".main-screen");
const viewport = document.querySelector(".screen-viewport");
const phone = document.querySelector(".phone");
const counter = document.querySelector(".counter");
const title = document.querySelector(".screen-title");
const previous = document.querySelector(".previous");
const next = document.querySelector(".next");
const modeButton = document.querySelector(".mode-button");
const modeLabel = modeButton.querySelector(".button-label");
const fullscreenButton = document.querySelector(".fullscreen-button");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");

let current = Math.max(0, screens.findIndex((screen) => `#${screen.id}` === location.hash));

screens.forEach((screen, index) => {
  const button = document.createElement("button");
  button.className = "screen-option";
  button.type = "button";
  button.innerHTML = `<span class="thumb"><img src="screens/${screen.file}" alt="" loading="lazy"></span><span class="option-copy"><small>PANTALLA ${String(index + 1).padStart(2, "0")}</small><strong>${screen.title}</strong></span><span class="option-arrow" aria-hidden="true">›</span>`;
  button.addEventListener("click", () => selectScreen(index));
  list.appendChild(button);
});

function selectScreen(index, updateHash = true) {
  current = (index + screens.length) % screens.length;
  const screen = screens[current];
  image.src = `screens/${screen.file}`;
  image.alt = screen.alt;
  lightboxImage.src = image.src;
  lightboxImage.alt = screen.alt;
  title.textContent = screen.title;
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(screens.length).padStart(2, "0")}`;
  previous.disabled = current === 0;
  next.disabled = current === screens.length - 1;
  [...list.children].forEach((button, itemIndex) => button.setAttribute("aria-current", itemIndex === current ? "true" : "false"));
  viewport.scrollTo({ top: 0, behavior: "smooth" });
  if (updateHash) history.replaceState(null, "", `#${screen.id}`);
}

previous.addEventListener("click", () => current > 0 && selectScreen(current - 1));
next.addEventListener("click", () => current < screens.length - 1 && selectScreen(current + 1));
document.addEventListener("keydown", (event) => {
  if (lightbox.open) return;
  if (event.key === "ArrowLeft" && current > 0) selectScreen(current - 1);
  if (event.key === "ArrowRight" && current < screens.length - 1) selectScreen(current + 1);
});

modeButton.addEventListener("click", () => {
  const full = phone.classList.toggle("full-view");
  modeButton.setAttribute("aria-pressed", String(full));
  modeLabel.textContent = full ? "Ver móvil" : "Ver completa";
  viewport.scrollTop = 0;
});

fullscreenButton.addEventListener("click", () => {
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.showModal();
});
lightbox.querySelector(".close-lightbox").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.close(); });
window.addEventListener("hashchange", () => {
  const index = screens.findIndex((screen) => `#${screen.id}` === location.hash);
  if (index >= 0) selectScreen(index, false);
});

selectScreen(current, false);
