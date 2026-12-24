// Permanent redirects for legacy URLs. `next.config.ts` serves this list.
// Keep this module free of imports so the config loader and node tests can
// both read it directly.

export const CANONICAL_ORIGIN = "https://sacramentodentalmedicine.com";

/** Old hosts that still receive search clicks and must land in one hop. */
export const LEGACY_HOSTS = ["www.sacramentodentalmedicine.com"] as const;

export type SiteRedirect = {
  source: string;
  destination: string;
  permanent: true;
  has?: { type: "host"; value: string }[];
};

const servicesDestination = "/our-services";

/** Indexable routes whose old trailing-slash URL redirects to the clean path. */
export const trailingSlashRoutes = [
  "reviews",
  "schedule",
  "meet-dr-narodovich",
  "meet-dr-sheppard",
  "wisdom-teeth-removal-sacramento",
  "new-patients",
  "root-canal-therapy",
  "wisdom-teeth",
  "platelet-rich-fibrin",
  "our-services",
  "dental-crowns",
  "dental-fillings",
  "sedation-dentistry",
  "orthodontics",
  "invisalign",
  "tooth-extractions",
  "dental-implants",
  "gum-disease-treatment",
  "dental-emergencies",
  "preventive-care",
  "dental-care-children",
  "cosmetic",
  "teeth-whitening",
  "veneers",
  "bruxism",
  "dentures",
  "evening-dentist-antelope",
  "emergency-root-canal",
  "dental-bridges",
  "dental-bonding",
  "technology",
  "facts",
  "guides",
  "guides/dental-implant-cost-factors-sacramento",
  "guides/root-canal-vs-tooth-extraction",
  "guides/deep-cleaning-vs-regular-dental-cleaning",
  "guides/toothache-broken-tooth-what-to-do",
  "guides/dental-anxiety-comfort-options-antelope",
  "guides/invisalign-vs-braces-for-adults",
  "guides/how-to-use-dental-benefits-before-year-end",
  "guides/how-long-do-dental-crowns-and-fillings-last",
  "guides/signs-you-need-a-root-canal-beyond-pain",
  "guides/single-tooth-implant-vs-dental-bridge",
  "guides/child-first-dental-visit-and-age-7-bite-check",
  "tools",
  "tools/dental-emergency-checker",
  "tools/save-or-replace-tooth",
  "tools/comfort-planner",
  "tools/dental-cost-factors",
  "post-op",
  "post-op/wisdom-teeth",
  "post-op/tooth-extraction",
  "post-op/root-canal",
  "post-op/dental-implants",
  "symptoms",
  "symptoms/chipped-or-broken-tooth",
  "symptoms/throbbing-tooth-pain-at-night",
  "symptoms/swollen-gums-or-cheek",
  "symptoms/crown-or-filling-fell-out",
  "symptoms/bleeding-gums-when-brushing",
  "symptoms/sensitive-teeth-cold-hot",
  "symptoms/jaw-clicking-and-morning-headaches",
  "symptoms/wisdom-tooth-pain-and-swelling",
  "areas-we-serve",
  "areas-we-serve/citrus-heights",
  "areas-we-serve/north-highlands",
  "areas-we-serve/west-roseville",
  "areas-we-serve/rio-linda-elverta",
  "areas-we-serve/carmichael",
  "areas-we-serve/fair-oaks",
  "areas-we-serve/orangevale",
  "areas-we-serve/folsom",
] as const;

/**
 * Current pages whose canonical URL ends in a slash. The old-host catch-all
 * drops a trailing slash, so these keep theirs with an explicit rule.
 */
export const canonicalSlashPaths = ["/privacy-practices/"] as const;

/** Old site paths. Each also redirects with a trailing slash. */
export const legacyRedirects = [
  { source: "/home", destination: "/" },
  { source: "/services", destination: "/our-services" },
  { source: "/services/crowns-bridges", destination: "/dental-crowns" },
  { source: "/services/dental-implants", destination: "/dental-implants" },
  { source: "/services/dental-fillings", destination: "/dental-fillings" },
  { source: "/services/root-canal-therapy", destination: "/root-canal-therapy" },
  { source: "/services/dental-emergencies", destination: "/dental-emergencies" },
  { source: "/services/sedation-dentistry", destination: "/sedation-dentistry" },
  { source: "/services/wisdom-teeth", destination: "/wisdom-teeth" },
  { source: "/services/invisalign", destination: "/invisalign" },
  { source: "/about-us", destination: "/#doctors" },
  { source: "/our-practice", destination: "/#doctors" },
  { source: "/appointments", destination: "/schedule" },
  { source: "/contact-us", destination: "/schedule" },
  { source: "/deep-cleanings", destination: "/gum-disease-treatment" },
  { source: "/dental-blog", destination: "/guides" },
  { source: "/dental-blog/archive-202508", destination: "/guides" },
  { source: "/dental-blog/archive-202606", destination: "/guides" },
  { source: "/dental-blog/archive-202607", destination: "/guides" },
  {
    source: "/dental-blog/category/sedation-dentistry",
    destination: "/sedation-dentistry",
  },
  {
    source: "/dental-blog/2746152-is-sedation-dentistry-right-for-you",
    destination: "/sedation-dentistry",
  },
  {
    source: "/dental-blog/2758139-choosing-sedation-dentistry-for-treatment",
    destination: "/sedation-dentistry",
  },
  {
    source: "/dental-blog/2758140-sedation-dentistry-in-sacramento-separating-the-myths-from-the-facts",
    destination: "/sedation-dentistry",
  },
  {
    source:
      "/dental-blog/2758141-no-fear-no-anxiety-dentistry-in-antelope-ca-comfortable-care-for-the-whole-family",
    destination: "/sedation-dentistry",
  },
  { source: "/oral-surgery", destination: "/tooth-extractions" },
  { source: "/our-dental-team", destination: "/#doctors" },
  { source: "/our-office", destination: "/schedule" },
  { source: "/patient-reviews", destination: "/reviews" },
  { source: "/privacy-policy", destination: "/privacy-practices/" },
  { source: "/wisdom-teeth-removal", destination: "/wisdom-teeth" },
  { source: "/prf", destination: "/platelet-rich-fibrin" },
  { source: "/grafting", destination: "/platelet-rich-fibrin" },
  { source: "/restorations", destination: "/dental-crowns" },
  { source: "/sedation-dentistry-guide", destination: "/sedation-dentistry" },
  { source: "/preroll-lp", destination: servicesDestination },
  { source: "/tmj", destination: "/bruxism" },
  { source: "/bridges", destination: "/dental-bridges" },
  { source: "/bonding", destination: "/dental-bonding" },
  { source: "/postop", destination: "/post-op" },
  { source: "/areas", destination: "/areas-we-serve" },
  { source: "/evening-dentist", destination: "/evening-dentist-antelope" },
  // Merged December 22, 2026: both pages covered the same day-by-day recovery.
  { source: "/guides/wisdom-teeth-recovery-timeline", destination: "/post-op/wisdom-teeth" },
] as const;

/** Redirects on the canonical host. Every destination is a final URL. */
function pathRedirects(): { source: string; destination: string }[] {
  return [
    ...trailingSlashRoutes.map((slug) => ({
      source: `/${slug}/`,
      destination: `/${slug}`,
    })),
    ...legacyRedirects.flatMap(({ source, destination }) => [
      { source, destination },
      { source: `${source}/`, destination },
    ]),
  ];
}

/**
 * The full ordered redirect list. Old-host URLs that match a known path go
 * straight to the final canonical URL, so `www` + legacy path or trailing
 * slash is one 308 instead of a host hop followed by a path hop. Anything else
 * on an old host keeps its path (without a trailing slash, as Next's `:path*`
 * captures it) on the canonical host.
 */
export function siteRedirects(): SiteRedirect[] {
  const paths = pathRedirects();
  const legacyHostRules = LEGACY_HOSTS.flatMap((host) => {
    const has = [{ type: "host" as const, value: host }];
    return [
      ...paths.map(({ source, destination }) => ({
        source,
        destination: `${CANONICAL_ORIGIN}${destination}`,
        permanent: true as const,
        has,
      })),
      ...canonicalSlashPaths.map((path) => ({
        source: path,
        destination: `${CANONICAL_ORIGIN}${path}`,
        permanent: true as const,
        has,
      })),
      {
        source: "/:path*",
        destination: `${CANONICAL_ORIGIN}/:path*`,
        permanent: true as const,
        has,
      },
    ];
  });

  return [
    ...legacyHostRules,
    ...paths.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true as const,
    })),
  ];
}
