import type { CSSProperties } from "react";
import { activeSeason, buildSeasonScript } from "@/lib/seasonal";
import { SeasonPlay } from "@/components/SeasonalClient";

/*
 * December seasonal art: "City of Trees, lit for the season". Every piece is
 * decorative, `aria-hidden`, hidden by default (`.sdm-season-only`), and
 * only revealed by the <html data-sdm-season> attribute the head script sets
 * before first paint. Larger art is CSS-background SVG in
 * public/seasonal/christmas-2026/ so it only downloads in season.
 * See AGENTS.md "Seasonal layer".
 */

/**
 * Sets <html data-sdm-season> before first paint while a season is active
 * (or previewed). Render inside the root layout's <head>.
 */
export function SeasonScript() {
  if (!activeSeason) return null;
  return (
    <script
      id="sdm-season"
      dangerouslySetInnerHTML={{ __html: buildSeasonScript(activeSeason) }}
    />
  );
}

/** The practice's tooth, bundled up in a knit beanie and a gold scarf. */
export function ToothInBeanie({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 84" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 38c0-10 7-16 15-14 1.2.3 2.2.7 3 .7s1.8-.4 3-.7c8-2 15 4 15 14 0 7-2 11-3.5 16-1.6 5.6-2 13-4.6 17-1.6 2.4-4.4 2-5.4-.6-1.4-3.6-1.6-8.8-4.5-8.8s-3.1 5.2-4.5 8.8c-1 2.6-3.8 3-5.4.6-2.6-4-3-11.4-4.6-17C16 49 14 45 14 38Z"
        fill="#ffffff"
        stroke="var(--brand-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <g transform="rotate(-7 32 30)">
        <path d="M12.5 32C12.5 17 21.5 9.5 32 9.5S51.5 17 51.5 32Z" fill="var(--brand-ink)" />
        <path d="M15.5 22.5Q32 15.5 48.5 22.5" stroke="var(--brand)" strokeWidth="3" strokeLinecap="round" />
        <path d="M13.7 27.4Q32 21 50.3 27.4" stroke="var(--sdm-noel-gold)" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="10" y="28.5" width="44" height="8.5" rx="4.25" fill="var(--brand-deep)" />
        <path
          d="M15 30v5.5M19.5 30v5.5M24 30v5.5M28.5 30v5.5M33 30v5.5M37.5 30v5.5M42 30v5.5M46.5 30v5.5"
          stroke="var(--brand-ink)"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="32" cy="8.5" r="5.6" fill="#ffffff" stroke="#d6e0f1" strokeWidth="1.2" />
      </g>
      <ellipse cx="25.5" cy="43.5" rx="2.4" ry="3.2" fill="var(--ink)" />
      <ellipse cx="38.5" cy="43.5" rx="2.4" ry="3.2" fill="var(--ink)" />
      <circle cx="26.3" cy="42.4" r="0.8" fill="#ffffff" />
      <circle cx="39.3" cy="42.4" r="0.8" fill="#ffffff" />
      <path d="M28 49.5c2.4 2.4 5.6 2.4 8 0" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.5" cy="48.5" r="2.4" fill="#f0a3a0" opacity="0.6" />
      <circle cx="43.5" cy="48.5" r="2.4" fill="#f0a3a0" opacity="0.6" />
      <path d="M15.4 54.2Q32 60.4 48.6 54.2l.6 5.2Q32 66 14.8 59.4Z" fill="var(--sdm-noel-gold)" stroke="#a8761c" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M20 56.4v4.6M25 57.8v4.8M30 58.6v4.8M35 58.6v4.8M40 57.8v4.8M45 56.4v4.6" stroke="#f6dc98" strokeWidth="1.2" opacity="0.8" />
      <path d="M41 59.5 46.2 74l-5.6 1.4L37 61.2Z" fill="var(--sdm-noel-gold)" stroke="#a8761c" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M41.3 75.2l-.5 3M43 74.8l-.2 3M44.7 74.4l.1 3" stroke="#a8761c" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/** Small eight-point gold star. */
function GoldStar({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className} style={style}>
      <path d="M20 1.5 23 14.6 33.1 6.9 25.4 17 38.5 20 25.4 23 33.1 33.1 23 25.4 20 38.5 17 25.4 6.9 33.1 14.6 23 1.5 20 14.6 17 6.9 6.9 17 14.6Z" fill="currentColor" />
      <circle cx="20" cy="20" r="4" fill="#fff7dc" />
    </svg>
  );
}

/**
 * A pine bough with gold and periwinkle ornaments draped over the hero
 * photo's top-right corner (desktop) or tucked in the hero's top band
 * (mobile). It settles in with a gentle swing. Render after the photo card.
 */
export function HeroBough() {
  return (
    <div
      aria-hidden="true"
      className="sdm-season-only sdm-bough pointer-events-none absolute right-1 top-[4.4rem] z-[1] w-24 sm:w-28 lg:-right-16 lg:-top-14 lg:z-[3] lg:w-64"
    >
      <span className="sdm-art sdm-art-bough block w-full" />
    </div>
  );
}

// Light-string geometry: two swags across the top of the photo. Positions are
// computed once at module load (server only) in the SVG's 560×70 space.
type Bulb = { x: number; y: number; angle: number; color: string };
const BULB_COLORS = ["gold", "berry", "peri", "pine", "warm"] as const;
const swags: [number, number, number, number, number, number][] = [
  [8, 6, 146, 52, 282, 8],
  [282, 8, 418, 52, 552, 6],
];
const round = (n: number) => Math.round(n * 10) / 10;
const bulbs: Bulb[] = swags.flatMap(([x0, y0, cx, cy, x1, y1], swag) =>
  Array.from({ length: 7 }, (_, i) => {
    const t = (i + 0.5) / 7;
    const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1;
    const y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1;
    const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
    const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return { x: round(x), y: round(y), angle: round(angle), color: BULB_COLORS[(swag * 7 + i) % BULB_COLORS.length] };
  }),
);
const wire = swags.map(([x0, y0, cx, cy, x1, y1]) => `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`).join("");

/**
 * A string of warm lights draped across the top of the hero photo (desktop).
 * The bulbs switch on in a sweep from the bough, then hold.
 */
export function HeroLights() {
  return (
    <div aria-hidden="true" className="sdm-season-only pointer-events-none absolute inset-x-0 -top-1.5 z-[2]">
      <div className="hidden lg:block">
        <svg viewBox="0 0 560 70" className="sdm-lights block h-auto w-full overflow-visible">
          <defs>
            {BULB_COLORS.map((color) => (
              <radialGradient key={color} id={`sdm-glow-${color}`}>
                <stop offset="0" stopColor={`var(--sdm-bulb-${color})`} stopOpacity="0.75" />
                <stop offset="1" stopColor={`var(--sdm-bulb-${color})`} stopOpacity="0" />
              </radialGradient>
            ))}
          </defs>
          <path d={wire} fill="none" stroke="#24364f" strokeWidth="1.6" strokeLinecap="round" />
          {[...bulbs].reverse().map((bulb, index) => (
            <g
              key={`${bulb.x}-${bulb.y}`}
              transform={`translate(${bulb.x} ${bulb.y}) rotate(${bulb.angle})`}
              className="sdm-bulb"
              style={{ "--i": index } as CSSProperties}
            >
              <circle className="sdm-bulb-glow" cx="0" cy="11" r="13" fill={`url(#sdm-glow-${bulb.color})`} />
              <rect x="-2.4" y="0" width="4.8" height="4.6" rx="1" fill="#3a4a63" />
              <path
                className="sdm-bulb-body"
                d="M0 3.8c3.4 0 4.6 3.4 4.6 6.4 0 3.4-2 6.6-4.6 6.6s-4.6-3.2-4.6-6.6c0-3 1.2-6.4 4.6-6.4Z"
                fill={`var(--sdm-bulb-${bulb.color})`}
                stroke="rgba(13,27,46,0.35)"
                strokeWidth="0.6"
              />
              <ellipse cx="-1.5" cy="8.6" rx="0.9" ry="1.8" fill="#ffffff" opacity="0.65" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/** The bundled-up tooth peeking out from behind the hero photo (desktop). */
export function HeroTooth() {
  return (
    <div aria-hidden="true" className="sdm-season-only pointer-events-none absolute -left-[4.5rem] bottom-8 w-[5.5rem]">
      <div className="hidden lg:block">
        <ToothInBeanie className="sdm-tooth-peek block w-full drop-shadow-[0_12px_18px_rgba(13,27,46,0.18)]" />
      </div>
    </div>
  );
}

/** "Merry Christmas" chip above the hero headline. */
export function SeasonalGreeting() {
  return (
    <div className="sdm-season-only mb-4">
      <p className="sdm-chip inline-flex items-center gap-2 rounded-full border border-line bg-white/90 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-ink-soft shadow-sm backdrop-blur">
        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-night">
          <GoldStar className="sdm-chip-star size-4 text-[var(--sdm-noel-gold-soft)]" />
        </span>
        Merry Christmas from Antelope
      </p>
    </div>
  );
}

/** A gold bow pops on, then its ribbon draws itself under a word. */
export function SeasonalUnderline() {
  return (
    <span aria-hidden="true" className="sdm-season-only pointer-events-none absolute -bottom-[0.3em] left-0 h-[0.42em] w-full">
      <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="sdm-ribbon absolute inset-0 size-full overflow-visible">
        <path
          d="M3 7.5c11-4 21-4.2 31-.8s20 3.6 30 .2 20-4.2 30-.8c7.4 2.4 13.2 2.2 21.5-.4"
          pathLength={1}
          fill="none"
          stroke="var(--sdm-noel-gold)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg viewBox="0 0 30 22" className="sdm-bow absolute -left-[0.56em] top-[0.02em] h-[0.6em] w-auto overflow-visible">
        <path d="M15 9c-5-7-13-8-13-2.5S10 13 15 9Zm0 0c5-7 13-8 13-2.5S20 13 15 9Z" fill="var(--sdm-noel-gold)" stroke="#a8761c" strokeWidth="1" />
        <path d="M15 9c-1.6 4.4-3.8 8.6-6.6 11.6M15 9c1.6 4.4 3.4 8.8 6 12" fill="none" stroke="var(--sdm-noel-gold)" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="15" cy="9" r="2.6" fill="var(--sdm-noel-gold-soft)" stroke="#a8761c" strokeWidth="1" />
      </svg>
    </span>
  );
}

const nightStars: CSSProperties[] = [
  { top: "16%", right: "24%", width: 11, animationDelay: "0.2s" },
  { top: "36%", right: "10%", width: 9, animationDelay: "0.6s" },
  { top: "11%", right: "41%", width: 8, animationDelay: "1s" },
  { top: "52%", right: "33%", width: 7, animationDelay: "0.4s" },
  { top: "24%", left: "47%", width: 7, animationDelay: "1.2s" },
  { top: "14%", left: "6%", width: 8, animationDelay: "0.8s" },
];

/**
 * Home scheduling night band: a gold star, a few twinkling stars, and the
 * City of Trees treeline wrapped in lights along the bottom edge. The lights
 * twinkle once the band scrolls into view (under 5s), then hold.
 */
export function NightBandLights() {
  return (
    <SeasonPlay className="sdm-season-only sdm-sky pointer-events-none absolute inset-0" ariaHidden>
      <GoldStar className="sdm-north-star absolute right-5 top-5 size-9 text-[var(--sdm-noel-gold-soft)] sm:right-10 sm:top-8 sm:size-12" />
      {nightStars.map((style, index) => (
        <GoldStar key={index} className="sdm-star absolute hidden h-auto text-[#fdf3d0] sm:block" style={style} />
      ))}
      <div className="sdm-treeline absolute inset-x-0 bottom-0 h-11 sm:h-14">
        <span className="sdm-art sdm-art-treeline absolute inset-0" />
        <span className="sdm-art sdm-art-treeline-lights absolute inset-0" />
      </div>
    </SeasonPlay>
  );
}

/** Footer greeting under Sacramento's skyline, drawn in gold and lit up. */
export function FooterGreeting() {
  return (
    <SeasonPlay className="sdm-season-only sdm-skyline-row mt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-7">
        <div aria-hidden="true" className="sdm-skyline relative aspect-[5/1] w-full max-w-[22rem] shrink-0">
          <span className="sdm-art sdm-art-skyline absolute inset-0" />
          <span className="sdm-art sdm-art-skyline-lights absolute inset-0" />
        </div>
        <p className="max-w-md pb-1 text-sm leading-6 text-white/70">
          Merry Christmas and happy holidays from all of us at Sacramento
          Dental Medicine. Wishing your family a bright, healthy new year.
        </p>
      </div>
    </SeasonPlay>
  );
}

/** 404 seasonal art: the bundled-up tooth in a snowy night over the trees. */
export function SeasonalNotFoundArt() {
  return (
    <div aria-hidden="true" className="sdm-season-only mb-10">
      <div className="sdm-porthole relative mx-auto grid size-40 place-items-center overflow-hidden rounded-full shadow-xl ring-4 ring-white">
        <span className="sdm-porthole-snow absolute inset-x-0 -top-full h-[200%]" />
        <span className="sdm-art sdm-art-treeline absolute inset-x-0 bottom-0 h-8" />
        <GoldStar className="absolute right-8 top-6 size-5 text-[var(--sdm-noel-gold-soft)]" />
        <ToothInBeanie className="sdm-tooth-float relative w-16 drop-shadow-[0_10px_18px_rgba(10,20,36,0.45)]" />
      </div>
    </div>
  );
}
