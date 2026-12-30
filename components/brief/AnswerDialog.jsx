"use client";
import { useState } from "react";
import { patchItem } from "@/lib/presets";
import Button from "../ui/Button";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import Tag, { toneOf } from "../ui/Tag";

export default function AnswerDialog({ item, update, onClose }) {
  const [text, setText] = useState(item.answer?.text ?? "");
  const [where, setWhere] = useState(item.answer?.where ?? "");
  const store = (change) => {
    update(patchItem(item, change));
    onClose();
  };
  const askInstead = () => (item.answer ? store({ state: item.quote ? "unclear" : "missing", answer: null }) : onClose());
  const ask = item.options?.find((o) => o.text === text.trim())?.ask;
  return (
    <Dialog title={item.answer ? "Change answer" : "Add answer"} onClose={onClose}>
      <Tag look={toneOf({ ...item, state: "missing" })}>{item.label}</Tag>
      <p className="mt-1 text-lg font-bold">{item.question}</p>
      <p className="t-body-s mt-2 mb-5 text-muted">
        {item.extra ? "" : item.quote ? "The client did not say this clearly. " : "The client did not say this. "}Add an answer only if they told you in a call or
        a message.
      </p>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) store({ state: "confirmed", answer: { text: text.trim(), where: where.trim() } });
        }}
      >
        {item.options && (
          <div role="group" aria-label="Quick answers" className="flex flex-wrap gap-2">
            {item.options.map((o) => (
              <Button key={o.text} look={text === o.text ? "primary" : "outline"} aria-pressed={text === o.text} onClick={() => setText(o.text)}>
                {o.text}
              </Button>
            ))}
          </div>
        )}
        <Field as="textarea" rows={3} required label={item.options ? "Or write the client’s answer" : "Client’s answer"} value={text} onChange={(e) => setText(e.target.value)} />
        {ask && (
          <div className="reveal bg-check-bg p-3">
            <p className="font-bold text-check">This answer brings {ask.length === 1 ? "one more question" : "more questions"}:</p>
            <ul className="t-body-s list-disc pl-5">
              {ask.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        )}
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
