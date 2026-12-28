"use client";
import { newId } from "@/lib/store";
import Button from "../ui/Button";
import Field from "../ui/Field";

export default function CustomQuestions({ questions, update }) {
  const add = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const [title, text] = [form.get("title").trim(), form.get("text").trim()];
    if (!title || !text) return;
    update((b) => ({ customQuestions: [...b.customQuestions, { id: `q${newId()}`, title, text }] }));
    e.currentTarget.reset();
  };
  return (
    <section>
      <h2 className="mb-2 text-2xl">Custom request</h2>
      <div className="border border-line bg-white">
        <ul className="divide-y divide-line">
          {questions.map((q) => (
            <li key={q.id} className="flex items-start justify-between gap-3 p-4">
              <div className="min-w-0">
                <h3 className="text-lg">{q.title}</h3>
                <p className="text-muted">Ask: {q.text}</p>
              </div>
              <Button
                look="quiet"
                aria-label={`Remove ${q.title}`}
                onClick={() => update((b) => ({ customQuestions: b.customQuestions.filter((x) => x.id !== q.id) }))}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
        <form onSubmit={add} className="space-y-3 border-t border-line p-4">
          <Field name="title" label="Title" required />
          <Field name="text" label="Question for the client" required />
          <Button type="submit" look="outline">
            Add question
          </Button>
        </form>
      </div>
    </section>
  );
}
