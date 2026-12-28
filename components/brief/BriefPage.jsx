"use client";
import { useState } from "react";
import { unusedParts } from "@/lib/checks";
import { statusLine } from "@/lib/details";
import { buildEmail } from "@/lib/message";
import { updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";
import CopyButton from "../ui/CopyButton";
import { TwelveMarks } from "../ui/Mark";
import MobileBar from "../ui/MobileBar";
import AnswerDialog from "./AnswerDialog";
import Checklist from "./Checklist";
import ClientMessage from "./ClientMessage";
import CustomQuestions from "./CustomQuestions";
import EditableText from "./EditableText";
import Estimate from "./Estimate";
import ItemRow from "./ItemRow";
import Section from "./Section";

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
        onTitle={(title) =>
          update((b) => ({ items: b.items.map((i) => (i.id === item.id ? { ...i, title, edited: true } : i)) }))
        }
      />
    ));
  const confirmed = items.filter((i) => i.state === "confirmed");
  const unused = unusedParts(brief.parts, items);
  const actions = (
    <>
      <Button href={`/brief/${brief.id}/send`}>Write to client</Button>
      <CopyButton look="outline" text={buildEmail(brief).body}>
        Copy brief
      </CopyButton>
    </>
  );

  return (
    <>
      <div className="mb-8 space-y-4">
        <EditableText label="name of the brief" value={brief.title} onSave={(title) => update(() => ({ title }))}>
          <h1 className="text-4xl">{brief.title}</h1>
        </EditableText>
        <TwelveMarks items={items} />
        <p role="status" className="text-lg font-semibold">
          {statusLine(items)}
        </p>
        <div className="hidden flex-wrap gap-3 sm:flex">
          {actions}
          <Button look="outline" href={`/brief/${brief.id}/print`}>
            Save PDF
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <ClientMessage text={brief.messages[0].text} items={items} lit={lit} />
        <div className="min-w-0 space-y-8 lg:order-first">
          <Section title="Main features" empty="Nothing is confirmed yet.">
            {rows(confirmed.filter((i) => i.key !== "deadline"))}
          </Section>
          <Section title="Time" empty="No confirmed date yet.">
            {rows(confirmed.filter((i) => i.key === "deadline"))}
          </Section>
          <Section title="Missing details" empty="Nothing is missing.">
            {rows(items.filter((i) => i.state === "missing"))}
          </Section>
          <Section title="Incomplete requests" empty="Nothing is unclear.">
            {rows(items.filter((i) => i.state === "unclear"))}
          </Section>
          <CustomQuestions questions={brief.customQuestions} update={update} />
          <Checklist brief={brief} update={update} />
          <Estimate days={brief.estimateDays} update={update} />
          {unused.length > 0 && (
            <Section title="Not used">
              {unused.map((p) => (
                <li key={p.id} className="p-4 text-muted">
                  {p.text}
                </li>
              ))}
            </Section>
          )}
        </div>
      </div>

      <MobileBar>{actions}</MobileBar>
      <Button look="quiet" className="mt-2 sm:hidden" href={`/brief/${brief.id}/print`}>
        Save PDF
      </Button>
      {answering && <AnswerDialog item={answering} update={update} onClose={() => setAnswering(null)} />}
    </>
  );
}
