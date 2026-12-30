// The standard reader: plain word lists, no AI. It only says "the client wrote something about this".
// shortcut: English and a few Hindi words. Add words here when a real message shows a gap.
const MONTH = "(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)[a-z]*";
const SIGNALS = {
  pages: /\bpages?\b|\b(?:about|contact) us\b/i,
  features: /\b(?:orders?(?! to\b)|ordering|book(?:ings?)?|bookings?|pay|payments?|login|cart|checkout|blog|chat|sell|forms?)\b/i,
  content: /\b(?:photos?|pics?|pictures?|images?|videos?|logo|content)\b/i,
  deadline: new RegExp(
    `\\b(?:asap|urgent(?:ly)?|jaldi|deadline)\\b|\\b\\d{1,2}(?:st|nd|rd|th)? ${MONTH}\\b|\\b${MONTH} \\d{1,2}\\b|\\b(?:next|this) (?:week|month)\\b|\\b(?:in|within) \\w+ (?:days?|weeks?|months?)\\b`,
    "i",
  ),
  done: /\b(?:finished|done|complete) when\b/i,
  purpose: /\b(?:goal|purpose|so that)\b|\b(?:for|4) (?:my|our) \w+|\bke liye\b/i,
  audience: /\b(?:customers?|patients?|students?|visitors?|users?|guests?|members?|ppl|people|families|parents)\b/i,
  style: /\b(?:modern|simple|clean|minimal|elegant|premium|cool|beautiful|colou?rs?|theme|looks? like)\b/i,
  domain: /\b(?:domain|hosting)\b/i,
  budget: /\b(?:budget(?! filters?\b)|cheap|affordable|sasta|lakh|rupees|dollars)\b|[₹$€£]\s?\d|\b\d+k\b|\brs\.? ?\d/i,
  approval: /\b(?:approv(?:e[sd]?|al)|revisions?|rounds? of changes)\b/i,
  support: /\b(?:maintenance|maintain|support|look after)\b/i,
};

// One finding for each detail the message touches: the client's words around the sign, always unclear.
export function scan(sentences) {
  return Object.entries(SIGNALS).flatMap(([key, sign]) => {
    for (const { text } of sentences) {
      // Web and email addresses are names, not requests.
      const at = text.replace(/\S*(?:https?:|www\.|@)\S*/gi, (m) => " ".repeat(m.length)).search(sign);
      if (at === -1) continue;
      const start = Math.max(...[", ", "; "].map((c) => text.lastIndexOf(c, at) + 1));
      const ends = [", ", "; "].map((c) => text.indexOf(c, at)).filter((i) => i !== -1);
      const quote = text.slice(start, ends.length ? Math.min(...ends) : undefined).trim();
      return [{ key, state: "unclear", title: "", quote, reason: "The client wrote about this. Check what it means.", question: "" }];
    }
    return [];
  });
}
