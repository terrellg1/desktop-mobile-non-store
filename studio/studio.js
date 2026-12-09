"use strict";

const rail = document.querySelector("#rail");
const stage = document.querySelector("#look");
const previewStatus = document.querySelector("#preview-status");
const previewMessage = document.querySelector(".preview-message");
const usePreview = document.querySelector("#use-preview");
const groups = { top: [], bottom: [] };
const selection = { top: null, bottom: null };
const selects = {
  top: document.querySelector("#top-select"),
  bottom: document.querySelector("#bottom-select"),
};
const thumbnails = new Map();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const models = { woman: "Model 1", man: "Model 2" };
const renders = {
  "woman/1-0/8-0": "./woman-world-oat.webp",
  "man/1-0/8-0": "./man-world-oat.webp",
  "woman/4-1/8-0": "./woman-short-oat.webp",
  "man/4-1/8-0": "./man-short-oat.webp",
  "woman/1-0/custom-1784768799561-0": "./woman-world-retro.webp",
  "man/1-0/custom-1784768799561-0": "./man-world-retro.webp",
  "woman/4-1/custom-1784768799561-0": "./woman-short-retro.webp",
  "man/4-1/custom-1784768799561-0": "./man-short-retro.webp",
  "woman/4-0/8-0": "./woman-sand-oat.webp",
  "man/4-0/8-0": "./man-sand-oat.webp",
  "woman/4-0/custom-1784768799561-0": "./woman-sand-retro.webp",
  "man/4-0/custom-1784768799561-0": "./man-sand-retro.webp",
};
let activeModel = "woman";
let category = "top";
let current = 0;
let renderVersion = 0;
let shownLook;
const defaultLook = ["1-0", "8-0"];

function garmentSource(piece) {
  return new URL("../" + piece.image, location.href).href;
}

function setPreviewMessage(message, canUse = false) {
  previewStatus.textContent = message;
  previewMessage.hidden = !message;
  usePreview.hidden = !canUse;
}

async function drawOutfit() {
  const version = ++renderVersion;
  const requested = [selection.top?.key, selection.bottom?.key];
  const findRender = keys => renders[[activeModel, ...keys].join("/")];
  const exact = findRender(requested);
  const display = exact ? requested : (shownLook?.keys ?? defaultLook);
  const keys = findRender(display) ? display : defaultLook;
  const source = findRender(keys);

  if (stage.getAttribute("src") !== source || !stage.complete || !stage.naturalWidth) {
    setPreviewMessage("Loading outfit…");
    const image = new Image();
    image.src = source;
    try {
      await image.decode();
    } catch {
      if (version === renderVersion) setPreviewMessage("The outfit image could not load.");
      return;
    }
    if (version !== renderVersion) return;
    stage.src = source;
  }
  const top = groups.top.find(piece => piece.key === keys[0]);
  const bottom = groups.bottom.find(piece => piece.key === keys[1]);
  stage.alt = models[activeModel] + " wearing " + top.label + " and " + bottom.label;
  stage.hidden = false;
  shownLook = { keys, top, bottom };
  setPreviewMessage(exact ? "" : "No fitted preview for your selection yet. Showing " + top.label + " and " + bottom.label + ".", !exact);
}

function renderSelection() {
  const links = document.querySelector("#look-links");
  links.replaceChildren();
  for (const group of ["top", "bottom"]) {
    const piece = selection[group];
    selects[group].value = piece?.key ?? "";
    if (!piece) continue;
    const link = document.createElement("a");
    link.href = "../#p/" + encodeURIComponent(piece.id);
    link.textContent = "Shop " + piece.name + " ↗";
    links.append(link);
  }
  for (const [key, button] of thumbnails) {
    button.setAttribute("aria-pressed", String(selection[category]?.key === key));
  }
  drawOutfit();
}

function centerCard(index) {
  const card = rail.children[index];
  if (!card) return;
  const left = card.offsetLeft - rail.firstElementChild.offsetLeft + (card.offsetWidth - rail.clientWidth) / 2 +
    parseFloat(getComputedStyle(rail).paddingLeft);
  rail.scrollTo({ left, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

function updateDepth() {
  const bounds = rail.getBoundingClientRect();
  let closest = Infinity;
  Array.from(rail.children).forEach((card, index) => {
    const boundsCard = card.getBoundingClientRect();
    const displacement = (boundsCard.left + boundsCard.width / 2 - bounds.left - bounds.width / 2) / bounds.width;
    card.style.setProperty("--angle", Math.max(-23, Math.min(23, -displacement * 32)) + "deg");
    card.style.setProperty("--scale", Math.max(.91, 1 - Math.abs(displacement) * .13));
    if (Math.abs(displacement) < closest) {
      current = index;
      closest = Math.abs(displacement);
    }
  });

}

function showCategory(group) {
  category = group;
  document.querySelector("#tops").setAttribute("aria-pressed", String(group === "top"));
  document.querySelector("#bottoms").setAttribute("aria-pressed", String(group === "bottom"));
  thumbnails.clear();
  rail.replaceChildren();
  groups[group].forEach((piece, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    const photo = new Image();
    photo.loading = index < 2 ? "eager" : "lazy";
    photo.src = garmentSource(piece);
    photo.alt = "";
    const caption = document.createElement("span");
    const name = document.createElement("b");
    name.textContent = piece.label;
    const price = document.createElement("small");
    price.textContent = piece.price;
    const hasFittedLook = Object.keys(renders).some(key => key.split("/")[group === "top" ? 1 : 2] === piece.key);
    if (hasFittedLook) price.textContent += " · Fitted preview";
    caption.append(name, price);
    card.append(photo, caption);
    card.addEventListener("click", () => {
      selection[group] = piece;
      renderSelection();
      centerCard(index);
    });
    thumbnails.set(piece.key, card);
    rail.append(card);
  });
  rail.scrollLeft = 0;
  updateDepth();
  renderSelection();
}

async function initialize() {
  try {
    const response = await fetch("../products.json");
    if (!response.ok) throw Error("Catalog unavailable");
    const catalog = await response.json();
    const products = new Map((catalog._new ?? []).map(product => [String(product.id), product]));
    for (const [id, product] of Object.entries(catalog)) {
      if (!id.startsWith("_")) products.set(id, product);
    }
    for (const id of catalog._order ?? products.keys()) {
      const product = products.get(String(id));
      if (!product || product.hidden) continue;
      const group = product.cat === "Bottoms" ? "bottom" : "top";
      product.colors.forEach((color, index) => {
        if (!color.img) return;
        const label = product.name + (color.name ? " · " + color.name : "");
        groups[group].push({ id, key: id + "-" + index, name: product.name, label, price: product.price, image: color.img });
      });
    }
    for (const group of ["top", "bottom"]) {
      selects[group].append(new Option("None", ""));
      for (const piece of groups[group]) selects[group].append(new Option(piece.label, piece.key));
      selects[group].addEventListener("change", () => {
        selection[group] = groups[group].find(piece => piece.key === selects[group].value) ?? null;
        renderSelection();
      });
    }
    reset();
    showCategory("top");
  } catch {
    document.querySelector("#catalog-status").textContent = "The collection could not load. Please reload to try again.";
  }
}

function reset() {
  selection.top = groups.top.find(piece => piece.key === "1-0") ?? groups.top[0] ?? null;
  selection.bottom = groups.bottom.find(piece => piece.key === "8-0") ?? groups.bottom[0] ?? null;
  renderSelection();
}

let scrollFrame;
rail.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = null;
    updateDepth();
  });
}, { passive: true });
window.addEventListener("resize", updateDepth);
document.querySelector("#prev").addEventListener("click", () => centerCard(Math.max(0, current - 1)));
document.querySelector("#next").addEventListener("click", () => centerCard(Math.min(rail.children.length - 1, current + 1)));
document.querySelector("#tops").addEventListener("click", () => showCategory("top"));
document.querySelector("#bottoms").addEventListener("click", () => showCategory("bottom"));
document.querySelector("#reset").addEventListener("click", reset);
usePreview.addEventListener("click", () => {
  if (!shownLook) return;
  selection.top = shownLook.top;
  selection.bottom = shownLook.bottom;
  renderSelection();
});
for (const input of document.querySelectorAll('input[name="model"]')) {
  input.addEventListener("change", () => {
    activeModel = input.value;
    drawOutfit();
  });
}
initialize();
