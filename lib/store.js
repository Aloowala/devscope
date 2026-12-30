import { useSyncExternalStore } from "react";
import { guessPreset } from "./presets.js";

// Briefs live in this browser only. `memory` keeps the site working when saving is blocked.
const PREFIX = "briefready:";
const memory = new Map();
const listeners = new Set();
let blocked = false;
let list = null;

function changed() {
  list = null;
  listeners.forEach((l) => l());
}

function onOtherTab(e) {
  if (e.key === null) memory.clear();
  else if (e.key.startsWith(PREFIX)) memory.delete(e.key.slice(PREFIX.length));
  else return;
  changed();
}

function subscribe(listener) {
  if (listeners.size === 0) window.addEventListener("storage", onOtherTab);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onOtherTab);
  };
}

function getBrief(id) {
  if (!memory.has(id)) {
    try {
      const brief = JSON.parse(localStorage.getItem(PREFIX + id));
      if (brief?.version === 1) memory.set(id, brief);
    } catch {
      // Blocked storage or a broken entry: the brief is simply not here.
    }
  }
  return memory.get(id) ?? null;
}

function listBriefs() {
  if (list) return list;
  const ids = new Set(memory.keys());
  try {
    for (const key of Object.keys(localStorage)) if (key.startsWith(PREFIX)) ids.add(key.slice(PREFIX.length));
  } catch {
    // Blocked storage: only the briefs in memory.
  }
  list = [...ids].map(getBrief).filter(Boolean).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return list;
}

function save(brief) {
  memory.set(brief.id, brief);
  try {
    localStorage.setItem(PREFIX + brief.id, JSON.stringify(brief));
    blocked = false;
  } catch {
    blocked = true;
  }
  changed();
}

// "Edit message" takes the text back to the paste page.
let draft = "";
export const setDraft = (text) => {
  draft = text;
};
export const takeDraft = () => draft;

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function createBrief(text, { title, parts, items, deliverables, basic = false }) {
  const now = new Date().toISOString();
  const brief = {
    version: 1,
    id: newId(),
    title,
    createdAt: now,
    updatedAt: now,
    messages: [{ id: "m1", kind: "request", text, lang: "en", textEn: null }],
    parts,
    items,
    deliverables,
    basic, // true when no AI could read the message
    kind: guessPreset(text), // the kind of project. Older briefs have none and count as Basic
    skip: [], // ids of preset questions the developer switched off
    extra: {}, // answers and edits for questions that did not come from the message
    customQuestions: [],
    estimateDays: null,
    contradictions: [],
    outgoing: { to: "", subject: "", body: "", lang: "en", edited: false, off: [], note: "" },
  };
  save(brief);
  draft = "";
  return brief.id;
}

export function updateBrief(id, change) {
  const brief = getBrief(id);
  if (brief) save({ ...brief, ...change(brief), updatedAt: new Date().toISOString() });
}

export function deleteBrief(id) {
  memory.delete(id);
  try {
    localStorage.removeItem(PREFIX + id);
  } catch {
    // Blocked storage: it was only in memory.
  }
  changed();
}

// The developer's own email address, for the From line. It stays in this browser too.
const SENDER = "briefready-sender";
let sender;
function getSender() {
  if (sender === undefined) {
    try {
      sender = localStorage.getItem(SENDER) ?? "";
    } catch {
      sender = "";
    }
  }
  return sender;
}
export function setSender(email) {
  sender = email;
  try {
    localStorage.setItem(SENDER, email);
  } catch {
    // Blocked storage: it is remembered until the page closes.
  }
  changed();
}
export const useSender = () => useSyncExternalStore(subscribe, getSender, () => "");

// undefined while the page loads, null when the brief is not on this device.
export const useBrief = (id) => useSyncExternalStore(subscribe, () => getBrief(id), () => undefined);
export const useBriefs = () => useSyncExternalStore(subscribe, listBriefs, () => undefined);
export const useSavingBlocked = () => useSyncExternalStore(subscribe, () => blocked, () => false);
