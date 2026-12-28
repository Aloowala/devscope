import { useEffect, useState } from "react";
import { DETAILS, detailState } from "@/lib/details";
import { scramble } from "@/lib/scramble";
import Button from "./ui/Button";
import Mark, { NAME, TONE } from "./ui/Mark";

const STEP = { confirmed: "Done", unclear: "Working", missing: "Waiting" };
const TICK = 50;

// How many letters are readable so far. It hurries to the end once the answer is here.
function useDecoded(length, done) {
  const [count, setCount] = useState(() => (matchMedia("(prefers-reduced-motion: reduce)").matches ? length : 0));
  const finished = count >= length;
  useEffect(() => {
    if (finished) return;
    const time = done ? 400 : Math.min(6000, Math.max(2500, length * 20));
    const timer = setInterval(() => setCount((n) => Math.min(length, n + Math.ceil((length * TICK) / time))), TICK);
    return () => clearInterval(timer);
  }, [length, done, finished]);
  return count;
}

export default function ReadingScreen({ text, parts, items, onCancel, onFinished }) {
  const done = Boolean(items);
  const count = useDecoded(text.length, done);
  const sentenceEnd = count < text.length ? (parts.find((p) => p.end > count)?.end ?? text.length) : count;
  const shown = done ? DETAILS.length : Math.ceil((count / text.length) * DETAILS.length);

  useEffect(() => {
    if (!done) return;
    // Long enough to see the result of every detail. Leaving the page stops it.
    const timer = setTimeout(onFinished, 2400);
    return () => clearTimeout(timer);
  }, [done, onFinished]);

  // The first two happen in the browser at once. The last two are done when the server answers.
  const steps = [
    ["Read the message", "confirmed"],
    ["Cut it into parts", "confirmed"],
    ["Check every quote", done ? "confirmed" : "unclear"],
    ["Find what is missing", done ? "confirmed" : "missing"],
  ];
  return (
    <div className="grid flex-1 max-lg:grid-rows-[auto_1fr] lg:grid-cols-[5fr_7fr]">
      <div className="flex flex-col justify-between gap-8 bg-black px-6 py-8 text-on-black sm:px-16 sm:py-14 lg:gap-12">
        <div className="max-lg:max-h-48 max-lg:overflow-hidden">
          <h2 className="t-heading-m mb-4 lg:mb-6">Client’s message</h2>
          <p className="sr-only">{text}</p>
          <p className="t-body-l whitespace-pre-wrap" aria-hidden="true">
            {text.slice(0, count)}
            <span className="text-gold">{scramble(text.slice(count, sentenceEnd), count)}</span>
            <span className="invisible">{text.slice(sentenceEnd)}</span>
          </p>
        </div>
        <ol className="space-y-2 lg:space-y-4" aria-live="polite">
          {steps.map(([name, state]) => (
            <li
              key={name}
              className={`flex items-center gap-3.5 ${state === "unclear" ? "font-semibold" : state === "missing" ? "text-on-black-muted" : ""}`}
            >
              <Mark state={state} label={STEP[state]} tone={state === "missing" ? "" : undefined} className={`h-[18px] w-[15px] ${state === "unclear" ? "animate-pulse" : ""}`} />
              {name}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col px-6 py-8 sm:px-16 sm:py-14">
        <h1 className="t-display-m">{done ? "Your brief is ready" : "Reading the message"}</h1>
        <p className="mt-3 mb-4 max-w-lg text-muted">We look for 12 details. Each one ends up confirmed, unclear or missing.</p>
        <ul>
          {DETAILS.slice(0, shown).map((d, n) => {
            const state = done && detailState(d.key, items);
            return (
              <li key={d.key} className="reveal flex items-center justify-between gap-6 border-b border-line py-2.5">
                <span className="t-body-m-strong">{d.label}</span>
                {done ? (
                  <span key="result" className={`reveal t-label-m flex items-center gap-3 ${TONE[state]}`} style={{ animationDelay: `${n * 100}ms` }}>
                    {NAME[state]}
                    <Mark state={state} label="" />
                  </span>
                ) : (
                  <span key="wait" className="animate-pulse text-muted">
                    Checking
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        {!done && (
          <div className="mt-auto flex items-center justify-between gap-6 pt-8">
            <p className="t-body-s text-muted">Usually a few seconds. When the AI is busy it can take half a minute.</p>
            <Button look="outline" small onClick={onCancel}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
