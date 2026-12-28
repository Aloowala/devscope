"use client";
import Field from "../ui/Field";

export default function Estimate({ days, update }) {
  return (
    <section className="max-w-xs">
      <Field
        type="number"
        min="0"
        step="0.5"
        inputMode="decimal"
        label="Your own estimate, in days"
        hint="Only you see this. It is never put in the message."
        defaultValue={days ?? ""}
        onChange={(e) => {
          const n = e.target.valueAsNumber;
          update(() => ({ estimateDays: n >= 0 ? n : null }));
        }}
      />
    </section>
  );
}
