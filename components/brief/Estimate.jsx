"use client";
import { IconButton } from "../ui/Button";

export default function Estimate({ days, update }) {
  const set = (n) => update(() => ({ estimateDays: n >= 0 ? n : null }));
  return (
    <li className="flex flex-wrap items-center gap-3 py-3.5">
      <div className="min-w-0 flex-1 basis-52">
        <h3 className="font-bold">Your own estimate</h3>
        <p className="t-body-s text-muted">Only you see this. It is never put in the message.</p>
      </div>
      <div className="flex items-center border-2 border-ink has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-3">
        <IconButton icon="minus" label="One day less" disabled={!days} onClick={() => set(Math.max(0, days - 1))} />
        <label className="flex items-center font-bold">
          <span className="sr-only">Your own estimate in days</span>
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="0"
            className="h-11 w-14 [appearance:textfield] pr-1.5 text-right text-base outline-none [&::-webkit-inner-spin-button]:appearance-none"
            value={days ?? ""}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
          <span>days</span>
        </label>
        <IconButton icon="plus" label="One day more" onClick={() => set((days ?? 0) + 1)} />
      </div>
    </li>
  );
}
