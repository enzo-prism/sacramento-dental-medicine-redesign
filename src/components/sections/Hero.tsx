import Image from "next/image";
import { CalendarDays, Clock3, MapPin, Phone } from "lucide-react";
import { contact, imagery, ownership } from "@/data/site";
import {
  HeroBough,
  HeroEve,
  HeroGlow,
  HeroLights,
  HeroNewYear,
  HeroTooth,
  SeasonalGreeting,
  SeasonalUnderline,
} from "@/components/Seasonal";
import { HeroSeasonController, HeroSnow } from "@/components/SeasonalClient";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 lg:pt-36">
      <div className="container-x grid items-center gap-8 pb-12 lg:grid-cols-[46fr_54fr] lg:gap-16 lg:pb-20">
        <div className="relative z-10 mx-auto max-w-xl text-center lg:text-left">
          <SeasonalGreeting />
          <p className="eyebrow text-brand-deep max-sm:tracking-[0.14em]! [[data-sdm-season]_&]:hidden!">
            {contact.practiceName}
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.875rem,10vw,3.75rem)] font-semibold leading-[1.02] text-ink lg:text-[clamp(2.85rem,4.55vw,3.65rem)]">
            Family &amp; cosmetic dentistry{" "}
            <span className="block text-brand-deep">
              in{" "}
              <span className="relative inline-block">
                Antelope
                <SeasonalUnderline />
              </span>
              , CA
            </span>
          </h1>
          <p
            data-ownership-line
            className="mx-auto mt-7 max-w-[45ch] text-pretty text-base leading-relaxed text-ink-soft lg:mx-0 lg:mt-9 lg:text-lg"
          >
            {ownership.hero.replace("Dr. Narodovich", "Dr.\u00a0Narodovich")}
          </p>
          <div
            data-mobile-cta-stop="hero"
            className="hero-actions mt-6 flex flex-wrap justify-center gap-2 sm:gap-3 lg:mt-8 lg:justify-start"
          >
            <a href={contact.bookingHref} className="btn btn-primary">
              <CalendarDays className="size-5" aria-hidden="true" />
              Book online
            </a>
            <a href={contact.phoneHref} className="btn btn-outline">
              <Phone className="size-5" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium text-ink-soft lg:justify-start">
            <a href={contact.mapsHref} className="inline-flex items-center gap-1.5 hover:underline">
              <MapPin className="size-4 text-brand-deep" aria-hidden="true" />
              {contact.addressLine1}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4 text-brand-deep" aria-hidden="true" />
              Open until 7 PM Wed &amp; Thu
            </span>
          </div>
        </div>

        <div className="relative row-start-1 mx-auto w-full max-w-xl rounded-[22px_22px_64px_22px] lg:rounded-br-[100px] lg:col-start-2 lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-[inherit] bg-brand-tint lg:translate-x-4 lg:translate-y-4" />
          <HeroTooth />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[inherit]">
            <Image
              src={imagery.team}
              alt="The Sacramento Dental Medicine team in Antelope"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1280px) 614px, (min-width: 1024px) calc(54vw - 78px), (min-width: 640px) 576px, calc(100vw - 40px)"
              className="object-cover"
            />
            <HeroGlow />
            <HeroSnow className="inset-x-0 top-0 h-1/4" />
            <HeroEve />
          </div>
          <HeroLights />
          <HeroBough />
          <HeroNewYear />
          <HeroSeasonController />
        </div>
      </div>
    </section>
  );
}
