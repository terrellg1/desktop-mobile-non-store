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
const figure = image.parentElement;
const display = document.querySelector("#fitting-frame");
const context = display.getContext("2d");
const outfit = document.createElement("canvas");
const fixedRegion = document.createElement("canvas");
for (const canvas of [outfit, fixedRegion]) {
  canvas.width = display.width;
  canvas.height = display.height;
}
const outfitContext = outfit.getContext("2d");
const fixedContext = fixedRegion.getContext("2d");

// Head and shoe anchors, measured in the source frame.
const anchors = {
  "braids-athletics-oat": [255.0,18,258.0,751],
  "braids-athletics-retro": [256.0,18,257.0,754],
  "braids-love-oat": [258.0,22,256.0,755],
  "braids-love-retro": [258.0,22,256.0,755],
  "braids-short-oat": [258.0,24,254.0,748],
  "braids-short-retro": [257.0,24,255.0,748],
  "braids-sketch-oat": [259.0,15,255.0,751],
  "braids-sketch-retro": [259.5,15,255.0,751],
  "braids-world-oat": [257.0,23,255.0,751],
  "braids-world-retro": [257.0,23,255.0,751],
  "waves-athletics-oat": [254.0,17,255.0,751],
  "waves-athletics-retro": [254.0,16,255.0,754],
  "waves-love-oat": [257.0,21,255.0,755],
  "waves-love-retro": [257.0,22,255.0,755],
  "waves-short-oat": [258.0,23,255.0,748],
  "waves-short-retro": [258.0,23,256.0,748],
  "waves-sketch-oat": [258.0,15,255.0,751],
  "waves-sketch-retro": [258.0,15,253.0,751],
  "waves-world-oat": [258.0,20,255.0,751],
  "waves-world-retro": [258.0,20,254.0,751]
};
const neutralTop = { asset: "world" };
const neutralBottom = { asset: "oat" };
let lastCharacter;
let transitionFrame;

const status = document.querySelector("#status");
const links = document.querySelector("#outfit-links");
const reset = document.querySelector("#reset");
const motion = document.querySelector("#motion");
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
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

function drawAligned(target, frame, source) {
  const key = source.slice(source.lastIndexOf("/") + 1, -5);
  const [headX, headY, shoeX, shoeY] = anchors[key];
  const scale = 730 / (shoeY - headY);
  const tilt = (headX - shoeX) / (shoeY - headY) * scale;
  target.save();
  target.setTransform(scale, 0, tilt, scale, 256 - headX * scale - headY * tilt, 21 - headY * scale);
  target.drawImage(frame, 0, 0);
  target.restore();
}

function blendRegion(frame, source, start, end, keepTop) {
  fixedContext.clearRect(0, 0, display.width, display.height);
  drawAligned(fixedContext, frame, source);
  const mask = fixedContext.createLinearGradient(0, start, 0, end);
  mask.addColorStop(0, keepTop ? "#fff" : "transparent");
  mask.addColorStop(1, keepTop ? "transparent" : "#fff");
  fixedContext.globalCompositeOperation = "destination-in";
  fixedContext.fillStyle = mask;
  fixedContext.fillRect(0, 0, display.width, display.height);
  fixedContext.globalCompositeOperation = "source-over";
  outfitContext.drawImage(fixedRegion, 0, 0);
}

function present(animate) {
  cancelAnimationFrame(transitionFrame);
  if (animate && !prefersReducedMotion.matches) {
    const start = performance.now();
    let prior = 0;
    function paint(now) {
      const progress = Math.max(0, Math.min((now - start) / 100, 1));
      // Incremental opacity blends against the existing frame during a rapid swap.
      context.globalAlpha = (progress - prior) / (1 - prior);
      context.drawImage(outfit, 0, 0);
      context.globalAlpha = 1;
      prior = progress;
      if (progress < 1) transitionFrame = requestAnimationFrame(paint);
    }
    transitionFrame = requestAnimationFrame(paint);
  } else {
    context.drawImage(outfit, 0, 0);
  }
}

async function renderCharacter() {
  if (!state.top || !state.bottom) return;
  const request = ++version;
  const { character, top, bottom } = state;
  const source = path(character, top, bottom);
  const faceSource = path(character, neutralTop, neutralBottom);
  const legsSource = path(character, neutralTop, bottom);
  status.textContent = "";
  const [frame, face, legs] = await Promise.all([source, faceSource, legsSource].map(preload));
  if (request !== version) return;
  if (!frame || !face || !legs) {
    status.textContent = "This outfit image couldn't load. Choose a piece to try again.";
    return;
  }
  outfitContext.fillStyle = "#fff";
  outfitContext.fillRect(0, 0, display.width, display.height);
  drawAligned(outfitContext, frame, source);
  blendRegion(legs, legsSource, 465, 550, false);
  blendRegion(face, faceSource, 103, 131, true);
  present(lastCharacter === character);
  lastCharacter = character;
  display.setAttribute("aria-label", (character === "braids" ? "Character 1" : "Character 2") +
    " wearing " + top.label + " and " + bottom.label);
  display.hidden = false;
  image.hidden = true;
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
    photo.src = "../" + item.photo;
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
    return [{ id, asset, label: product.name + " · " + variant.name, price: product.price, photo: variant.img }];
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
    for (const character of ["braids", "waves"]) {
      for (const top of products.top) {
        for (const bottom of products.bottom) preload(path(character, top, bottom));
      }
    }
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
motion.checked = !prefersReducedMotion.matches;
function updateMotion() {
  figure.classList.toggle("idle", motion.checked && !prefersReducedMotion.matches);
}
motion.addEventListener("change", updateMotion);
prefersReducedMotion.addEventListener("change", updateMotion);
updateMotion();
init();
