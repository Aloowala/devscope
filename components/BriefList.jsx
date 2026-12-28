"use client";
import Link from "next/link";
import { useState } from "react";
import { statusLine } from "@/lib/details";
import { deleteBrief, updateBrief, useBriefs, useSavingBlocked } from "@/lib/store";
import EditableText from "./brief/EditableText";
import Button from "./ui/Button";
import Dialog from "./ui/Dialog";
import { TwelveMarks } from "./ui/Mark";

export default function BriefList() {
  const briefs = useBriefs();
  const blocked = useSavingBlocked();
  const [deleting, setDeleting] = useState(null);

  if (!briefs) return <p className="text-muted">Opening your briefs…</p>;
  if (briefs.length === 0) {
    return (
      <div className="space-y-4">
        <p>No briefs yet. Paste a client message to make the first one.</p>
        <Button href="/">Paste a message</Button>
      </div>
    );
  }
  return (
    <>
      {blocked && <p className="mb-4 bg-softgold p-3 text-deepgold">These briefs will be lost when you close the page.</p>}
      <ul className="divide-y divide-line border-y border-line bg-white">
        {briefs.map((b) => (
          <li key={b.id} className="grid gap-3 p-4 md:grid-cols-[1fr_auto] md:items-center">
            <div className="min-w-0 space-y-2">
              <EditableText label="name of the brief" value={b.title} onSave={(title) => updateBrief(b.id, () => ({ title }))}>
                <Link href={`/brief/${b.id}`} className="inline-flex min-h-11 items-center font-head text-xl font-bold underline-offset-4 hover:underline">
                  {b.title}
                </Link>
              </EditableText>
              <TwelveMarks items={b.items} />
              <p className="text-sm text-muted">
                {statusLine(b.items)} · {new Date(b.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}
              </p>
            </div>
            <Button look="quiet" aria-label={`Delete ${b.title}`} onClick={() => setDeleting(b)}>
              Delete
            </Button>
          </li>
        ))}
      </ul>
      {deleting && (
        <Dialog title="Delete this brief?" onClose={() => setDeleting(null)}>
          <p className="mb-6">“{deleting.title}” is saved only in this browser. You cannot get it back.</p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => {
                deleteBrief(deleting.id);
                setDeleting(null);
              }}
            >
              Delete brief
            </Button>
            <Button look="outline" onClick={() => setDeleting(null)}>
              Keep it
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
