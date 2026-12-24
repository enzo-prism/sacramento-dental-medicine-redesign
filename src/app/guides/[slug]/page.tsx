import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FaqAnswer } from "@/components/FaqAnswer";
import { contact, officePhotos } from "@/data/site";
import { patientGuideBySlug, patientGuides, type PatientGuide } from "@/data/guides";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph, practiceId } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return patientGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = patientGuideBySlug.get(slug);
  if (!guide) return {};

  return {
    title: { absolute: guide.searchTitle },
    description: guide.searchDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      images: openGraphImages,
      title: guide.searchTitle,
      description: guide.searchDescription,
      type: "article",
      locale: "en_US",
      url: `/guides/${guide.slug}`,
      siteName: contact.practiceName,
    },
    twitter: {
      images: twitterImages,
      card: "summary_large_image",
      title: guide.searchTitle,
      description: guide.searchDescription,
    },
  };
}

export default async function GuideRoute({ params }: Props) {
  const { slug } = await params;
  const guide = patientGuideBySlug.get(slug);
  if (!guide) notFound();

  const officePhoto = officePhotos.find((photo) => photo.src === guide.officePhotoSrc);
  const moreGuides = guide.relatedGuides
    .map((id) => patientGuideBySlug.get(id))
    .filter((item): item is PatientGuide => Boolean(item));

  const path = `/guides/${guide.slug}`;
  const url = `${siteUrl}${path}`;

  return (
    <>
      <JsonLd
        data={pageGraph(
          path,
          guide.title,
          [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: guide.title,
              description: guide.searchDescription,
              datePublished: guide.publishedDate,
              dateModified: guide.updatedDate,
              inLanguage: "en-US",
              mainEntityOfPage: { "@id": `${url}#webpage` },
              author: { "@id": practiceId },
              publisher: { "@id": practiceId },
              ...(officePhoto ? { image: `${siteUrl}${officePhoto.src}` } : {}),
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: guide.faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
          "WebPage",
          `${url}#article`,
        )}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden pb-14 pt-32 sm:pb-16 lg:pt-40">
          <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <Link href="/guides" className="hover:underline">Patient guides</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{guide.eyebrow}</span>
              </nav>
              <p className="eyebrow text-brand-deep">{guide.eyebrow}</p>
              <h1 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
                {keepTogether(guide.title)}
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                {keepTogether(guide.summary)}
              </p>
              <p className="mt-4 text-xs font-medium text-ink-faint">
                Updated {new Date(guide.updatedDate).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })} · General patient education from {contact.practiceName} in Antelope, CA
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 text-base">
                  Book an exam
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a href={contact.phoneHref} className="btn btn-outline h-12 px-5 text-base">
                  <Phone className="size-4" aria-hidden="true" />
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </div>

            <aside className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink">Key takeaways</h2>
              <ul className="mt-5 grid gap-3.5">
                {guide.takeaways.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-ink-soft">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-deep">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{keepTogether(point)}</span>
                  </li>
                ))}
              </ul>
              {officePhoto ? (
                <Image
                  src={officePhoto.src}
                  alt={officePhoto.alt}
                  width={officePhoto.width}
                  height={officePhoto.height}
                  sizes="(min-width: 1024px) 420px, 90vw"
                  className="mt-6 aspect-[2/1] w-full rounded-xl object-cover"
                />
              ) : null}
            </aside>
          </div>
        </section>

        <section className="section bg-white" aria-label="Guide details">
          <div className="container-x grid gap-12 lg:grid-cols-[1fr_0.42fr] lg:items-start">
            <div className="space-y-10">
              {guide.sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink sm:text-3xl">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-8 text-ink-soft">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{keepTogether(paragraph)}</p>
                    ))}
                  </div>
                  {section.bullets?.length ? (
                    <ul className="mt-5 space-y-3 rounded-2xl border border-line bg-canvas p-6">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-6 text-ink-soft">
                          <span className="mt-1 size-1.5 shrink-0 rounded-full bg-brand-deep" aria-hidden="true" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}

              <div className="rounded-2xl border border-line bg-wash p-6 text-sm leading-7 text-ink-soft">
                <p className="font-semibold text-ink">Clinical background &amp; note</p>
                <p className="mt-2">
                  This guide is general patient education, not a personal diagnosis. Your treatment plan and written estimate always follow an in-person exam at {contact.addressLine1}, {contact.addressLine2}. Sources:{" "}
                  {guide.sources.map((source, index) => (
                    <span key={source.url}>
                      {index > 0 ? "; " : ""}
                      <a className="underline underline-offset-4" href={source.url}>
                        {source.label}
                      </a>
                    </span>
                  ))}
                  .
                </p>
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="surface-card p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                  Related treatments
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {guide.relatedServices.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 font-semibold text-brand-deep hover:underline"
                      >
                        {service.label}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                  Meet our doctors
                </p>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Care on Elverta Road in Antelope is led by Dr. Michael Narodovich and in-house endodontist Dr. Lucas L. Sheppard.
                </p>
                <div className="mt-4 flex flex-col gap-2 text-sm font-semibold text-brand-deep">
                  <Link href="/meet-dr-narodovich" className="underline underline-offset-4">
                    Meet Dr. Michael Narodovich
                  </Link>
                  <Link href="/meet-dr-sheppard" className="underline underline-offset-4">
                    Meet Dr. Lucas L. Sheppard
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section bg-canvas" aria-labelledby="guide-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2
                id="guide-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Quick answers
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {guide.faqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{faq.question}</h3>
                  <FaqAnswer answer={faq.answer} links={faq.links} />
                </article>
              ))}
            </div>
          </div>
        </section>

        {moreGuides.length ? (
          <section className="bg-night text-white">
            <div className="container-x grid gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold text-[#d5e1f4]">More patient guides</p>
                <div className="mt-3 flex flex-wrap gap-x-6">
                  {moreGuides.map((item) => (
                    <Link key={item.slug} href={`/guides/${item.slug}`} className="btn-text-light">
                      {item.title}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  ))}
                  <Link href="/guides" className="btn-text-light">
                    All guides
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 sm:w-fit sm:justify-self-start">
                Book online
              </Link>
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
