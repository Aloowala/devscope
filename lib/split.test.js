import { expect, test } from "vitest";
import { BAKERY } from "./fixture.js";
import { splitMessage } from "./split.js";

const texts = (s) => splitMessage(s).map((p) => p.text);

test("bakery message has 6 sentences and exact places", () => {
  const parts = splitMessage(BAKERY);
  expect(parts).toHaveLength(6);
  for (const p of parts) expect(BAKERY.slice(p.start, p.end)).toBe(p.text);
});

test("numbers, addresses, short forms and list numbers stay whole", () => {
  expect(texts("Takes 2.5 days. See shop.example.com or a.b@example.com today!")).toHaveLength(2);
  expect(texts("Budget is Rs. 25000. Thanks")).toEqual(["Budget is Rs. 25000.", "Thanks"]);
  expect(texts("1. Home\n2. Menu\r\n\r\nBye")).toEqual(["1. Home", "2. Menu", "Bye"]);
});

test("nothing is lost", () => {
  const odd = "  What?! \n 🎂🎂 https://example.com/a?b=c \n\n(ok.) end";
  expect(texts(odd).join("").replace(/\s/g, "")).toBe(odd.replace(/\s/g, ""));
  expect(texts(" \n ")).toEqual([]);
});
