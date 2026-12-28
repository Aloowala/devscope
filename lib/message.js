import { DETAILS, detailOf } from "./details.js";

const noted = (brief) =>
  DETAILS.flatMap((d) => brief.items.filter((i) => i.key === d.key && i.state === "confirmed")).map(
    (i) => `${detailOf(i.key).label}: ${i.answer?.text ?? i.title}`,
  );

// Every question that can go to the client, in order. `id` is what `outgoing.off` holds.
export function questionsFor(brief) {
  const open = DETAILS.flatMap((d) =>
    brief.items.filter((i) => i.key === d.key && i.state !== "confirmed").map((i) => ({ ...i, must: d.must })),
  ).map((i) => ({ id: i.id, text: i.question, must: i.must }));
  const custom = brief.customQuestions.map((q) => ({ id: q.id, text: q.text, must: true }));
  return [...open.filter((q) => q.must), ...custom, ...open.filter((q) => !q.must)];
}

function write(brief, heading) {
  const asked = questionsFor(brief).filter((q) => !brief.outgoing.off.includes(q.id));
  const facts = noted(brief);
  const numbered = (list, from) => list.map((q, i) => `${from + i}. ${q.text}`).join("\n");
  const must = asked.filter((q) => q.must);
  const rest = asked.filter((q) => !q.must);
  return [
    "Hello,",
    "Thank you for your message about the website.",
    facts.length && `${heading("What I noted")}\n${facts.map((f) => `- ${f}`).join("\n")}`,
    must.length && `${heading("Important questions")}\n${numbered(must, 1)}`,
    rest.length && `${heading("Good to know")}\n${numbered(rest, must.length + 1)}`,
    asked.length
      ? "Please reply with your answers, and tell me if I noted anything wrong."
      : "Please tell me if I noted anything wrong.",
    "Thank you",
  ]
    .filter(Boolean)
    .join("\n\n");
}

export const buildEmail = (brief) => ({
  subject: `${brief.title}: ${questionsFor(brief).some((q) => !brief.outgoing.off.includes(q.id)) ? "a few questions" : "what I noted"}`,
  body: write(brief, (h) => h),
});

export const buildWhatsApp = (brief) => write(brief, (h) => `*${h}*`);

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
