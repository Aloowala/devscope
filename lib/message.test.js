import { expect, test } from "vitest";
import { buildItems } from "./checks.js";
import { buildEmail, buildWhatsApp, gmailLink, whatsAppNumber } from "./message.js";
import { BAKERY } from "./sample.js";
import { splitMessage } from "./split.js";

const items = buildItems(splitMessage(BAKERY), BAKERY, [
  { key: "pages", state: "confirmed", title: "Home, menu and contact", quote: "Home, menu and contact page" },
]);
const brief = {
  title: "Bakery website",
  items,
  customQuestions: [{ id: "q1", title: "Logo", text: "Can you send the logo?" }],
  estimateDays: 77,
  outgoing: { off: [] },
};

test("order of the email, and the estimate stays out", () => {
  const { body } = buildEmail(brief);
  const places = ["Hello,", "Pages: Home, menu and contact", "Important questions", "Can you send the logo?", "Good to know", "Thank you"].map(
    (t, i) => (i === 5 ? body.lastIndexOf(t) : body.indexOf(t)),
  );
  expect(places.every((p) => p >= 0)).toBe(true);
  expect(places).toEqual([...places].sort((a, b) => a - b));
  expect(body + buildWhatsApp(brief)).not.toContain("77");
});

test("a question that is switched off is left out", () => {
  const off = { ...brief, outgoing: { off: ["q1"] } };
  expect(buildEmail(off).body).not.toContain("send the logo?");
});

test("an answer replaces the question", () => {
  const answered = {
    ...brief,
    items: items.map((i) => (i.key === "deadline" ? { ...i, state: "confirmed", answer: { text: "1 June" } } : i)),
  };
  expect(buildEmail(answered).body).toContain("Deadline: 1 June");
  expect(buildEmail(answered).body).not.toContain("When do you need the site live?");
});

test("links keep special characters", () => {
  const url = new URL(gmailLink({ to: "a+b@example.com", subject: "A & B", body: "1\n2 #?" }));
  expect(url.searchParams.get("to")).toBe("a+b@example.com");
  expect(url.searchParams.get("su")).toBe("A & B");
  expect(url.searchParams.get("body")).toBe("1\r\n2 #?");
});

test("WhatsApp number", () => {
  expect(whatsAppNumber("+91 98765 43210")).toBe("919876543210");
  expect(whatsAppNumber("0091 98765-43210")).toBe("919876543210");
  expect(whatsAppNumber("98765 43210")).toBeNull();
  expect(whatsAppNumber("098765 43210")).toBeNull();
  expect(whatsAppNumber("12")).toBeNull();
});
