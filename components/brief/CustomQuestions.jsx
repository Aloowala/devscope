"use client";
import { newId } from "@/lib/store";
import Button from "../ui/Button";
import Field from "../ui/Field";
import Section from "./Section";

export default function CustomQuestions({ update, children }) {
  const add = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const [title, text] = [form.get("title").trim(), form.get("text").replace(/\s+/g, " ").trim()];
    if (!title || !text) return;
    update((b) => ({ customQuestions: [...b.customQuestions, { id: `q${newId()}`, title, text }] }));
    e.currentTarget.reset();
  };
  return (
    <Section id="custom" title="Your questions" hint="Add your own question. It goes into the message to the client.">
      {children}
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
