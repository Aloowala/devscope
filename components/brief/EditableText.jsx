"use client";
import { useState } from "react";
import Button, { IconButton } from "../ui/Button";
import { inputClass } from "../ui/Field";

export default function EditableText({ label, value, onSave, children }) {
  const [draft, setDraft] = useState(null);
  if (draft === null) {
    return (
      <div className="flex min-w-0 items-start gap-1">
        <div className="min-w-0">{children}</div>
        <IconButton icon="pencil" label={`Edit ${label}: ${value}`} className="-my-2" onClick={() => setDraft(value)} />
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
    <form onSubmit={save} onKeyDown={(e) => e.key === "Escape" && setDraft(null)} className="flex flex-wrap items-center gap-2">
      <input
        autoFocus
        aria-label={`Edit ${label}`}
        className={`${inputClass} min-w-0 flex-1 basis-52`}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <Button type="submit" small>
        Save
      </Button>
      <Button look="quiet" small onClick={() => setDraft(null)}>
        Cancel
      </Button>
    </form>
  );
}
