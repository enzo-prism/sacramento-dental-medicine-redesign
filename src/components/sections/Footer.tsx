import PrismSignature from "./PrismSignature";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { contact, featuredServiceNav, hours, imagery, navItems } from "@/data/site";
import { OfficeEmail } from "@/components/OfficeEmail";
import { SectionLink } from "@/components/SectionLink";
import { FooterGreeting } from "@/components/Seasonal";

/** `seasonal={false}` keeps seasonal decorations off sensitive pages. */
export function Footer({ seasonal = true }: { seasonal?: boolean }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-night text-white">
      <div className="container-x relative py-16 md:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_1fr_max-content] lg:grid-cols-[1fr_auto_auto_auto] lg:gap-x-10 xl:gap-x-16">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              className="inline-block"
              aria-label="Sacramento Dental Medicine — home"
            >
              <Image
                src={imagery.logoFull}
                alt="Sacramento Dental Medicine"
                width={278}
                height={209}
                className="h-auto w-[132px]"
              />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
              {contact.tagline}. Familiar faces, honest plans, and an unhurried
              pace at every visit.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Link href={contact.bookingHref} className="btn btn-primary">
                <CalendarDays className="size-4" />
                Book online
              </Link>
              <a href={contact.phoneHref} className="btn btn-ghost-light">
                <Phone className="size-4" />
                {contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ...navItems,
                { label: "New patients", href: "/new-patients" },
                { label: "Interactive tools", href: "/tools" },
                { label: "Symptoms guide", href: "/symptoms" },
                { label: "Post-op recovery", href: "/post-op" },
                { label: "Areas we serve", href: "/areas-we-serve" },
                { label: "Practice facts", href: "/facts" },
                { label: "Dr. Narodovich", href: "/meet-dr-narodovich" },
                { label: "Dr. Sheppard", href: "/meet-dr-sheppard" },
              ].map((item) => (
                <li key={item.href}>
                  <SectionLink
                    href={item.href}
                    className="inline-block py-1.5 text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              Services
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {featuredServiceNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1.5 text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              Visit
            </p>
            <address className="mt-4 not-italic text-sm leading-7 text-white/70">
              {contact.addressLine1}
              <br />
              {contact.addressLine2}
            </address>
            <a
              href={contact.emailHref}
              className="mt-3 flex w-fit items-center gap-1.5 py-2 text-sm font-semibold text-[#d5e1f4] transition hover:text-white"
            >
              <Mail className="size-4 shrink-0" />
              <OfficeEmail />
            </a>
            <a
              href={contact.mapsHref}
              className="mt-3 flex w-fit items-center gap-1.5 py-2 text-sm font-semibold text-[#d5e1f4] transition hover:text-white"
            >
              <MapPin className="size-4" />
              Get directions
            </a>

            <p className="mt-9 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
              Hours
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-white/70">
              {hours.map((row) => (
                <li key={row.day} className="flex justify-between gap-5 whitespace-nowrap">
                  <span className="text-white/60">{row.day}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {seasonal ? <FooterGreeting /> : null}

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {contact.practiceName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4">
            <Link href="/privacy-practices/" className="py-2 transition hover:text-white">
              Privacy Practices
            </Link>
            <p>Serving {contact.serviceArea.slice(0, 4).join(" · ")}</p>
          </div>
        </div>
        <PrismSignature />
      </div>
    </footer>
  );
}
