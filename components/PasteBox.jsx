"use client";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { lengthError, MAX_CHARS, READ_ERROR } from "@/lib/limits";
import { SAMPLES } from "@/lib/samples";
import { splitMessage } from "@/lib/split";
import { createBrief, takeDraft } from "@/lib/store";
import ReadingScreen from "./ReadingScreen";
import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Page from "./ui/Page";

export default function PasteBox() {
  const router = useRouter();
  const [text, setText] = useState(takeDraft);
  const [error, setError] = useState(null);
  const [reading, setReading] = useState(null); // { parts }, then also { id, items }
  const request = useRef(null);

  const finish = useCallback(() => router.push(`/brief/${reading.id}`), [router, reading]);

  const submit = async (e) => {
    e.preventDefault();
    const problem = lengthError(text);
    setError(problem);
    if (problem) return;

    const controller = new AbortController();
    request.current = controller;
    setReading({ parts: splitMessage(text) });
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
      setReading({ parts: data.parts, items: data.items, id });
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

  if (reading) return <ReadingScreen text={text} parts={reading.parts} items={reading.items} onCancel={cancel} onFinished={finish} />;

  const tooLong = text.length > MAX_CHARS;
  return (
    <Page className="py-8 sm:py-12">
      <div className="mx-auto max-w-[968px]">
        <h1 className="t-display-xl">Drop it in</h1>
        <p className="mt-2 mb-6 text-muted">Paste your client’s message. See what is clear, what is missing and what to ask.</p>
        <form onSubmit={submit} className="card">
          <label htmlFor="message" className="flex items-center gap-3 text-lg font-bold sm:text-[22px]">
            <Icon name="pencil" className="size-6" />
            Write the message
          </label>
          <textarea
            id="message"
            rows={11}
            placeholder="Type or paste what the client sent…"
            className="mt-3 block w-full resize-y py-2 text-base outline-offset-6"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "message-error" : undefined}
          />
          {error && (
            <p id="message-error" role="alert" className="mt-3 bg-must-bg px-3 py-2 font-bold text-must">
              {error}
            </p>
          )}
          <div role="group" aria-label="Try a sample" className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <span className="t-label mr-2 max-sm:w-full">Try a sample</span>
            {SAMPLES.map((sample) => (
              <Button
                key={sample.name}
                look={text === sample.text ? "primary" : "outline"}
                aria-pressed={text === sample.text}
                onClick={() => {
                  setText(sample.text);
                  setError(null);
                }}
              >
                {sample.name}
              </Button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className={`t-body-s mr-auto ${tooLong ? "font-bold text-must" : "text-muted"}`}>{text.length} / 5000</p>
            <Button type="submit" arrow className="max-sm:w-full">
              Check it
            </Button>
          </div>
        </form>
        <p className="t-body-s mt-4 text-muted">
          AI services read the text. Emails and phone numbers are hidden from them first. We keep no copy on our server.
        </p>
      </div>
    </Page>
  );
}
