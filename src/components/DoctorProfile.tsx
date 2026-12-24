import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { MobileCTA } from "@/components/MobileCTA";
import { Footer } from "@/components/sections/Footer";
import { contact, type Doctor } from "@/data/site";
import { siteUrl } from "@/lib/site-url";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph, practiceId } from "@/lib/structured-data";
import { keepTogether } from "@/lib/keep-together";

export function DoctorProfile({ doctor }: { doctor: Doctor }) {
  const url = `${siteUrl}${doctor.href}`;
  const isNarodovich = doctor.href === "/meet-dr-narodovich";
  const graph = pageGraph(doctor.href, doctor.name, [{
    "@type": "Person", "@id": `${url}#person`, name: doctor.name,
    honorificSuffix: doctor.title, jobTitle: doctor.focus === "Endodontics" ? "Endodontist" : "Family and cosmetic dentist",
    description: doctor.description, image: `${siteUrl}${doctor.image}`, url,
    worksFor: { "@id": practiceId },
    ...(doctor.licenseRecords ? { hasCredential: doctor.licenseRecords.map((record) => ({ "@type": "EducationalOccupationalCredential", name: record.name, credentialCategory: record.category, identifier: record.identifier, url: record.url, recognizedBy: { "@type": "Organization", name: "Dental Board of California", url: "https://www.dbc.ca.gov/" } })) } : {}),
    ...(isNarodovich ? { alumniOf: [{ "@type": "CollegeOrUniversity", name: "The Ohio State University" }, { "@type": "CollegeOrUniversity", name: "Temple University" }], sameAs: ["https://waikikidental.com/michael-narodovich-dmd/#person"] } : {}),
  }], "ProfilePage", `${url}#person`);

  return (
    <>
      <JsonLd data={graph} />
      <Header />
      <main id="main" className="flex-1">
        <section className="relative overflow-hidden pb-16 pt-32 sm:pb-20 lg:pb-24 lg:pt-40">
          <div aria-hidden="true" className="absolute -right-36 top-16 size-[30rem] rounded-full bg-brand-tint/65 blur-3xl" />
          <div className="container-x relative grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16">
            <div className="portrait-mat relative aspect-[3/4] w-full max-w-[360px] ring-1 ring-line lg:mt-24 lg:self-start">
              <Image
                src={doctor.image}
                alt={`${doctor.name}, ${doctor.title}`}
                fill
                priority
                sizes="(min-width: 450px) 360px, calc(100vw - 40px)"
                className="object-cover object-top"
              />
            </div>
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-soft">
                <Link href="/" className="hover:underline">Home</Link>
                <span aria-hidden="true"> / </span>
                <span aria-current="page">{doctor.name}</span>
              </nav>
              <p className="eyebrow text-brand-deep">{doctor.focus}</p>
              <h1 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.4rem,7vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-ink">
                {doctor.name}, {doctor.title}
              </h1>
              <div className="mt-6 grid max-w-2xl gap-4 text-pretty text-base leading-7 text-ink-soft md:text-lg md:leading-8">
                {doctor.bio.map((paragraph) => <p key={paragraph}>{keepTogether(paragraph)}</p>)}
              </div>
              {doctor.education ? <ul className="mt-5 space-y-2 text-sm text-brand-deep">{doctor.education.map((item) => <li key={item}>{item}</li>)}</ul> : null}
              {!doctor.licenseRecords ? <p className="mt-5 text-sm leading-7 text-ink-soft">You can verify current California dental licenses anytime through the <a className="underline" href="https://search.dca.ca.gov/">California Department of Consumer Affairs license lookup</a>, or call our front desk with questions about your doctor and planned care.</p> : null}
              <p className="mt-5 text-sm font-semibold text-brand-deep">{doctor.highlights}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={contact.bookingHref} className="btn btn-primary h-12 px-5 text-base">
                  Book online
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <a href={contact.phoneHref} className="btn btn-outline h-12 px-5 text-base">
                  <Phone className="size-4" aria-hidden="true" />
                  Call {contact.phoneDisplay}
                </a>
              </div>
              {doctor.licenseRecords ? <section id="licensing" aria-label="Verified licensing records" className="mt-6 scroll-mt-28 border-t border-line pt-5">
                <h2 className="font-display text-xl font-semibold text-ink">California licensing records</h2>
                <ul className="mt-3 grid gap-2 text-sm leading-7 text-brand-deep">{doctor.licenseRecords.map((record) => <li key={record.identifier}><a className="underline underline-offset-4" href={record.url}>{record.name}</a></li>)}</ul>
                <p className="mt-3 text-sm leading-7 text-ink-soft">Each Dental Board of California record above showed current-active status when verified on {doctor.licenseVerifiedDate ?? "November 6, 2026"}; check the official state links for live updates. Because a permit alone doesn&apos;t confirm which options apply to a specific visit, ask our team about your planned care.</p>
              </section> : null}
            </div>
          </div>
        </section>

        <section className="section bg-white" aria-labelledby="care-title">
          <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow text-brand-deep">In the chair</p>
              <h2 id="care-title" className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                Good dentistry starts with listening.
              </h2>
            </div>
            <ul className="grid gap-4">
              {(isNarodovich ? [
                "Family, preventive, and cosmetic care tailored to your goals",
                "Unhurried appointments built around anxious or sensitive patients",
                "Plain-language walkthroughs of X-rays, options, and estimates first",
                "Zero guilt if it's been years since your last dental checkup",
              ] : [
                "In-house endodontic exams and root canal diagnosis",
                "Step-by-step explanations of what's causing your tooth pain",
                "Focused care for complex root canal cases under one roof",
                "Smooth coordination for your follow-up filling or protective crown",
              ]).map((item) => (
                <li key={item} className="flex gap-3 border-b border-line pb-4 text-ink-soft last:border-0">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-tint text-brand-deep">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <nav aria-label="Care with this clinician" className="lg:col-start-2 flex flex-wrap gap-x-5 text-sm font-semibold text-brand-deep">
              <Link className="inline-flex min-h-11 items-center underline" href={isNarodovich ? "/sedation-dentistry" : "/root-canal-therapy"}>{isNarodovich ? "Sedation & anxious-patient care" : "Root canal treatment"}</Link>
              <Link className="inline-flex min-h-11 items-center underline" href={isNarodovich ? "/preventive-care" : "/dental-crowns"}>{isNarodovich ? "Exams & cleanings" : "Dental crowns"}</Link>
              <Link className="inline-flex min-h-11 items-center underline" href={isNarodovich ? "/cosmetic" : "/dental-emergencies"}>{isNarodovich ? "Cosmetic dentistry" : "Emergency dental care"}</Link>
              {isNarodovich ? (
                <>
                  <Link className="inline-flex min-h-11 items-center underline" href="/dental-implants">Dental implants</Link>
                  <Link className="inline-flex min-h-11 items-center underline" href="/gum-disease-treatment">Gum disease &amp; deep cleaning</Link>
                </>
              ) : (
                <Link className="inline-flex min-h-11 items-center underline" href="/guides/root-canal-vs-tooth-extraction">Root canal vs. extraction guide</Link>
              )}
              <Link className="inline-flex min-h-11 items-center underline" href="/technology">Office technology</Link>
              <Link className="inline-flex min-h-11 items-center underline" href="/new-patients">Plan your first visit</Link>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
