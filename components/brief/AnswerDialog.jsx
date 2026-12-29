"use client";
import { useState } from "react";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import { ItemTag } from "../ui/Tag";

export default function AnswerDialog({ item, update, onClose }) {
  const [text, setText] = useState(item.answer?.text ?? "");
  const [where, setWhere] = useState(item.answer?.where ?? "");
  const store = (change) => {
    update((b) => ({ items: b.items.map((i) => (i.id === item.id ? { ...i, ...change } : i)) }));
    onClose();
  };
  const askInstead = () => (item.answer ? store({ state: item.quote ? "unclear" : "missing", answer: null }) : onClose());
  return (
    <Dialog title="Add answer" onClose={onClose}>
      <ItemTag item={{ ...item, state: "missing" }} />
      <p className="mt-1 text-lg font-bold">{item.question}</p>
      <p className="t-body-s mt-2 mb-5 text-muted">
        {item.quote ? "The client did not say this clearly." : "The client did not say this."} Add an answer only if they told you in a call or
        a message.
      </p>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) store({ state: "confirmed", answer: { text: text.trim(), where: where.trim() } });
        }}
      >
        <Field as="textarea" rows={3} required label="Client’s answer" value={text} onChange={(e) => setText(e.target.value)} />
        <Field label="Where did they say it?" placeholder="Phone call, 28 December" value={where} onChange={(e) => setWhere(e.target.value)} />
        <div className="flex flex-wrap gap-2 max-sm:flex-col">
          <Button type="submit">Save answer</Button>
          <Button look="outline" onClick={askInstead}>
            Ask the client instead
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
