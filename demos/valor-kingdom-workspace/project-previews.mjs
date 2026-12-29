import { requestProjectFiles } from "./workspace.mjs?v=8";
import { mountStyleFeedback } from "./style-feedback.mjs?v=1";

const styles = document.querySelector("#preview-styles");
const status = document.querySelector("#preview-status");
const retry = document.querySelector("#retry-previews");
const dialog = document.querySelector("#preview-dialog");
const dialogTitle = document.querySelector("#preview-dialog-title");
const fullImage = document.querySelector("#preview-full-image");
const urls = new Set();
const referenceUrls = new Set();
const referenceSections = [...document.querySelectorAll("[data-client-reference]")];
let manifestRequest = null;
let referenceLoading = false;
let referenceLoaded = false;
let loaded = false;
let loading = false;
let session = 0;

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function releaseImages() {
  if (dialog.open) dialog.close();
  fullImage.removeAttribute("src");
  styles.replaceChildren();
  for (const url of urls) URL.revokeObjectURL(url);
  urls.clear();
}

async function fetchImage(image, currentSession, imageUrls = urls) {
  const response = await requestProjectFiles("preview", { file: image.file });
  if (!response.ok) throw new Error("Preview unavailable");
  const blob = await response.blob();
  if (session !== currentSession) return null;
  const url = URL.createObjectURL(blob);
  imageUrls.add(url);
  return { ...image, url };
}

function makeImageButton(image, caption = true) {
  const button = element("button", "preview-image");
  button.type = "button";
  button.setAttribute("aria-label", "Enlarge " + image.title);
  const thumb = element("img");
  thumb.src = image.url;
  thumb.alt = "";
  thumb.width = image.width;
  thumb.height = image.height;
  button.append(thumb);
  if (caption) button.append(element("span", "", image.title));
  button.addEventListener("click", () => {
    dialogTitle.textContent = image.title;
    fullImage.src = image.url;
    fullImage.alt = image.title;
    dialog.showModal();
  });
  return button;
}

function renderStyle(style, images) {
  const card = element("article", "preview-style");
  const header = element("header", "preview-style-header");
  const title = element("h2", "", style.title);
  header.append(title);
  if (style.description) header.append(element("p", "", style.description));
  const gallery = element("div", "preview-gallery");
  for (const image of images) {
    gallery.append(makeImageButton(image));
  }
  card.append(header, gallery);
  styles.append(card);
  mountStyleFeedback(card, style.title);
}

function getManifest() {
  if (!manifestRequest) {
    const currentSession = session;
    manifestRequest = requestProjectFiles("previews").then(response => {
      if (!response.ok) throw new Error("Previews unavailable");
      return response.json();
    }).catch(error => {
      if (session === currentSession) manifestRequest = null;
      throw error;
    });
  }
  return manifestRequest;
}

async function loadReference() {
  if (referenceLoading || referenceLoaded) return;
  const currentSession = session;
  referenceLoading = true;
  try {
    const { reference } = await getManifest();
    if (!reference || session !== currentSession) return;
    const image = await fetchImage(reference, currentSession, referenceUrls);
    if (!image || session !== currentSession) return;
    for (const section of referenceSections) {
      section.append(makeImageButton(image, false));
      section.hidden = false;
    }
    referenceLoaded = true;
  } catch {
    // A missing reference must not block the workspace or its previews.
  } finally {
    if (session === currentSession) referenceLoading = false;
  }
}

async function load() {
  if (loading || loaded) return;
  const currentSession = session;
  loading = true;
  retry.hidden = true;
  status.textContent = "Loading design previews…";
  try {
    const manifest = await getManifest();
    if (session !== currentSession) return;
    const results = await Promise.allSettled(manifest.styles.map(async (style) => {
      const images = await Promise.allSettled(style.images.map(image => fetchImage(image, currentSession)));
      return { style, images };
    }));
    if (session !== currentSession) return;
    const incomplete = results.some(result => result.status !== "fulfilled" ||
      result.value.images.some(image => image.status !== "fulfilled"));
    if (incomplete) throw new Error("An image is unavailable");
    for (const { value: { style, images } } of results) renderStyle(style, images.map(image => image.value));
    loaded = true;
    status.textContent = results.length ? "" : "No previews yet.";
  } catch {
    if (session !== currentSession) return;
    releaseImages();
    status.textContent = "Could not load the design previews.";
    retry.hidden = false;
  } finally {
    if (session === currentSession) loading = false;
  }
}

dialog.addEventListener("close", () => fullImage.removeAttribute("src"));
retry.addEventListener("click", load);
document.addEventListener("project-dashboard-open", loadReference);
document.addEventListener("project-previews-open", () => {
  loadReference();
  load();
});
document.querySelector("#lock").addEventListener("click", () => {
  session++;
  loaded = loading = referenceLoaded = referenceLoading = false;
  manifestRequest = null;
  releaseImages();
  for (const section of referenceSections) {
    section.hidden = true;
    section.querySelector(".preview-image")?.remove();
  }
  for (const url of referenceUrls) URL.revokeObjectURL(url);
  referenceUrls.clear();
  retry.hidden = true;
  status.textContent = "";
});
