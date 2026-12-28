"use client";
import { IconButton } from "../ui/Button";
import Icon from "../ui/Icon";

export default function Estimate({ days, update }) {
  const set = (n) => update(() => ({ estimateDays: n >= 0 ? n : null }));
  return (
    <li className="flex flex-wrap items-center gap-4 border-b border-line py-5">
      <Icon name="clock" className="size-[18px] self-start mt-1" />
      <div className="min-w-0 flex-1 basis-40">
        <h3 className="t-body-m-strong">Your own estimate</h3>
        <p className="t-body-s text-muted">Only you see this. It is never put in the message.</p>
      </div>
      <div className="flex items-center rounded-box border border-line focus-within:border-ink max-sm:w-full max-sm:justify-between">
        <IconButton icon="minus" label="One day less" disabled={!days} onClick={() => set(Math.max(0, days - 1))} />
        <label className="flex items-center">
          <span className="sr-only">Your own estimate in days</span>
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="0"
            className="t-body-m-strong h-11 w-14 [appearance:textfield] bg-transparent pr-1.5 text-right outline-none [&::-webkit-inner-spin-button]:appearance-none"
            value={days ?? ""}
            onChange={(e) => set(e.target.valueAsNumber)}
          />
          <span className="t-body-m-strong">days</span>
        </label>
        <IconButton icon="plus" label="One day more" onClick={() => set((days ?? 0) + 1)} />
      </div>
    </li>
  );
}
