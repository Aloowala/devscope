"use client";
import { useEffect, useRef, useState } from "react";

// Cuts the message at every place where a quote starts or ends.
function pieces(text, items) {
  const quoted = items.filter((i) => i.quote);
  const cuts = [...new Set([0, text.length, ...quoted.flatMap((i) => [i.quote.start, i.quote.end])])].sort((a, b) => a - b);
  return cuts.slice(0, -1).map((start, n) => ({
    start,
    text: text.slice(start, cuts[n + 1]),
    items: quoted.filter((i) => i.quote.start <= start && i.quote.end >= cuts[n + 1]),
  }));
}

export default function ClientMessage({ text, items, lit }) {
  const [open, setOpen] = useState(true);
  const litRef = useRef(null);
  const [seen, setSeen] = useState(lit);
  if (lit !== seen) {
    setSeen(lit);
    setOpen(true);
  }
  useEffect(() => {
    if (lit) litRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [lit]);

  const all = pieces(text, items);
  const first = all.find((p) => p.items.some((i) => i.id === lit));
  return (
    <aside className="on-dark min-w-0 bg-black p-5 text-white lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Client’s message</h2>
        <button type="button" className="min-h-11 px-2 text-gold underline lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close" : "Open"}
        </button>
      </div>
      <p className={`mt-3 leading-relaxed whitespace-pre-wrap ${open ? "" : "hidden lg:block"}`}>
        {all.map((p) => {
          const isLit = p.items.some((i) => i.id === lit);
          const unclear = p.items.some((i) => i.state === "unclear");
          const look = isLit ? "bg-gold text-black" : p.items.length > 0 && !unclear ? "text-gold" : "";
          return (
            <span
              key={p.start}
              ref={p === first ? litRef : undefined}
              className={`${look} ${unclear ? "underline decoration-gold decoration-2 underline-offset-4" : ""}`}
            >
              {p.text}
            </span>
          );
        })}
      </p>
    </aside>
  );
}
