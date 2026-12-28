import { expect, test } from "vitest";
import { scramble } from "./scramble";

test("scramble hides the letters, keeps the spaces and changes every turn", () => {
  const text = "Need a site.\nबजट 20k";
  const out = scramble(text, 3);
  expect(out).toHaveLength(text.length);
  expect(out.replace(/\S/g, "x")).toBe(text.replace(/\S/g, "x"));
  expect(out).not.toContain("undefined");
  expect(scramble(text, 4)).not.toBe(out);
  // No visible pattern such as S&S&S&.
  for (let turn = 0; turn < 100; turn++) expect(new Set(scramble("a".repeat(40), turn)).size).toBeGreaterThan(12);
});
