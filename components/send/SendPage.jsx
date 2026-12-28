"use client";
import Link from "next/link";
import { useState } from "react";
import { buildEmail, buildWhatsApp, gmailLink, mailtoLink, questionsFor, whatsAppNumber } from "@/lib/message";
import { updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";
import CopyButton from "../ui/CopyButton";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";

export default function SendPage() {
  return <BriefGate>{(brief) => <Send brief={brief} />}</BriefGate>;
}

const TABS = ["Email", "WhatsApp", "PDF"];
const NEW_TAB = { target: "_blank", rel: "noreferrer" };

function Send({ brief }) {
  const [tab, setTab] = useState("Email");
  const [phone, setPhone] = useState("");
  const [replacing, setReplacing] = useState(null); // the new `off` list that waits for a yes
  const { outgoing } = brief;

  // Text the user edited is kept as it is. Text nobody edited is always written fresh from the brief.
  const written = tab === "WhatsApp" ? { ...buildEmail(brief), body: buildWhatsApp(brief) } : buildEmail(brief);
  const { subject, body } = outgoing.edited ? outgoing : written;
  const setOutgoing = (patch) => updateBrief(brief.id, (b) => ({ outgoing: { ...b.outgoing, ...patch } }));
  const edit = (patch) => setOutgoing({ subject, body, edited: true, ...patch });
  const rewrite = (off) => setOutgoing({ off, edited: false, subject: "", body: "" });

  const toggle = (id) => {
    const off = outgoing.off.includes(id) ? outgoing.off.filter((x) => x !== id) : [...outgoing.off, id];
    if (outgoing.edited) setReplacing(off);
    else rewrite(off);
  };

  const to = outgoing.to.trim();
  const badEmail = to !== "" && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(to);
  const email = { to, subject, body };
  const number = whatsAppNumber(phone);

  const message = (
    <Field as="textarea" rows={18} label="Message" value={body} onChange={(e) => edit({ body: e.target.value })} />
  );

  return (
    <>
      <Link href={`/brief/${brief.id}`} className="inline-flex min-h-11 items-center text-deepgold underline underline-offset-4">
        Back to the brief
      </Link>
      <h1 className="mt-2 mb-6 text-4xl">Write to your client</h1>

      <div role="group" aria-label="How to send" className="mb-8 flex border-b border-line">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`min-h-11 px-5 font-semibold ${tab === t ? "border-b-4 border-gold" : "text-muted"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-4">
          {tab === "Email" && (
            <>
              <Field
                type="email"
                label="To your client"
                autoComplete="off"
                value={outgoing.to}
                onChange={(e) => setOutgoing({ to: e.target.value })}
                error={badEmail ? "Check the email address." : null}
              />
              <Field label="Subject" value={subject} onChange={(e) => edit({ subject: e.target.value })} />
              {message}
              <p className="text-sm text-muted">Nothing is sent from here. You press Send in your own email.</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button {...(badEmail ? { disabled: true } : { href: gmailLink(email), ...NEW_TAB })}>Open in Gmail</Button>
                <Button look="outline" {...(badEmail ? { disabled: true } : { href: mailtoLink(email) })}>
                  Open in my email app
                </Button>
                <CopyButton look="quiet" text={body}>
                  Copy text
                </CopyButton>
              </div>
            </>
          )}
          {tab === "WhatsApp" && (
            <>
              <Field
                type="tel"
                label="Client’s WhatsApp number"
                autoComplete="off"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                hint="Start with the country code, for example +91 98765 43210"
                error={phone && !number ? "Add the full number with the country code, for example +91 98765 43210." : null}
              />
              {message}
              <p className="text-sm text-muted">Nothing is sent from here. You press Send in WhatsApp.</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  {...(number ? { href: `https://wa.me/${number}?text=${encodeURIComponent(body)}`, ...NEW_TAB } : { disabled: true })}
                >
                  Open WhatsApp
                </Button>
                <CopyButton look="quiet" text={body}>
                  Copy text
                </CopyButton>
              </div>
            </>
          )}
          {tab === "PDF" && (
            <>
              <p>A clean page with what is confirmed and the questions you ticked. Your browser saves it as a PDF.</p>
              <Button href={`/brief/${brief.id}/print`}>Open the PDF page</Button>
            </>
          )}
        </div>

        <fieldset className="border border-line bg-white p-4">
          <legend className="px-1 font-head text-xl font-bold">Questions to ask</legend>
          {questionsFor(brief).map((q) => (
            <label key={q.id} className="flex min-h-11 cursor-pointer items-center gap-3 py-2">
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-black"
                checked={!outgoing.off.includes(q.id)}
                onChange={() => toggle(q.id)}
              />
              <span className="min-w-0">{q.text}</span>
            </label>
          ))}
          {outgoing.edited && (
            <Button look="quiet" onClick={() => setReplacing(outgoing.off)}>
              Write the message again
            </Button>
          )}
        </fieldset>
      </div>

      {replacing && (
        <Dialog title="Replace your edited message?" onClose={() => setReplacing(null)}>
          <p className="mb-6">You changed the text yourself. Writing it again from the brief removes your changes.</p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => {
                rewrite(replacing);
                setReplacing(null);
              }}
            >
              Replace it
            </Button>
            <Button look="outline" onClick={() => setReplacing(null)}>
              Keep my text
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
