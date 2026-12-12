import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";
import { contact, doctors, ownership } from "@/data/site";

export function Doctors() {
  return (
    <section id="doctors" className="section bg-wash">
      <div className="container-x">
        <SectionLabel
          eyebrow="Meet your Antelope dentists"
          title="Dr. Michael Narodovich and endodontist Dr. Lucas Sheppard."
          intro={ownership.doctorsIntro}
        />

        <ScrollReveal
          variant="fade"
          className="relative mt-12 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line"
        >
          <Image
            src="/images/team-group.webp"
            alt="The Sacramento Dental Medicine team"
            fill
            sizes="(min-width: 1280px) 1200px, calc(100vw - 40px)"
            className="object-cover"
          />
        </ScrollReveal>

        <div className="mt-8 flex flex-col gap-8 md:mt-10 md:gap-10">
          {doctors.map((doctor) => (
            <article
              key={doctor.name}
              className="grid items-center gap-7 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[280px_minmax(0,1fr)]"
            >
              <div className="portrait-mat relative aspect-[3/4] w-full max-w-[280px] ring-1 ring-line">
                <Image
                  src={doctor.image}
                  alt={`${doctor.name}, ${doctor.title}`}
                  fill
                  sizes="280px"
                  className="object-cover object-top"
                />
              </div>

              <div>
                <p className="eyebrow text-brand-ink">{doctor.focus}</p>
                <h3 className="mt-3 font-display text-2xl font-medium text-ink md:text-[1.8rem]">
                  {doctor.name}
                  <span className="text-ink-faint">, {doctor.title}</span>
                </h3>
                <p className="mt-4 max-w-[58ch] text-pretty text-sm leading-7 text-ink-soft md:text-base md:leading-8">
                  {doctor.description}
                </p>
                <p className="mt-5 text-sm font-medium text-brand-ink">
                  {doctor.highlights}
                </p>
                <Link href={doctor.href} className="mt-4 inline-flex text-sm font-semibold text-brand-deep hover:underline">
                  {doctor.name === "Dr. Michael Narodovich" ? "Meet Dr. Narodovich" : "Meet Dr. Sheppard"}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <ScrollReveal variant="fade" className="mt-10">
          <p className="max-w-md text-sm leading-6 text-ink-soft">
            Not sure who you should see first? Call{" "}
            <a href={contact.phoneHref} className="font-semibold text-brand-ink">
              {contact.phoneDisplay}
            </a>{" "}
            and our front desk will schedule you with the right doctor.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
