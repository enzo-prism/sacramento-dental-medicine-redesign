import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FaqAnswer } from "@/components/FaqAnswer";
import { InteractiveToolWidget } from "@/components/tools/InteractiveToolWidget";
import { contact } from "@/data/site";
import { interactiveToolBySlug, interactiveTools, type ToolSlug } from "@/data/tools";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph, practiceId } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return interactiveTools.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = interactiveToolBySlug.get(slug as ToolSlug);
  if (!tool) return {};

  return {
    title: { absolute: tool.searchTitle },
    description: tool.searchDescription,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      images: openGraphImages,
      title: tool.searchTitle,
      description: tool.searchDescription,
      type: "website",
      locale: "en_US",
      url: `/tools/${tool.slug}`,
      siteName: contact.practiceName,
    },
    twitter: {
      images: twitterImages,
      card: "summary_large_image",
      title: tool.searchTitle,
      description: tool.searchDescription,
    },
  };
}

export default async function ToolRoute({ params }: Props) {
  const { slug } = await params;
  const tool = interactiveToolBySlug.get(slug as ToolSlug);
  if (!tool) notFound();

  const path = `/tools/${tool.slug}`;
  const url = `${siteUrl}${path}`;
  const isEmergency = tool.slug === "dental-emergency-checker";

  return (
    <>
      <JsonLd
        data={pageGraph(
          path,
          tool.name,
          [
            {
              "@type": "WebApplication",
              "@id": `${url}#app`,
              name: tool.title,
              description: tool.searchDescription,
              applicationCategory: "HealthApplication",
              operatingSystem: "All",
              url,
              provider: { "@id": practiceId },
            },
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: tool.faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
          "WebPage",
          `${url}#app`,
        )}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="pb-12 pt-32 sm:pb-14 lg:pt-40">
          <div className="container-x max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/tools" className="hover:underline">Interactive tools</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{tool.name}</span>
            </nav>
            <p className="eyebrow text-brand-deep">{tool.eyebrow}</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(2.2rem,5.5vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink">
              {keepTogether(tool.title)}
            </h1>
            <p className="mt-5 text-base leading-7 text-ink-soft md:text-lg md:leading-8">
              {keepTogether(tool.summary)}
            </p>
            <div className="mt-6 rounded-2xl border border-line bg-wash p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-deep">
                Quick summary
              </p>
              <p className="mt-2 text-sm leading-7 text-ink">{keepTogether(tool.answerCapsule)}</p>
            </div>
          </div>
        </section>

        <section className="pb-16 sm:pb-20" aria-label={tool.name}>
          <div className="container-x max-w-4xl">
            <InteractiveToolWidget slug={tool.slug} />
            <p className="mt-5 text-xs leading-6 text-ink-faint">
              General patient education only—not a medical diagnosis or binding fee quote. Clinical references:{" "}
              {tool.sources.map((src, index) => (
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

        <section className="section bg-canvas" aria-labelledby="tool-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2
                id="tool-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Tool FAQs
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {tool.faqs.map((faq) => (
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Related dental care</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                {tool.relatedServices.map((item) => (
                  <Link key={item.href} href={item.href} className="btn-text-light">
                    {item.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ))}
                <Link href="/tools" className="btn-text-light">
                  All interactive tools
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
      <Footer seasonal={!isEmergency} />
      <MobileCTA callFirst={isEmergency} />
    </>
  );
}
