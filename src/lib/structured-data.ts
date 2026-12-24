import { contact, doctors, structuredData } from "@/data/site";
import { servicePages } from "@/data/service-pages";
import { siteUrl } from "@/lib/site-url";

export const practiceId = structuredData["@id"];
const websiteId = `${siteUrl}/#website`;

const { "@context": _practiceContext, ...practiceEntity } = structuredData;
void _practiceContext;

// Every route refers to one practice. Its image is the actual office exterior.
export const practiceGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...practiceEntity,
      // Same @id as the Person on each profile page, where credentials live.
      employee: doctors.map((doctor) => ({
        "@type": "Person",
        "@id": `${siteUrl}${doctor.href}#person`,
        name: doctor.name,
        honorificSuffix: doctor.title,
        jobTitle: doctor.focus === "Endodontics" ? "Endodontist" : "Family and cosmetic dentist",
        url: `${siteUrl}${doctor.href}`,
      })),
      // Ties the practice to every reviewed treatment page's Service entity.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        "@id": `${siteUrl}/our-services#catalog`,
        name: "Dental services",
        url: `${siteUrl}/our-services`,
        itemListElement: servicePages
          .filter(({ slug }) => slug !== "our-services")
          .map(({ slug, navLabel }) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", "@id": `${siteUrl}/${slug}#service`, name: navLabel },
          })),
      },
    },
    {
      "@type": "WebSite", "@id": websiteId, url: siteUrl,
      name: contact.practiceName, inLanguage: "en-US",
      publisher: { "@id": practiceId },
    },
  ],
};

export function serviceJsonLd(
  path: string,
  name: string,
  description: string,
  serviceType?: string,
) {
  return {
    "@type": "Service",
    "@id": `${siteUrl}${path}#service`,
    name,
    description,
    url: `${siteUrl}${path}`,
    ...(serviceType ? { serviceType } : {}),
    areaServed: [...contact.serviceArea],
    provider: { "@id": practiceId },
  };
}

export function pageGraph(
  path: string,
  name: string,
  entities: object[] = [],
  type = "WebPage",
  mainEntityId?: string,
) {
  const url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  const isService = entities.some((entity) => "@type" in entity && entity["@type"] === "Service");
  const parentHub =
    path.startsWith("/guides/")
      ? { name: "Patient guides", item: `${siteUrl}/guides` }
      : path.startsWith("/tools/")
        ? { name: "Interactive tools", item: `${siteUrl}/tools` }
        : path.startsWith("/post-op/")
          ? { name: "Post-op recovery", item: `${siteUrl}/post-op` }
          : path.startsWith("/symptoms/")
            ? { name: "Dental symptoms", item: `${siteUrl}/symptoms` }
            : path.startsWith("/areas-we-serve/")
              ? { name: "Areas we serve", item: `${siteUrl}/areas-we-serve` }
              : isService
                ? { name: "Dental services", item: `${siteUrl}/our-services` }
                : null;
  const crumbs = [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    ...(parentHub ? [{ "@type": "ListItem", position: 2, name: parentHub.name, item: parentHub.item }] : []),
    ...(path !== "/" ? [{ "@type": "ListItem", position: parentHub ? 3 : 2, name, item: url }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type, "@id": `${url}#webpage`, url, name, inLanguage: "en-US",
        isPartOf: { "@id": websiteId }, about: { "@id": practiceId },
        ...(path !== "/" ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
        ...(mainEntityId || isService ? { mainEntity: { "@id": mainEntityId ?? `${url}#service` } } : {}),
      },
      ...(path !== "/" ? [{ "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs }] : []),
      ...entities,
    ],
  };
}
