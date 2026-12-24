import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { interactiveTools } from "@/data/tools";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Interactive Dental Planning Tools | Antelope & Sacramento";
const description =
  "Free interactive dental tools from Sacramento Dental Medicine in Antelope: emergency triage checker, root canal vs. implant explorer, comfort & estimate planners.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/tools" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/tools",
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

export default function ToolsIndexPage() {
  return (
    <>
      <JsonLd
        data={pageGraph(
          "/tools",
          "Interactive dental tools",
          [
            {
              "@type": "ItemList",
              "@id": `${siteUrl}/tools#list`,
              itemListElement: interactiveTools.map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: tool.title,
                url: `${siteUrl}/tools/${tool.slug}`,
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
              <span aria-current="page">Interactive tools</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">Patient planning tools</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Interactive Dental Tools for Antelope &amp; Sacramento Patients.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              Built to help you make calm, informed decisions before your visit—without collecting personal health data. Use any tool below to prepare questions, triage urgent symptoms, or plan a comfortable visit at 4320 Elverta Rd #3.
            </p>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="tools-grid-title">
          <div className="container-x">
            <h2 id="tools-grid-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Choose a planning tool
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {interactiveTools.map((tool) => (
                <article key={tool.slug} className="surface-card flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                      {tool.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                      <Link href={`/tools/${tool.slug}`} className="transition hover:text-brand-deep">
                        {keepTogether(tool.title)}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(tool.summary)}</p>
                  </div>
                  <div className="mt-6 border-t border-line pt-4">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="btn-text inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      Open tool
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Ready for personal answers from a dentist?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Book online or call our Elverta Road desk—open until 7 PM Wednesdays &amp; Thursdays.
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
