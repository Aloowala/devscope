import { DETAILS, detailState } from "@/lib/details";

const NAME = { confirmed: "Confirmed", unclear: "Unclear", missing: "Missing" };

// Full, half or empty circle.
export default function Mark({ state, label = NAME[state] }) {
  return (
    <svg viewBox="0 0 20 20" className="size-5 shrink-0" role="img" aria-label={label}>
      <title>{label}</title>
      <circle cx="10" cy="10" r="8" fill={state === "confirmed" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" />
      {state === "unclear" && <path d="M10 2a8 8 0 0 0 0 16z" fill="currentColor" />}
    </svg>
  );
}

export function TwelveMarks({ items }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {DETAILS.map((d) => {
        const state = detailState(d.key, items);
        return <Mark key={d.key} state={state} label={`${d.label}: ${NAME[state]}`} />;
      })}
    </div>
  );
}
