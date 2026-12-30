"use client";
import { newId } from "@/lib/store";
import Button, { IconButton } from "../ui/Button";
import Field from "../ui/Field";
import Tag from "../ui/Tag";
import Section from "./Section";

export default function CustomQuestions({ questions, update }) {
  const add = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const [title, text] = [form.get("title").trim(), form.get("text").replace(/\s+/g, " ").trim()];
    if (!title || !text) return;
    update((b) => ({ customQuestions: [...b.customQuestions, { id: `q${newId()}`, title, text }] }));
    e.currentTarget.reset();
  };
  return (
    <Section id="custom" title="Your question" hint="Add your own question. It goes into the message to the client.">
      {questions.map((q) => (
        <li key={q.id} className="flex items-center justify-between gap-2 py-3.5">
          <div className="min-w-0">
            <Tag look="check">Good to know</Tag>
            <h3 className="font-bold">{q.title}</h3>
            <p className="t-body-s text-muted">{q.text}</p>
          </div>
          <IconButton
            icon="x"
            label={`Remove ${q.title}`}
            onClick={() => update((b) => ({ customQuestions: b.customQuestions.filter((x) => x.id !== q.id) }))}
          />
        </li>
      ))}
      <li className="pt-4">
        <form onSubmit={add} className="space-y-4">
          <Field name="title" label="Title" placeholder="Delivery area" required />
          <Field as="textarea" name="text" label="What do you want to ask?" placeholder="Will you deliver, or will customers collect?" required />
          <Button type="submit" look="outline" icon="plus" className="max-sm:w-full">
            Add to questions
          </Button>
        </form>
      </li>
    </Section>
  );
}
