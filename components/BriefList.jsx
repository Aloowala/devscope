"use client";
import { useState } from "react";
import { statusLine } from "@/lib/details";
import { deleteBrief, updateBrief, useBriefs, useSavingBlocked } from "@/lib/store";
import EditableText from "./brief/EditableText";
import Button, { IconButton } from "./ui/Button";
import Dialog from "./ui/Dialog";
import { TwelveMarks } from "./ui/Mark";

export default function BriefList() {
  const briefs = useBriefs();
  const blocked = useSavingBlocked();
  const [deleting, setDeleting] = useState(null);

  if (!briefs) return <p className="text-muted">Opening your briefs…</p>;
  if (briefs.length === 0) {
    return <p className="border-t border-line pt-8">No briefs yet. Paste a client message to make the first one.</p>;
  }
  return (
    <>
      {blocked && <p className="mb-4 rounded-box bg-softgold px-4 py-3 text-deepgold">These briefs will be lost when you close the page.</p>}
      <ul>
        {briefs.map((b) => (
          <li key={b.id} className="grid gap-x-8 gap-y-4 border-b border-line py-6 md:grid-cols-[1fr_auto_auto] md:items-center">
            <div className="min-w-0">
              <EditableText label="name of the brief" value={b.title} onSave={(title) => updateBrief(b.id, () => ({ title }))}>
                <h2 className="t-heading-m">{b.title}</h2>
              </EditableText>
              <p className="t-body-s mt-1 text-muted">
                Made {new Date(b.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <div className="space-y-2 md:w-72">
              <TwelveMarks items={b.items} />
              <p className="t-body-s text-muted">{statusLine(b.items)}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button look="outline" small href={`/brief/${b.id}`} aria-label={`Open brief: ${b.title}`}>
                Open brief
              </Button>
              <IconButton icon="x" label={`Delete ${b.title}`} onClick={() => setDeleting(b)} />
            </div>
          </li>
        ))}
      </ul>
      {deleting && (
        <Dialog title="Delete this brief?" onClose={() => setDeleting(null)}>
          <p className="mb-6 text-muted">“{deleting.title}” is saved only in this browser. You cannot get it back.</p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => {
                deleteBrief(deleting.id);
                setDeleting(null);
              }}
            >
              Delete brief
            </Button>
            <Button look="quiet" onClick={() => setDeleting(null)}>
              Keep it
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
