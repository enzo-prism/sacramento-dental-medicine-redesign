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
import { symptomPageBySlug, symptomPages } from "@/data/symptoms";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph, practiceId } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return symptomPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const symptom = symptomPageBySlug.get(slug);
  if (!symptom) return {};

  return {
    title: { absolute: symptom.searchTitle },
    description: symptom.searchDescription,
    alternates: { canonical: `/symptoms/${symptom.slug}` },
    openGraph: {
      images: openGraphImages,
      title: symptom.searchTitle,
      description: symptom.searchDescription,
      type: "article",
      locale: "en_US",
      url: `/symptoms/${symptom.slug}`,
      siteName: contact.practiceName,
    },
    twitter: {
      images: twitterImages,
      card: "summary_large_image",
      title: symptom.searchTitle,
      description: symptom.searchDescription,
    },
  };
}

export default async function SymptomDetailRoute({ params }: Props) {
  const { slug } = await params;
  const symptom = symptomPageBySlug.get(slug);
  if (!symptom) notFound();

  const officePhoto = officePhotos.find((photo) => photo.src === symptom.officePhotoSrc);
  const path = `/symptoms/${symptom.slug}`;
  const url = `${siteUrl}${path}`;

  return (
    <>
      <JsonLd
        data={pageGraph(
          path,
          symptom.label,
          [
            {
              "@type": "Article",
              "@id": `${url}#article`,
              headline: symptom.title,
              description: symptom.searchDescription,
              datePublished: symptom.updatedDate,
              dateModified: symptom.updatedDate,
              inLanguage: "en-US",
              author: { "@id": practiceId },
              publisher: { "@id": practiceId },
              ...(officePhoto ? { image: `${siteUrl}${officePhoto.src}` } : {}),
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: symptom.faqs.map(({ question, answer }) => ({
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
        <section className="pb-14 pt-32 sm:pb-16 lg:pt-40">
          <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <Link href="/symptoms" className="hover:underline">Dental symptoms</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{symptom.label}</span>
              </nav>
              <p className="eyebrow text-brand-deep">{symptom.eyebrow}</p>
              <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,5.5vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink">
                {keepTogether(symptom.title)}
              </h1>
              <p className="mt-5 text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                {keepTogether(symptom.summary)}
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-wash p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-deep">
                  Quick summary
                </p>
                <p className="mt-2 text-sm leading-7 text-ink">{keepTogether(symptom.answerCapsule)}</p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {symptom.urgentCallFirst ? (
                  <>
                    <a href={contact.phoneHref} className="btn btn-ember h-12 px-5 text-base">
                      <Phone className="size-4" aria-hidden="true" />
                      Call {contact.phoneDisplay}
                    </a>
                    <Link href={contact.bookingHref} className="btn btn-outline h-12 px-5 text-base">
                      Book non-urgent exam
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 text-base">
                      Book an exam
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <a href={contact.phoneHref} className="btn btn-outline h-12 px-5 text-base">
                      <Phone className="size-4" aria-hidden="true" />
                      Call {contact.phoneDisplay}
                    </a>
                  </>
                )}
              </div>
            </div>

            <aside className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink">Safe immediate steps</h2>
              <ul className="mt-5 space-y-3">
                {symptom.immediateSteps.map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-ink-soft">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-deep">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{keepTogether(step)}</span>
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

        <section className="section bg-white" aria-labelledby="causes-title">
          <div className="container-x grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="causes-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Common dental causes
              </h2>
              <ul className="mt-5 space-y-3">
                {symptom.possibleCauses.map((cause) => (
                  <li key={cause} className="flex gap-3 text-sm leading-7 text-ink-soft">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-deep" aria-hidden="true" />
                    {cause}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-ink">
                What happens at your Antelope exam
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-soft">{symptom.examExpectation}</p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link href={symptom.toolLink.href} className="btn-text text-sm font-semibold">
                  {symptom.toolLink.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="mt-5 text-xs leading-6 text-ink-faint">
                General patient education; your diagnosis always follows an exam. Clinical background:{" "}
                {symptom.sources.map((src, index) => (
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
          </div>
        </section>

        <section className="section bg-canvas" aria-labelledby="symptom-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2
                id="symptom-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Quick answers
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {symptom.faqs.map((faq) => (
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Related treatments</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {symptom.relatedServices.map((item) => (
                  <Link key={item.href} href={item.href} className="btn-text-light">
                    {item.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
                <Link href="/symptoms" className="btn-text-light">
                  All symptoms
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 sm:w-fit sm:justify-self-start">
              Book online
            </Link>
          </div>
        </section>
      </main>
      <Footer seasonal={!symptom.urgentCallFirst} />
      <MobileCTA callFirst={Boolean(symptom.urgentCallFirst)} />
    </>
  );
}
