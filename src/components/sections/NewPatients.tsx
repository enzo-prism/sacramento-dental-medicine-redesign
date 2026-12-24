import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Check, ClipboardList, Users, Wallet } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";
import { FAQ } from "@/components/sections/FAQ";
import { contact, newPatient } from "@/data/site";
import { OfficeEmail } from "@/components/OfficeEmail";
import { keepTogether } from "@/lib/keep-together";

const billingIcons = [BadgeCheck, Wallet, Users];

export function NewPatients() {
  return (
    <section id="new-patients" className="section bg-wash">
      <div className="container-x">
        <SectionLabel
          eyebrow={newPatient.eyebrow}
          title={newPatient.title}
          intro={newPatient.intro}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            {newPatient.billing.map((item, index) => {
              const Icon = billingIcons[index];
              return (
                <div
                  key={item.title}
                  className={`detail-row flex items-start gap-4 ${index > 0 ? "mt-7 border-t border-line pt-7" : ""}`}
                >
                  <span className="detail-icon grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-ink">
                    <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-1.5">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-ink-soft">
                    {keepTogether(item.body)}
                  </p>
                  </div>
                </div>
              );
            })}

            <p className="mt-8 text-sm leading-7 text-brand-ink">
              <span className="font-semibold">Your first visit: </span>
              {keepTogether(newPatient.firstVisit)}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-7">
              <a href={contact.bookingHref} className="btn-text">
                Book your first visit
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
              <Link href="/new-patients" className="btn-text">
                Read the full new-patient guide
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="surface-wash flex flex-col self-start p-6 md:p-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">
              <ClipboardList className="size-4" aria-hidden />
              What to bring along
            </span>
            <ul className="mt-5 grid gap-3">
              {newPatient.bring.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-ink"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-md bg-card text-brand-deep">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ScrollReveal variant="fade" className="mt-14 md:mt-16">
          <div className="surface-card p-6 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
              <div className="flex flex-col">
                <span className="eyebrow accent-brand">Antelope dentist FAQs</span>
                <h3 className="mt-5 font-display text-balance text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-tight text-ink">
                  Hours, insurance, emergencies, and first{" "}
                  <span className="inline-block">visits—answered.</span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-ink-soft">
                  What new patients ask us most—and if you don&apos;t see your
                  question here, our front desk is one quick call away.
                </p>
                <div className="mt-8 flex flex-col items-start gap-2 lg:mt-auto lg:pt-8">
                  <a href={contact.phoneHref} className="btn-text">
                    Front desk: {contact.phoneDisplay}
                  </a>
                  <a href={contact.emailHref} className="btn-text">
                    <OfficeEmail />
                  </a>
                </div>
              </div>
              <FAQ />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
