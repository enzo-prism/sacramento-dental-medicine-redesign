import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { inlineLabel } from "./inline-label.ts";

describe("inlineLabel", () => {
  it("keeps brand names and acronyms cased mid-sentence", () => {
    assert.match(inlineLabel("Invisalign"), /Invisalign/);
    assert.match(inlineLabel("PRF"), /PRF/);
  });

  it("reads naturally for labels that are not plain nouns", () => {
    assert.equal(inlineLabel("Evening dentist"), "evening dental visits");
    assert.equal(inlineLabel("Teeth grinding & night guards"), "night guards");
    assert.equal(inlineLabel("Wisdom teeth"), "wisdom teeth removal");
  });

  it("lowercases ordinary labels", () => {
    assert.equal(inlineLabel("Dental implants"), "dental implants");
  });
});
