"use client";
import { DETAILS, detailOf } from "@/lib/details";
import { questionsFor } from "@/lib/message";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";

export default function PrintPage() {
  return <BriefGate>{(brief) => <Sheet brief={brief} />}</BriefGate>;
}

function Sheet({ brief }) {
  const confirmed = DETAILS.flatMap((d) => brief.items.filter((i) => i.key === d.key && i.state === "confirmed"));
  const questions = questionsFor(brief).filter((q) => !brief.outgoing.off.includes(q.id));
  const groups = [
    ["Important questions", questions.filter((q) => q.must)],
    ["Good to know", questions.filter((q) => !q.must)],
  ];
  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3 print:hidden">
        <Button onClick={() => window.print()}>Save as PDF</Button>
        <Button look="outline" href={`/brief/${brief.id}`}>
          Back to the brief
        </Button>
      </div>
      <article className="max-w-3xl space-y-8 bg-white p-6 sm:p-10 print:p-0">
        <header>
          <h1 className="text-3xl">{brief.title}</h1>
          <p className="text-muted">{new Date(brief.updatedAt).toLocaleDateString("en-GB", { dateStyle: "long" })}</p>
        </header>
        {confirmed.length > 0 && (
          <section>
            <h2 className="mb-3 text-xl">What I noted</h2>
            <ul className="space-y-4">
              {confirmed.map((i) => (
                <li key={i.id} className="break-inside-avoid">
                  <strong>{detailOf(i.key).label}:</strong> {i.answer?.text ?? i.title}
                  {!i.answer && i.quote && <span className="block text-deepgold">You wrote: “{i.quote.text}”</span>}
                </li>
              ))}
            </ul>
          </section>
        )}
        {groups.map(
          ([title, list]) =>
            list.length > 0 && (
              <section key={title}>
                <h2 className="mb-3 text-xl">{title}</h2>
                <ul className="list-disc space-y-2 pl-5">
                  {list.map((q) => (
                    <li key={q.id}>{q.text}</li>
                  ))}
                </ul>
              </section>
            ),
        )}
      </article>
    </>
  );
}
