"use client";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { unusedParts } from "@/lib/checks";
import { buildEmail, questionsFor } from "@/lib/message";
import { allItems, patchItem } from "@/lib/presets";
import { setDraft, updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import Send from "../send/Send";
import Button from "../ui/Button";
import CopyButton from "../ui/CopyButton";
import { toneOf } from "../ui/Tag";
import Toggle from "../ui/Toggle";
import AnswerDialog from "./AnswerDialog";
import Checklist from "./Checklist";
import ClientMessage from "./ClientMessage";
import CustomQuestions from "./CustomQuestions";
import EditableText from "./EditableText";
import ItemRow from "./ItemRow";
import Overview from "./Overview";
import Section from "./Section";

// Used for /brief/[id] and /brief/[id]/send. The switch changes the view and the address, without loading a page.
export default function BriefPage() {
  return <BriefGate>{(brief) => <Brief key={brief.id} brief={brief} />}</BriefGate>;
}

function Brief({ brief }) {
  const pathname = usePathname();
  const [view, setView] = useState(pathname.endsWith("/send") ? "client" : "brief"); // phones also have "message"
  const [lit, setLit] = useState(null); // id of the item whose words light up in the message
  const [answering, setAnswering] = useState(null);
  const top = useRef(null);
  const update = (change) => updateBrief(brief.id, change);

  const show = (next) => {
    flushSync(() => setView(next));
    window.history.replaceState(null, "", `/brief/${brief.id}${next === "client" ? "/send" : ""}`);
    // Each view starts at its top, also when you were far down in the other one.
    if (top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ behavior: "instant" });
  };
  const goTo = (id) => {
    if (view !== "brief") show("brief");
    const box = document.getElementById(id);
    box.scrollIntoView();
    box.focus({ preventScroll: true });
  };
  const showWords = (id) => {
    setLit(id);
    if (!matchMedia("(min-width: 1024px)").matches) show("message");
  };

  const items = allItems(brief);
  const isOwn = (i) => i.own && i.state !== "confirmed";
  const group = (tone) => items.filter((i) => toneOf(i) === tone && !isOwn(i));
  const [must, check, clear, own] = [group("must"), group("check"), group("ok"), items.filter(isOwn)];
  const { deliverables } = brief;
  const questions = questionsFor(brief).length;
  const unused = unusedParts(brief.parts, brief.items);

  const removeOwn = (id) => update((b) => ({ customQuestions: b.customQuestions.filter((q) => q.id !== id) }));
  const rows = (list) =>
    list.map((item) => (
      <ItemRow
        key={item.id}
        item={item}
        lit={lit === item.id}
        onQuote={() => showWords(item.id)}
        onAnswer={() => setAnswering(item)}
        onEdit={(patch) => update(patchItem(item, patch))}
        onRemove={item.own ? () => removeOwn(item.id) : undefined}
      />
    ));

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <EditableText next label="name of the brief" value={brief.title} onSave={(title) => update(() => ({ title }))}>
          <h1 className="t-display-l">{brief.title}</h1>
        </EditableText>
        <div className="flex flex-wrap gap-2.5">
          <CopyButton text={buildEmail(brief).body}>Copy brief</CopyButton>
          <Button look="outline" href={`/brief/${brief.id}/print`}>
            Save PDF
          </Button>
        </div>
      </div>

      {brief.basic && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-2 border-check bg-check-bg p-4 sm:px-6">
          <p className="max-w-2xl">
            <strong>Basic reading.</strong> The AI was busy, so we only looked for known words. Nothing is confirmed
            yet.
          </p>
          <Button look="outline" href="/" onClick={() => setDraft(brief.messages[0].text)}>
            Try the AI again
          </Button>
        </div>
      )}

      <Overview
        brief={brief}
        items={items}
        update={update}
        onBox={goTo}
        boxes={[
          ["must", "Must ask", must.length, "text-must"],
          ["check", "Good to know", check.length, "text-check"],
          ["clear", "Clear", clear.length, "text-ok"],
          ["custom", "Your questions", own.length],
          ["deliverables", "Deliverables", `${deliverables.filter((d) => d.done).length}/${deliverables.length}`],
        ]}
      />

      <div ref={top}>
        <div className="sticky top-0 z-10 -mx-1 bg-paper px-1 py-3 lg:hidden">
          <Toggle label="View" value={view} onChange={show} options={[["message", "Message"], ["brief", "Brief"], ["client", "Client", questions]]} />
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[21.25rem_minmax(0,1fr)] lg:pt-6 xl:gap-9">
          <ClientMessage
            text={brief.messages[0].text}
            items={brief.items}
            lit={lit}
            className={`lg:block ${view === "message" ? "" : "hidden"}`}
          />
          <div className={`min-w-0 lg:block ${view === "message" ? "hidden" : ""}`}>
            <Toggle
              label="View"
              value={view === "client" ? "client" : "brief"}
              onChange={show}
              options={[["brief", "Brief"], ["client", "Ask the client", questions]]}
              className="mb-6 max-lg:hidden"
            />
            {view === "client" ? (
              <Send brief={brief} />
            ) : (
              <div className="space-y-6">
                <Section id="must" title="Must ask" hint="You cannot start without these answers." empty="Nothing here. Good.">
                  {rows(must)}
                </Section>
                <Section id="check" title="Good to know" hint="These help the plan, but the work can start." empty="Nothing here. Good.">
                  {rows(check)}
                </Section>
                <Section id="clear" title="Clear" hint="The client said it, or you added the answer." empty="Nothing is confirmed yet.">
                  {rows(clear)}
                </Section>
                <CustomQuestions update={update}>{rows(own)}</CustomQuestions>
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
                <Button arrow onClick={() => show("client")} className="w-full">
                  {questions ? `Ask the client ${questions} question${questions === 1 ? "" : "s"}` : "Write to the client"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {answering && <AnswerDialog item={answering} update={update} onClose={() => setAnswering(null)} />}
    </>
  );
}
