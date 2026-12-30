export const DETAILS = [
  { key: "pages", label: "Pages", must: true, question: "Which pages do you need?" },
  { key: "features", label: "Features", must: true, question: "What should people be able to do on the site?" },
  { key: "content", label: "Content", must: true, question: "Who will give the text, photos and logo?" },
  { key: "deadline", label: "Deadline", must: true, question: "When do you need the site live?" },
  { key: "done", label: "Definition of done", must: true, question: "How will we know the website is finished?" },
  { key: "purpose", label: "Purpose", must: false, question: "What is the main goal of the site?" },
  { key: "audience", label: "Audience", must: false, question: "Who will use the site?" },
  { key: "style", label: "Design style", must: false, question: "Which 2 or 3 websites do you like?" },
  { key: "domain", label: "Domain and hosting", must: false, question: "Do you have a domain and hosting?", options: [{ text: "Yes", ask: ["Who has the logins for the domain and hosting?"] }, { text: "No" }] },
  { key: "budget", label: "Budget", must: false, question: "What is your budget range?" },
  { key: "approval", label: "Approval and changes", must: false, question: "Who will approve the design?" },
  { key: "support", label: "Support after launch", must: false, question: "Who will look after the site after launch?" },
];

export const detailOf = (key) => DETAILS.find((d) => d.key === key);

// A detail can have several items. One open item keeps the whole detail open.
export function detailState(key, items) {
  const states = items.filter((i) => i.key === key).map((i) => i.state);
  if (states.includes("unclear")) return "unclear";
  return states.includes("confirmed") ? "confirmed" : "missing";
}

// Questions from the kind of project carry their own `must`. The 12 details have it in the list above.
export const isMust = (item) => item.must ?? detailOf(item.key).must;

export function statusLine(items) {
  const open = items.filter((i) => isMust(i) && i.state !== "confirmed").length;
  if (open === 0) return "Ready to start";
  return `${open} must-ask question${open === 1 ? "" : "s"} open`;
}

export function getDeliverableStatus(deliverable, items) {
  const item = items.find((i) => i.id === deliverable.itemId);
  if (!item || item.state === "confirmed") return { status: "start", waitsFor: null };
  return { status: "wait", waitsFor: item.question };
}
