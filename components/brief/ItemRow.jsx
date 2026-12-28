import { detailOf } from "@/lib/details";
import Button from "../ui/Button";
import Mark from "../ui/Mark";
import Tag from "../ui/Tag";
import EditableText from "./EditableText";

export default function ItemRow({ item, lit, onQuote, onAnswer, onTitle }) {
  const { label, must } = detailOf(item.key);
  const open = item.state !== "confirmed";
  return (
    <li className="flex gap-3 p-4">
      <span className="flex h-11 items-center">
        <Mark state={item.state} />
      </span>
      <div className="min-w-0 flex-1 space-y-2">
        <EditableText label={label} value={item.title} onSave={onTitle}>
          <h3 className="text-lg">{item.title}</h3>
        </EditableText>
        {item.answer ? (
          <p>
            {item.answer.text}
            <span className="block text-sm text-muted">
              Added by you{item.answer.where && `. The client said it here: ${item.answer.where}`}
            </span>
          </p>
        ) : (
          item.quote && (
            <button
              type="button"
              onClick={onQuote}
              aria-pressed={lit}
              aria-label={`Show in the message: ${item.quote.text}`}
              className="min-h-11 border-l-4 border-gold bg-softgold px-3 py-2 text-left text-deepgold hover:underline"
            >
              “{item.quote.text}”
            </button>
          )
        )}
        {item.state === "unclear" && <p>{item.reason}</p>}
        {open && <p className="text-muted">Ask: {item.question}</p>}
        <div className="flex flex-wrap items-center gap-2">
          {item.title !== label && <Tag>{label}</Tag>}
          {open && <Tag gold={must}>{must ? "Must ask" : "Good to know"}</Tag>}
          {item.edited && <Tag>Edited by you</Tag>}
          {(open || item.answer) && (
            <Button look="quiet" onClick={onAnswer} aria-label={`${open ? "Add" : "Change"} answer: ${label}`}>
              {open ? "Add answer" : "Change answer"}
            </Button>
          )}
        </div>
      </div>
    </li>
  );
}
