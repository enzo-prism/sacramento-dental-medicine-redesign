import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { postOpGuides } from "@/data/post-op";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Dental Post-Op & Recovery Guides | Antelope & Sacramento";
const description =
  "Day-by-day dental recovery guides from Sacramento Dental Medicine in Antelope: wisdom teeth, tooth extractions, root canals, and dental implants.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/post-op" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/post-op",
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

export default function PostOpIndexPage() {
  return (
    <>
      <JsonLd
        data={pageGraph(
          "/post-op",
          "Post-op recovery guides",
          [
            {
              "@type": "ItemList",
              "@id": `${siteUrl}/post-op#list`,
              itemListElement: postOpGuides.map((guide, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: guide.title,
                url: `${siteUrl}/post-op/${guide.slug}`,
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
              <span aria-current="page">Post-op recovery</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">After-visit recovery care</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              {keepTogether("Dental Post-Op Instructions & Recovery Trackers.")}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              Calm, day-by-day healing milestones for wisdom teeth, tooth extractions, root canal therapy, and dental implants. Always follow the personalized instructions your dentist gave you for your specific procedure—and call {keepTogether(contact.phoneDisplay)} with any recovery concern.
            </p>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="postop-grid-title">
          <div className="container-x">
            <h2 id="postop-grid-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Choose your procedure
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {postOpGuides.map((guide) => (
                <article key={guide.slug} className="surface-card flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                      {guide.eyebrow}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                      <Link href={`/post-op/${guide.slug}`} className="transition hover:text-brand-deep">
                        {keepTogether(guide.title)}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(guide.summary)}</p>
                  </div>
                  <div className="mt-6 border-t border-line pt-4">
                    <Link
                      href={`/post-op/${guide.slug}`}
                      className="btn-text inline-flex items-center gap-1.5 text-sm font-semibold"
                    >
                      Open day-by-day tracker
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Questions during recovery?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Call our Antelope front desk during weekday hours—open until 7 PM Wed &amp; Thu. For trouble breathing or swallowing, call 911 immediately.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href={contact.phoneHref} className="btn btn-primary h-12 px-5">
                <Phone className="size-4" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </a>
              <Link href="/tools/dental-emergency-checker" className="btn btn-ghost-light h-12 px-5">
                Emergency checker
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
