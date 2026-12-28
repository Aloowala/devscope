import Button from "./ui/Button";
import Mark from "./ui/Mark";
import Tag from "./ui/Tag";

const SECTION = { features: "Main features", time: "Time", incomplete: "Incomplete", other: "Other" };

export default function ReadingScreen({ parts, done, onCancel }) {
  // The first two happen in the browser at once. The last two are done when the server answers.
  const steps = [
    ["Read the message", "confirmed"],
    ["Cut it into parts", "confirmed"],
    ["Check every quote", done ? "confirmed" : "unclear"],
    ["Find what is missing", done ? "confirmed" : "missing"],
  ];
  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <div>
        <h1 className="text-3xl">{done ? "Your brief is ready" : "Reading the message"}</h1>
        <ol className="my-6 space-y-3" aria-live="polite">
          {steps.map(([name, state]) => (
            <li key={name} className="flex items-center gap-3">
              <Mark state={state} label={{ confirmed: "Done", unclear: "Working", missing: "Waiting" }[state]} />
              {name}
            </li>
          ))}
        </ol>
        {!done && (
          <Button look="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
      <ul className="divide-y divide-white/15 bg-black p-5 text-white">
        {parts.map((p) => (
          <li key={p.id} className="flex flex-wrap items-start justify-between gap-2 py-3">
            <span className="min-w-0 flex-1 basis-60">{p.text}</span>
            {p.section && <Tag gold>{SECTION[p.section]}</Tag>}
          </li>
        ))}
      </ul>
    </div>
  );
}
