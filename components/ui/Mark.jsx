import { DETAILS, detailState } from "@/lib/details";

const NAME = { confirmed: "Confirmed", unclear: "Unclear", missing: "Missing" };
const ORDER = ["confirmed", "unclear", "missing"];

// Shapes copied from docs/design/marks: full, half, empty.
export default function Mark({ state, label = NAME[state], className = "h-[18px] w-[15px]" }) {
  return (
    <svg viewBox="0 0 15 18" className={`shrink-0 ${className}`} role="img" aria-label={label}>
      <title>{label}</title>
      {state === "unclear" && <path d="M1 1H8.2A5.8 5.8 0 0 1 14 6.8V9H1Z" fill="currentColor" />}
      <path
        d="M1 1H8.2A5.8 5.8 0 0 1 14 6.8V11.2A5.8 5.8 0 0 1 8.2 17H1Z"
        fill={state === "confirmed" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TwelveMarks({ items }) {
  const marks = DETAILS.map((d) => ({ ...d, state: detailState(d.key, items) }));
  marks.sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state));
  return (
    <div className="flex gap-2">
      {marks.map((d) => (
        <Mark key={d.key} state={d.state} label={`${d.label}: ${NAME[d.state]}`} />
      ))}
    </div>
  );
}
