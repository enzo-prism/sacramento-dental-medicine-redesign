import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FaqAnswer } from "@/components/FaqAnswer";
import { PostOpTracker } from "@/components/PostOpTracker";
import { contact, officePhotos } from "@/data/site";
import { postOpGuideBySlug, postOpGuides } from "@/data/post-op";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph, practiceId } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return postOpGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = postOpGuideBySlug.get(slug);
  if (!guide) return {};

  return {
    title: { absolute: guide.searchTitle },
    description: guide.searchDescription,
    alternates: { canonical: `/post-op/${guide.slug}` },
    openGraph: {
      images: openGraphImages,
      title: guide.searchTitle,
      description: guide.searchDescription,
      type: "article",
      locale: "en_US",
      url: `/post-op/${guide.slug}`,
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

export default async function PostOpRoute({ params }: Props) {
  const { slug } = await params;
  const guide = postOpGuideBySlug.get(slug);
  if (!guide) notFound();

  const officePhoto = officePhotos.find((photo) => photo.src === guide.officePhotoSrc);
  const path = `/post-op/${guide.slug}`;
  const url = `${siteUrl}${path}`;

  return (
    <>
      <JsonLd
        data={pageGraph(
          path,
          `${guide.procedureName} post-op`,
          [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: guide.title,
              description: guide.searchDescription,
              datePublished: guide.updatedDate,
              dateModified: guide.updatedDate,
              inLanguage: "en-US",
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
          "MedicalWebPage",
          `${url}#article`,
        )}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="pb-12 pt-32 sm:pb-14 lg:pt-40">
          <div className="container-x grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <Link href="/post-op" className="hover:underline">Post-op recovery</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{guide.procedureName}</span>
              </nav>
              <p className="eyebrow text-brand-deep">{guide.eyebrow}</p>
              <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,5.5vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink">
                {keepTogether(guide.title)}
              </h1>
              <p className="mt-5 text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                {keepTogether(guide.summary)}
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-wash p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-deep">
                  Quick summary
                </p>
                <p className="mt-2 text-sm leading-7 text-ink">{keepTogether(guide.answerCapsule)}</p>
              </div>
            </div>
            {officePhoto ? (
              <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-sm">
                <Image
                  src={officePhoto.src}
                  alt={officePhoto.alt}
                  width={officePhoto.width}
                  height={officePhoto.height}
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            ) : null}
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="tracker-title">
          <div className="container-x">
            <h2 id="tracker-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Day-by-day recovery tracker
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
              Select your current healing window below. Always follow any custom instructions your dentist provided for your visit.
            </p>
            <div className="mt-6">
              <PostOpTracker stages={guide.stages} />
            </div>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="call-signs-title">
          <div className="container-x max-w-4xl">
            <div className="rounded-[24px] border border-ember/35 bg-ember/5 p-6 sm:p-8">
              <h2 id="call-signs-title" className="flex items-center gap-2 font-display text-2xl font-semibold text-ink">
                <AlertTriangle className="size-5 shrink-0 text-ember" aria-hidden="true" />
                When to call our Antelope office—or 911
              </h2>
              <ul className="mt-5 space-y-3">
                {guide.callOfficeSigns.map((sign) => (
                  <li key={sign} className="flex gap-3 text-sm leading-6 text-ink-soft">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ember" aria-hidden="true" />
                    <span>{keepTogether(sign)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={contact.phoneHref} className="btn btn-ember h-11 px-4 text-sm">
                  <Phone className="size-4" aria-hidden="true" />
                  Call {contact.phoneDisplay}
                </a>
                <Link href="/tools/dental-emergency-checker" className="btn btn-outline h-11 px-4 text-sm">
                  Use emergency checker
                </Link>
              </div>
            </div>
            <p className="mt-5 text-xs leading-6 text-ink-faint">
              General patient education; always follow your treating dentist&apos;s personalized post-op guidance. Sources:{" "}
              {guide.sources.map((src, index) => (
                <span key={src.url}>
                  {index > 0 ? "; " : ""}
                  <a href={src.url} className="underline underline-offset-4">
                    {src.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>
        </section>

        <section className="section bg-canvas" aria-labelledby="postop-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2
                id="postop-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Recovery FAQs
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

        <section className="bg-night text-white">
          <div className="container-x grid gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold text-[#d5e1f4]">Related care &amp; recovery</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {guide.relatedServices.map((item) => (
                  <Link key={item.href} href={item.href} className="btn-text-light">
                    {item.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
                <Link href="/post-op" className="btn-text-light">
                  All recovery guides
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 sm:w-fit sm:justify-self-start">
              Book follow-up
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
