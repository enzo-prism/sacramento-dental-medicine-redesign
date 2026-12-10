import type { MetadataRoute } from "next";
import { serviceAreaPages } from "@/data/areas";
import { patientGuides } from "@/data/guides";
import { postOpGuides } from "@/data/post-op";
import { servicePages } from "@/data/service-pages";
import { symptomPages } from "@/data/symptoms";
import { interactiveTools } from "@/data/tools";
import { WISDOM_TEETH_LANDING_PATH } from "@/data/wisdom-teeth-landing";
import { siteUrl } from "@/lib/site-url";

// Bump a date only when that page's own content or search listing changes.
const serviceLastModified: Record<string, string> = {
  "dental-implants": "2026-12-07",
  "wisdom-teeth": "2026-12-07",
  "dental-emergencies": "2026-12-07",
  "gum-disease-treatment": "2026-12-07",
  "invisalign": "2026-12-07",
  "dental-fillings": "2026-12-07",
  "dental-crowns": "2026-12-07",
  "sedation-dentistry": "2026-12-07",
  "our-services": "2026-12-09",
  "preventive-care": "2026-12-07",
  "dental-care-children": "2026-12-07",
  "cosmetic": "2026-12-07",
  "teeth-whitening": "2026-12-07",
  "veneers": "2026-12-07",
  "bruxism": "2026-12-07",
  "dentures": "2026-12-07",
  "orthodontics": "2026-12-07",
  "tooth-extractions": "2026-12-07",
  "root-canal-therapy": "2026-12-07",
  "platelet-rich-fibrin": "2026-12-07",
  "evening-dentist-antelope": "2026-12-09",
  "emergency-root-canal": "2026-12-09",
  "dental-bridges": "2026-12-09",
  "dental-bonding": "2026-12-09",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/meet-dr-sheppard`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/new-patients`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/technology`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/guides`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/tools`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/post-op`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/symptoms`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/areas-we-serve`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/facts`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    {
      url: siteUrl,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/reviews`,
      lastModified: "2026-11-24",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/schedule`,
      lastModified: "2026-12-09",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/meet-dr-narodovich`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}${WISDOM_TEETH_LANDING_PATH}`,
      lastModified: "2026-12-10",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicePages.map(({ slug }) => ({
    url: `${siteUrl}/${slug}`,
    lastModified: serviceLastModified[slug],
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = patientGuides.map(({ slug, updatedDate }) => ({
    url: `${siteUrl}/guides/${slug}`,
    lastModified: updatedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const toolRoutes: MetadataRoute.Sitemap = interactiveTools.map(({ slug, updatedDate }) => ({
    url: `${siteUrl}/tools/${slug}`,
    lastModified: updatedDate,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postOpRoutes: MetadataRoute.Sitemap = postOpGuides.map(({ slug, updatedDate }) => ({
    url: `${siteUrl}/post-op/${slug}`,
    lastModified: updatedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const symptomRoutes: MetadataRoute.Sitemap = symptomPages.map(({ slug, updatedDate }) => ({
    url: `${siteUrl}/symptoms/${slug}`,
    lastModified: updatedDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const areaRoutes: MetadataRoute.Sitemap = serviceAreaPages.map(({ slug }) => ({
    url: `${siteUrl}/areas-we-serve/${slug}`,
    lastModified: "2026-12-09",
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...coreRoutes,
    ...serviceRoutes,
    ...guideRoutes,
    ...toolRoutes,
    ...postOpRoutes,
    ...symptomRoutes,
    ...areaRoutes,
  ];
}
