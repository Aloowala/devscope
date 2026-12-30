"use client";
import { noteOf, questionsFor } from "@/lib/message";
import { allItems } from "@/lib/presets";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";

export default function PrintPage() {
  return <BriefGate>{(brief) => <Sheet brief={brief} />}</BriefGate>;
}

function Sheet({ brief }) {
  const confirmed = allItems(brief).filter((i) => i.state === "confirmed");
  const questions = questionsFor(brief).filter((q) => !brief.outgoing.off.includes(q.id));
  const groups = [
    ["Important", questions.filter((q) => q.must)],
    ["Good to know", questions.filter((q) => !q.must)],
  ];
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3 print:hidden">
        <Button onClick={() => window.print()}>Save as PDF</Button>
        <Button look="outline" href={`/brief/${brief.id}`}>
          Back to brief
        </Button>
      </div>
      <article className="card max-w-3xl space-y-8 sm:p-10 print:max-w-none print:border-0 print:p-0">
        <header>
          <h1 className="t-display-l">{brief.title}</h1>
          <p className="text-muted">{new Date(brief.updatedAt).toLocaleDateString("en-GB", { dateStyle: "long" })}</p>
        </header>
        {confirmed.length > 0 && (
          <section>
            <h2 className="t-heading mb-3">What I noted</h2>
            <ul className="space-y-4">
              {confirmed.map((i) => (
                <li key={i.id} className="break-inside-avoid">
                  <strong>{noteOf(i)[0]}</strong> {noteOf(i)[1]}
                  {!i.answer && i.quote && <span className="t-body-s block text-muted">You wrote: “{i.quote.text}”</span>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {groups.map(
          ([title, list]) =>
            list.length > 0 && (
              <section key={title}>
                <h2 className="t-heading mb-3">{title}</h2>
                <ul className="list-disc space-y-2 pl-5">
                  {list.map((q) => (
                    <li key={q.id}>{q.text}</li>
                  ))}
                </ul>
              </section>
            ),
        )}
        {brief.outgoing.note?.trim() && <p className="whitespace-pre-wrap">{brief.outgoing.note.trim()}</p>}
      </article>
    </>
  );
}
