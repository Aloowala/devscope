// A dot after one of these is not the end of a sentence. The last case is a list number: "1. Home".
const NOT_AN_END = /(?:\b(?:rs|mr|mrs|ms|dr|approx|e\.g|i\.e)|^\s*\d+)\.$/i;

export function splitMessage(text) {
  const parts = [];
  let from = 0;
  const push = (to) => {
    const raw = text.slice(from, to);
    const trimmed = raw.trim();
    if (trimmed) {
      const start = from + raw.indexOf(trimmed);
      parts.push({ id: `s${parts.length + 1}`, text: trimmed, start, end: start + trimmed.length });
    }
    from = to;
  };
  // Needing a space after the mark keeps 2.5, web addresses and email addresses whole.
  for (const m of text.matchAll(/[.!?]+["'”’)]*(?=\s|$)|[\r\n]+/g)) {
    const end = m.index + m[0].length;
    if (!NOT_AN_END.test(text.slice(from, end))) push(end);
  }
  push(text.length);
  return parts;
}
