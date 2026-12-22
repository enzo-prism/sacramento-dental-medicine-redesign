import { JsonLd } from "@/components/JsonLd";
import { pageGraph } from "@/lib/structured-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { Header } from "@/components/Header";
import { JarvisBookingTracker } from "@/components/JarvisBookingTracker";
import { ScheduleOfficeContacts } from "@/components/ScheduleOfficeContacts";
import { ScheduleRouteStart } from "@/components/ScheduleRouteStart";
import { Footer } from "@/components/sections/Footer";
import { contact, hours, officePhotos } from "@/data/site";
import { OfficeEmail } from "@/components/OfficeEmail";

const JARVIS_SCHEDULE_EMBED_SRC =
  "https://schedule.jarvisanalytics.com/frame?eoid=9251&elid=9000000000334";

export const metadata: Metadata = {
  title: {
    absolute: "Book a Dentist in Antelope & Sacramento | Schedule Online",
  },
  description:
    "Book a dental appointment online at 4320 Elverta Rd #3 in Antelope, serving Sacramento & Roseville. Open until 7 PM Wed & Thu: (916) 727-6453.",
  alternates: { canonical: "/schedule" },
  openGraph: {
    title: "Book Online with Sacramento Dental Medicine",
    description:
      "Pick a dental appointment online in Antelope, CA, or reach our Elverta Road front desk by phone or email.",
    type: "website",
    locale: "en_US",
    url: "/schedule",
    siteName: contact.practiceName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Book Online with Sacramento Dental Medicine",
    description:
      "Pick a dental appointment online in Antelope, CA, or reach our Elverta Road front desk by phone or email.",
  },
};

export default function SchedulePage() {
  return (
    <>
      <JsonLd data={pageGraph("/schedule", "Book a dental appointment", [], "ContactPage")} />
      <ScheduleRouteStart />
      <JarvisBookingTracker />
      <Header />
      <main id="main" className="flex-1">
        <section className="night-band relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
          <div aria-hidden="true" className="absolute -right-36 top-8 size-[34rem] rounded-full bg-brand/10 blur-3xl" />
          <div className="container-x relative">
            <Link href="/" className="btn-text-light">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to home
            </Link>

            <p className="eyebrow mt-7 flex! text-[#d5e1f4]">Online dental scheduling · Antelope, CA</p>
            <h1 className="mt-5 max-w-2xl font-display text-balance text-[clamp(2.45rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white">
              Book your Antelope dental visit online.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-white/70 md:text-lg md:leading-8">
              Book directly below—we&apos;re open until 7 PM on Wednesdays and
              Thursdays—or <a href="#schedule-contacts" className="text-white underline underline-offset-4">call or email our front desk</a> if you&apos;d rather talk
              with a person.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d5e1f4]">Routine &amp; new patients</p>
                <p className="mt-1.5 text-sm leading-6 text-white/80">
                  Pick a new-patient exam or checkup below—evening slots run until 7 PM Wed &amp; Thu.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d5e1f4]">Crowns, implants &amp; aligners</p>
                <p className="mt-1.5 text-sm leading-6 text-white/80">
                  Start with an exam or consultation so we can review imaging and write an itemized estimate.
                </p>
              </div>
              <div className="rounded-2xl border border-ember/40 bg-ember/10 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-white">Toothache or sedation check</p>
                <p className="mt-1.5 text-sm leading-6 text-white/80">
                  Call <a href={contact.phoneHref} className="font-semibold text-white underline underline-offset-4">{contact.phoneDisplay}</a> first for same-day urgent openings or Antelope sedation questions.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
              <div className="scheduler-card min-w-0 overflow-hidden">
                <div className="flex justify-end border-b border-line px-4">
                  <a href={JARVIS_SCHEDULE_EMBED_SRC} rel="noreferrer" className="btn-text min-h-11">
                    Open full-page booking <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
                <iframe
                  src={JARVIS_SCHEDULE_EMBED_SRC}
                  title="Book an appointment at Sacramento Dental Medicine"
                  data-jarvis-scheduler=""
                  loading="lazy"
                  className="block w-full min-h-[70rem] border-0 md:min-h-[60rem]"
                />
              </div>
              <ScheduleOfficeContacts />
            </div>

            <div className="mt-5 rounded-[20px] border border-ember/35 bg-ember/10 p-5">
              <p className="font-display text-lg font-medium text-white">
                In pain right now or dealing with a dental emergency?
              </p>
              <p className="mt-2 text-sm leading-6 text-white/68">
                Skip the online calendar and call us first. Speaking with our
                front desk is the quickest way to get advice and check for a
                same-day opening.
              </p>
              <a href={contact.phoneHref} className="btn btn-ember mt-4 h-11 px-4">
                <Phone className="size-4" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </a>
            </div>

            <div className="mt-14 grid gap-5 border-t border-white/10 pt-10 lg:mt-20 lg:grid-cols-2 lg:items-start lg:gap-8">
              <section className="surface-night-card p-6" aria-labelledby="schedule-hours-title">
                <h2 id="schedule-hours-title" className="flex items-center gap-2 font-display text-xl font-medium text-white">
                  <Clock3 className="size-5 text-[#d5e1f4]" aria-hidden="true" />
                  Office hours
                </h2>
                <ul className="mt-5 grid gap-2 text-sm text-white/70 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1 xl:grid-cols-2">
                  {hours.map((row) => (
                    <li key={row.day} className="flex justify-between gap-4 border-b border-white/10 py-2.5">
                      <span className="font-medium text-white">{row.day}</span>
                      <span>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="surface-night-card flex flex-col overflow-hidden p-0" aria-labelledby="schedule-office-title">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={officePhotos[0].src}
                    alt={officePhotos[0].alt}
                    fill
                    sizes="(min-width: 768px) 22rem, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col p-6">
                  <h2 id="schedule-office-title" className="flex items-center gap-2 font-display text-xl font-medium text-white">
                    <MapPin className="size-5 text-[#d5e1f4]" aria-hidden="true" />
                    The office
                  </h2>
                  <address className="mt-5 not-italic font-display text-xl font-medium leading-snug text-white">
                    {contact.addressLine1}<br />
                    {contact.addressLine2}
                  </address>
                  <a href={contact.emailHref} className="btn-text-light mt-4">
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    <OfficeEmail />
                  </a>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/65">
                    Right on Elverta Road—an easy drive from Antelope,
                    Roseville, Citrus Heights, North Highlands, Sacramento, and
                    Folsom.
                  </p>
                  <a href={contact.mapsHref} className="btn-text-light mt-4">
                    <Navigation className="size-4" aria-hidden="true" />
                    Open in Maps
                  </a>
                </div>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer seasonal={false} />
    </>
  );
}
