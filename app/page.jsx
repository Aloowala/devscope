import Image from "next/image";
import PasteBox from "@/components/PasteBox";
import Button from "@/components/ui/Button";
import Mark from "@/components/ui/Mark";
import Page from "@/components/ui/Page";

const PLACES = [
  ["confirmed", "Confirmed", "The client said it. Their own words sit next to it, so you can check.", "Live before 14 February", "“Want it live before 14 February”"],
  ["unclear", "Unclear", "The client said something, but it can mean two things. You get a question to ask.", "Order form, or online payment?", "“send cake orders from the site”"],
  ["missing", "Missing", "The client did not say it. It stays empty until you or the client fill it.", "How we know the work is finished", "The client did not say this."],
];

const EMAIL = [
  ["To", "asha@example.com"],
  ["Subject", "A few questions: Bakery website"],
];

export default function Home() {
  return (
    <PasteBox>
      <section id="how" className="bg-paper py-16 sm:py-24">
        <Page>
          <h2 className="t-display-l">Every detail lands in one of three places</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-14">
            {PLACES.map(([state, name, meaning, title, words]) => (
              <div key={state} className="flex flex-col">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
                  <Mark state={state} className="h-[32px] w-[27px] max-lg:h-6 max-lg:w-5" />
                  <h3 className="t-heading-l">{name}</h3>
                </div>
                <p className="mt-3 mb-4 text-muted">{meaning}</p>
                <div className="mt-auto rounded-l-box rounded-r-[28px] bg-white px-6 py-5">
                  <p className="t-body-m-strong">{title}</p>
                  <p className={`t-body-s ${{ confirmed: "text-ok", unclear: "text-deepgold", missing: "text-lost" }[state]}`}>{words}</p>
                </div>
              </div>
            ))}
          </div>
        </Page>
      </section>

      <Page className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 className="t-display-l">Send it from your own email</h2>
          <p className="t-body-l mt-6 mb-6 text-muted">
            Open the finished message in Gmail, read it, and press Send. It goes from your address and the reply comes to your inbox. There is
            no account to make here.
          </p>
          <Button look="outline" href="/briefs">
            See my briefs
          </Button>
          <p className="t-body-s mt-5 text-muted">No Gmail? Copy the text, open your mail app, use WhatsApp or save a PDF.</p>
        </div>
        <div className="hidden rounded-l-box rounded-r-[44px] border border-line px-9 py-5 shadow-lift lg:block" aria-label="Example email" role="img">
          {EMAIL.map(([name, value]) => (
            <p key={name} className="flex border-b border-line py-4">
              <span className="w-22 text-muted">{name}</span>
              <span className="t-body-m-strong">{value}</span>
            </p>
          ))}
          <p className="py-6 whitespace-pre-line">
            {"Hello,\n\nThank you for your message. Before I plan the work, please help me with these questions.\n\n1. How will we know the website is finished?\n2. Do you want a simple order form, or online payment too?"}
          </p>
          <p className="t-body-s pb-3 text-muted">You press Send. We never send anything.</p>
        </div>
      </Page>

      <footer className="bg-black py-10 text-on-black-muted">
        <Page className="flex flex-wrap items-center justify-between gap-5">
          <Image src="/logo-gold.svg" alt="BriefReady" width={168} height={30} unoptimized />
          <p className="t-body-s">Made by team PROTOCOL</p>
        </Page>
      </footer>
    </PasteBox>
  );
}
