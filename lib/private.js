const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
const PHONE = /(?<![\w.,])\+?\(?\d+(?:[ .()-]{1,2}\d+)*(?![\w,])/g;

// 25000-50000 is a price range and 15-03-2027 is a date. A phone number has 10 to 15 digits.
function isPhone(text) {
  const digits = text.replace(/\D/g, "").length;
  const groups = text.match(/\d+/g);
  return digits >= 10 && digits <= 15 && (groups.length === 1 || !groups.some((g) => g.endsWith("000")));
}

// Swaps emails and phone numbers for names like [email1] before the text goes to an AI service.
// `restore` puts them back in the answer, so quotes still match the client's message.
export function hidePrivate(sentences) {
  const real = new Map();
  const hide = (kind) => (found) => {
    const name = `[${kind}${real.size + 1}]`;
    real.set(name, found);
    return name;
  };
  const hidden = sentences.map(({ id, text }) => ({
    id,
    text: text.replace(EMAIL, hide("email")).replace(PHONE, (m) => (isPhone(m) ? hide("phone")(m) : m)),
  }));
  const restore = (value) => {
    if (typeof value === "string") return value.replace(/\[(?:email|phone)\d+\]/g, (name) => real.get(name) ?? name);
    if (Array.isArray(value)) return value.map(restore);
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, restore(v)]));
    return value;
  };
  return { hidden, restore };
}
