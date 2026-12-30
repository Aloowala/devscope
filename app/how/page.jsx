import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";
import Tag from "@/components/ui/Tag";

export const metadata = { title: "How it works" };

const STEPS = [
  ["Drop it in", "Paste the message your client sent, as it is. Short, messy or mixed languages are fine."],
  ["Check the brief", "You see what is clear and what to ask. The kind of project, like an online shop, adds its own questions. Add answers you already have."],
  ["Ask the client", "Add your own message, then send the questions from your own Gmail, copy them for WhatsApp, or save a PDF. You press Send. We never send anything."],
];

const TAGS = [
  ["ok", "Confirmed", "The client said it. Their own words sit next to it, so you can check.", "Live before 14 February", "“Want it live before 14 February”"],
  ["must", "Must ask", "You cannot start without this answer.", "Order form, or online payment too?", "“send cake orders from the site”"],
  ["check", "Good to know", "It helps the plan, but the work can start without it.", "Do you have a domain and hosting?", "The client did not say this."],
];

export default function How() {
  return (
    <Page className="space-y-10 py-6 sm:space-y-14 sm:py-10">
      <div>
        <h1 className="t-display-l mb-6">How it works</h1>
        <ol className="grid gap-6 lg:grid-cols-3">
          {STEPS.map(([title, text], n) => (
            <li key={title} className="card">
              <h2 className="t-heading">
                {n + 1}. {title}
              </h2>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
      </div>
      <section>
        <h2 className="t-display-m mb-6">What the colours mean</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {TAGS.map(([look, name, meaning, title, words]) => (
            <div key={look} className="card flex flex-col">
              <div>
                <Tag look={look}>{name}</Tag>
              </div>
              <p className="mt-2 mb-4">{meaning}</p>
              <div className="mt-auto border-t border-line pt-3">
                <p className="font-bold">{title}</p>
                <p className="t-body-s text-muted">{words}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-3xl">
        <h2 className="t-display-m mb-3">No quote, no Confirmed</h2>
        <p>We never guess a detail. If the client’s own words do not prove it, it is not confirmed and you get a question to ask.</p>
        <p className="mt-3 text-muted">
          Briefs are saved only in your browser. AI services read the message, with emails and phone numbers hidden first. There is no account
          to make.
        </p>
        <Button arrow href="/" className="mt-6">
          New brief
        </Button>
        <p className="t-body-s mt-10 text-muted">Made by team PROTOCOL</p>
      </section>
    </Page>
  );
}
