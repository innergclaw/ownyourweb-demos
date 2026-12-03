import { requestProjectFiles } from "./workspace.mjs?v=8";

const template = document.querySelector("#style-feedback-template");
const previews = document.querySelector("#previews");
const workspace = document.querySelector("#workspace");
const refreshers = new Set();
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" });

export function mountStyleFeedback(card, title) {
  const number = /^Style ([1-9][0-9]{0,2})$/.exec(title)?.[1];
  if (!number) return;
  const style = "style-" + number;
  const section = template.content.firstElementChild.cloneNode(true);
  const form = section.querySelector("form");
  const field = form.elements.note;
  const label = form.querySelector("label");
  const submit = form.querySelector("button");
  const list = section.querySelector(".style-note-list");
  const postStatus = section.querySelector(".style-post-status");
  const readStatus = section.querySelector(".style-read-status");
  const older = section.querySelector(".style-load-older");
  const retry = section.querySelector(".style-retry-notes");
  const notes = new Map();
  let next = null;
  let loading = false;
  let loaded = false;
  let posting = false;
  let draftRequest = null;

  field.id = style + "-feedback";
  label.htmlFor = field.id;
  label.textContent = "Notes for " + title;
  list.setAttribute("aria-label", "Posted notes for " + title);
  card.append(section);

  function render() {
    list.replaceChildren();
    for (const note of [...notes.values()].sort((a, b) => b.id - a.id)) {
      const item = document.createElement("li");
      const text = document.createElement("p");
      text.textContent = note.body;
      const time = document.createElement("time");
      time.dateTime = note.created_at;
      time.textContent = dateFormat.format(new Date(note.created_at));
      item.append(text, time);
      list.append(item);
    }
  }

  function addNotes(items) {
    let changed = false;
    for (const note of items) {
      if (notes.has(note.id)) continue;
      notes.set(note.id, note);
      changed = true;
    }
    if (changed) render();
  }

  async function load(append = false) {
    if (loading || (append && next === null) || !section.isConnected) return;
    loading = older.disabled = true;
    retry.hidden = true;
    if (!loaded) readStatus.textContent = "Loading notes…";
    try {
      const response = await requestProjectFiles("style-notes", append ? { style, before: next } : { style });
      if (!response.ok) throw new Error("Notes unavailable");
      const reply = await response.json();
      if (!section.isConnected) return;
      if (!loaded || append || (next === null && reply.next !== null && !notes.has(reply.next))) {
        next = reply.next;
      }
      addNotes(reply.notes);
      loaded = true;
      older.hidden = next === null;
      readStatus.textContent = notes.size ? "" : "No notes for this style yet.";
    } catch {
      if (!section.isConnected) return;
      readStatus.textContent = "Could not load notes for this style.";
      retry.hidden = false;
    } finally {
      loading = older.disabled = false;
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const body = field.value.trim();
    if (posting) return;
    if (!body) {
      postStatus.textContent = "Type a note before posting.";
      field.focus();
      return;
    }
    if (draftRequest?.body !== body) draftRequest = { body, requestId: crypto.randomUUID() };
    posting = submit.disabled = field.readOnly = true;
    postStatus.textContent = "Posting…";
    try {
      const response = await requestProjectFiles("post-style-note", { style }, draftRequest);
      if (!response.ok) throw new Error("Post failed");
      const { note } = await response.json();
      if (!section.isConnected) return;
      addNotes([note]);
      field.value = "";
      draftRequest = null;
      postStatus.textContent = "Note posted.";
      if (loaded) readStatus.textContent = "";
    } catch {
      if (section.isConnected) postStatus.textContent = "Could not post. Your note is still here. Try again.";
    } finally {
      posting = submit.disabled = field.readOnly = false;
    }
  });

  older.addEventListener("click", () => load(true));
  retry.addEventListener("click", () => load());
  refreshers.add(load);
  load();
}

function refreshVisibleFeedback() {
  if (workspace.hidden || previews.hidden || document.visibilityState !== "visible") return;
  for (const refresh of refreshers) refresh();
}

document.addEventListener("project-previews-open", refreshVisibleFeedback);
document.addEventListener("visibilitychange", refreshVisibleFeedback);
document.querySelector("#lock").addEventListener("click", () => refreshers.clear());
setInterval(refreshVisibleFeedback, 20000);
