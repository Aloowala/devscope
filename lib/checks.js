import { DETAILS, detailOf } from "./details.js";
import { scan } from "./signals.js";

const plain = (s) => s.replace(/[\u2018\u2019\u201B`]/g, "'").replace(/[\u201C\u201D]/g, '"');

// Lowercase, straight quote marks, single spaces. `at[i]` is the place of character i in the original.
function normalize(text) {
  let out = "";
  const at = [];
  for (let i = 0; i < text.length; i++) {
    const c = /\s/.test(text[i]) ? " " : plain(text[i]).toLowerCase();
    if (c === " " && (out === "" || out.endsWith(" "))) continue;
    for (const unit of c.split("")) {
      out += unit;
      at.push(i);
    }
  }
  return { out, at };
}

export function findQuote(source, quote) {
  const { out, at } = normalize(source);
  const wanted = normalize(quote).out.trimEnd();
  if (!wanted) return null;
  const cutsWord = (i) => /[a-z0-9]{2}/.test(out.slice(Math.max(i - 1, 0), i + 1));
  for (let i = out.indexOf(wanted); i !== -1; i = out.indexOf(wanted, i + 1)) {
    if (cutsWord(i) || cutsWord(i + wanted.length)) continue;
    const start = at[i];
    const end = at[i + wanted.length - 1] + 1;
    return { text: source.slice(start, end), start, end };
  }
  return null;
}

const FACT_WORDS = new Set(
  ("january february march april may june july august september october november december " +
    "jan feb mar apr jun jul aug sep sept oct nov dec " +
    "monday tuesday wednesday thursday friday saturday sunday today tomorrow " +
    "two three four five six seven eight nine ten eleven twelve hundred thousand lakh crore million " +
    "rs inr usd eur gbp rupee rupees dollar dollars euro euros pound pounds").split(" "),
);
const WORD = /[\p{L}\p{M}\p{N}@]+(?:(?:[.'_]|(?<=\d),(?=\d))[\p{L}\p{M}\p{N}@]+)*|[₹$€£¥]/gu;

// shortcut: a name that is the first word of the title is not seen, because every title starts
// with a capital. Upgrade to a name list if that shows up in testing.
export function hasExtraDetail(title, quote) {
  const known = new Set((plain(quote).toLowerCase().match(WORD) ?? []));
  const text = plain(title);
  for (const m of text.matchAll(WORD)) {
    const word = m[0];
    const lower = word.toLowerCase();
    if (known.has(lower)) continue;
    if (/[\p{N}@₹$€£¥]|\p{L}\.\p{L}/u.test(word) || FACT_WORDS.has(lower)) return true;
    const startsSentence = /(^|[.!?:])[\s"'(]*$/.test(text.slice(0, m.index));
    if (!startsSentence && /^\p{Lu}/u.test(word)) return true;
  }
  return false;
}

export function isNegated(sentence) {
  const text = plain(sentence)
    .toLowerCase()
    .replace(/\bno (later|more|less|fewer) than\b|\bnot only\b/g, "");
  return /\b(not|no|never|without|none|neither|nor|cannot|nahi|nahin|(do|does|did|is|are|was|were|wo|ca|should|could|would|have|has|must|need)n'?t)\b/.test(
    text,
  );
}

const overlaps = (a, b) => a.start < b.end && b.start < a.end;

// The whole sentence (or sentences) around a quote, if one of them says "not".
function negatedAround(sentences, source, quote) {
  const around = sentences.filter((s) => overlaps(s, quote));
  if (!around.some((s) => isNegated(s.text))) return null;
  const start = around[0].start;
  const end = around.at(-1).end;
  return { text: source.slice(start, end), start, end };
}

export function buildItems(sentences, source, findings) {
  const items = [];
  const add = (item) => items.push({ id: `i${items.length + 1}`, answer: null, ...item });

  for (const { key, label, question } of DETAILS) {
    const seen = new Set();
    for (const f of findings.filter((f) => f.key === key)) {
      const quote = findQuote(source, f.quote);
      if (!quote || seen.has(quote.start)) continue;
      seen.add(quote.start);

      const negated = negatedAround(sentences, source, quote);
      const base = {
        key,
        title: !f.title.trim() || hasExtraDetail(f.title, quote.text) ? quote.text : f.title.trim(),
        quote: { messageId: "m1", ...quote },
      };
      if (f.state === "confirmed" && !negated) {
        add({ ...base, state: "confirmed", reason: null, question });
      } else if (negated && f.state === "confirmed") {
        add({
          ...base,
          state: "unclear",
          title: negated.text,
          quote: { messageId: "m1", ...negated },
          reason: "The client says no to something here.",
          question,
        });
      } else {
        add({
          ...base,
          state: "unclear",
          reason: ownWords(f.reason, source) ?? "This can mean more than one thing.",
          question: ownWords(f.question, source) ?? question,
        });
      }
    }
    if (seen.size === 0) {
      add({ key, state: "missing", title: label, reason: null, question, quote: null });
    }
  }
  return items;
}

// AI text is kept only if it brings no fact that the client did not write.
function ownWords(text, source) {
  const t = text?.trim();
  return t && !hasExtraDetail(t, source) ? t : null;
}

export function buildDeliverables(sentences, source, list, items) {
  return list.flatMap((d) => {
    const quote = findQuote(source, d.quote);
    if (!quote || !detailOf(d.key) || negatedAround(sentences, source, quote)) return [];
    const same = items.filter((i) => i.key === d.key);
    const item =
      same.find((i) => i.quote && overlaps(i.quote, quote)) ?? same.find((i) => i.state !== "confirmed") ?? same[0];
    const title = !d.title.trim() || hasExtraDetail(d.title, quote.text) ? quote.text : d.title.trim();
    return [{ title, itemId: item.id, done: false }];
  }).map((d, i) => ({ id: `d${i + 1}`, ...d }));
}

export function unusedParts(parts, items) {
  return parts.filter((p) => !items.some((i) => i.quote && overlaps(i.quote, p)));
}

// Everything the AI said goes through here before it leaves the server.
export function checkReading(sentences, source, reading) {
  const read = buildItems(sentences, source, reading.findings);
  const missed = scan(sentences).filter((f) => read.some((i) => i.key === f.key && i.state === "missing"));
  const items = missed.length ? buildItems(sentences, source, [...reading.findings, ...missed]) : read;
  return {
    title: ownWords(reading.title, source) ?? "New website",
    parts: sentences.map((s) => ({
      ...s,
      messageId: "m1",
      section: reading.tags.find((t) => t.sentenceId === s.id)?.section ?? "other",
    })),
    items,
    deliverables: buildDeliverables(sentences, source, reading.deliverables, items),
  };
}
