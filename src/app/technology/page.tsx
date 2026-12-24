import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { FaqAnswer } from "@/components/FaqAnswer";
import { contact, officePhotos, technology } from "@/data/site";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Dental Technology in Antelope & Sacramento | CBCT & The Wand";
const description =
  "See how CBCT 3D dental imaging, The Wand STA painless numbing, digital X-rays, and soft tissue laser care make visits gentler in Antelope, CA.";

const techCareLinks: Record<string, { href: string; label: string }[]> = {
  "CBCT 3D imaging": [
    { href: "/dental-implants", label: "Dental implants" },
    { href: "/root-canal-therapy", label: "Root canal therapy" },
    { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
  ],
  "The Wand STA": [
    { href: "/sedation-dentistry", label: "Comfort & sedation" },
    { href: "/dental-fillings", label: "Dental fillings" },
    { href: "/dental-crowns", label: "Dental crowns" },
  ],
  "Soft tissue laser": [
    { href: "/gum-disease-treatment", label: "Gum disease treatment" },
    { href: "/cosmetic", label: "Cosmetic dentistry" },
  ],
  "Digital X-rays": [
    { href: "/preventive-care", label: "Exams & cleanings" },
    { href: "/dental-care-children", label: "Kids & family dentistry" },
  ],
  "Oral cancer screening": [{ href: "/preventive-care", label: "Preventive exams" }],
  "Modern sterilization": [{ href: "/new-patients", label: "New-patient guide" }],
};

const techFaqs: {
  question: string;
  answer: string;
  links?: { href: string; label: string }[];
}[] = [
  {
    question: "What is CBCT 3D dental imaging used for at your Antelope office?",
    answer:
      "CBCT 3D scans map teeth, roots, bone volume, and nerve pathways in three dimensions so Dr. Narodovich and Dr. Sheppard can plan dental implants and complex root canals as well as extractions with clearer diagnostic detail.",
    links: [
      { href: "/dental-implants", label: "dental implants" },
      { href: "/root-canal-therapy", label: "complex root canals" },
    ],
  },
  {
    question: "How is The Wand STA different from a traditional dental syringe?",
    answer:
      "The Wand STA uses computer-guided flow control to deliver local anesthetic slowly and steadily, reducing the sharp pressure many anxious patients dread. Learn more on our comfort & sedation page.",
    links: [{ href: "/sedation-dentistry", label: "comfort & sedation" }],
  },
  {
    question: "Are digital dental X-rays safe for routine checkups?",
    answer:
      "Digital X-rays use a fraction of the radiation of older film X-rays and display immediately on screen so we can show you exactly what we see—and we only take X-rays when clinically needed.",
  },
  {
    question: "Do I pay extra just because the office uses modern equipment?",
    answer:
      "Your exam determines which imaging or tools are clinically appropriate for your visit. We explain any recommended diagnostic scan or procedure and share a written estimate before moving forward.",
  },
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/technology" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/technology",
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

export default function TechnologyPage() {
  const scannerPhoto = officePhotos.find((p) => p.src === "/images/office-scanner.webp")!;
  const operatoryPhoto = officePhotos.find((p) => p.src === "/images/office-operatory.webp")!;

  return (
    <>
      <JsonLd
        data={pageGraph("/technology", "Dental technology", [
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/technology#faq`,
            mainEntity: techFaqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ])}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
          <div
            aria-hidden="true"
            className="absolute -right-36 top-16 size-[30rem] rounded-full bg-brand-tint/65 blur-3xl"
          />
          <div className="container-x relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">Dental technology</span>
              </nav>
              <p className="eyebrow text-brand-deep">Antelope office equipment</p>
              <h1 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.4rem,6.5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-ink">
                Dental Technology in Antelope &amp; Sacramento, CA
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                Every piece of technology in our Elverta Road rooms is chosen for two practical reasons: sharper diagnosis before we treat and gentler appointments while you&apos;re in the chair.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-sm">
                <Image
                  src={scannerPhoto.src}
                  alt={scannerPhoto.alt}
                  width={scannerPhoto.width}
                  height={scannerPhoto.height}
                  priority
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-[22px] border border-line bg-white shadow-sm">
                <Image
                  src={operatoryPhoto.src}
                  alt={operatoryPhoto.alt}
                  width={operatoryPhoto.width}
                  height={operatoryPhoto.height}
                  sizes="(min-width: 1024px) 440px, 90vw"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="tech-list-title">
          <div className="container-x">
            <p className="eyebrow text-brand-deep">Inside our treatment rooms</p>
            <h2
              id="tech-list-title"
              className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
            >
              Six tools that support clearer answers and calmer care.
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {technology.map((item) => {
                const Icon = item.icon;
                const links = techCareLinks[item.title] ?? [];
                return (
                  <article key={item.title} className="surface-card flex flex-col p-6 sm:p-7">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-ink"
                    >
                      <Icon className="size-5" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-ink-soft">{keepTogether(item.body)}</p>
                    {links.length ? (
                      <div className="mt-5 flex flex-wrap gap-x-4 border-t border-line pt-2">
                        {links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-deep underline underline-offset-4"
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="tech-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2
                id="tech-faq-title"
                className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl"
              >
                Technology FAQs
              </h2>
              <p className="mt-4 text-sm leading-7 text-ink-soft">
                Clinical background:{" "}
                <a
                  className="underline underline-offset-4"
                  href="https://www.mouthhealthy.org/all-topics-a-z/x-rays"
                >
                  ADA MouthHealthy: X-Rays
                </a>
                .
              </p>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {techFaqs.map((faq) => (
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
              <p className="text-sm font-semibold text-[#d5e1f4]">Explore related care</p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <Link href="/dental-implants" className="btn-text-light">
                  Dental implants
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/sedation-dentistry" className="btn-text-light">
                  Comfort &amp; sedation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/our-services" className="btn-text-light">
                  All dental services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link href="/guides" className="btn-text-light">
                  Patient guides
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
