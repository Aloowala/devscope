"use client";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { lengthError, MAX_CHARS, READ_ERROR } from "@/lib/limits";
import { BAKERY } from "@/lib/sample";
import { splitMessage } from "@/lib/split";
import { createBrief, takeDraft } from "@/lib/store";
import ReadingScreen from "./ReadingScreen";
import Button from "./ui/Button";
import Field from "./ui/Field";
import Icon from "./ui/Icon";
import Mark from "./ui/Mark";
import Page from "./ui/Page";

export default function PasteBox({ children }) {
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

  return (
    <>
      <Page className="grid items-center pt-8 sm:py-18 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
        <div className="pb-8">
          <h1 className="t-display-xl"><span className="block">Paste the message.</span> Send the right questions.</h1>
          <p className="t-body-l mt-6 text-muted">
            BriefReady reads your client’s message and shows what they said, what is unclear and what they forgot. Then it writes the email
            back.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-2.5">
            <Mark state="confirmed" label="" />
            <strong className="t-body-m-strong">No quote, no Confirmed.</strong>
            <span className="text-muted">We never guess a detail.</span>
          </p>
        </div>
        <form
          onSubmit={submit}
          className="bg-black py-8 text-on-black max-lg:-mx-6 max-lg:px-6 max-lg:sm:-mx-16 max-lg:sm:px-16 lg:-mr-(--bleed) lg:rounded-l-box lg:py-11 lg:pr-(--bleed) lg:pl-11"
        >
          <Field
            as="textarea"
            dark
            label={<span className="t-heading-m">Your client’s message</span>}
            rows={11}
            className="sm:p-6 sm:text-[19px] sm:leading-[30px]"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
            error={error}
          />
          <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:flex-col max-sm:items-stretch">
            <Button type="submit" look="gold">
              Create brief
            </Button>
            <Button
              look="dark"
              onClick={() => {
                setText(BAKERY);
                setError(null);
              }}
            >
              Use a sample
            </Button>
            <p className={`t-body-s sm:ml-auto ${text.length > MAX_CHARS ? "text-red-300" : "text-on-black-muted"}`}>
              {text.length.toLocaleString("en")} of 5,000 characters
            </p>
          </div>
          <p className="t-body-s mt-6 flex gap-2.5 text-on-black-muted">
            <Icon name="info" />
            An AI service reads the text. Emails and phone numbers are hidden from it first. We keep no copy on our server.
          </p>
        </form>
      </Page>
      {children}
    </>
  );
}
