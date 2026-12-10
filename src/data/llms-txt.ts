import { servicePageBySlug } from "./service-pages.ts";
import {
  contact,
  doctors,
  featuredServiceNav,
  hours,
  ownership,
  productionDomain,
  services,
  technology,
} from "./site.ts";

/** Shared Content-Type for /llms.txt and /llms-full.txt. */
export const llmsTxtContentType = "text/plain; charset=utf-8";

function pageUrl(path: string) {
  return `${productionDomain}${path}`;
}

function hoursLine() {
  return hours.map(({ day, time }) => `${day} ${time}`).join("; ");
}

const sheppard = doctors[1];
const ourServices = servicePageBySlug.get("our-services");
const wisdomTeeth = servicePageBySlug.get("wisdom-teeth");
const emergencies = servicePageBySlug.get("dental-emergencies");

if (!ourServices || !wisdomTeeth || !emergencies || !sheppard) {
  throw new Error("llms.txt is missing required practice pages or doctors");
}

const ourServicesDescription = ourServices.description;
const wisdomTeethDescription = wisdomTeeth.description;
const emergenciesDescription = emergencies.description;
const sheppardLine = `${sheppard.title}, ${sheppard.focus}. ${sheppard.highlights}.`;
const sheppardDescription = sheppard.description;

const summary = `${ownership.doctor} ${contact.tagline}. The office is at ${contact.addressLine1}, ${contact.addressLine2}. Call ${contact.phoneDisplay}.`;

function keyPageSections() {
  return [
    "## Services",
    "",
    `- [Dental services](${pageUrl("/our-services")}): ${ourServicesDescription}`,
    "",
    "## New patients",
    "",
    `- [New patients](${pageUrl("/new-patients")}): New dental patients welcome in Antelope and Greater Sacramento — kids, adults, and families.`,
    "",
    "## Schedule",
    "",
    `- [Schedule a visit](${pageUrl("/schedule")}): Book a dental appointment online, or call ${contact.phoneDisplay}. Evening appointments run until 7 PM on Wednesdays and Thursdays.`,
    "",
    "## Doctors",
    "",
    `- [Dr. Narodovich](${pageUrl("/meet-dr-narodovich")}): DMD, family and cosmetic dentistry.`,
    `- [Dr. Lucas L. Sheppard](${pageUrl("/meet-dr-sheppard")}): ${sheppardLine}`,
    "",
    "## Wisdom teeth",
    "",
    `- [Wisdom teeth removal](${pageUrl("/wisdom-teeth")}): ${wisdomTeethDescription}`,
    "",
    "## Emergency",
    "",
    `- [Emergency dentist](${pageUrl("/dental-emergencies")}): ${emergenciesDescription}`,
    "",
    "## Contact",
    "",
    `- [Contact the office](${pageUrl("/schedule")}): Call ${contact.phoneDisplay} or email ${contact.email}. ${contact.addressLine1}, ${contact.addressLine2}.`,
  ];
}

/**
 * llms.txt (https://llmstxt.org): a concise plain-language brief for AI
 * assistants and answer engines. The longer reference lives at /llms-full.txt.
 */
export function buildLlmsTxt() {
  return [
    `# ${contact.practiceName}`,
    "",
    `> ${summary}`,
    "",
    `- Full plain-text reference: ${pageUrl("/llms-full.txt")}`,
    `- Address: ${contact.addressLine1}, ${contact.addressLine2}`,
    `- Phone: ${contact.phoneDisplay}`,
    `- Email: ${contact.email}`,
    `- Hours: ${hoursLine()}`,
    "",
    ...keyPageSections(),
    "",
  ].join("\n");
}

/**
 * llms-full.txt: a longer plain-text reference built only from verified
 * practice facts already on the site.
 */
export function buildLlmsFullTxt() {
  const lines: string[] = [
    `# ${contact.practiceName} — Practice reference`,
    "",
    `> Canonical site: ${productionDomain} | Concise index: ${pageUrl("/llms.txt")}`,
    "",
    `> ${summary}`,
    "",
    "## Practice",
    "",
    `- Name: ${contact.practiceName}`,
    `- Ownership: ${ownership.doctor}`,
    `- Address: ${contact.addressLine1}, ${contact.addressLine2}`,
    `- Phone: ${contact.phoneDisplay}`,
    `- Email: ${contact.email}`,
    `- Hours: ${hoursLine()}`,
    `- Communities served: ${contact.serviceArea.join(", ")}`,
    `- Online booking: ${pageUrl("/schedule")}`,
    "- Same-day emergency visits are offered on weekdays when space allows, and are not guaranteed.",
    "",
    "## Doctors",
    "",
    ownership.doctorsIntro,
    "",
    `- [Dr. Narodovich, DMD](${pageUrl("/meet-dr-narodovich")}): Family and cosmetic dentistry. Education: The Ohio State University, Bachelor of Science; Temple University, Doctor of Dental Medicine.`,
    `- [Dr. Lucas L. Sheppard, DMD](${pageUrl("/meet-dr-sheppard")}): ${sheppardDescription}`,
    "",
    "## Services",
    "",
  ];

  for (const service of services) {
    lines.push(`### ${service.title}`, "", service.blurb, "");
    for (const detail of service.details) {
      lines.push(`- ${detail}`);
    }
    lines.push("");
  }

  lines.push("## Care pages", "");
  for (const item of featuredServiceNav) {
    const page = servicePageBySlug.get(item.href.slice(1));
    lines.push(`- [${item.label}](${pageUrl(item.href)}): ${page?.description ?? item.label}`);
  }

  lines.push("", "## Technology", "");
  for (const item of technology) {
    lines.push(`- ${item.title}: ${item.body}`);
  }

  lines.push("", ...keyPageSections(), "");
  return lines.join("\n");
}
