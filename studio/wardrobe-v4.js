"use strict";

const tops = [
  { id: "1", color: 0, asset: "world" },
  { id: "3", color: 0, asset: "love" },
  { id: "4", color: 1, asset: "short" },
  { id: "5", color: 0, asset: "sketch" },
  { id: "custom-1784768729323", color: 0, asset: "athletics" },
];

const bottoms = [
  { id: "8", color: 0, asset: "oat" },
  { id: "custom-1784768799561", color: 0, asset: "retro" },
];

const rack = document.querySelector("#rack");
const image = document.querySelector("#character");
const scene = document.querySelector("#character-scene");
let render3D;
let fallback = false;
const status = document.querySelector("#status");
const links = document.querySelector("#outfit-links");
const reset = document.querySelector("#reset");
const cache = new Map();
const state = { character: "braids", slot: "top", top: null, bottom: null };
let products = { top: [], bottom: [] };
let version = 0;

function path(character, top, bottom) {
  return "./wardrobe/" + [character, top.asset, bottom.asset].join("-") + ".webp";
}

function preload(source) {
  if (!cache.has(source)) {
    const frame = new Image();
    frame.src = source;
    const decoded = frame.decode().then(() => frame).catch(() => {
      cache.delete(source);
      return null;
    });
    cache.set(source, decoded);
  }
  return cache.get(source);
}

async function renderCharacter() {
  if (!state.top || !state.bottom) return;
  const label = (state.character === "braids" ? "Character 1" : "Character 2") + " wearing " +
    state.top.label + " and " + state.bottom.label;
  if (render3D) {
    scene.setAttribute("aria-label", label);
    render3D(state.character, state.top.asset, state.bottom.asset);
    return;
  }
  if (!fallback) return;
  const request = ++version;
  const source = path(state.character, state.top, state.bottom);
  status.textContent = "";
  if (image.getAttribute("src") !== source) {
    const frame = await preload(source);
    if (request !== version) return;
    if (!frame) {
      status.textContent = "This outfit image couldn't load. Choose a piece to try again.";
      return;
    }
    image.src = source;
  }
  image.alt = label;
}

function updateSelection() {
  for (const button of rack.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.asset === state[state.slot]?.asset));
  }
  links.replaceChildren();
  for (const item of [state.top, state.bottom]) {
    if (!item) continue;
    const link = document.createElement("a");
    link.href = "../#p/" + encodeURIComponent(item.id);
    link.textContent = item.label + " · " + item.price + " ↗";
    links.append(link);
  }
  renderCharacter();
}

function showRack() {
  rack.replaceChildren();
  for (const item of products[state.slot]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "item";
    button.dataset.asset = item.asset;
    const photo = new Image();
    photo.src = "./three/fabric/" + item.asset + ".webp";
    photo.alt = "";
    photo.loading = "lazy";
    const label = document.createElement("span");
    label.textContent = item.label;
    const price = document.createElement("small");
    price.textContent = item.price;
    button.append(photo, label, price);
    button.addEventListener("click", () => {
      state[state.slot] = item;
      updateSelection();
    });
    rack.append(button);
  }
  rack.scrollLeft = 0;
  updateSelection();
}

function catalogItems(config, catalog) {
  return config.flatMap(({ id, color, asset }) => {
    const product = catalog[id] ?? catalog._new?.find(item => String(item.id) === id);
    const variant = product?.colors?.[color];
    if (!variant?.img || product.hidden) return [];
    return [{ id, asset, label: product.name + " · " + variant.name, price: product.price }];
  });
}

async function init() {
  try {
    const response = await fetch("../products.json");
    if (!response.ok) throw Error("Catalog unavailable");
    const catalog = await response.json();
    products = { top: catalogItems(tops, catalog), bottom: catalogItems(bottoms, catalog) };
    if (!products.top.length || !products.bottom.length) throw Error("Wardrobe unavailable");
    reset.disabled = false;
    reset.click();
    loadScene();
  } catch {
    status.textContent = "The wardrobe couldn't load. Reload the page to try again.";
  }
}

for (const input of document.querySelectorAll('input[name="character"]')) {
  input.addEventListener("change", () => {
    state.character = input.value;
    renderCharacter();
  });
}
for (const input of document.querySelectorAll('input[name="slot"]')) {
  input.addEventListener("change", () => {
    state.slot = input.value;
    showRack();
  });
}
reset.disabled = true;
reset.addEventListener("click", () => {
  state.top = products.top[0];
  state.bottom = products.bottom[0];
  showRack();
});
async function loadScene() {
  try {
    const { mountWardrobe } = await import("./three/scene.js");
    scene.hidden = false;
    render3D = mountWardrobe(scene);
    renderCharacter();
    image.hidden = true;
  } catch {
    scene.hidden = true;
    fallback = true;
    renderCharacter();
  }
}

init();
