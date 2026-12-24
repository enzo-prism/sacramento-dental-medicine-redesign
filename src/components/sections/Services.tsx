import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionLabel } from "@/components/SectionLabel";
import { imagery, services } from "@/data/site";
import {
  highlightedServiceSlugs,
  servicePageBySlug,
} from "@/data/service-pages";

const serviceLinks: Record<string, { href: string; label: string }[]> = {
  "Preventive care": [
    { href: "/preventive-care", label: "Exams & cleanings" },
    { href: "/dental-care-children", label: "Children's dentistry" },
    { href: "/gum-disease-treatment", label: "Gum disease treatment" },
    { href: "/bruxism", label: "Night guards" },
  ],
  "Cosmetic dentistry": [
    { href: "/cosmetic", label: "Cosmetic dentistry" },
    { href: "/teeth-whitening", label: "Teeth whitening" },
    { href: "/dental-bonding", label: "Dental bonding" },
    { href: "/veneers", label: "Porcelain veneers" },
    { href: "/invisalign", label: "Invisalign" },
    { href: "/orthodontics", label: "Orthodontics" },
  ],
  "Restorative dentistry": [
    { href: "/dental-fillings", label: "Dental fillings" },
    { href: "/dental-crowns", label: "Crowns & bridges" },
    { href: "/dental-bridges", label: "Dental bridges" },
    { href: "/dental-implants", label: "Dental implants" },
    { href: "/dentures", label: "Dentures" },
    { href: "/root-canal-therapy", label: "Root canal treatment" },
    { href: "/emergency-root-canal", label: "Emergency root canal" },
  ],
  "Oral surgery": [
    { href: "/wisdom-teeth", label: "Wisdom teeth" },
    { href: "/platelet-rich-fibrin", label: "PRF & grafting" },
    { href: "/tooth-extractions", label: "Tooth extractions" },
  ],
};

const highlightedServices = highlightedServiceSlugs
  .map((slug) => servicePageBySlug.get(slug))
  .filter((item): item is NonNullable<typeof item> => Boolean(item));

export function Services() {
  const [featured, ...rest] = services;
  const FeaturedIcon = featured.icon;

  return (
    <section id="services" className="section bg-wash">
      <div className="container-x">
        <SectionLabel
          eyebrow="Dental services in Antelope & Sacramento"
          accent="brand"
          title="Complete family, cosmetic, restorative, and surgical dental care."
          intro="Routine exams and kids' cleanings, gum disease therapy, teeth whitening, veneers, Invisalign, dental implants, crowns, dentures, in-house root canals, and wisdom teeth removal—all in one Antelope office."
        />

        <div className="mt-8 flex flex-wrap gap-x-5">
          {highlightedServices.map((service) => (
            <Link
              key={service.slug}
              href={`/${service.slug}`}
              className="service-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-deep"
            >
              {service.navLabel}
              <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/our-services"
            className="service-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-deep"
          >
            All dental services
            <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          <ScrollReveal variant="fade" className="h-full">
            <article className="surface-card flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[16/10] w-full lg:aspect-auto lg:min-h-72 lg:flex-1">
                <Image
                  src={imagery.stillLife}
                  alt="Quiet still life of linen and morning light — atmospheric photography"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col p-6 md:p-8">
                <div className="flex items-center gap-3">
                  <span className="detail-icon grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-ink">
                    <FeaturedIcon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-ink">Start here</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.015em] text-ink">
                  {featured.title}
                </h3>
                <p className="mt-3 max-w-md text-pretty text-sm leading-7 text-ink-soft md:text-base">
                  {featured.blurb}
                </p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
                  {featured.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-center gap-2.5 text-sm text-ink-soft"
                    >
                      <Check className="size-4 shrink-0 text-brand-deep" aria-hidden="true" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-x-4">
                  {serviceLinks[featured.title].map((link) => (
                    <Link key={link.href} href={link.href} className="service-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-deep">
                      {link.label}
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          </ScrollReveal>

          <div className="flex flex-col justify-center divide-y divide-line rounded-[20px] border border-line bg-card px-5 md:px-7">
            {rest.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className="detail-row py-6 md:py-7">
                  <div className="flex items-center gap-3">
                    <span className="detail-icon grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-ink">
                      <Icon className="size-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">
                    {service.title}
                  </h3>
                  </div>
                  <p className="mt-2 text-pretty text-sm leading-6 text-ink-soft">
                    {service.blurb}
                  </p>
                  <p className="mt-3 text-sm text-ink-faint">
                    {service.details.join(" · ")}
                  </p>
                  {serviceLinks[service.title]?.length ? (
                    <div className="mt-4 flex flex-wrap gap-x-4">
                      {serviceLinks[service.title].map((link) => (
                        <Link key={link.href} href={link.href} className="service-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-deep">
                          {link.label}
                          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
