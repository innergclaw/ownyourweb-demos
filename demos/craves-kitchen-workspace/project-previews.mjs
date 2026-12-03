import { requestProjectFiles } from "./workspace.mjs?v=5";

const styles = document.querySelector("#preview-styles");
const status = document.querySelector("#preview-status");
const retry = document.querySelector("#retry-previews");
const dialog = document.querySelector("#preview-dialog");
const dialogTitle = document.querySelector("#preview-dialog-title");
const fullImage = document.querySelector("#preview-full-image");
const urls = new Set();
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

async function fetchImage(image, currentSession) {
  const response = await requestProjectFiles("preview", { file: image.file });
  if (!response.ok) throw new Error("Preview unavailable");
  const blob = await response.blob();
  if (session !== currentSession) return null;
  const url = URL.createObjectURL(blob);
  urls.add(url);
  return { ...image, url };
}

function renderStyle(style, images) {
  const card = element("article", "preview-style");
  const header = element("header", "preview-style-header");
  const title = element("h2", "", style.title);
  header.append(title);
  if (style.description) header.append(element("p", "", style.description));
  const gallery = element("div", "preview-gallery");
  for (const image of images) {
    const button = element("button", "preview-image");
    button.type = "button";
    button.setAttribute("aria-label", "Enlarge " + image.title);
    const thumb = element("img");
    thumb.src = image.url;
    thumb.alt = "";
    thumb.width = image.width;
    thumb.height = image.height;
    button.append(thumb, element("span", "", image.title));
    button.addEventListener("click", () => {
      dialogTitle.textContent = image.title;
      fullImage.src = image.url;
      fullImage.alt = image.title;
      dialog.showModal();
    });
    gallery.append(button);
  }
  card.append(header, gallery);
  styles.append(card);
}

async function load() {
  if (loading || loaded) return;
  const currentSession = session;
  loading = true;
  retry.hidden = true;
  status.textContent = "Loading design previews…";
  try {
    const response = await requestProjectFiles("previews");
    if (!response.ok) throw new Error("Previews unavailable");
    const manifest = await response.json();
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
document.addEventListener("project-previews-open", load);
document.querySelector("#lock").addEventListener("click", () => {
  session++;
  loaded = loading = false;
  releaseImages();
  retry.hidden = true;
  status.textContent = "";
});
