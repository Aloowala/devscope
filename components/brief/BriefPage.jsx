"use client";
import { useState } from "react";
import { unusedParts } from "@/lib/checks";
import { statusLine } from "@/lib/details";
import { buildEmail } from "@/lib/message";
import { setDraft, updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";
import CopyButton from "../ui/CopyButton";
import ViewSwitch from "../ui/ViewSwitch";
import AnswerDialog from "./AnswerDialog";
import Checklist from "./Checklist";
import ClientMessage from "./ClientMessage";
import CustomQuestions from "./CustomQuestions";
import EditableText from "./EditableText";
import Estimate from "./Estimate";
import ItemRow from "./ItemRow";
import Section from "./Section";
import SectionNav from "./SectionNav";

export default function BriefPage() {
  return <BriefGate>{(brief) => <Brief brief={brief} />}</BriefGate>;
}

function Brief({ brief }) {
  const [lit, setLit] = useState(null); // id of the item whose words light up in the message
  const [answering, setAnswering] = useState(null);
  const update = (change) => updateBrief(brief.id, change);
  const { items } = brief;

  const rows = (list) =>
    list.map((item) => (
      <ItemRow
        key={item.id}
        item={item}
        lit={lit === item.id}
        onQuote={() => setLit(item.id)}
        onAnswer={() => setAnswering(item)}
        onEdit={(patch) => update((b) => ({ items: b.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)) }))}
      />
    ));
  const time = items.filter((i) => i.key === "deadline" && i.state === "confirmed");
  const main = items.filter((i) => i.key !== "deadline" && i.state === "confirmed");
  const missing = items.filter((i) => i.state === "missing");
  const unclear = items.filter((i) => i.state === "unclear");
  const status = statusLine(items);
  const unused = unusedParts(brief.parts, items);

  return (
    <>
      <ViewSwitch id={brief.id} on="Scope review" />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:mb-8">
        <div className="min-w-0">
          <EditableText next label="name of the brief" value={brief.title} onSave={(title) => update(() => ({ title }))}>
            <h1 className="t-display-l">{brief.title}</h1>
          </EditableText>
          <p role="status" className={`font-bold ${status === "Ready to start" ? "text-ok" : "text-must"}`}>
            {status}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <CopyButton text={buildEmail(brief).body}>Copy brief</CopyButton>
          <Button look="outline" href={`/brief/${brief.id}/print`}>
            Save PDF
          </Button>
          <Button arrow href={`/brief/${brief.id}/send`}>
            Ask client
          </Button>
        </div>
      </div>

      {brief.basic && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-2 border-check bg-check-bg p-4 sm:px-6">
          <p className="max-w-2xl">
            <strong>Basic reading.</strong> The AI was busy, so we only looked for known words. Nothing is confirmed
            yet.
          </p>
          <Button look="outline" href="/" onClick={() => setDraft(brief.messages[0].text)}>
            Try the AI again
          </Button>
        </div>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] xl:grid-cols-[14.75rem_minmax(0,1fr)_21.25rem] xl:gap-9">
        <SectionNav
          sections={[
            ["main", "Main features", main.length],
            ["time", "Time", time.length],
            ["missing", "Missing details", missing.length],
            ["incomplete", "Unclear requests", unclear.length],
            ["custom", "Your question", brief.customQuestions.length],
            ["deliverables", "Deliverables", brief.deliverables.length],
          ]}
        />
        <div className="min-w-0 space-y-6 sm:space-y-8">
          <Section id="main" title="Main features" empty="Nothing is confirmed yet.">
            {rows(main)}
          </Section>
          <Section id="time" title="Time">
            {rows(time)}
            <Estimate days={brief.estimateDays} update={update} />
          </Section>
          <Section id="missing" title="Missing details" hint="The client did not say these. We leave them empty." empty="Nothing is missing.">
            {rows(missing)}
          </Section>
          <Section
            id="incomplete"
            title="Unclear requests"
            hint="The client said something, but it can mean more than one thing."
            empty="Nothing is unclear."
          >
            {rows(unclear)}
          </Section>
          <CustomQuestions questions={brief.customQuestions} update={update} />
          <Checklist brief={brief} update={update} />
          {unused.length > 0 && (
            <Section title="Not used" hint="These sentences are not in the brief.">
              {unused.map((p) => (
                <li key={p.id} className="py-3.5 text-muted">
                  “{p.text}”
                </li>
              ))}
            </Section>
          )}
        </div>
        <ClientMessage text={brief.messages[0].text} items={items} lit={lit} />
      </div>
      {answering && <AnswerDialog item={answering} update={update} onClose={() => setAnswering(null)} />}
    </>
  );
}
