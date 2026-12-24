import { openGraphImages, twitterImages } from "@/lib/social-metadata";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/JsonLd";
import { contact, hours, mediCalNotice, newPatient, officePhotos } from "@/data/site";
import { OfficeEmail } from "@/components/OfficeEmail";
import { pageGraph } from "@/lib/structured-data";
import { siteUrl } from "@/lib/site-url";
import { keepTogether } from "@/lib/keep-together";

const newPatientFaqs = [
  {
    question: "Are you accepting new dental patients from Antelope, Roseville, and Sacramento?",
    answer:
      "Yes. We welcome kids, adults, and seniors at 4320 Elverta Rd #3 in Antelope, serving Sacramento, Roseville, Citrus Heights, North Highlands, and Folsom.",
  },
  {
    question: "Do you accept Medi-Cal or other dental insurance plans?",
    answer: `${mediCalNotice} If you carry another dental plan, call ${contact.phoneDisplay} with your member details before your visit so our front desk can verify whether your plan is accepted.`,
  },
  {
    question: "Can I visit Sacramento Dental Medicine without dental insurance?",
    answer:
      "Yes. Call our front desk before booking to ask what an initial exam costs and which payment options are currently available. We always provide a written estimate before treatment begins.",
  },
  {
    question: "Do you offer evening appointments for working families?",
    answer:
      "Yes—our Antelope office stays open until 7 PM on Wednesdays and Thursdays (all hours Pacific; closed Saturday and Sunday).",
  },
];

const title = "New Dental Patients in Antelope & Sacramento | First Visit";
const description =
  "New dental patients welcome at 4320 Elverta Rd #3 in Antelope, serving Sacramento & Roseville. What to bring, insurance checks, hours & booking.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/new-patients" },
  openGraph: {
    images: openGraphImages,
    title,
    description,
    url: "/new-patients",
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

export default function NewPatientsPage() {
  const receptionPhoto = officePhotos.find((photo) => photo.src === "/images/office-reception.webp")!;
  return (
    <>
      <JsonLd
        data={pageGraph("/new-patients", "New-patient guide", [
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/new-patients#faq`,
            mainEntity: newPatientFaqs.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
        ])}
      />
      <Header />
      <main id="main" className="flex-1">
        <section className="pb-16 pt-32 lg:pt-40">
          <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
            <div>
              <nav aria-label="Breadcrumb" className="text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">New patients</span>
              </nav>
              <p className="eyebrow mt-8 text-brand-deep">New dental patients</p>
              <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
                New Patients at Our Antelope Dental Office.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
                We welcome new patients of all ages at {contact.addressLine1}, {contact.addressLine2}. Here is what to bring along, how to verify your dental plan, and exactly what happens once you sit down with us.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link href={contact.bookingHref} className="btn btn-primary">Book your first visit</Link>
                <a href={contact.phoneHref} className="btn btn-outline">Call {contact.phoneDisplay}</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-[24px] border border-line bg-white shadow-sm">
              <Image
                src={receptionPhoto.src}
                alt={receptionPhoto.alt}
                width={receptionPhoto.width}
                height={receptionPhoto.height}
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </section>
        <section className="section bg-wash" aria-labelledby="first-visit-title">
          <div className="container-x grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="first-visit-title" className="font-display text-3xl font-semibold text-ink">
                What happens at my first appointment?
              </h2>
              <p className="mt-5 leading-8 text-ink-soft">{keepTogether(newPatient.firstVisit)}</p>
              <p className="mt-4 leading-8 text-ink-soft">
                Feeling nervous—or coming back after a few years away? Tell us upfront so we can set an easy pace. You can also read about our{" "}
                <Link className="underline" href="/sedation-dentistry">comfort options for anxious patients</Link>{" "}
                before you arrive.
              </p>
              <Link href="/meet-dr-narodovich" className="btn-text mt-5">Meet Dr. Michael Narodovich</Link>
            </div>
            <div className="surface-card self-start p-7">
              <h2 className="font-display text-2xl font-semibold text-ink">What should I bring?</h2>
              <ul className="mt-5 list-disc space-y-3 pl-5 text-ink-soft">
                {newPatient.bring.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="section bg-white" aria-labelledby="coverage-title">
          <div className="container-x grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="coverage-title" className="font-display text-3xl font-semibold text-ink">
                Dental insurance &amp; Medi-Cal
              </h2>
              <p className="mt-5 leading-8 text-ink-soft">{keepTogether(mediCalNotice)}</p>
              <p className="mt-4 leading-8 text-ink-soft">
                Have another dental plan? Call {keepTogether(contact.phoneDisplay)} with your member details before your visit. Our front desk will confirm whether your plan is accepted and walk through how benefits apply—exact coverage and out-of-pocket costs always depend on your plan and what your exam reveals.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Coming in without insurance?
              </h2>
              <p className="mt-5 leading-8 text-ink-soft">
                You&apos;re still very welcome here. Call our front desk to ask what an initial exam costs and which payment options are currently available. Before any treatment starts, we walk through findings and give you a written estimate so there are no surprises.
              </p>
            </div>
          </div>
        </section>
        <section className="section bg-wash" aria-labelledby="booking-title">
          <div className="container-x grid gap-10 md:grid-cols-2">
            <div>
              <h2 id="booking-title" className="font-display text-3xl font-semibold text-ink">
                How do I book?
              </h2>
              <p className="mt-5 leading-8 text-ink-soft">
                Pick an opening right on our online scheduling page, or call or email our desk during weekday hours. Dealing with sudden pain, swelling, or a broken tooth? Call us first—we fit in same-day emergency visits whenever space allows.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5">
                <Link href="/schedule" className="btn-text">Schedule online</Link>
                <Link href="/dental-emergencies" className="btn-text">Emergency dental care</Link>
                <Link href="/technology" className="btn-text">Office technology</Link>
                <Link href="/guides" className="btn-text">Patient guides</Link>
              </div>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-ink">
                Where to find us &amp; office hours
              </h2>
              <address className="mt-5 not-italic leading-8 text-ink-soft">
                {contact.practiceName}
                <br />
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
              </address>
              <div className="mt-3 flex flex-wrap gap-x-5">
                <a href={contact.emailHref} className="btn-text"><OfficeEmail /></a>
                <a href={contact.mapsHref} className="btn-text">Get directions on Google Maps</a>
              </div>
              <dl className="mt-6 space-y-2 text-sm text-ink-soft">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt>{day}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-7 text-ink-soft">
                All hours are Pacific time. Evening appointments run until 7 PM on Wednesdays and Thursdays.
              </p>
            </div>
          </div>
        </section>
        <section className="section bg-white" aria-labelledby="new-patient-faq-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">Common questions</p>
              <h2 id="new-patient-faq-title" className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                New-patient FAQs
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {newPatientFaqs.map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-soft">{keepTogether(faq.answer)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
