import { expect, test } from "vitest";
import { buildItems, checkReading, findQuote, hasExtraDetail, isNegated, unusedParts } from "./checks.js";
import { detailState, getDeliverableStatus, statusLine } from "./details.js";
import { BAKERY as bakery } from "./sample.js";
import { splitMessage } from "./split.js";

const sentences = splitMessage(bakery);
const find = (key, state, quote, title = quote) => ({ key, state, title, quote, reason: "", question: "" });
const itemsOf = (text, findings) => buildItems(splitMessage(text), text, findings);
const get = (items, key) => items.find((i) => i.key === key);

test("findQuote returns the client's original text or null", () => {
  expect(findQuote(bakery, "home,  menu and contact page").text).toBe("Home, menu and contact page");
  expect(findQuote(bakery, "online payment")).toBeNull();
  expect(findQuote(bakery, "  ")).toBeNull();
  expect(findQuote("We don’t know", "don't know").text).toBe("don’t know");
  expect(findQuote("Start with art", "art").start).toBe(11);
  expect(findQuote("İstanbul 🎂 cafe", "cafe").text).toBe("cafe");
});

test("hasExtraDetail", () => {
  expect(hasExtraDetail("Live before 14 February 2027", "live before 14 February")).toBe(true);
  expect(hasExtraDetail("Pages: Home, Menu, Contact", "Home, menu and contact page")).toBe(false);
  expect(hasExtraDetail("Budget of 25,000", "Budget 25k")).toBe(true);
  expect(hasExtraDetail("Approved by Rahul", "my brother approves")).toBe(true);
  expect(hasExtraDetail("Send to a@example.com", "send it by email")).toBe(true);
  expect(hasExtraDetail("Budget is $25", "budget is 25")).toBe(true);
});

test("isNegated", () => {
  expect(isNegated("We don't need online payment.")).toBe(true);
  expect(isNegated("We don’t need it")).toBe(true);
  expect(isNegated("Payment nahi chahiye")).toBe(true);
  expect(isNegated("You cant use blue")).toBe(true);
  expect(isNegated("We want a notice board")).toBe(false);
  expect(isNegated("Live no later than 5 May")).toBe(false);
});

test("the AI found nothing: all 12 are missing", () => {
  const items = buildItems(sentences, bakery, []);
  expect(items).toHaveLength(12);
  expect(items.every((i) => i.state === "missing")).toBe(true);
});

test("a made-up quote is thrown away", () => {
  const items = buildItems(sentences, bakery, [find("domain", "confirmed", "we own bakery.com")]);
  expect(get(items, "domain").state).toBe("missing");
});

test("an extra fact in the title is replaced by the client's words", () => {
  const items = buildItems(sentences, bakery, [
    find("deadline", "confirmed", "live before 14 February", "Live before 14 February 2027"),
  ]);
  expect(get(items, "deadline")).toMatchObject({ state: "confirmed", title: "live before 14 February" });
});

test("an extra fact in an AI question never reaches the client", () => {
  const f = { ...find("budget", "unclear", "Budget is tight"), question: "Is 500 dollars fine?" };
  expect(get(buildItems(sentences, bakery, [f]), "budget").question).toBe("What is your budget range?");
});

test("a sentence that says no is never confirmed", () => {
  const items = itemsOf("We don't need online payment. Just 3 pages.", [
    find("features", "confirmed", "online payment"),
    find("pages", "confirmed", "3 pages"),
  ]);
  expect(get(items, "features")).toMatchObject({ state: "unclear", quote: { text: "We don't need online payment." } });
  expect(get(items, "pages").state).toBe("confirmed");
});

test("confirmed and unclear for one detail counts as unclear, and both stay visible", () => {
  const items = itemsOf("Launch 15 March, or maybe April", [
    find("deadline", "confirmed", "15 March"),
    find("deadline", "unclear", "maybe April"),
  ]);
  expect(items.filter((i) => i.key === "deadline")).toHaveLength(2);
  expect(detailState("deadline", items)).toBe("unclear");
});

test("status line, checklist and unused sentences", () => {
  const { items, deliverables, parts, title } = checkReading(sentences, bakery, {
    title: "Bakery website for Acme",
    tags: [{ sentenceId: "s2", section: "features" }],
    findings: [
      find("pages", "confirmed", "Home, menu and contact page"),
      find("features", "unclear", "send cake orders from the site"),
      find("content", "unclear", "I will send photos"),
      find("deadline", "confirmed", "live before 14 February"),
    ],
    deliverables: [
      { title: "Build the pages", key: "pages", quote: "Home, menu and contact page" },
      { title: "Cake ordering", key: "features", quote: "send cake orders from the site" },
      { title: "Blog", key: "features", quote: "a blog" },
    ],
  });
  expect(title).toBe("New website");
  expect(statusLine(items)).toBe("Not ready: 3 important details open");
  expect(deliverables.map((d) => getDeliverableStatus(d, items).status)).toEqual(["start", "wait"]);
  expect(parts.map((p) => p.section)).toEqual(["other", "features", "other", "other", "other", "other"]);
  expect(unusedParts(parts, items.filter((i) => !["purpose", "budget"].includes(i.key))).map((p) => p.id)).toEqual(["s1", "s6"]);
  expect(statusLine(items.map((i) => ({ ...i, state: "confirmed" })))).toBe("Ready to start");
});
