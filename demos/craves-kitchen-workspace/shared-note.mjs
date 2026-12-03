import { requestProjectFiles } from "./workspace.mjs?v=7";

const workspace = document.querySelector("#workspace");
const dashboard = document.querySelector("#dashboard");
const notes = document.querySelector("#notes");
const form = document.querySelector("#shared-note-form");
const field = document.querySelector("#shared-note-body");
const save = document.querySelector("#save-shared-note");
const retry = document.querySelector("#retry-shared-note");
const status = document.querySelector("#shared-note-status");
const summary = document.querySelector("#shared-note-summary");
const conflict = document.querySelector("#shared-note-conflict");
const latest = document.querySelector("#shared-note-latest");
const initialSummary = summary.textContent;
let current = null;
let base = null;
let saving = false;
let reading = null;
let session = 0;

function hasDraft() {
  return base && field.value !== base.body;
}

function updateControls() {
  field.disabled = !base;
  field.readOnly = saving;
  save.disabled = saving || !hasDraft() || !conflict.hidden;
}

function applyNote(note) {
  current = note;
  summary.textContent = note.body || "No note yet. Add your feedback or next steps in Notes.";
  if (!hasDraft()) {
    base = note;
    field.value = note.body;
    conflict.hidden = true;
  } else if (base.revision !== note.revision) {
    if (conflict.hidden) status.textContent = "A newer note was saved. Your draft is still here.";
    latest.textContent = note.body || "The latest note is empty.";
    conflict.hidden = false;
  }
  updateControls();
}

async function refresh() {
  if (workspace.hidden || saving || reading) return;
  const currentSession = session;
  const request = requestProjectFiles("shared-note");
  reading = request;
  retry.hidden = true;
  if (!current) status.textContent = "Loading shared note…";
  try {
    const response = await request;
    if (!response.ok) throw new Error("Note unavailable");
    const { note } = await response.json();
    if (currentSession !== session || reading !== request) return;
    if (!current || status.textContent === "Could not load the shared note.") status.textContent = "";
    applyNote(note);
  } catch {
    if (currentSession === session && reading === request) {
      status.textContent = "Could not load the shared note.";
      retry.hidden = false;
    }
  } finally {
    if (reading === request) reading = null;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (save.disabled) return;
  const currentSession = session;
  const body = field.value;
  const revision = base.revision;
  reading = null;
  saving = true;
  updateControls();
  status.textContent = "Saving…";
  try {
    const response = await requestProjectFiles("save-shared-note", {}, { body, revision });
    if (!response.ok && response.status !== 409) throw new Error("Save failed");
    const { note } = await response.json();
    if (currentSession !== session) return;
    if (response.status === 409) {
      applyNote(note);
      return;
    }
    base = note;
    field.value = note.body;
    applyNote(note);
    status.textContent = "Note saved. It’s visible to everyone in the workspace.";
  } catch {
    if (currentSession === session) status.textContent = "Could not save. Your draft is still here. Try saving again.";
  } finally {
    if (currentSession === session) {
      saving = false;
      updateControls();
    }
  }
});

field.addEventListener("input", () => {
  if (!conflict.hidden && !hasDraft()) applyNote(current);
  updateControls();
});

document.querySelector("#shared-note-keep").addEventListener("click", () => {
  base = current;
  conflict.hidden = true;
  status.textContent = "Draft kept. Select Save note to share it.";
  updateControls();
  field.focus();
});
document.querySelector("#shared-note-reload").addEventListener("click", () => {
  base = current;
  field.value = current.body;
  conflict.hidden = true;
  status.textContent = "Showing the latest saved note.";
  updateControls();
  field.focus();
});

retry.addEventListener("click", refresh);
document.addEventListener("project-dashboard-open", refresh);
document.addEventListener("project-notes-open", refresh);

function refreshVisibleNote() {
  if (document.visibilityState === "visible" && (!dashboard.hidden || !notes.hidden)) refresh();
}
document.addEventListener("visibilitychange", refreshVisibleNote);
setInterval(refreshVisibleNote, 15000);

document.querySelector("#lock").addEventListener("click", () => {
  session++;
  current = base = reading = null;
  saving = false;
  field.value = status.textContent = latest.textContent = "";
  summary.textContent = initialSummary;
  retry.hidden = conflict.hidden = true;
  updateControls();
});
