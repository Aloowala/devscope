import Button from "./ui/Button";
import Icon from "./ui/Icon";
import Mark from "./ui/Mark";

const SECTION = { features: "Main features", time: "Time", incomplete: "Incomplete requests", other: "Other" };
const STEP = { confirmed: "Done", unclear: "Working", missing: "Waiting" };

export default function ReadingScreen({ text, parts, done, onCancel }) {
  // The first two happen in the browser at once. The last two are done when the server answers.
  const steps = [
    ["Read the message", "confirmed"],
    ["Cut it into parts", "confirmed"],
    ["Check every quote", done ? "confirmed" : "unclear"],
    ["Find what is missing", done ? "confirmed" : "missing"],
  ];
  return (
    <div className="grid flex-1 lg:grid-cols-[5fr_7fr]">
      <div className="flex flex-col justify-between gap-12 bg-black px-6 py-8 text-on-black sm:px-16 sm:py-14">
        <div className="max-lg:hidden">
          <h2 className="t-heading-m mb-6">Client’s message</h2>
          <p className="t-body-l whitespace-pre-wrap">{text}</p>
        </div>
        <ol className="space-y-4" aria-live="polite">
          {steps.map(([name, state]) => (
            <li
              key={name}
              className={`flex items-center gap-3.5 ${state === "unclear" ? "font-semibold" : state === "missing" ? "text-on-black-muted" : ""}`}
            >
              <Mark state={state} label={STEP[state]} />
              {name}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex flex-col px-6 py-8 sm:px-16 sm:py-14">
        <h1 className="t-display-m">{done ? "Your brief is ready" : "Cutting the message into parts"}</h1>
        <p className="mt-3 mb-6 max-w-lg text-muted">
          Each part goes to its own section. A part with no matching words in the message is not used.
        </p>
        <ul>
          {parts.map((p) => (
            <li key={p.id} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[2fr_1fr] sm:items-center">
              <span className="min-w-0 text-deepgold max-sm:order-1">“{p.text}”</span>
              <span className={`flex items-center gap-3 ${p.section ? "t-body-m-strong" : "text-muted"}`}>
                <Icon name={p.section ? "check" : "clock"} />
                {p.section ? SECTION[p.section] : "Checking"}
              </span>
            </li>
          ))}
        </ul>
        {!done && (
          <div className="mt-auto flex items-center justify-between pt-8">
            <p className="t-body-s text-muted">This takes a few seconds.</p>
            <Button look="outline" small onClick={onCancel}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
