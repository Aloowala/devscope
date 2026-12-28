"use client";
import { useState } from "react";
import { buildEmail, buildWhatsApp, gmailLink, mailtoLink, questionsFor, whatsAppNumber } from "@/lib/message";
import { updateBrief } from "@/lib/store";
import BriefGate from "../BriefGate";
import MobileBar, { PhoneHidden } from "../ui/MobileBar";
import Button from "../ui/Button";
import Checkbox from "../ui/Checkbox";
import CopyButton from "../ui/CopyButton";
import Dialog from "../ui/Dialog";
import Field from "../ui/Field";
import Icon from "../ui/Icon";

export default function SendPage() {
  return <BriefGate>{(brief) => <Send brief={brief} />}</BriefGate>;
}

const TABS = [
  ["Email", "mail"],
  ["WhatsApp", "message-circle"],
  ["PDF", "file-down"],
];
const NEW_TAB = { target: "_blank", rel: "noreferrer" };

function Send({ brief }) {
  const [tab, setTab] = useState("Email");
  const [choosing, setChoosing] = useState(false); // only phones close the questions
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

  const all = questionsFor(brief);
  const inMessage = all.filter((q) => !outgoing.off.includes(q.id)).length;

  const message = (look) => (
    <textarea
      aria-label="Message"
      rows={18}
      value={body}
      onChange={(e) => edit({ body: e.target.value })}
      className={`t-body-m field-sizing-content min-h-60 w-full resize-none ${look}`}
    />
  );

  return (
    <>
      <Button look="quiet" icon="arrow-left" href={`/brief/${brief.id}`} className="-ml-6 max-sm:-ml-4">
        Back to brief
      </Button>
      <h1 className="t-display-l mb-8">Write to your client</h1>

      <div className="grid items-start gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-16">
        <div className="space-y-8">
          <div role="group" aria-label="How to send" className="flex gap-2 lg:flex-col">
            {TABS.map(([name, icon]) => (
              <button
                key={name}
                type="button"
                aria-pressed={tab === name}
                onClick={() => setTab(name)}
                className={`t-label-m flex min-h-11 items-center gap-3 rounded-l-box rounded-r-[22px] px-3.5 max-sm:px-2 whitespace-nowrap max-lg:flex-auto max-lg:justify-center max-lg:gap-2 ${tab === name ? "bg-ink text-white" : "hover:bg-paper max-lg:bg-mist"}`}
              >
                <Icon name={icon} />
                {name}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-expanded={choosing}
            onClick={() => setChoosing(!choosing)}
            className="flex min-h-14 w-full items-center gap-3 border-y border-line lg:hidden"
          >
            <Icon name="check" />
            Questions
            <span className="ml-auto text-muted">
              {inMessage} of {all.length}
            </span>
            <Icon name="chevron-down" className={`size-5 ${choosing ? "rotate-180" : ""}`} />
          </button>
          <fieldset className={`min-w-0 ${choosing ? "" : "max-lg:hidden"}`}>
            <legend className="t-heading-m max-lg:sr-only">Questions</legend>
            <p className="t-body-s mt-1 mb-2 text-muted max-lg:hidden">
              {inMessage} of {all.length} are in this message
            </p>
            {all.map((q) => (
              <Checkbox key={q.id} checked={!outgoing.off.includes(q.id)} onChange={() => toggle(q.id)}>
                <span className="t-body-s block py-1.5">{q.name}</span>
              </Checkbox>
            ))}
            {outgoing.edited && (
              <Button look="outline" small className="mt-3" onClick={() => setReplacing(outgoing.off)}>
                Write the message again
              </Button>
            )}
          </fieldset>
        </div>

        <div className="min-w-0 overflow-hidden border-line bg-white max-sm:-mx-6 sm:rounded-l-box sm:rounded-r-[44px] sm:border sm:shadow-lift">
          {tab === "Email" && (
            <>
              <div className="bg-black px-6 py-7 text-on-black sm:px-9">
                <Field
                  dark
                  type="email"
                  label="To your client"
                  placeholder="client@example.com"
                  autoComplete="off"
                  value={outgoing.to}
                  onChange={(e) => setOutgoing({ to: e.target.value })}
                  error={badEmail ? "Check the email address." : null}
                />
              </div>
              <label className="flex items-center gap-4 border-b border-line px-6 py-2 focus-within:border-ink sm:px-9">
                <span className="text-muted">Subject</span>
                <input
                  className="t-body-m-strong min-h-13 min-w-0 flex-1 outline-none"
                  value={subject}
                  onChange={(e) => edit({ subject: e.target.value })}
                />
              </label>
              {message("px-6 py-7 -outline-offset-2 sm:px-9")}
              <div className="px-6 pb-9 sm:px-9">
                <MobileBar className="flex-wrap max-sm:flex-nowrap">
                  <Button
                    icon="send"
                    className="max-sm:flex-1"
                    {...(badEmail ? { disabled: true } : { href: gmailLink(email), ...NEW_TAB })}
                  >
                    Open in Gmail
                  </Button>
                  <Button
                    look="outline"
                    icon="external-link"
                    className="max-sm:gap-0"
                    {...(badEmail ? { disabled: true } : { href: mailtoLink(email) })}
                  >
                    <PhoneHidden>Open in my email app</PhoneHidden>
                  </Button>
                  <CopyButton text={body} className="max-sm:gap-0">
                    <PhoneHidden>Copy text</PhoneHidden>
                  </CopyButton>
                </MobileBar>
                <p className="t-body-s mt-4 text-muted">Your email opens with this text ready. Nothing goes out until you press Send there.</p>
              </div>
            </>
          )}
          {tab === "WhatsApp" && (
            <>
              <div className="bg-black px-6 py-7 text-on-black sm:px-9">
                <Field
                  dark
                  type="tel"
                  label="Client’s WhatsApp number"
                  placeholder="+91 98765 43210"
                  autoComplete="off"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  hint="Start with the country code."
                  error={phone && !number ? "Add the full number with the country code, for example +91 98765 43210." : null}
                />
              </div>
              <div className="bg-paper px-6 py-9 sm:px-9">
                {message("ml-auto block max-w-xl rounded-[20px] rounded-tr-[4px] bg-softgold px-5 py-4")}
              </div>
              <div className="px-6 py-7 sm:px-9">
                <MobileBar>
                  <Button
                    icon="message-circle"
                    className="max-sm:flex-1"
                    {...(number ? { href: `https://wa.me/${number}?text=${encodeURIComponent(body)}`, ...NEW_TAB } : { disabled: true })}
                  >
                    Open WhatsApp
                  </Button>
                  <CopyButton text={body} className="max-sm:gap-0">
                    <PhoneHidden>Copy text</PhoneHidden>
                  </CopyButton>
                </MobileBar>
                <p className="t-body-s mt-4 text-muted">WhatsApp opens with this text ready. You press send there.</p>
              </div>
            </>
          )}
          {tab === "PDF" && (
            <div className="px-6 py-9 sm:px-9">
              <p className="mb-6">A clean page with what is confirmed and the questions you ticked. Your browser saves it as a PDF.</p>
              <Button icon="file-down" href={`/brief/${brief.id}/print`}>
                Open the PDF page
              </Button>
            </div>
          )}
        </div>
      </div>

      {replacing && (
        <Dialog title="Replace your edited message?" onClose={() => setReplacing(null)}>
          <p className="mb-6 text-muted">You changed the text yourself. Writing it again from the brief removes your changes.</p>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => {
                rewrite(replacing);
                setReplacing(null);
              }}
            >
              Replace it
            </Button>
            <Button look="quiet" onClick={() => setReplacing(null)}>
              Keep my text
            </Button>
          </div>
        </Dialog>
      )}
    </>
  );
}
