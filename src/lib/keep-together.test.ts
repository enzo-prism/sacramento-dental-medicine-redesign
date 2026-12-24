import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidElement, type ReactElement } from "react";
import { keepTogether } from "./keep-together.ts";

const text = (node: unknown): string =>
  Array.isArray(node)
    ? node.map(text).join("")
    : isValidElement(node)
      ? text((node as ReactElement<{ children: unknown }>).props.children)
      : String(node);

const kept = (copy: string) =>
  [keepTogether(copy)].flat().filter(isValidElement).map(text);

test("keeps phone numbers and names on one line without changing the copy", () => {
  const copy = "We do not accept Medi-Cal. Call (916) 727-6453 and ask for Dr. Sheppard.";
  assert.equal(text(keepTogether(copy)), copy);
  assert.deepEqual(kept(copy), ["Medi-Cal", "(916) 727-6453", "Dr. Sheppard"]);
});

test("returns plain copy untouched", () => {
  assert.equal(keepTogether("Gentle cleanings."), "Gentle cleanings.");
});
