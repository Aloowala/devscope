import PasteBox from "@/components/PasteBox";
import Mark from "@/components/ui/Mark";

const EXAMPLES = [
  ["confirmed", "Confirmed", "“Home, menu and contact page”", "The client said it, and here are the words."],
  ["unclear", "Unclear", "“It should look modern”", "Modern can mean many styles. You get a question to ask."],
  ["missing", "Missing", "Who will approve the design?", "The client did not say it, so we do not guess."],
];

export default function Home() {
  return (
    <>
      <PasteBox />
      <section aria-label="The three marks" className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
        {EXAMPLES.map(([state, name, words, meaning]) => (
          <div key={state}>
            <h2 className="flex items-center gap-2 text-xl">
              <Mark state={state} />
              {name}
            </h2>
            <p className={`mt-2 ${state === "missing" ? "" : "text-deepgold"}`}>{words}</p>
            <p className="mt-1 text-muted">{meaning}</p>
          </div>
        ))}
      </section>
    </>
  );
}
