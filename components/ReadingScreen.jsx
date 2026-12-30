import { useEffect, useState } from "react";
import { DETAILS, detailState } from "@/lib/details";
import { scramble } from "@/lib/scramble";
import Globe from "./Globe";
import Button from "./ui/Button";
import Page from "./ui/Page";
import Tag, { toneOf } from "./ui/Tag";

const TICK = 50;
const isStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// How many letters are readable so far. It hurries to the end once the answer is here.
function useDecoded(length, done) {
  const [count, setCount] = useState(() => (isStill() ? length : 0));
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
  const shown = done ? DETAILS.length : Math.ceil((count / text.length) * DETAILS.length);
  // The sentence that is turning from signs into words. The last one stays.
  const part = parts.find((p) => p.end > count) ?? parts.at(-1);
  const read = Math.max(0, count - part.start);

  useEffect(() => {
    if (!done) return;
    // Long enough to see the result of every detail. Leaving the page stops it.
    const timer = setTimeout(onFinished, 2400);
    return () => clearTimeout(timer);
  }, [done, onFinished]);

  return (
    <Page className="py-6 text-center sm:py-8">
      <Globe />
      <h1 role="status" className="mt-5 text-lg font-bold">
        {done ? "Your brief is ready" : "Reading your message…"}
      </h1>
      <p aria-hidden="true" className="mx-auto mt-1 line-clamp-2 h-[2lh] max-w-2xl text-muted">
        {part.text.slice(0, read)}
        {scramble(part.text.slice(read), count)}
      </p>
      <div className="mx-auto mt-4 h-2 max-w-[488px] overflow-hidden bg-line">
        <div className={`h-full bg-progress ${done ? "w-full" : "slide w-1/2"}`} />
      </div>
      <ul className="mx-auto mt-6 flex min-h-46 max-w-3xl flex-wrap content-start justify-center gap-2 sm:min-h-26">
        {DETAILS.slice(0, shown).map((d, n) => {
          const state = done && detailState(d.key, items);
          return (
            <li key={d.key} className="reveal">
              {done ? (
                <Tag key="result" look={toneOf({ key: d.key, state })} className="reveal" style={{ animationDelay: `${n * 100}ms` }}>
                  {d.label}
                  <span className="sr-only">: {state}</span>
                </Tag>
              ) : (
                <span key="wait" className="inline-block bg-line px-1.5 text-[13px] leading-6 font-bold text-muted">
                  {d.label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {!done && (
        <>
          <Button look="outline" onClick={onCancel} className="max-sm:w-full">
            Cancel
          </Button>
          <p className="t-body-s mt-3 text-muted">Usually a few seconds. When the AI is busy it can take half a minute.</p>
        </>
      )}
    </Page>
  );
}
