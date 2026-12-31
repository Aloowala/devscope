"use client";
import { useState } from "react";
import { buildEmail, buildWhatsApp, gmailLink, isPhone, mailLink, questionsFor } from "@/lib/message";
import { setSender, updateBrief, useSender } from "@/lib/store";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import CopyButton from "../ui/CopyButton";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import Icon from "../ui/Icon";

const TABS = ["Email", "WhatsApp", "PDF"];
const NEW_TAB = { target: "_blank", rel: "noreferrer" };
const isBad = (email) => email !== "" && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(email);

export default function Send({ brief }) {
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
  // BriefGate shows this page only in the browser, so `navigator` is always here.
  const phone = isPhone(navigator.userAgent);
  const from = phone ? "" : sender.trim(); // a mail app picks its own account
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
      <div className="space-y-4">
        <h2 className="sr-only">Ask the client</h2>
        <div role="group" aria-label="How to send" className="flex gap-2.5">
          {TABS.map((name) => (
            <Button key={name} look={tab === name ? "primary" : "outline"} aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name}
            </Button>
          ))}
        </div>
        <details className="card group">
          <summary className="flex min-h-11 list-none items-center justify-between gap-4 font-bold">
            <span>
              Questions&ensp;{inMessage} of {all.length}
            </span>
            <span className="t-label flex items-center gap-2">
              <span className="max-sm:hidden">Choose</span>
              <Icon name="plus" className="size-4 group-open:hidden" />
              <Icon name="minus" className="hidden size-4 group-open:block" />
            </span>
          </summary>
          <fieldset className="mt-2 min-w-0 border-t border-line pt-2">
            <legend className="sr-only">Questions in the message</legend>
            {all.map((q) => (
              <Checkbox key={q.id} checked={!outgoing.off.includes(q.id)} onChange={() => toggle(q.id)}>
                {q.name}
              </Checkbox>
            ))}
          </fieldset>
        </details>
        <div className="card">
          {outgoing.edited ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="t-body-s">You changed the text yourself, so new answers and questions are not added to it.</p>
              <Button look="outline" onClick={() => setReplacing(outgoing.off)}>
                Write the message again
              </Button>
            </div>
          ) : (
            <Field
              as="textarea"
              label="Your own message"
              placeholder="Can we talk on Friday at 5?"
              hint="Anything you want to add. It goes after the questions in the email, WhatsApp and PDF."
              value={outgoing.note ?? ""}
              onChange={(e) => setOutgoing({ note: e.target.value })}
            />
          )}
        </div>

        <div className="card min-w-0">
          {tab === "Email" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                {!phone && (
                  <Field
                    type="email"
                    label="From: you"
                    placeholder="you@gmail.com"
                    autoComplete="email"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    hint="Google checks this account. If you are not signed in to it, you sign in first."
                    error={isBad(from) ? "Check your email address." : null}
                  />
                )}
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
                <Button arrow {...(badEmail ? { disabled: true } : phone ? { href: mailLink(email) } : { href: gmailLink(email), ...NEW_TAB })}>
                  {phone ? "Open in mail app" : "Open in Gmail"}
                </Button>
                <CopyButton text={body}>Copy text</CopyButton>
              </div>
              <p className="t-body-s mt-4 text-muted">
                {phone
                  ? "Your mail app opens with the message ready. Check the From address, then press Send. If nothing opens, copy the text."
                  : "Before you press Send, check the From address in Gmail. You sign in on Google’s page, and we never see your password."}
              </p>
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
