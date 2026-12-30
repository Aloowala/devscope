"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import { statusLine } from "@/lib/details";
import { guessPreset, presetOf } from "@/lib/presets";
import Button from "../ui/Button";
import { toneOf } from "../ui/Tag";
import PresetDialog from "./PresetDialog";

const BAR = { ok: "bg-ok", must: "bg-must", check: "bg-progress" };

// The top of the brief. `boxes` holds [id, name, count, colour]; a press scrolls to that box.
export default function Overview({ brief, items, boxes, update, onBox }) {
  const [choosing, setChoosing] = useState(false);
  const kind = presetOf(brief.kind);
  const guessed = guessPreset(brief.messages[0].text);
  const status = statusLine(items);
  const tones = items.map(toneOf);
  return (
    <section aria-label="Overview" className="card">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-bold">
            {tones.filter((t) => t === "ok").length} of {items.length} clear
          </p>
          <p role="status" className={`font-bold ${status === "Ready to start" ? "text-ok" : "text-must"}`}>
            {status}
          </p>
        </div>
        <Button look="outline" onClick={() => setChoosing(true)} className="max-sm:w-full" aria-label={`Kind of project: ${kind.name}. Change`}>
          {kind.name}
          {brief.kind === guessed && <span className="bg-ok-bg px-1.5 text-[12px] text-ok normal-case">our guess</span>}
          <span aria-hidden="true">▾</span>
        </Button>
      </div>
      <div aria-hidden="true" className="mt-3 flex gap-1">
        {Object.keys(BAR).flatMap((tone) =>
          tones.filter((t) => t === tone).map((t, n) => <span key={t + n} className={`h-2.5 flex-1 ${BAR[tone]}`} />),
        )}
      </div>
      <nav aria-label="Go to" className="mt-3 grid grid-cols-2 gap-x-1 sm:flex sm:flex-wrap">
        {boxes.map(([id, name, count, colour]) => (
          <button
            key={id}
            type="button"
            onClick={() => onBox(id)}
            className={`t-label flex min-h-11 items-center justify-between gap-3 border-b-3 border-transparent px-2 text-left last:max-sm:col-span-2 hover:border-ink ${colour ?? ""}`}
          >
            {name} <span className="shrink-0">{count}</span>
          </button>
        ))}
      </nav>
      {choosing && (
        <PresetDialog
          brief={brief}
          guessed={guessed}
          update={update}
          onClose={() => setChoosing(false)}
          onOwn={() => {
            flushSync(() => setChoosing(false)); // the pop-up gives the focus back before the box takes it
            onBox("custom");
          }}
        />
      )}
    </section>
  );
}
