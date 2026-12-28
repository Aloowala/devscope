"use client";
import { useState } from "react";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";

export default function AnswerDialog({ item, update, onClose }) {
  const [text, setText] = useState(item.answer?.text ?? "");
  const [where, setWhere] = useState(item.answer?.where ?? "");
  const store = (change) => {
    update((b) => ({ items: b.items.map((i) => (i.id === item.id ? { ...i, ...change } : i)) }));
    onClose();
  };
  return (
    <Dialog title={item.question} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) store({ state: "confirmed", answer: { text: text.trim(), where: where.trim() } });
        }}
      >
        <Field as="textarea" rows={3} required label="The answer" value={text} onChange={(e) => setText(e.target.value)} />
        <Field label="Where did the client say it?" hint="For example: phone call, 28 December" value={where} onChange={(e) => setWhere(e.target.value)} />
        <div className="flex flex-wrap gap-3">
          <Button type="submit">Save answer</Button>
          <Button look="outline" onClick={onClose}>
            Cancel
          </Button>
          {item.answer && (
            <Button look="quiet" onClick={() => store({ state: item.quote ? "unclear" : "missing", answer: null })}>
              Remove answer
            </Button>
          )}
        </div>
      </form>
    </Dialog>
  );
}
