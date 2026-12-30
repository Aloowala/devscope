import { expect, test } from "vitest";
import { buildItems } from "./checks.js";
import { buildEmail, buildWhatsApp, gmailLink } from "./message.js";
import { BAKERY } from "./fixture.js";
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
  const places = ["Hello,", "Pages: Home, menu and contact", "Important", "Good to know", "Can you send the logo?", "Thank you"].map(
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
  const url = new URL(new URL(gmailLink({ to: "a+b@example.com", subject: "A & B", body: "1\n2 #?" })).searchParams.get("continue"));
  expect(url.searchParams.get("to")).toBe("a+b@example.com");
  expect(url.searchParams.get("su")).toBe("A & B");
  expect(url.searchParams.get("body")).toBe("1\r\n2 #?");
});

test("Google checks the developer's account first, and the client is only in To", () => {
  const email = { to: "client@example.com", subject: "", body: "" };
  const url = new URL(gmailLink({ ...email, from: "me+work@example.com" }));
  expect(url.host).toBe("accounts.google.com");
  expect(url.searchParams.get("Email")).toBe("me+work@example.com");
  expect(new URL(url.searchParams.get("continue")).searchParams.get("to")).toBe("client@example.com");
  expect(gmailLink(email)).not.toContain("Email=");
});
