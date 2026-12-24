import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { serviceAreaPages } from "@/data/areas";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Areas We Serve Around Antelope & Sacramento, CA";
const description =
  "One neighborhood dental office at 4320 Elverta Rd #3 in Antelope serving Citrus Heights, North Highlands, West Roseville, Rio Linda, Carmichael & Folsom.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/areas-we-serve" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/areas-we-serve",
    type: "website",
    locale: "en_US",
    siteName: contact.practiceName,
  },
  twitter: {
    images: twitterImages,
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AreasIndexPage() {
  return (
    <>
      <JsonLd
        data={pageGraph(
          "/areas-we-serve",
          "Areas we serve",
          [
            {
              "@type": "ItemList",
              "@id": `${siteUrl}/areas-we-serve#list`,
              itemListElement: serviceAreaPages.map((area, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: area.city,
                url: `${siteUrl}/areas-we-serve/${area.slug}`,
              })),
            },
          ],
          "CollectionPage",
        )}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="pb-14 pt-32 sm:pb-16 lg:pt-40">
          <div className="container-x max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Areas we serve</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">Greater Sacramento &amp; Antelope</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Communities We Serve From Our Antelope Dental Office.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              Sacramento Dental Medicine operates one single neighborhood office at {contact.addressLine1}, {contact.addressLine2}. Families across Northeast Sacramento County and South Placer choose us for honest exams, in-house endodontics with Dr. Lucas L. Sheppard, and evening hours until 7 PM on Wednesdays and Thursdays.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={contact.mapsHref} className="btn btn-outline h-11 px-4 text-sm">
                <MapPin className="size-4" aria-hidden="true" />
                Directions to 4320 Elverta Rd #3
              </a>
              <Link href={contact.bookingHref} className="btn btn-primary h-11 px-4 text-sm">
                Book online
              </Link>
            </div>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="areas-grid-title">
          <div className="container-x">
            <h2 id="areas-grid-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Explore driving routes &amp; local care details
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {serviceAreaPages.map((area) => (
                <article key={area.slug} className="surface-card flex flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-ink">
                      {area.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                      <Link href={`/areas-we-serve/${area.slug}`} className="transition hover:text-brand-deep">
                        Dentist near {area.city}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(area.routeDetails)}</p>
                  </div>
                  <div className="mt-5 border-t border-line pt-4">
                    <Link
                      href={`/areas-we-serve/${area.slug}`}
                      className="btn-text inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      View {area.city} guide
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-night text-white">
          <div className="container-x flex flex-col justify-between gap-6 py-14 sm:py-16 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#d5e1f4]">Coming from nearby?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Check our verified office hours, licensing, and new-patient details—or call {keepTogether(contact.phoneDisplay)}.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn btn-primary h-12 px-5">
                <Phone className="size-4" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <Link href="/facts" className="btn btn-ghost-light h-12 px-5">
                Practice fact sheet
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
