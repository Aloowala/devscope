"use client";
import { getDeliverableStatus } from "@/lib/details";
import { newId } from "@/lib/store";
import Button, { IconButton } from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import { inputClass } from "../ui/Field";
import Tag from "../ui/Tag";
import EditableText from "./EditableText";
import Estimate from "./Estimate";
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
    <Section id="deliverables" title="Deliverables" hint="A checklist of what you will hand over. Tick what is done.">
      <Estimate days={brief.estimateDays} update={update} />
      {brief.deliverables.map((d) => {
        const { status, waitsFor } = getDeliverableStatus(d, brief.items);
        return (
          <li key={d.id} className="flex items-center gap-1 py-3.5">
            <Checkbox label={`Done: ${d.title}`} checked={d.done} onChange={(e) => change(d.id, { done: e.target.checked })} />
            <EditableText
              label="work"
              value={d.title}
              onSave={(title) => change(d.id, { title })}
              above={<Tag look={status === "wait" ? "check" : "ok"}>{status === "wait" ? "Must wait" : "Can start"}</Tag>}
              below={waitsFor && <p className="t-body-s text-muted">Waits for: {waitsFor}</p>}
              actions={
                <IconButton
                  icon="x"
                  label={`Remove ${d.title}`}
                  onClick={() => update((b) => ({ deliverables: b.deliverables.filter((x) => x.id !== d.id) }))}
                />
              }
            >
              <h3 className={`font-bold ${d.done ? "text-muted line-through" : ""}`}>{d.title}</h3>
            </EditableText>
          </li>
        );
      })}
      <li className="pt-4">
        <form onSubmit={add} className="flex flex-wrap gap-2">
          <input name="title" required aria-label="Add your own work" placeholder="Add your own work" className={`${inputClass} min-w-0 flex-1 basis-52`} />
          <Button type="submit" look="outline" icon="plus">
            Add item
          </Button>
        </form>
      </li>
    </Section>
  );
}
