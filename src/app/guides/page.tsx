import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { patientGuides } from "@/data/guides";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Dental Patient Guides | Antelope & Sacramento, CA";
const description =
  "Plain-language dental guides from Sacramento Dental Medicine in Antelope: implant cost factors, root canal vs. extraction, deep cleanings & recovery.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/guides",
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

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd
        data={pageGraph(
          "/guides",
          "Patient dental guides",
          [
            {
              "@type": "ItemList",
              "@id": `${siteUrl}/guides#list`,
              itemListElement: patientGuides.map((guide, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: guide.title,
                url: `${siteUrl}/guides/${guide.slug}`,
              })),
            },
          ],
          "CollectionPage",
        )}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 lg:pt-40">
          <div className="container-x max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Patient guides</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">Plain-language dental education</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Dental Patient Guides for Antelope &amp; Sacramento.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              Straight answers to the practical questions patients ask us most—before an exam, while comparing treatment options, or when sudden tooth pain hits. General education only; your personal recommendation always follows an exam.
            </p>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="guides-grid-title">
          <div className="container-x">
            <h2 id="guides-grid-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Browse guides by topic
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {patientGuides.map((guide) => (
                <article key={guide.slug} className="surface-card flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                      {guide.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-ink">
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="transition hover:text-brand-deep"
                      >
                        {keepTogether(guide.title)}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(guide.summary)}</p>
                  </div>
                  <div className="mt-6 border-t border-line pt-4">
                    <Link
                      href={`/guides/${guide.slug}`}
                      className="btn-text inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      Read guide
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Have a specific tooth question?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Book an exam at 4320 Elverta Rd #3 in Antelope or call our desk during weekday hours.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5">
                Book online
              </Link>
              <a href={contact.phoneHref} className="btn btn-ghost-light h-12 px-5">
                <Phone className="size-4" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
