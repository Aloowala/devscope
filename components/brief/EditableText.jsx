"use client";
import { useState } from "react";
import Button, { IconButton } from "../ui/Button";
import { inputClass } from "../ui/Field";

// A row with words on the left and its buttons on one line at the right.
// The pencil opens a box as wide as the row that grows until every word is visible.
// `above` and `below` stay in view while editing. `next` puts the pencil right beside the words.
export default function EditableText({ label, value, onSave, next, above, below, actions, children }) {
  const [draft, setDraft] = useState(null);
  if (draft === null) {
    return (
      <div className={`flex min-w-0 items-center gap-2 ${next ? "" : "flex-1 justify-between"}`}>
        <div className="min-w-0">
          {above}
          {children}
          {below}
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {onSave && <IconButton icon="pencil" label={`Edit ${label}: ${value}`} className={next ? "-my-2.5" : ""} onClick={() => setDraft(value)} />}
          {actions}
        </div>
      </div>
    );
  }
  const save = (e) => {
    e.preventDefault();
    const text = draft.replace(/\s+/g, " ").trim();
    if (text && text !== value) onSave(text);
    setDraft(null);
  };
  const keys = (e) => {
    if (e.key === "Escape") setDraft(null);
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) save(e);
  };
  return (
    <div className={next ? "w-2xl max-w-full" : "min-w-0 flex-1"}>
      {above}
      <form onSubmit={save} className="my-2">
        <textarea
          autoFocus
          rows={3}
          aria-label={`Edit ${label}`}
          className={`${inputClass} field-sizing-content block resize-y font-bold outline-offset-0`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={(e) => e.target.setSelectionRange(value.length, value.length)}
          onKeyDown={keys}
        />
        <div className="mt-2 flex gap-2">
          <Button type="submit">Save</Button>
          <Button look="outline" onClick={() => setDraft(null)}>
            Cancel
          </Button>
        </div>
      </form>
      {below}
    </div>
  );
}
