"use client";
import { useState } from "react";
import { statusLine } from "@/lib/details";
import { allItems } from "@/lib/presets";
import { deleteBrief, updateBrief, useBriefs, useSavingBlocked } from "@/lib/store";
import EditableText from "./brief/EditableText";
import Button, { IconButton } from "./ui/Button";
import Dialog from "./ui/Dialog";

export default function BriefList() {
  const briefs = useBriefs();
  const blocked = useSavingBlocked();
  const [deleting, setDeleting] = useState(null);

  if (!briefs) return <p className="text-muted">Opening your briefs…</p>;
  if (briefs.length === 0) {
    return (
      <div className="card">
        <h2 className="t-heading">No briefs yet</h2>
        <p className="mt-2 mb-5 text-muted">Paste a client message to make the first one.</p>
        <Button arrow href="/">
          New brief
        </Button>
      </div>
    );
  }
  return (
    <>
      {blocked && <p className="mb-6 bg-check-bg px-4 py-3 font-bold text-check">These briefs will be lost when you close the page.</p>}
      <ul className="space-y-6">
        {briefs.map((b) => {
          const status = statusLine(allItems(b));
          return (
            <li key={b.id} className="card flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="min-w-0 flex-1 basis-72">
                <EditableText next label="name of the brief" value={b.title} onSave={(title) => updateBrief(b.id, () => ({ title }))}>
                  <h2 className="t-heading">{b.title}</h2>
                </EditableText>
                <p className={`font-bold ${status === "Ready to start" ? "text-ok" : "text-must"}`}>{status}</p>
                <p className="t-body-s text-muted">
                  Made {new Date(b.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button look="outline" href={`/brief/${b.id}`} aria-label={`Open brief: ${b.title}`}>
                  Open brief
                </Button>
                <IconButton icon="x" label={`Delete ${b.title}`} onClick={() => setDeleting(b)} />
              </div>
            </li>
          );
        })}
      </ul>
      {deleting && (
        <Dialog title="Delete this brief?" onClose={() => setDeleting(null)}>
          <p className="mb-5">“{deleting.title}” is saved only in this browser. You cannot get it back.</p>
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
