"use strict";

const rail = document.querySelector("#rail");
const stage = document.querySelector("#model");
const context = stage.getContext("2d");
const previewStatus = document.querySelector("#preview-status");
const groups = { top: [], bottom: [] };
const selection = { top: null, bottom: null };
const selects = {
  top: document.querySelector("#top-select"),
  bottom: document.querySelector("#bottom-select"),
};
const thumbnails = new Map();
const garments = new Map();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let category = "top";
let current = 0;
let renderVersion = 0;

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source;
  });
}

const model = loadImage("./model.webp").catch(() => null);

function garmentSource(piece) {
  return new URL("../" + piece.image, location.href).href;
}

function getGarment(piece) {
  if (!garments.has(piece.key)) {
    garments.set(piece.key, loadImage(garmentSource(piece)).then(cutOut).catch(() => null));
  }
  return garments.get(piece.key);
}

function cutOut(image, strict = false) {
  const work = document.createElement("canvas");
  work.width = Math.round(500 * image.width / Math.max(image.width, image.height));
  work.height = Math.round(500 * image.height / Math.max(image.width, image.height));
  const ctx = work.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, work.width, work.height);
  const { width, height } = work;
  const pixels = ctx.getImageData(0, 0, width, height);
  const { data } = pixels;
  const length = width * height;
  const mask = new Uint8Array(length);
  const queue = new Int32Array(length);
  const transparent = data[3] < 20;
  const margin = Math.round(width * .08);

  for (let y = margin; y < height - margin; y++) {
    for (let x = margin; x < width - margin; x++) {
      const index = y * width + x;
      const offset = index * 4;
      const red = data[offset];
      const green = data[offset + 1];
      const blue = data[offset + 2];
      const warmest = Math.max(red, green);
      const limit = strict ? 5 : (warmest > 98 ? 13 : 8);
      mask[index] = Number(transparent ? data[offset + 3] > 20 : blue - warmest < limit);
    }
  }

  function fill(seed, from, to) {
    let count = 0;
    function add(index) {
      if (mask[index] !== from) return;
      mask[index] = to;
      queue[count++] = index;
    }
    add(seed);
    for (let cursor = 0; cursor < count; cursor++) {
      const index = queue[cursor];
      if (index % width) add(index - 1);
      if (index % width < width - 1) add(index + 1);
      if (index >= width) add(index - width);
      if (index < length - width) add(index + width);
    }
    return count;
  }

  let garment = new Int32Array();
  for (let index = 0; index < length; index++) {
    if (mask[index] !== 1) continue;
    const count = fill(index, 1, 2);
    if (count > garment.length) garment = queue.slice(0, count);
  }
  if (garment.length > length * .60 && !strict) return cutOut(image, true);
  if (garment.length < length * .07 || garment.length > length * .60) return null;
  mask.fill(0);
  for (const index of garment) mask[index] = 1;
  fill(0, 0, 2);

  let left = width;
  let right = 0;
  let top = height;
  let bottom = 0;
  for (let index = 0; index < length; index++) {
    if (mask[index] === 2) {
      data[index * 4 + 3] = 0;
      continue;
    }
    const x = index % width;
    const y = Math.floor(index / width);
    left = Math.min(x, left);
    right = Math.max(x, right);
    top = Math.min(y, top);
    bottom = Math.max(y, bottom);
  }
  ctx.putImageData(pixels, 0, 0);
  return { image: work, x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
}

function placement(group, piece) {
  if (group === "bottom") return [128, 262, 145, 266];
  if (/hoodie|sweatshirt|longsleeve/i.test(piece.name)) return [92, 95, 216, 200];
  return [104, 95, 192, 195];
}

async function drawOutfit() {
  const version = ++renderVersion;
  const top = selection.top;
  const bottom = selection.bottom;
  const [base, bottomLayer, topLayer] = await Promise.all([
    model,
    bottom ? getGarment(bottom) : null,
    top ? getGarment(top) : null,
  ]);
  if (version !== renderVersion) return;
  context.clearRect(0, 0, stage.width, stage.height);
  if (base) context.drawImage(base, 0, 0, stage.width, stage.height);
  for (const [group, piece, layer] of [["bottom", bottom, bottomLayer], ["top", top, topLayer]]) {
    if (!layer) continue;
    context.drawImage(layer.image, layer.x, layer.y, layer.width, layer.height, ...placement(group, piece));
  }
  stage.setAttribute("aria-label", [top?.label, bottom?.label].filter(Boolean).join(" with ") || "Studio model");
  previewStatus.textContent = !base ? "The model image could not load." :
    [top && !topLayer ? top.label : "", bottom && !bottomLayer ? bottom.label : ""].filter(Boolean).map(label => label + " is unavailable on the model.").join(" ");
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
  document.querySelector("#position").textContent = rail.children.length ? (current + 1) + " / " + rail.children.length : "";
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
initialize();
