"use client";
import { presetOf, PRESETS } from "@/lib/presets";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import Dialog from "../ui/Dialog";

export default function PresetDialog({ brief, guessed, update, onOwn, onClose }) {
  const kind = presetOf(brief.kind);
  const skip = brief.skip ?? [];
  const toggle = (id) => update(() => ({ skip: skip.includes(id) ? skip.filter((x) => x !== id) : [...skip, id] }));
  return (
    <Dialog title="What kind of project?" onClose={onClose}>
      <p className="t-body-s mb-4 text-muted">Every brief checks the same 12 details. The kind of project adds its own questions.</p>
      <div role="group" aria-label="Kind of project" className="grid grid-cols-2 gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={p === kind}
            onClick={() => update(() => ({ kind: p.key }))}
            className="border-2 border-line p-3 text-left hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            <span className="block font-bold">{p.name}</span>
            <span className="t-body-s block opacity-75">
              {p.checks.length ? `+${p.checks.length} questions` : "12 details"}
              {p.key === guessed && " · our guess"}
            </span>
          </button>
        ))}
      </div>
      {kind.checks.length > 0 && (
        <>
          <h3 className="mt-6 font-bold">{kind.name} asks about</h3>
          <p className="t-body-s text-muted">{kind.about} Untick what you do not need.</p>
          <div className="mt-2">
            {kind.checks.map((c) => {
              const id = `${kind.key}.${c.key}`;
              return (
                <Checkbox key={id} checked={!skip.includes(id)} onChange={() => toggle(id)}>
                  <span className="font-bold">{c.label}</span>
                  {c.must && <span className="text-must"> ■ must ask</span>}
                  <span className="block">{c.question}</span>
                </Checkbox>
              );
            })}
          </div>
        </>
      )}
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={onClose}>Use this</Button>
        <Button look="outline" icon="plus" onClick={onOwn}>
          Own question
        </Button>
      </div>
    </Dialog>
  );
}
