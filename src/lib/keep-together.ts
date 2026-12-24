import { createElement, type ReactNode } from "react";

/** Phone numbers, "Medi-Cal", "Post-Op", "same-day" and "Dr. Name" read as one word, so never split them. */
const UNBREAKABLE = /(\(\d{3}\) \d{3}-\d{4}|Medi-Cal|Post-[Oo]p|[Ss]ame-day|Dr\. [A-Z][a-z]+)/;

/**
 * Renders copy from the data files with those terms kept on one line. They only
 * split when a line is too narrow to hold one, so large text never overflows.
 */
export function keepTogether(text: string): ReactNode {
  const parts = text.split(UNBREAKABLE);
  if (parts.length === 1) return text;
  return parts.map((part, index) =>
    index % 2
      ? createElement("span", { key: index, className: "inline-block" }, part)
      : part,
  );
}
