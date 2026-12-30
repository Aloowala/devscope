import { expect, test } from "vitest";
import { buildEmail } from "./message.js";
import { allItems, guessPreset, patchItem, PRESETS } from "./presets.js";
import { BAKERY } from "./fixture.js";
import { SAMPLES } from "./samples.js";

test("the client's words pick the kind of project", () => {
  expect(guessPreset(BAKERY)).toBe("shop");
  expect(SAMPLES.map((s) => guessPreset(s.text))).toEqual(["shop", "shop", "booking"]);
  expect(guessPreset("Patients should book appointments online")).toBe("booking");
  expect(guessPreset("Students log in and track attendance on a dashboard")).toBe("app");
  expect(guessPreset("Please redesign our old website")).toBe("redesign");
  expect(guessPreset("Hello, can you help me?")).toBe("basic");
});

test("no check is there twice in one kind", () => {
  for (const { checks } of PRESETS) expect(new Set(checks.map((c) => c.key)).size).toBe(checks.length);
});

test("an answer brings its follow-up questions, and they reach the message", () => {
  const brief = { title: "Shop", kind: "shop", items: [], customQuestions: [{ id: "q1", title: "Logo", text: "Can you send the logo?" }], outgoing: { off: [], note: "Can we talk on Friday?" } };
  expect(allItems(brief).every((i) => typeof i.must === "boolean")).toBe(true);
  const pay = allItems(brief).find((i) => i.id === "shop.payment");
  const paid = { ...brief, ...patchItem(pay, { state: "confirmed", answer: { text: "Pay on the site" } })(brief) };
  expect(allItems(paid).filter((i) => i.after === "Pay on the site")).toHaveLength(2);
  const { body } = buildEmail(paid);
  for (const words of ["only send an order? Pay on the site", "Which payment company", "Can you send the logo?", "Can we talk on Friday?"]) expect(body).toContain(words);
  expect(buildEmail({ ...paid, skip: ["shop.payment"] }).body).not.toContain("payment company");
});

test("a brief saved before presets existed keeps working", () => {
  const old = { items: [], customQuestions: [] };
  expect(allItems(old)).toEqual([]);
});

test("the same question is not asked twice", () => {
  const item = { id: "i1", key: "features", state: "unclear", title: "", question: "Should customers pay on the site?", answer: null };
  const brief = { kind: "shop", items: [item], customQuestions: [] };
  expect(allItems(brief).map((i) => i.id)).not.toContain("shop.payment");
  const paid = { ...brief, ...patchItem(item, { state: "confirmed", answer: { text: "Pay on the site" } })(brief) };
  expect(allItems(paid).filter((i) => i.after)).toHaveLength(2);
});

test("the client's own words answer a preset question, with the quote", () => {
  const quote = { messageId: "m1", text: "UPI/card payments", start: 0, end: 17 };
  const item = { id: "i1", key: "features", state: "confirmed", title: "UPI and card payments", question: "", answer: null, quote };
  const list = (i) => allItems({ kind: "shop", items: [i], customQuestions: [] });
  expect(list(item).find((i) => i.id === "shop.payment")).toMatchObject({ state: "confirmed", title: "Pay on the site", quote });
  expect(list(item).filter((i) => i.after)).toHaveLength(2);
  expect(list({ ...item, state: "unclear" }).find((i) => i.id === "shop.payment").state).toBe("missing");
});
