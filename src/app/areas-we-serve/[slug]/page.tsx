import { Fragment } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, MapPin, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FaqAnswer } from "@/components/FaqAnswer";
import { contact, hours, officePhotos } from "@/data/site";
import { nearbyAreas, serviceAreaBySlug, serviceAreaPages } from "@/data/areas";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceAreaPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = serviceAreaBySlug.get(slug);
  if (!area) return {};

  return {
    title: { absolute: area.searchTitle },
    description: area.searchDescription,
    alternates: { canonical: `/areas-we-serve/${area.slug}` },
    openGraph: {
      images: openGraphImages,
      title: area.searchTitle,
      description: area.searchDescription,
      type: "website",
      locale: "en_US",
      url: `/areas-we-serve/${area.slug}`,
      siteName: contact.practiceName,
    },
    twitter: {
      images: twitterImages,
      card: "summary_large_image",
      title: area.searchTitle,
      description: area.searchDescription,
    },
  };
}

export default async function AreaDetailRoute({ params }: Props) {
  const { slug } = await params;
  const area = serviceAreaBySlug.get(slug);
  if (!area) notFound();

  const officePhoto = officePhotos.find((photo) => photo.src === area.officePhotoSrc);
  const path = `/areas-we-serve/${area.slug}`;
  const url = `${siteUrl}${path}`;

  return (
    <>
      <JsonLd
        data={pageGraph(path, `Dentist near ${area.city}`, [
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: area.faqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ])}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="pb-14 pt-32 sm:pb-16 lg:pt-40">
          <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <Link href="/areas-we-serve" className="hover:underline">Areas we serve</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{area.city}</span>
              </nav>
              <p className="eyebrow text-brand-deep">{area.eyebrow}</p>
              <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-ink">
                {area.title}
              </h1>
              <p className="mt-5 text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                {keepTogether(area.intro)}
              </p>
              <div className="mt-6 rounded-2xl border border-line bg-wash p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-deep">
                  Quick summary
                </p>
                <p className="mt-2 text-sm leading-7 text-ink">{keepTogether(area.answerCapsule)}</p>
              </div>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 text-base">
                  Book online
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a href={contact.phoneHref} className="btn btn-outline h-12 px-5 text-base">
                  <Phone className="size-4" aria-hidden="true" />
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </div>

            <aside className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink">
                Why {area.city} families visit Elverta Rd
              </h2>
              <ul className="mt-5 space-y-3">
                {area.reasons.map((reason) => (
                  <li key={reason} className="flex gap-3 text-sm leading-6 text-ink-soft">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-deep">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    <span>{keepTogether(reason)}</span>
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

        <section className="section bg-white" aria-labelledby="directions-title">
          <div className="container-x grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="directions-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Getting here from {area.city}
              </h2>
              <p className="mt-4 text-base leading-8 text-ink-soft">{keepTogether(area.routeDetails)}</p>
              <p className="mt-4 text-base leading-8 text-ink-soft">{area.commuterHighlight}</p>
              <div className="mt-6 flex flex-wrap gap-x-5">
                <a href={contact.mapsHref} className="btn-text inline-flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden="true" />
                  Open directions in Google Maps
                </a>
                <Link href="/evening-dentist-antelope" className="btn-text">
                  Evening hours until 7 PM
                </Link>
              </div>
              <p className="mt-6 text-sm leading-7 text-ink-soft">
                Coming from somewhere nearby? See directions from{" "}
                {nearbyAreas(area.slug).map((neighbor, index, all) => (
                  <Fragment key={neighbor.slug}>
                    {index === 0 ? "" : index === all.length - 1 ? " or " : ", "}
                    <Link href={`/areas-we-serve/${neighbor.slug}`} className="underline underline-offset-4">
                      {neighbor.city}
                    </Link>
                  </Fragment>
                ))}
                .
              </p>
            </div>

            <div className="surface-card p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink">
                Our single Antelope office &amp; hours
              </h2>
              <address className="mt-3 not-italic text-sm leading-6 text-ink-soft">
                {contact.practiceName} · {contact.addressLine1}, {contact.addressLine2}
              </address>
              <dl className="mt-5 space-y-2 text-sm text-ink-soft">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between gap-4 border-b border-line py-1.5 last:border-0">
                    <dt className="font-medium text-ink">{day}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section bg-canvas" aria-labelledby="area-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Local questions</p>
              <h2
                id="area-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                {area.city} patient FAQs
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {area.faqs.map((faq) => (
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Popular care for {area.city} patients</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {area.featuredServices.map((item) => (
                  <Link key={item.href} href={item.href} className="btn-text-light">
                    {item.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
                <Link href="/areas-we-serve" className="btn-text-light">
                  All areas served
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
      <Footer />
      <MobileCTA />
    </>
  );
}
