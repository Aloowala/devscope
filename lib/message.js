import { allItems } from "./presets.js";

// "Yes" says nothing without its question, so answers to extra questions keep the question in front.
export const noteOf = (i) => [i.extra ? i.question : `${i.label}:`, i.answer?.text ?? i.title];

// Every question that can go to the client, in order. `id` is what `outgoing.off` holds.
export function questionsFor(brief) {
  const open = allItems(brief)
    .filter((i) => i.state !== "confirmed")
    .map((i) => ({ id: i.id, text: i.question, name: i.own ? `${i.label} (your question)` : i.question, must: i.must, own: i.own }));
  return [...open.filter((q) => q.must), ...open.filter((q) => !q.must && !q.own), ...open.filter((q) => q.own)];
}

function write(brief, heading, replyLine) {
  const asked = questionsFor(brief).filter((q) => !brief.outgoing.off.includes(q.id));
  const facts = allItems(brief).filter((i) => i.state === "confirmed").map((i) => noteOf(i).join(" "));
  const numbered = (list, from) => list.map((q, i) => `${from + i}. ${q.text}`).join("\n");
  const must = asked.filter((q) => q.must);
  const rest = asked.filter((q) => !q.must);
  return [
    "Hello,",
    facts.length
      ? `Thank you for your message. I have noted these points:\n${facts.map((f) => `• ${f}`).join("\n")}`
      : "Thank you for your message.",
    asked.length ? "Before I plan the work, please help me with these questions." : "Please tell me if I noted anything wrong.",
    must.length && `${heading("Important")}\n${numbered(must, 1)}`,
    rest.length && `${heading("Good to know")}\n${numbered(rest, must.length + 1)}`,
    brief.outgoing.note?.trim(),
    asked.length && replyLine,
    "Thank you",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const buildEmail = (brief) => ({
  subject: `A few questions: ${brief.title}`,
  body: write(brief, (h) => h, "Short answers are fine. Just reply to this email."),
});

export const buildWhatsApp = (brief) => write(brief, (h) => `*${h}*`, "Short answers are fine. Just reply here.");

const params = (o) =>
  Object.entries(o)
    .map(([k, v]) => `${k}=${encodeURIComponent(v.replace(/\r?\n/g, "\r\n"))}`)
    .join("&");

// A website cannot see which accounts are signed in, so Google's own account page checks it.
// Signed in with `from`: Gmail opens. Not signed in: Google asks for the login first, then opens Gmail.
// No `from`: Google asks which account to use.
export function gmailLink({ from, to, subject, body }) {
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&${params({ to, su: subject, body })}`;
  return `https://accounts.google.com/AccountChooser?${params({ ...(from && { Email: from }), continue: gmail })}`;
}

// Gmail's phone website ignores the message in a link and opens only the inbox. So on a phone we use
// a mail link: the phone's own mail app opens it as a ready draft.
export const mailLink = ({ to, subject, body }) => `mailto:${encodeURIComponent(to)}?${params({ subject, body })}`;

// "Desktop site" on a phone does not count: Gmail then shows its computer version, where gmailLink works.
export const isPhone = (userAgent) => /Android|iPhone|iPad|iPod/i.test(userAgent);
