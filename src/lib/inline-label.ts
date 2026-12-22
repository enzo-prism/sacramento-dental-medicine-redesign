/** Nav labels that name an audience or a topic rather than a treatment. */
const inlineNames: Record<string, string> = {
  "Evening dentist": "evening dental visits",
  "Teeth grinding & night guards": "night guards",
  "Wisdom teeth": "wisdom teeth removal",
};

/** A nav label for use mid-sentence, keeping brand names and acronyms intact. */
export function inlineLabel(label: string) {
  if (inlineNames[label]) return inlineNames[label];
  if (label.startsWith("Invisalign")) return label;
  return label.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase());
}
