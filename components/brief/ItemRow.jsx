import Button, { IconButton } from "../ui/Button";
import Icon from "../ui/Icon";
import Tag, { toneOf } from "../ui/Tag";
import EditableText from "./EditableText";

// An open row shows what to ask the client. A confirmed row shows what the client wants.
export default function ItemRow({ item, lit, onQuote, onAnswer, onEdit, onRemove }) {
  const { answer, label } = item;
  const open = item.state !== "confirmed";
  const field = open ? "question" : "title";
  return (
    <li className={`flex py-3.5 ${item.after ? "border-l-4 border-l-progress pl-3" : ""}`}>
      <EditableText
        label={label}
        value={item[field]}
        onSave={answer ? undefined : (text) => onEdit({ [field]: text, edited: true })}
        above={<Tag look={toneOf(item)}>{label}</Tag>}
        below={
          <>
            {answer && <p className="t-body-s">{item.question}</p>}
            {item.after && !answer && <p className="t-body-s text-muted">Because the answer was “{item.after}”</p>}
            {answer && <p className="t-body-s text-muted">Added by you{answer.where && `. The client said it here: ${answer.where}`}</p>}
            {!answer && item.quote && (
              <button
                type="button"
                onClick={onQuote}
                aria-pressed={lit}
                aria-label={`Show in the message: ${item.quote.text}`}
                className="t-body-s min-h-11 text-left text-muted underline-offset-4 hover:text-ink hover:underline aria-pressed:text-ink aria-pressed:underline sm:min-h-8"
              >
                “{item.quote.text}”
              </button>
            )}
            {item.state === "unclear" && <p className="t-body-s">{item.reason}</p>}
            {item.edited && !answer && <p className="t-body-s text-muted">Edited by you</p>}
          </>
        }
        actions={
          <>
            {(open || answer) && (
              <Button look="outline" onClick={onAnswer} aria-label={`${open ? "Add" : "Change"} answer: ${item.question}`} className="max-sm:size-11 max-sm:min-h-0 max-sm:px-0">
                <span className="max-sm:hidden">{open ? "Add answer" : "Change answer"}</span>
                <Icon name={open ? "plus" : "pencil"} className="size-[18px] sm:hidden" />
              </Button>
            )}
            {onRemove && <IconButton icon="x" label={`Remove ${label}`} onClick={onRemove} />}
          </>
        }
      >
        <h3 className="font-bold">{answer ? answer.text : item[field]}</h3>
      </EditableText>
    </li>
  );
}
