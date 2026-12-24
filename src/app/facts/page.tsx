import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { OfficeEmail } from "@/components/OfficeEmail";
import { contact, doctors, hours, mediCalNotice, socialProof, technology } from "@/data/site";
import { servicePages } from "@/data/service-pages";
import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const title = "Verified Practice Facts | Sacramento Dental Medicine";
const description =
  "Canonical verified facts for Sacramento Dental Medicine in Antelope, CA: address, Pacific hours, Wed/Thu 7 PM schedule, doctor DCA licenses & services.";

const factFaqs = [
  {
    question: "Where is Sacramento Dental Medicine located?",
    answer:
      "Our single office is at 4320 Elverta Rd #3, Antelope, CA 95843 (latitude 38.7122668, longitude -121.3634404), serving Antelope, Citrus Heights, North Highlands, Roseville, Sacramento, and Folsom.",
  },
  {
    question: "Who are the doctors at Sacramento Dental Medicine and how are their licenses verified?",
    answer:
      "Dr. Michael Narodovich, DMD holds California dentist license #57101 (plus Moderate Sedation Permit #44 and Adult Oral Conscious Sedation Certificate #1628). In-house endodontist Dr. Lucas L. Sheppard, DMD holds California dentist license #106930. All links point directly to the official California DCA lookup.",
  },
  {
    question: "What are the office hours and emergency policies?",
    answer:
      "Monday 9:00 AM – 6:00 PM, Tuesday 8:00 AM – 5:00 PM, Wednesday 10:00 AM – 7:00 PM, Thursday 11:00 AM – 7:00 PM, Friday 8:00 AM – 2:00 PM, and closed Saturday and Sunday (all times Pacific). Same-day emergency visits are accommodated on weekdays whenever space allows—not 24/7.",
  },
  {
    question: "Does Sacramento Dental Medicine accept Medi-Cal?",
    answer: `${mediCalNotice} Patients with other dental plans or visiting without insurance should call ${contact.phoneDisplay} before booking to confirm plan acceptance and initial exam details.`,
  },
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/facts" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/facts",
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

export default function PracticeFactsPage() {
  return (
    <>
      <JsonLd
        data={pageGraph("/facts", "Verified practice facts", [
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/facts#faq`,
            mainEntity: factFaqs.map(({ question, answer }) => ({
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
          <div className="container-x max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
              <Link href="/" className="hover:underline">Home</Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">Practice facts</span>
            </nav>
            <p className="eyebrow mt-8 text-brand-deep">Canonical practice reference</p>
            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Sacramento Dental Medicine: Verified Practice Facts.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
              One authoritative reference sheet for patients, referring providers, and search systems—reflecting only verified facts for our Antelope, CA dental practice.
            </p>
          </div>
        </section>

        <section className="section bg-wash" aria-labelledby="facts-table-title">
          <div className="container-x max-w-5xl space-y-8">
            <div className="overflow-x-auto rounded-[20px] border border-line bg-white">
              <h2 id="facts-table-title" className="border-b border-line px-6 py-4 font-display text-xl font-semibold text-ink">
                Location, contact &amp; schedule
              </h2>
              <table role="table" className="stack-table w-full text-left text-sm">
                <tbody role="rowgroup" className="divide-y divide-line">
                  <tr role="row">
                    <th scope="row" role="rowheader" className="w-56 px-6 py-4 font-semibold text-ink">Practice name</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">{contact.practiceName}</td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Single office address</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      {contact.addressLine1}, {contact.addressLine2} (
                      <a href={contact.mapsHref} className="underline underline-offset-4">
                        Google Maps
                      </a>
                      )
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Phone &amp; email</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      <a href={contact.phoneHref} className="underline underline-offset-4">
                        {contact.phoneDisplay}
                      </a>{" "}
                      ·{" "}
                      <a href={contact.emailHref} className="underline underline-offset-4">
                        <OfficeEmail />
                      </a>
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Office hours (Pacific)</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      {hours.map((h) => `${h.day}: ${h.time}`).join(" · ")}
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Evening appointments</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">Open until 7:00 PM Wednesdays and Thursdays</td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Emergency care policy</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      Weekday call-first urgent visits accommodated when space permits (not a 24-hour or weekend clinic; call 911 for medical emergencies).
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Insurance &amp; Medi-Cal</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      {keepTogether(mediCalNotice)} Call {keepTogether(contact.phoneDisplay)} to confirm private dental plan acceptance or self-pay initial exam details.
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Google reviews snapshot</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      {socialProof.rating}★ across {socialProof.totalReviews} Google reviews ({socialProof.writtenReviews} written), verified {socialProof.checkedDate} (
                      <Link href="/reviews" className="underline underline-offset-4">
                        review summary
                      </Link>
                      ).
                    </td>
                  </tr>
                  <tr role="row">
                    <th scope="row" role="rowheader" className="px-6 py-4 font-semibold text-ink">Communities served</th>
                    <td role="cell" className="px-6 py-4 text-ink-soft">
                      Antelope, Citrus Heights, North Highlands, West Roseville, Rio Linda, Elverta, Carmichael, Fair Oaks, Orangevale, Sacramento, and Folsom (
                      <Link href="/areas-we-serve" className="underline underline-offset-4">
                        areas we serve
                      </Link>
                      ).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {doctors.map((doctor) => (
                <article key={doctor.name} className="surface-card p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
                    {doctor.focus}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-ink">
                    <Link href={doctor.href} className="hover:text-brand-deep">
                      {doctor.name}, {doctor.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{doctor.highlights}</p>
                  {doctor.licenseRecords?.length ? (
                    <ul className="mt-4 space-y-1.5 text-sm text-brand-deep">
                      {doctor.licenseRecords.map((rec) => (
                        <li key={rec.identifier}>
                          <a href={rec.url} className="underline underline-offset-4">
                            {rec.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>

            <div className="surface-card p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-ink">
                Office technology &amp; treatment directory
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Equipment in our Elverta Road rooms: {technology.map((t) => t.title).join(", ")} (
                <Link href="/technology" className="font-semibold text-brand-deep underline underline-offset-4">
                  details
                </Link>
                ).
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {servicePages
                  .filter((s) => s.slug !== "our-services")
                  .map((service) => (
                    <Link
                      key={service.slug}
                      href={`/${service.slug}`}
                      className="rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-brand-deep hover:text-brand-deep"
                    >
                      {service.navLabel}
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="facts-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Direct answers</p>
              <h2 id="facts-faq-title" className="mt-4 font-display text-3xl font-semibold text-ink">
                Quick facts FAQ
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {factFaqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-soft">{keepTogether(faq.answer)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-night text-white">
          <div className="container-x flex flex-col justify-between gap-6 py-14 sm:py-16 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#d5e1f4]">Ready to visit?</p>
              <p className="mt-2 text-lg font-medium text-white">
                Book online via Jarvis or call our Antelope front desk directly.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5">
                Book online
                <ArrowRight className="size-4" aria-hidden="true" />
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
