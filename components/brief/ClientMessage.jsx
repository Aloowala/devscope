"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { setDraft } from "@/lib/store";
import Button from "../ui/Button";
import { toneOf } from "../ui/Tag";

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

const LOOK = {
  must: ["text-must font-bold underline underline-offset-4", "bg-must text-white font-bold"],
  check: ["text-check font-bold underline underline-offset-4", "bg-check text-white font-bold"],
  ok: ["text-ok font-bold", "bg-ok text-white font-bold"],
};

export default function ClientMessage({ text, items, lit, className }) {
  const router = useRouter();
  const litRef = useRef(null);
  useEffect(() => {
    if (lit) litRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [lit]);

  const all = pieces(text, items);
  const first = all.find((p) => p.items.some((i) => i.id === lit));
  return (
    <aside className={`card min-w-0 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto ${className}`}>
      <h2 className="font-bold">Client message</h2>
      <p className="t-body-s mt-2 whitespace-pre-wrap">
        {all.map((p) => {
          const litItem = p.items.find((i) => i.id === lit);
          // The same words can prove one detail and leave another one open. The most urgent colour wins.
          const tones = p.items.filter((i) => !i.answer).map(toneOf);
          const tone = litItem ? toneOf(litItem) : Object.keys(LOOK).find((t) => tones.includes(t));
          return (
            <span
              key={p.start}
              ref={p === first ? litRef : undefined}
              data-lit={Boolean(litItem) || undefined}
              className={tone && LOOK[tone][litItem ? 1 : 0]}
            >
              {p.text}
            </span>
          );
        })}
      </p>
      <p className="t-body-s mt-4 border-t border-line pt-3 text-muted">Green words are clear. Underlined words need an answer.</p>
      <Button
        look="outline"
        icon="pencil"
        className="mt-4"
        onClick={() => {
          setDraft(text);
          router.push("/");
        }}
      >
        Edit message
      </Button>
    </aside>
  );
}
