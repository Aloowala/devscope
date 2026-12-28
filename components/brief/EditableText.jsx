"use client";
import { useState } from "react";
import Button from "../ui/Button";
import { inputClass } from "../ui/Field";

export default function EditableText({ label, value, onSave, children }) {
  const [draft, setDraft] = useState(null);
  if (draft === null) {
    return (
      <div className="flex flex-wrap items-center gap-x-2">
        {children}
        <Button look="quiet" className="text-sm print:hidden" aria-label={`Edit ${label}: ${value}`} onClick={() => setDraft(value)}>
          Edit
        </Button>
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
        className={`${inputClass} min-h-11 flex-1 basis-52`}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />
      <Button type="submit" look="outline">
        Save
      </Button>
      <Button look="quiet" onClick={() => setDraft(null)}>
        Cancel
      </Button>
    </form>
  );
}
