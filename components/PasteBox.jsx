"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { lengthError, MAX_CHARS, READ_ERROR } from "@/lib/limits";
import { BAKERY } from "@/lib/sample";
import { splitMessage } from "@/lib/split";
import { createBrief } from "@/lib/store";
import ReadingScreen from "./ReadingScreen";
import Button from "./ui/Button";
import Field from "./ui/Field";

export default function PasteBox() {
  const router = useRouter();
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const [reading, setReading] = useState(null); // { parts, done }
  const request = useRef(null);

  const submit = async (e) => {
    e.preventDefault();
    const problem = lengthError(text);
    setError(problem);
    if (problem) return;

    const controller = new AbortController();
    request.current = controller;
    setReading({ parts: splitMessage(text), done: false });
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const id = createBrief(text, data);
      setReading({ parts: data.parts, done: true });
      // Long enough to see where each part went.
      setTimeout(() => router.push(`/brief/${id}`), 1200);
    } catch {
      if (controller.signal.aborted) return;
      setReading(null);
      setError(READ_ERROR);
    }
  };

  const cancel = () => {
    request.current.abort();
    setReading(null);
  };

  if (reading) return <ReadingScreen {...reading} onCancel={cancel} />;

  return (
    <form onSubmit={submit} className="max-w-3xl">
      <h1 className="text-4xl leading-tight sm:text-5xl">Know what your client really asked for.</h1>
      <p className="mt-4 mb-8 text-lg text-muted">
        Paste their message. See what is confirmed, what is unclear and what is missing, then ask them in one go.
      </p>
      <Field
        as="textarea"
        label="Your client’s message"
        rows={9}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setError(null);
        }}
        error={error}
        hint="The text goes to an AI service to be read. We keep no copy on our server."
      />
      <p className={`mt-1 text-sm ${text.length > MAX_CHARS ? "text-red-700" : "text-muted"}`}>
        {text.length.toLocaleString("en")} of 5,000 characters
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button type="submit">Create brief</Button>
        <Button
          look="quiet"
          onClick={() => {
            setText(BAKERY);
            setError(null);
          }}
        >
          Use a sample
        </Button>
      </div>
    </form>
  );
}
