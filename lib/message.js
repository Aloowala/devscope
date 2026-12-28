import { DETAILS, detailOf } from "./details.js";

const noted = (brief) =>
  DETAILS.flatMap((d) => brief.items.filter((i) => i.key === d.key && i.state === "confirmed")).map(
    (i) => `${detailOf(i.key).label}: ${i.answer?.text ?? i.title}`,
  );

// Every question that can go to the client, in order. `id` is what `outgoing.off` holds.
export function questionsFor(brief) {
  const open = DETAILS.flatMap((d) =>
    brief.items
      .filter((i) => i.key === d.key && i.state !== "confirmed")
      .map((i) => ({ id: i.id, text: i.question, name: i.question, must: d.must })),
  );
  const custom = brief.customQuestions.map((q) => ({ id: q.id, text: q.text, name: `${q.title} (your question)`, must: false }));
  return [...open.filter((q) => q.must), ...open.filter((q) => !q.must), ...custom];
}

function write(brief, heading, replyLine) {
  const asked = questionsFor(brief).filter((q) => !brief.outgoing.off.includes(q.id));
  const facts = noted(brief);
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

export const gmailLink = ({ to, subject, body }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&${params({ to, su: subject, body })}`;

export const mailtoLink = ({ to, subject, body }) => `mailto:${encodeURIComponent(to)}?${params({ subject, body })}`;

// Returns the number for wa.me, or null when it cannot be a full international number.
export function whatsAppNumber(input) {
  const digits = input.replace(/\D/g, "").replace(/^00/, "");
  const noCountryCode = digits.length === 10 && !/^\s*(\+|00)/.test(input);
  return digits.length < 8 || digits.length > 15 || digits.startsWith("0") || noCountryCode ? null : digits;
}
