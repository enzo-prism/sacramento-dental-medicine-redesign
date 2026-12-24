import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { imagery, technology } from "@/data/site";
import { keepTogether } from "@/lib/keep-together";

export function Technology() {
  return (
    <section id="technology" className="section relative bg-canvas">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <ScrollReveal className="max-w-2xl">
            <span className="eyebrow accent-brand">Dental technology &amp; comfort</span>
            <h2 className="mt-5 font-display text-balance text-[clamp(2rem,4.2vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink">
              Modern dental technology for gentler, more accurate visits.
            </h2>
            <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-ink-soft md:text-lg md:leading-8">
              From CBCT 3D dental imaging and low-radiation digital X-rays to
              The Wand STA computer-guided numbing and soft tissue laser care,
              every tool in our Antelope rooms earns its place by making
              diagnosis sharper and treatment easier to sit through.
            </p>
            <Link href="/technology" className="btn-text mt-5 inline-flex">
              Explore our dental technology
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>

          <ScrollReveal variant="fade" className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl border border-line lg:block">
            <Image
              src={imagery.hero}
              alt="Bright treatment room with a dental chair in soft morning light — atmospheric photography"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[20%_center]"
            />
          </ScrollReveal>
        </div>

        <ol className="mt-12 grid gap-0 border-t border-line md:mt-16 md:grid-cols-2 md:gap-x-12">
          {technology.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.title}
                className="detail-row flex items-start gap-4 border-b border-line py-7"
              >
                <span
                  aria-hidden="true"
                  className="detail-icon grid size-11 shrink-0 place-items-center rounded-xl bg-brand-tint text-brand-ink"
                >
                  <Icon className="size-5" strokeWidth={1.7} />
                </span>
                <div className="min-w-0 pt-1.5">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-md text-pretty text-sm leading-6 text-ink-soft">
                    {keepTogether(item.body)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
