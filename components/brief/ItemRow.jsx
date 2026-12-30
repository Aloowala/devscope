import { detailOf } from "@/lib/details";
import Button from "../ui/Button";
import Icon from "../ui/Icon";
import { ItemTag } from "../ui/Tag";
import EditableText from "./EditableText";

// An open row shows what to ask the client. A confirmed row shows what the client wants.
export default function ItemRow({ item, lit, onQuote, onAnswer, onEdit }) {
  const { label } = detailOf(item.key);
  const { answer } = item;
  const open = item.state !== "confirmed";
  const field = open ? "question" : "title";
  return (
    <li className="flex py-3.5">
      <EditableText
        label={label}
        value={item[field]}
        onSave={answer ? undefined : (text) => onEdit({ [field]: text, edited: true })}
        above={<ItemTag item={item} />}
        below={
          <>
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
          (open || answer) && (
            <Button look="outline" onClick={onAnswer} aria-label={`${open ? "Add" : "Change"} answer: ${label}`} className="max-sm:size-11 max-sm:min-h-0 max-sm:px-0">
              <span className="max-sm:hidden">{open ? "Add answer" : "Change answer"}</span>
              <Icon name={open ? "plus" : "pencil"} className="size-[18px] sm:hidden" />
            </Button>
          )
        }
      >
        <h3 className="font-bold">
          {(answer || !open) && `${label}: `}
          {answer ? answer.text : item[field]}
        </h3>
      </EditableText>
    </li>
  );
}
