import { expect, test } from "vitest";
import { buildItems } from "./checks.js";
import { buildEmail, buildWhatsApp, gmailLink, isPhone, mailLink } from "./message.js";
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

test("on a phone the mail link carries the whole message", () => {
  const url = new URL(mailLink({ to: "a+b@example.com", subject: "A & B", body: "1\n2 #? 50% हाँ" }));
  expect(url.protocol).toBe("mailto:");
  expect(decodeURIComponent(url.pathname)).toBe("a+b@example.com");
  expect(url.searchParams.get("subject")).toBe("A & B");
  expect(url.searchParams.get("body")).toBe("1\r\n2 #? 50% हाँ");
  expect(mailLink({ to: "", subject: "A b", body: "" })).toBe("mailto:?subject=A%20b&body=");
});

test("a phone in desktop mode counts as a computer", () => {
  expect(isPhone("Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36")).toBe(true);
  expect(isPhone("Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1")).toBe(true);
  expect(isPhone("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36")).toBe(false);
  expect(isPhone("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143.0.0.0 Safari/537.36")).toBe(false);
});

test("Google checks the developer's account first, and the client is only in To", () => {
  const email = { to: "client@example.com", subject: "", body: "" };
  const url = new URL(gmailLink({ ...email, from: "me+work@example.com" }));
  expect(url.host).toBe("accounts.google.com");
  expect(url.searchParams.get("Email")).toBe("me+work@example.com");
  expect(new URL(url.searchParams.get("continue")).searchParams.get("to")).toBe("client@example.com");
  expect(gmailLink(email)).not.toContain("Email=");
});
