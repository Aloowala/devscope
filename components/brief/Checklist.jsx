"use client";
import { getDeliverableStatus } from "@/lib/details";
import { newId } from "@/lib/store";
import Button, { IconButton } from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import { inputClass } from "../ui/Field";
import Tag from "../ui/Tag";
import EditableText from "./EditableText";
import Section from "./Section";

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
    <Section id="deliverables" title="Deliverables" hint="A checklist of what you will hand over.">
      {brief.deliverables.map((d) => {
        const { status, waitsFor } = getDeliverableStatus(d, brief.items);
        return (
          <li key={d.id} className="flex items-start gap-2 border-b border-line py-3">
            <Checkbox label={`Done: ${d.title}`} checked={d.done} onChange={(e) => change(d.id, { done: e.target.checked })} />
            <div className="min-w-0 flex-1 pt-2.5">
              <EditableText label="work" value={d.title} onSave={(title) => change(d.id, { title })}>
                <span className={d.done ? "text-muted line-through" : ""}>{d.title}</span>
              </EditableText>
              {waitsFor && <p className="t-body-s text-muted">Waits for: {waitsFor}</p>}
            </div>
            <span className="pt-2">
              <Tag look={status === "wait" ? "outline" : "soft"}>{status === "wait" ? "Must wait" : "Can start"}</Tag>
            </span>
            <IconButton
              icon="x"
              label={`Remove ${d.title}`}
              onClick={() => update((b) => ({ deliverables: b.deliverables.filter((x) => x.id !== d.id) }))}
            />
          </li>
        );
      })}
      <li className="pt-4">
        <form onSubmit={add} className="flex gap-3">
          <input name="title" required aria-label="Add your own work" placeholder="Add your own work" className={`${inputClass} min-w-0`} />
          <Button type="submit" look="outline" icon="plus">
            Add item
          </Button>
        </form>
      </li>
    </Section>
  );
}
