"use client";
import { useState } from "react";
import Button, { IconButton } from "../ui/Button";
import { inputClass } from "../ui/Field";

// `next` puts the pencil beside the words. Without it the pencil goes to the right side of the row.
export default function EditableText({ label, value, onSave, next, children }) {
  const [draft, setDraft] = useState(null);
  if (draft === null) {
    return (
      <div className={`flex min-w-0 items-center gap-2 ${next ? "" : "justify-between"}`}>
        <div className="min-w-0">{children}</div>
        <IconButton icon="pencil" label={`Edit ${label}: ${value}`} className="-my-2.5" onClick={() => setDraft(value)} />
      </div>
    );
  }
  const save = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (text && text !== value) onSave(text);
    setDraft(null);
  };
  return (
    <form onSubmit={save} onKeyDown={(e) => e.key === "Escape" && setDraft(null)} className="my-1 flex flex-wrap items-center gap-2">
      <input
        autoFocus
        aria-label={`Edit ${label}`}
        className={`${inputClass} min-w-0 flex-1 basis-52`}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <Button type="submit">Save</Button>
      <Button look="quiet" onClick={() => setDraft(null)}>
        Cancel
      </Button>
    </form>
  );
}
