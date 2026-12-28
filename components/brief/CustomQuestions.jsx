"use client";
import { newId } from "@/lib/store";
import Button, { IconButton } from "../ui/Button";
import Field from "../ui/Field";
import Section from "./Section";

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
    <Section id="custom" title="Custom request" hint="Add your own question. It goes into the message to the client.">
      {questions.map((q) => (
        <li key={q.id} className="flex items-start justify-between gap-4 border-b border-line py-5">
          <div className="min-w-0">
            <h3 className="t-body-m-strong">{q.text}</h3>
            <p className="t-body-s text-muted">{q.title}</p>
          </div>
          <IconButton
            icon="x"
            label={`Remove ${q.title}`}
            onClick={() => update((b) => ({ customQuestions: b.customQuestions.filter((x) => x.id !== q.id) }))}
          />
        </li>
      ))}
      <li className="mt-4">
        <form onSubmit={add} className="space-y-5 rounded-l-box rounded-r-[36px] bg-paper p-5 sm:p-7">
          <Field name="title" label="Title" placeholder="Delivery area" required />
          <Field name="text" label="What do you want to ask?" placeholder="Will you deliver, or will customers collect?" required />
          <Button type="submit" icon="plus" className="max-sm:w-full">
            Add to questions
          </Button>
        </form>
      </li>
    </Section>
  );
}
