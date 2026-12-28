import { detailOf } from "@/lib/details";
import Button from "../ui/Button";
import Mark from "../ui/Mark";
import Tag, { PriorityTag } from "../ui/Tag";
import EditableText from "./EditableText";

// `asQuestion` shows what to ask the client. Without it the row shows what the client wants.
export default function ItemRow({ item, asQuestion, lit, onQuote, onAnswer, onEdit }) {
  const { label, must } = detailOf(item.key);
  const open = item.state !== "confirmed";
  const field = asQuestion ? "question" : "title";
  return (
    <li className="flex gap-4 border-b border-line py-5">
      <Mark state={item.state} className="mt-1 h-[18px] w-[15px]" />
      <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-4 gap-y-3 sm:flex-nowrap">
        <div className="min-w-0 basis-full sm:basis-auto sm:grow">
          <EditableText label={label} value={item[field]} onSave={(text) => onEdit({ [field]: text, edited: true })}>
            <h3 className="t-body-m-strong">
              {!asQuestion && `${label}: `}
              {item.answer ? item.answer.text : item[field]}
            </h3>
          </EditableText>
          {item.answer ? (
            <p className="t-body-s text-muted">Added by you{item.answer.where && `. The client said it here: ${item.answer.where}`}</p>
          ) : item.quote ? (
            <button
              type="button"
              onClick={onQuote}
              aria-pressed={lit}
              aria-label={`Show in the message: ${item.quote.text}`}
              className={`t-body-s min-h-11 text-left ${open ? "text-deepgold" : "text-ok"} underline-offset-4 hover:underline aria-pressed:underline`}
            >
              “{item.quote.text}”
            </button>
          ) : (
            <p className="t-body-s text-muted">{label}</p>
          )}
          {item.state === "unclear" && <p className="t-body-s">{item.reason}</p>}
          {item.edited && !item.answer && (
            <p className="mt-2">
              <Tag look="soft">Edited by you</Tag>
            </p>
          )}
        </div>
        {asQuestion && (
          <span className="shrink-0 sm:mt-1">
            <PriorityTag must={must} />
          </span>
        )}
        {(open || item.answer) && (
          <Button look="outline" small onClick={onAnswer} aria-label={`${open ? "Add" : "Change"} answer: ${label}`}>
            {open ? "Add answer" : "Change answer"}
          </Button>
        )}
      </div>
    </li>
  );
}
