"use client";
import { useState } from "react";
import { unusedParts } from "@/lib/checks";
import { statusLine } from "@/lib/details";
import { buildEmail } from "@/lib/message";
import { setDraft, updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import MobileBar, { PhoneHidden } from "../ui/MobileBar";
import Button from "../ui/Button";
import CopyButton from "../ui/CopyButton";
import { TwelveMarks } from "../ui/Mark";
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

  const rows = (list, asQuestion) =>
    list.map((item) => (
      <ItemRow
        key={item.id}
        item={item}
        asQuestion={asQuestion}
        lit={lit === item.id}
        onQuote={() => setLit(item.id)}
        onAnswer={() => setAnswering(item)}
        onEdit={(patch) => update((b) => ({ items: b.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)) }))}
      />
    ));
  const time = items.filter((i) => i.key === "deadline" && i.state === "confirmed");
  // An unclear feature is in two lists: it is a feature, and it needs a question.
  const main = items.filter((i) => i.key !== "deadline" && (i.state === "confirmed" || (i.key === "features" && i.state === "unclear")));
  const missing = items.filter((i) => i.state === "missing");
  const unclear = items.filter((i) => i.state === "unclear");
  const unused = unusedParts(brief.parts, items);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
        <div className="min-w-0 space-y-3">
          <EditableText label="name of the brief" value={brief.title} onSave={(title) => update(() => ({ title }))}>
            <h1 className="t-display-l">{brief.title}</h1>
          </EditableText>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <TwelveMarks items={items} />
            <p role="status" className="t-body-m-strong">
              {statusLine(items)}
            </p>
          </div>
        </div>
        <MobileBar>
          <CopyButton text={buildEmail(brief).body} className="max-sm:order-1 max-sm:gap-0">
            <PhoneHidden>Copy brief</PhoneHidden>
          </CopyButton>
          <Button look="outline" icon="file-down" href={`/brief/${brief.id}/print`} className="max-sm:order-2 max-sm:gap-0">
            <PhoneHidden>Save PDF</PhoneHidden>
          </Button>
          <Button icon="mail" href={`/brief/${brief.id}/send`} className="max-sm:flex-1">
            Write to client
          </Button>
        </MobileBar>
      </div>

      {brief.basic && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-box bg-paper p-6">
          <p className="max-w-2xl">
            <strong className="t-body-m-strong">Basic reading.</strong> The AI was busy, so we only looked for known words. Nothing is confirmed
            yet.
          </p>
          <Button look="outline" small href="/" onClick={() => setDraft(brief.messages[0].text)}>
            Try the AI again
          </Button>
        </div>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 xl:grid-cols-[13.5rem_minmax(0,1fr)_21rem]">
        <SectionNav
          sections={[
            ["main", "Main features", main.length],
            ["time", "Time", time.length],
            ["missing", "Missing details", missing.length],
            ["incomplete", "Incomplete requests", unclear.length],
            ["custom", "Custom request", brief.customQuestions.length],
            ["deliverables", "Deliverables", brief.deliverables.length],
          ]}
        />
        <div className="lg:order-1">
          <ClientMessage text={brief.messages[0].text} items={items} lit={lit} />
        </div>
        <div className="min-w-0 space-y-14">
          <Section id="main" title="Main features needed" empty="Nothing is confirmed yet.">
            {rows(main)}
          </Section>
          <Section id="time" title="Time">
            {rows(time)}
            <Estimate days={brief.estimateDays} update={update} />
          </Section>
          <Section id="missing" title="Missing details" hint="The client did not say these. We leave them empty." empty="Nothing is missing.">
            {rows(missing, true)}
          </Section>
          <Section
            id="incomplete"
            title="Incomplete requests"
            hint="The client said something, but it can mean more than one thing."
            empty="Nothing is unclear."
          >
            {rows(unclear, true)}
          </Section>
          <CustomQuestions questions={brief.customQuestions} update={update} />
          <Checklist brief={brief} update={update} />
          {unused.length > 0 && (
            <Section title="Not used" hint="These sentences are not in the brief.">
              {unused.map((p) => (
                <li key={p.id} className="border-b border-line py-4 text-muted">
                  “{p.text}”
                </li>
              ))}
            </Section>
          )}
        </div>
      </div>
      {answering && <AnswerDialog item={answering} update={update} onClose={() => setAnswering(null)} />}
    </>
  );
}
