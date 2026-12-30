"use client";
import { useState } from "react";
import { buildEmail, buildWhatsApp, gmailLink, mailtoLink, questionsFor } from "@/lib/message";
import { setSender, updateBrief, useSender } from "@/lib/store";
import BriefGate from "../BriefGate";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import CopyButton from "../ui/CopyButton";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import ViewSwitch from "../ui/ViewSwitch";

export default function SendPage() {
  return <BriefGate>{(brief) => <Send brief={brief} />}</BriefGate>;
}

const TABS = ["Email", "WhatsApp", "PDF"];
const NEW_TAB = { target: "_blank", rel: "noreferrer" };
const isBad = (email) => email !== "" && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email);

function Send({ brief }) {
  const [tab, setTab] = useState("Email");
  const sender = useSender();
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
  const from = sender.trim();
  const same = from !== "" && from.toLowerCase() === to.toLowerCase();
  const badEmail = isBad(from) || isBad(to) || same;
  const email = { from, to, subject, body };

  const all = questionsFor(brief);
  const inMessage = all.filter((q) => !outgoing.off.includes(q.id)).length;

  const message = (
    <textarea
      aria-label="Message"
      rows={18}
      value={body}
      onChange={(e) => edit({ body: e.target.value })}
      className="field-sizing-content my-3 min-h-60 w-full resize-none py-2 text-base outline-offset-0 sm:text-[15px]"
    />
  );

  return (
    <>
      <ViewSwitch id={brief.id} on="Client" />
      <Button look="quiet" href={`/brief/${brief.id}`} className="-ml-4 max-sm:hidden">
        <span aria-hidden="true">←</span> Back to brief
      </Button>
      <h1 className="t-display-l mb-4">Ask the client</h1>

      <div className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-14">
        <div>
          <div role="group" aria-label="How to send" className="flex gap-2.5">
            {TABS.map((name) => (
              <Button key={name} look={tab === name ? "primary" : "outline"} aria-pressed={tab === name} onClick={() => setTab(name)}>
                {name}
              </Button>
            ))}
          </div>
          <fieldset className="mt-5 min-w-0">
            <legend className="mb-1 font-bold">
              Questions&ensp;{inMessage} of {all.length}
            </legend>
            {all.map((q) => (
              <Checkbox key={q.id} checked={!outgoing.off.includes(q.id)} onChange={() => toggle(q.id)}>
                {q.name}
              </Checkbox>
            ))}
            {outgoing.edited && (
              <Button look="outline" className="mt-3" onClick={() => setReplacing(outgoing.off)}>
                Write the message again
              </Button>
            )}
          </fieldset>
        </div>

        <div className="card min-w-0">
          {tab === "Email" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  type="email"
                  label="From: you"
                  placeholder="you@gmail.com"
                  autoComplete="email"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  hint="Gmail opens with this account. Leave it empty to use your main one."
                  error={isBad(from) ? "Check your email address." : null}
                />
                <Field
                  type="email"
                  label="To: your client"
                  placeholder="client@example.com"
                  autoComplete="off"
                  value={outgoing.to}
                  onChange={(e) => setOutgoing({ to: e.target.value })}
                  error={isBad(to) ? "Check the client’s email address." : same ? "This is your own address. Write the client’s address here." : null}
                />
              </div>
              <label className="mt-3 flex items-start gap-2 border-b border-line font-bold">
                <span className="py-3">Subject:</span>
                <textarea
                  rows={2}
                  className="field-sizing-content min-w-0 flex-1 resize-none py-3 text-base leading-[1.45] outline-offset-0"
                  value={subject}
                  onChange={(e) => edit({ subject: e.target.value.replace(/\n/g, " ") })}
                />
              </label>
              {message}
              <div className="flex flex-wrap gap-2.5 max-sm:flex-col">
                <Button arrow {...(badEmail ? { disabled: true } : { href: gmailLink(email), ...NEW_TAB })}>
                  Open in Gmail
                </Button>
                <Button look="outline" {...(badEmail ? { disabled: true } : { href: mailtoLink(email) })}>
                  Open in my email app
                </Button>
                <CopyButton text={body}>Copy text</CopyButton>
              </div>
              <p className="t-body-s mt-4 text-muted">The email goes from your account to your client. You press Send. We never ask for a password.</p>
            </>
          )}
          {tab === "WhatsApp" && (
            <>
              <h2 className="font-bold">WhatsApp message</h2>
              <p className="t-body-s mt-1 text-muted">Copy it and paste it in your chat with the client.</p>
              <div className="mt-3 border-t border-line">{message}</div>
              <CopyButton text={body} look="primary" className="max-sm:w-full">
                Copy text
              </CopyButton>
            </>
          )}
          {tab === "PDF" && (
            <>
              <h2 className="t-heading">Save as PDF</h2>
              <p className="mt-2 mb-5">A clean page with what is confirmed and the questions you ticked. Your browser saves it as a PDF.</p>
              <Button arrow href={`/brief/${brief.id}/print`} className="max-sm:w-full">
                Open the PDF page
              </Button>
            </>
          )}
        </div>
      </div>

      {replacing && (
        <Dialog title="Replace your edited message?" onClose={() => setReplacing(null)}>
          <p className="mb-5">You changed the text yourself. Writing it again from the brief removes your changes.</p>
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
