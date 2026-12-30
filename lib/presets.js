import { detailOf } from "./details.js";

// Extra checks for each kind of project. The 12 details in details.js are always checked too.
// same: the AI often asks this too. Its question is then kept, with these quick answers, and ours is left out.
// told: words that already answer it when they are in a confirmed quote, and the option they mean.
// options: quick answers. `ask` holds the follow-up questions that an answer brings.
const YES_NO = (ask) => [{ text: "Yes", ask }, { text: "No" }];

export const PRESETS = [
  { key: "basic", name: "Basic", about: "Only the 12 details every website needs.", checks: [] },
  {
    key: "business",
    name: "Business website",
    about: "Shows who you are and how to reach you.",
    words: /\b(company|firm|clinic|office|restaurant|agency)\b/gi,
    checks: [
      { key: "form", label: "Contact form", question: "Where should messages from the contact form go?", options: [{ text: "Email" }, { text: "WhatsApp" }, { text: "Both" }] },
      { key: "languages", label: "Languages", question: "Which languages should the site have?", options: [{ text: "One language" }, { text: "Two or more", ask: ["Who will write the text in each language?"] }] },
      { key: "updates", label: "Updates", question: "Who will change the text and photos later?", options: [{ text: "We will", ask: ["Which parts do you want to change yourself?"] }, { text: "You will", ask: ["How often will things change?"] }] },
      { key: "maps", label: "Google profile", question: "Do you have a Google Business Profile?", options: YES_NO(["Who has the login for it?"]) },
    ],
  },
  {
    key: "shop",
    name: "Online shop",
    about: "People order or buy products.",
    words: /\b(orders?|shop|store|sell|products?|cart|checkout|delivery|catalogu?e)\b/gi,
    checks: [
      { key: "payment", label: "Payment", must: true, same: /\bpay/i, told: [/\bupi\b|payment gateway|card payments?|pay online/i, "Pay on the site"], question: "Will customers pay on the site, or only send an order?", options: [{ text: "Pay on the site", ask: ["Which payment company do you use now, if any?", "Is your business registered, with a bank account for payments?"] }, { text: "Only send an order", ask: ["Where should new orders arrive: email or a list on the site?"] }] },
      { key: "delivery", label: "Delivery", must: true, same: /\bdeliver/i, told: [/\bcourier|\bshipping\b|home delivery|delivery (?:date|area|slot)/i, "Delivery"], question: "How will customers get their order?", options: [{ text: "Delivery", ask: ["Which areas do you deliver to, and what does it cost?"] }, { text: "Pick up", ask: ["On which days and hours can people pick up?"] }, { text: "Both", ask: ["Which areas do you deliver to, and what does it cost?", "On which days and hours can people pick up?"] }] },
      { key: "products", label: "Products", must: true, question: "How many products will you sell at the start?", options: [{ text: "Under 20" }, { text: "20 to 100", ask: ["Do you have the products, prices and photos in one file?"] }, { text: "More than 100", ask: ["Do you have the products, prices and photos in one file?"] }] },
      { key: "variants", label: "Sizes and options", question: "Do products have sizes, flavours or colours?", options: YES_NO(["Does the price change with the size or option?"]) },
      { key: "stock", label: "Prices and stock", question: "Who will update prices and stock?", options: [{ text: "We will" }, { text: "You will", ask: ["How often do prices and stock change?"] }] },
      { key: "returns", label: "Cancel and return", question: "Until when can a customer cancel, and who pays for a return?" },
    ],
  },
  {
    key: "booking",
    name: "Booking site",
    about: "People book a time, a table or a room.",
    words: /\b(book(?:ings?)?|appointments?|reservations?|reserve|slots?|calendar|schedule)\b/gi,
    checks: [
      { key: "services", label: "What to book", must: true, question: "What can people book, and how long does each one take?" },
      { key: "calendar", label: "Calendar", must: true, question: "Do you use a calendar for bookings now?", options: YES_NO(["Which calendar, and should both update each other?"]) },
      { key: "deposit", label: "Paying", must: true, same: /\bpay/i, question: "Do people pay when they book?", options: [{ text: "All of it", ask: ["Which payment company do you use now, if any?"] }, { text: "A part", ask: ["How much is that part, and when do you give it back?"] }, { text: "No" }] },
      { key: "staff", label: "People", question: "Is there one calendar, or one for each person?", options: [{ text: "One" }, { text: "One for each person", ask: ["Who works on which days and hours?"] }] },
      { key: "cancel", label: "Cancel or change", question: "How many hours before can people cancel or change?" },
      { key: "reminders", label: "Reminders", told: [/remind.*(?:whatsapp|sms)/i, "WhatsApp or SMS"], question: "Should people get a reminder?", options: [{ text: "Email" }, { text: "WhatsApp or SMS", ask: ["Who pays for the messages?"] }, { text: "No" }] },
    ],
  },
  {
    key: "app",
    name: "Web app",
    about: "People log in and do work inside it.",
    words: /\b(app|log ?in|sign ?in|accounts?|dashboard|portal|admin|users?|track)\b/gi,
    checks: [
      { key: "roles", label: "Kinds of users", must: true, question: "Which kinds of users are there, and what can each one do?" },
      { key: "first", label: "First version", must: true, question: "Which 3 things must work in the first version?" },
      { key: "login", label: "Login", must: true, question: "How should people log in?", options: [{ text: "Email and password" }, { text: "Google" }, { text: "Code on the phone", ask: ["Who pays for the SMS codes?"] }] },
      { key: "data", label: "Old data", question: "Is there old data to bring in?", options: YES_NO(["Which file or system is it in now?"]) },
      { key: "connect", label: "Other services", question: "Which other services must it work with?" },
      { key: "owner", label: "Owner", question: "Whose name will the accounts, code and data be in?" },
    ],
  },
  {
    key: "portfolio",
    name: "Portfolio",
    about: "Shows work, photos or videos.",
    words: /\b(portfolio|gallery|my work|photographer|artist|showcase)\b/gi,
    checks: [
      { key: "works", label: "Amount of work", must: true, question: "How many projects will you show at the start?" },
      { key: "media", label: "Photos or videos", question: "Will you show photos, videos or both?", options: [{ text: "Photos" }, { text: "Videos", ask: ["Where are the videos now?"] }, { text: "Both", ask: ["Where are the videos now?"] }] },
      { key: "private", label: "Private work", question: "Should any work need a password?", options: YES_NO(["Which projects are private?"]) },
      { key: "hire", label: "Contact", question: "How should people contact you?" },
    ],
  },
  {
    key: "redesign",
    name: "Redesign",
    about: "There is a site now and it needs a new one.",
    words: /\b(redesign|re-design|old (?:web)?site|current (?:web)?site|existing (?:web)?site|revamp|update (?:my|our) (?:web)?site)\b/gi,
    checks: [
      { key: "address", label: "Old site", must: true, question: "What is the address of the site now?" },
      { key: "logins", label: "Logins", must: true, question: "Who has the logins for the domain, the hosting and the site?" },
      { key: "keep", label: "Keep or change", must: true, question: "What must stay, and what must change?" },
      { key: "move", label: "Old pages", question: "Should all old pages move to the new site?", options: [{ text: "All" }, { text: "Some", ask: ["Which pages should not move?"] }] },
      { key: "google", label: "Google", question: "Do people find the old site on Google?", options: YES_NO(["Which pages bring the most visitors?"]) },
    ],
  },
];

export const presetOf = (key) => PRESETS.find((p) => p.key === key) ?? PRESETS[0];

// The kind whose words the client uses most. No such words: Basic.
export function guessPreset(text) {
  const [best] = PRESETS.map((p) => ({ key: p.key, n: p.words ? (text.match(p.words) ?? []).length : 0 })).sort((a, b) => b.n - a.n);
  return best.n ? best.key : "basic";
}

// Every question of a brief in one list: the 12 details, then the kind of project, then your own.
// A follow-up comes right after the question whose answer brought it.
// shortcut: only checks with `told` are compared with the message, so the client may have answered
// another one already. The developer adds that answer or unticks it. Upgrade: send them to the AI too.
export function allItems(brief) {
  const extra = (item) => ({ state: "missing", answer: null, quote: null, extra: true, must: false, title: item.label, ...item, ...brief.extra?.[item.id] });
  const withFollowUps = (item) => {
    const said = item.answer?.text ?? (item.state === "confirmed" ? item.title : null);
    const ask = item.options?.find((o) => o.text === said)?.ask ?? [];
    return [
      item,
      ...ask.map((question) => extra({ id: `${item.id}>${question}`, label: item.label, must: item.must, question, after: said })),
    ];
  };
  const kind = presetOf(brief.kind);
  const checks = kind.checks.map((c) => ({ ...c, id: `${kind.key}.${c.key}` })).filter((c) => !brief.skip?.includes(c.id));
  const asked = new Set();
  const details = brief.items.map((i) => {
    const { label, must, options } = detailOf(i.key);
    const twin = (i.answer || i.state !== "confirmed") && checks.find((c) => c.same?.test(i.question) && !asked.has(c));
    if (twin) asked.add(twin);
    return { ...i, label, must, options: twin?.options ?? options };
  });
  return [
    ...details,
    ...checks.filter((c) => !asked.has(c)).map((c) => {
      const proof = c.told && brief.items.find((i) => i.state === "confirmed" && !i.answer && i.quote && c.told[0].test(i.quote.text));
      return extra(proof ? { ...c, state: "confirmed", title: c.told[1], quote: proof.quote } : c);
    }),
    ...brief.customQuestions.map((q) => extra({ id: q.id, label: q.title, must: false, question: q.text, own: true })),
  ].flatMap(withFollowUps);
}

// The change that saves an answer or an edit, for updateBrief.
export const patchItem = (item, patch) => (brief) =>
  item.extra
    ? { extra: { ...brief.extra, [item.id]: { ...brief.extra?.[item.id], ...patch } } }
    : { items: brief.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)) };
