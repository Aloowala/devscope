"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { setDraft } from "@/lib/store";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import Mark from "../ui/Mark";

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
  const router = useRouter();
  const [open, setOpen] = useState(false); // only phones close it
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
    <aside className="min-w-0 bg-black text-on-black max-lg:-mx-6 max-lg:px-6 max-lg:sm:-mx-16 max-lg:sm:px-16 lg:sticky lg:top-6 lg:-mr-(--bleed) lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto lg:rounded-l-box lg:py-9 lg:pr-(--bleed) lg:pl-9">
      <h2 className="t-heading-m max-lg:hidden">Client’s message</h2>
      <button
        type="button"
        className="t-label-m flex min-h-14 w-full items-center justify-between lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Client’s message
        <Icon name="chevron-down" className={`size-5 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`max-lg:pb-7 lg:mt-5 ${open ? "" : "max-lg:hidden"}`}>
        <p className="whitespace-pre-wrap">
          {all.map((p) => {
            const litItem = p.items.find((i) => i.id === lit);
            const proof = p.items.some((i) => i.state === "confirmed" && !i.answer);
            const unclear = p.items.some((i) => i.state === "unclear");
            const litLook = litItem?.state === "confirmed" ? "bg-ok text-black" : "bg-partial text-black";
            const look = litItem ? litLook : proof ? "text-ok" : unclear ? "text-partial" : "";
            return (
              <span
                key={p.start}
                ref={p === first ? litRef : undefined}
                data-lit={Boolean(litItem) || undefined}
                className={`${look} ${unclear ? "underline underline-offset-4" : ""}`}
              >
                {p.text}
              </span>
            );
          })}
        </p>
        <ul className="t-body-s mt-5 mb-6 space-y-3 text-on-black-muted">
          <li className="flex items-center gap-3">
            <Mark state="confirmed" /> Green words are clear and used as proof
          </li>
          <li className="flex items-center gap-3">
            <Mark state="unclear" /> Gold underlined words are only partly clear
          </li>
        </ul>
        <Button
          look="dark"
          small
          icon="pencil"
          onClick={() => {
            setDraft(text);
            router.push("/");
          }}
        >
          Edit message
        </Button>
      </div>
    </aside>
  );
}
