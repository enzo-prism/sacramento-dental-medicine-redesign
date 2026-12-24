import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { symptomPages } from "@/data/symptoms";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Dental Symptoms & Tooth Pain Guide | Antelope & Sacramento";
const description =
  "Experiencing a toothache, broken tooth, swollen gums, loose crown, or jaw pain? Plain-language dental symptom guides from Sacramento Dental Medicine.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/symptoms" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/symptoms",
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

export default function SymptomsIndexPage() {
  return (
    <>
      <JsonLd
        data={pageGraph(
          "/symptoms",
          "Dental symptoms guide",
          [
            {
              "@type": "ItemList",
              "@id": `${siteUrl}/symptoms#list`,
              itemListElement: symptomPages.map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: item.title,
                url: `${siteUrl}/symptoms/${item.slug}`,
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
              <span aria-current="page">Dental symptoms</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">Symptom &amp; urgent problem guides</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Dental Symptoms: What to Do &amp; When to Call a Dentist.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              Start with what you&apos;re feeling right now—whether it&apos;s throbbing tooth pain, a broken molar, bleeding gums, or a crown that just came loose. General patient education only; for severe facial swelling or breathing trouble, call 911 immediately.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tools/dental-emergency-checker" className="btn btn-primary h-11 px-4 text-sm">
                Use Emergency Checker
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a href={contact.phoneHref} className="btn btn-outline h-11 px-4 text-sm">
                <Phone className="size-4" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="symptoms-grid-title">
          <div className="container-x">
            <h2 id="symptoms-grid-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Browse by symptom
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {symptomPages.map((symptom) => (
                <article key={symptom.slug} className="surface-card flex flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                      {symptom.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                      <Link href={`/symptoms/${symptom.slug}`} className="transition hover:text-brand-deep">
                        {symptom.label}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(symptom.summary)}</p>
                  </div>
                  <div className="mt-5 border-t border-line pt-4">
                    <Link
                      href={`/symptoms/${symptom.slug}`}
                      className="btn-text inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      Read what to do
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Need a dentist to take a look?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Open weekdays at 4320 Elverta Rd #3 in Antelope—including until 7 PM Wed &amp; Thu.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn btn-primary h-12 px-5">
                <Phone className="size-4" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <Link href={contact.bookingHref} className="btn btn-ghost-light h-12 px-5">
                Book online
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
