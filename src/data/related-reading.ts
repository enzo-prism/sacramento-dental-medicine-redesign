import { patientGuides } from "./guides.ts";
import { postOpGuides } from "./post-op.ts";
import { serviceEnrichments } from "./service-enrichments.ts";
import { symptomPages } from "./symptoms.ts";
import { interactiveTools } from "./tools.ts";

export type RelatedReading = { href: string; label: string };

const linksTo = (href: string) => (page: { relatedServices: { href: string }[] }) =>
  page.relatedServices.some((service) => service.href === href);

/**
 * Symptom, recovery, guide, and planning pages that already name a service as
 * related care, so the treatment page links back to them. Without this, most
 * of those pages had one link on the whole site, from their own directory.
 */
export function relatedReading(slug: string): RelatedReading[] {
  const match = linksTo(`/${slug}`);
  const alreadyLinked = serviceEnrichments[slug]?.guideLink?.href;
  return [
    ...symptomPages.filter(match).map((page) => ({ href: `/symptoms/${page.slug}`, label: page.label })),
    ...postOpGuides
      .filter(match)
      .map((page) => ({ href: `/post-op/${page.slug}`, label: `${page.procedureName} recovery` })),
    ...patientGuides.filter(match).map((page) => ({ href: `/guides/${page.slug}`, label: page.title })),
    ...interactiveTools.filter(match).map((page) => ({ href: `/tools/${page.slug}`, label: page.title })),
  ].filter(({ href }) => href !== alreadyLinked);
}
