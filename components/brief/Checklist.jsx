"use client";
import { getDeliverableStatus } from "@/lib/details";
import { newId } from "@/lib/store";
import Button from "../ui/Button";
import Field from "../ui/Field";
import Tag from "../ui/Tag";
import EditableText from "./EditableText";

export default function Checklist({ brief, update }) {
  const change = (id, patch) =>
    update((b) => ({ deliverables: b.deliverables.map((d) => (d.id === id ? { ...d, ...patch } : d)) }));
  const add = (e) => {
    e.preventDefault();
    const title = new FormData(e.currentTarget).get("title").trim();
    if (!title) return;
    update((b) => ({ deliverables: [...b.deliverables, { id: `d${newId()}`, title, itemId: null, done: false }] }));
    e.currentTarget.reset();
  };
  return (
    <section>
      <h2 className="mb-2 text-2xl">Work checklist</h2>
      <div className="border border-line bg-white">
        <ul className="divide-y divide-line">
          {brief.deliverables.map((d) => {
            const { status, waitsFor } = getDeliverableStatus(d, brief.items);
            return (
              <li key={d.id} className="flex gap-1 p-4 pl-2">
                <label className="flex size-11 shrink-0 cursor-pointer items-center justify-center">
                  <input
                    type="checkbox"
                    className="size-5 accent-black"
                    aria-label={`Done: ${d.title}`}
                    checked={d.done}
                    onChange={(e) => change(d.id, { done: e.target.checked })}
                  />
                </label>
                <div className="min-w-0 flex-1">
                  <EditableText label="work" value={d.title} onSave={(title) => change(d.id, { title })}>
                    <span className={d.done ? "text-muted line-through" : ""}>{d.title}</span>
                  </EditableText>
                  <Tag gold={status === "wait"}>{status === "wait" ? "Must wait" : "Can start"}</Tag>
                  {waitsFor && <p className="mt-1 text-sm text-muted">Waits for: {waitsFor}</p>}
                </div>
                <Button
                  look="quiet"
                  aria-label={`Remove ${d.title}`}
                  onClick={() => update((b) => ({ deliverables: b.deliverables.filter((x) => x.id !== d.id) }))}
                >
                  Remove
                </Button>
              </li>
            );
          })}
        </ul>
        <form onSubmit={add} className="space-y-3 border-t border-line p-4">
          <Field name="title" label="Add your own work" required />
          <Button type="submit" look="outline">
            Add to list
          </Button>
        </form>
      </div>
    </section>
  );
}
