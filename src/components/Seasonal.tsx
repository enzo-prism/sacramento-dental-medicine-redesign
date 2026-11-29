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

/**
 * The practice's tooth, bundled up in a knit beanie and a gold scarf, with
 * a mitten raised to wave (`.sdm-tooth-arm`). Lit from the upper left, with
 * a soft baked contact shadow instead of a live blur filter.
 */
export function ToothInBeanie({ className = "", shadow = false }: { className?: string; shadow?: boolean }) {
  return (
    <svg viewBox="0 0 64 88" fill="none" aria-hidden="true" className={className}>
      {shadow ? (
        <>
          <defs>
            <radialGradient id="sdm-tooth-shadow">
              <stop offset="0" stopColor="#0d1b2e" stopOpacity="0.22" />
              <stop offset="1" stopColor="#0d1b2e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="34" cy="82" rx="22" ry="5" fill="url(#sdm-tooth-shadow)" />
        </>
      ) : null}
      <g className="sdm-tooth-arm">
        <path d="M17 51.5Q9.5 48 7.4 39.5" stroke="var(--brand-ink)" strokeWidth="5.6" strokeLinecap="round" />
        <path d="M17 51.5Q9.5 48 7.4 39.5" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
        <rect x="3.2" y="37.2" width="8.6" height="3.4" rx="1.6" fill="var(--sdm-noel-gold)" stroke="#a8761c" strokeWidth="0.7" />
        <path d="M3.4 37.6c-1.2-4.2.2-8.8 4.2-8.8s5.6 4.4 4.2 8.8Z" fill="var(--brand-deep)" stroke="var(--brand-ink)" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M11.4 34.4c1.8-.8 3.2.2 2.8 1.8-.3 1.2-1.6 1.6-2.8 1.2" fill="var(--brand-deep)" stroke="var(--brand-ink)" strokeWidth="1" strokeLinejoin="round" />
        <path d="M5.2 32.4q2-1.6 4.2-.6" stroke="#ffffff" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
      </g>
      <path
        d="M14 38c0-10 7-16 15-14 1.2.3 2.2.7 3 .7s1.8-.4 3-.7c8-2 15 4 15 14 0 7-2 11-3.5 16-1.6 5.6-2 13-4.6 17-1.6 2.4-4.4 2-5.4-.6-1.4-3.6-1.6-8.8-4.5-8.8s-3.1 5.2-4.5 8.8c-1 2.6-3.8 3-5.4.6-2.6-4-3-11.4-4.6-17C16 49 14 45 14 38Z"
        fill="#ffffff"
        stroke="var(--brand-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M44.6 33.5c2 3.4 2.2 8.6.6 13.4-1.4 4.4-2.4 9.6-3.4 14.6" stroke="#c9d3e8" strokeWidth="2.6" strokeLinecap="round" opacity="0.7" />
      <path d="M20.2 33.4c1.2-3.2 3.6-5 6.4-5" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      <g transform="rotate(-7 32 30)">
        <path d="M12.5 32C12.5 17 21.5 9.5 32 9.5S51.5 17 51.5 32Z" fill="var(--brand-ink)" />
        <path d="M17 26c1.6-8 7.4-12.6 13.6-13.2" stroke="#3b5a8f" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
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
        <circle cx="30.4" cy="6.9" r="1.8" fill="#ffffff" />
      </g>
      <ellipse cx="25.5" cy="43.5" rx="2.4" ry="3.2" fill="var(--ink)" />
      <ellipse cx="38.5" cy="43.5" rx="2.4" ry="3.2" fill="var(--ink)" />
      <circle cx="26.3" cy="42.4" r="0.8" fill="#ffffff" />
      <circle cx="39.3" cy="42.4" r="0.8" fill="#ffffff" />
      <path d="M28 49.5c2.4 2.4 5.6 2.4 8 0" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20.5" cy="48.5" r="2.4" fill="#f0a3a0" opacity="0.6" />
      <circle cx="43.5" cy="48.5" r="2.4" fill="#f0a3a0" opacity="0.6" />
      <path d="M15.4 54.2Q32 60.4 48.6 54.2l.6 5.2Q32 66 14.8 59.4Z" fill="var(--sdm-noel-gold)" stroke="#a8761c" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M17 55.4Q32 60.6 47 55.4" stroke="#f6dc98" strokeWidth="1" strokeLinecap="round" opacity="0.9" />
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

/** Four-point glint used for New Year sparkle and the Eve flourish. */
function Glint({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={className} style={style}>
      <path d="M10 0c.9 5.6 4.4 9.1 10 10-5.6.9-9.1 4.4-10 10-.9-5.6-4.4-9.1-10-10 5.6-.9 9.1-4.4 10-10Z" fill="currentColor" />
    </svg>
  );
}

/**
 * A pine bough with lit gold and periwinkle ornaments: over the hero
 * photo's top-right corner (desktop) or tucked under the header in the
 * hero's top band (phones), where the light strand ends in its needles.
 * It settles in, then breathes; a tap sets it swaying (`data-sdm-touch`).
 */
export function HeroBough() {
  return (
    <div
      aria-hidden="true"
      className="sdm-season-only sdm-bough pointer-events-none absolute right-1 top-[3.85rem] z-[3] w-[6.5rem] sm:w-32 lg:-right-6 lg:-top-12 lg:w-56 xl:-right-16 xl:-top-14 xl:w-64"
    >
      <span className="sdm-bough-sway sdm-loop block">
        <span data-sdm-touch="bough" className="sdm-hit sdm-art sdm-art-bough block w-full" />
      </span>
    </div>
  );
}

// Light-strand geometry, computed once at module load (server only). Each
// bulb has a hot core, a coloured glass body and a pre-rendered additive halo
// (no live blur filters). Positions also feed the coloured light pools.
type Bulb = { x: number; y: number; angle: number; color: BulbColor; order: number };
type BulbColor = (typeof BULB_COLORS)[number];
type Swag = [number, number, number, number, number, number];
const BULB_COLORS = ["gold", "berry", "peri", "pine", "warm"] as const;
/** [highlight, glass, shade] per bulb colour, plus the light it throws (rgb). */
const BULB_GLASS: Record<BulbColor, [string, string, string, string]> = {
  gold: ["#fff6d2", "#f4bd3f", "#b47c14", "255 196 72"],
  berry: ["#ffd0d3", "#de4a57", "#8f1f2b", "255 92 104"],
  peri: ["#eef3ff", "#86a6e6", "#3e5ea6", "128 160 255"],
  pine: ["#d4f5e3", "#3aae7d", "#1b6146", "88 214 150"],
  warm: ["#ffffff", "#fff1c8", "#d9b56a", "255 236 186"],
};
const round = (n: number) => Math.round(n * 10) / 10;

function strand(swags: Swag[], perSwag: number) {
  const bulbs: Bulb[] = swags.flatMap(([x0, y0, cx, cy, x1, y1], swag) =>
    Array.from({ length: perSwag }, (_, i) => {
      const t = (i + 0.5) / perSwag;
      const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1;
      const y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1;
      const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
      const dy = 2 * (1 - t) * (cy - y0) + 2 * t * (y1 - cy);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      const order = swag * perSwag + i;
      return { x: round(x), y: round(y), angle: round(angle), color: BULB_COLORS[order % BULB_COLORS.length], order };
    }),
  );
  const wire = swags.map(([x0, y0, cx, cy, x1, y1]) => `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`).join("");
  return { bulbs, wire };
}

const DESKTOP = { width: 560, height: 70, ...strand([[8, 6, 146, 52, 282, 8], [282, 8, 418, 52, 552, 6]], 7) };
// Phones: from the pause control at the left to the bough's needles at the
// right, clear of the greeting chip below (stretched to the band's width).
const PHONE = { width: 390, height: 64, ...strand([[38, 20, 102, 50, 166, 24], [166, 24, 236, 50, 306, 38]], 6) };
// Tablets (640-1023px): three swags to the larger bough, so bulbs stay round.
const TABLET = {
  width: 768,
  height: 64,
  ...strand([[38, 20, 145, 50, 253, 24], [253, 24, 360, 52, 468, 24], [468, 24, 566, 52, 663, 46]], 6),
};

function LightStrand({ variant }: { variant: "d" | "m" | "t" }) {
  const geometry = variant === "d" ? DESKTOP : variant === "t" ? TABLET : PHONE;
  const id = (name: string) => `sdm-${variant}-${name}`;
  return (
    <svg
      viewBox={`0 0 ${geometry.width} ${geometry.height}`}
      preserveAspectRatio={variant === "d" ? undefined : "none"}
      className="sdm-lights block h-full w-full overflow-visible"
    >
      <defs>
        {BULB_COLORS.map((color) => {
          const [hi, glass, shade] = BULB_GLASS[color];
          return (
            <g key={color}>
              <radialGradient id={id(`halo-${color}`)}>
                <stop offset="0" stopColor={glass} stopOpacity="0.95" />
                <stop offset="0.22" stopColor={glass} stopOpacity="0.5" />
                <stop offset="0.55" stopColor={glass} stopOpacity="0.14" />
                <stop offset="1" stopColor={glass} stopOpacity="0" />
              </radialGradient>
              <radialGradient id={id(`glass-${color}`)} cx="0.4" cy="0.42" r="0.7">
                <stop offset="0" stopColor={hi} />
                <stop offset="0.5" stopColor={glass} />
                <stop offset="1" stopColor={shade} />
              </radialGradient>
            </g>
          );
        })}
        <radialGradient id={id("flash")}>
          <stop offset="0" stopColor="#fffdf2" stopOpacity="1" />
          <stop offset="0.3" stopColor="#fff3c4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff3c4" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={geometry.wire} fill="none" stroke="#24364f" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      {[...geometry.bulbs].reverse().map((bulb, index) => (
        <g
          key={`${bulb.x}-${bulb.y}`}
          transform={`translate(${bulb.x} ${bulb.y}) rotate(${bulb.angle})`}
          className="sdm-bulb"
          style={{ "--i": index, "--o": bulb.order } as CSSProperties}
        >
          <g className="sdm-bulb-swing" data-x={round((bulb.x / geometry.width) * 100)}>
            <circle className="sdm-bulb-glow sdm-loop" cx="0" cy="11" r={variant === "d" ? 21 : 17} fill={`url(#${id(`halo-${bulb.color}`)})`} />
            <circle className="sdm-bulb-flash" cx="0" cy="11" r="15" fill={`url(#${id("flash")})`} />
            <rect x="-2.5" y="0" width="5" height="4.8" rx="1" fill="#3a4a63" />
            <path d="M-2.5 1.6h5M-2.5 3.2h5" stroke="#8796ad" strokeWidth="0.5" />
            <path
              className="sdm-bulb-body"
              d="M0 3.8c3.4 0 4.6 3.4 4.6 6.4 0 3.4-2 6.6-4.6 6.6s-4.6-3.2-4.6-6.6c0-3 1.2-6.4 4.6-6.4Z"
              fill={`url(#${id(`glass-${bulb.color}`)})`}
              stroke="rgba(13,27,46,0.3)"
              strokeWidth="0.5"
            />
            <ellipse className="sdm-bulb-core" cx="0.4" cy="11.2" rx="1.5" ry="2.7" fill="#fffbea" />
            <ellipse cx="-1.7" cy="8.2" rx="0.8" ry="1.7" fill="#ffffff" opacity="0.75" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Soft coloured light the bulbs throw onto the photo/wall beneath them. */
function lightPools(geometry: typeof DESKTOP, drop: number, size: string) {
  return geometry.bulbs
    .map((bulb) => {
      const rgb = BULB_GLASS[bulb.color][3];
      return `radial-gradient(${size} at ${round((bulb.x / geometry.width) * 100)}% ${round(bulb.y + drop)}px, rgb(${rgb} / 0.6), rgb(${rgb} / 0) 75%)`;
    })
    .join(",");
}
const DESKTOP_POOLS = lightPools(DESKTOP, 16, "4.4% 36px");
const PHONE_POOLS = lightPools(PHONE, 22, "9% 46px");
const TABLET_POOLS = lightPools(TABLET, 22, "4.6% 46px");

/**
 * A string of lights across the top of the hero photo (desktop) or along
 * the top of the hero band under the header (phones). The bulbs switch on
 * in a sweep from the bough, then twinkle softly; a tap plucks the strand.
 */
export function HeroLights() {
  return (
    <div aria-hidden="true" className="sdm-season-only pointer-events-none">
      <div className="sdm-strand absolute inset-x-0 -top-1.5 z-[2] hidden lg:block">
        <div className="aspect-[8/1] w-full">
          <LightStrand variant="d" />
        </div>
        <span data-sdm-touch="strand" className="sdm-hit absolute left-[2%] right-[24%] top-0 h-14" />
      </div>
      <div className="sdm-strand absolute inset-x-0 top-[4.25rem] z-[2] h-16 sm:hidden">
        <LightStrand variant="m" />
        <span data-sdm-touch="strand" className="sdm-hit absolute left-14 right-28 top-1 h-10" />
      </div>
      <div className="sdm-strand absolute inset-x-0 top-[4.25rem] z-[2] hidden h-16 sm:block lg:hidden">
        <LightStrand variant="t" />
        <span data-sdm-touch="strand" className="sdm-hit absolute left-14 right-36 top-1 h-10" />
      </div>
    </div>
  );
}

/**
 * Light on the photo itself, inside its frame: coloured pools under each
 * bulb (screen-blended) and, at dusk and night, a dusk or night wash so the
 * room reads as evening and the lights read as lit. Phones get the same
 * along the top band only, clear of the text below.
 */
export function HeroGlow() {
  return (
    <div aria-hidden="true" className="sdm-season-only pointer-events-none absolute inset-0 overflow-hidden lg:rounded-[22px]">
      <span className="sdm-wash absolute inset-x-0 top-0 h-[10.5rem] lg:inset-0 lg:h-auto" />
      <span className="sdm-pools sdm-pools--m absolute inset-x-0 top-[4.25rem] h-24" style={{ backgroundImage: PHONE_POOLS }} />
      <span className="sdm-pools sdm-pools--t absolute inset-x-0 top-[4.25rem] h-24" style={{ backgroundImage: TABLET_POOLS }} />
      <span className="sdm-pools sdm-pools--d absolute inset-x-0 -top-1.5 hidden h-[60%] lg:block" style={{ backgroundImage: DESKTOP_POOLS }} />
    </div>
  );
}

/**
 * The bundled-up tooth: peeking out from behind the hero photo on desktop,
 * and standing under the bough beside the greeting chip on phones. A tap
 * (or hover) makes it wave.
 */
export function HeroTooth() {
  return (
    <div
      aria-hidden="true"
      className="sdm-season-only sdm-tooth pointer-events-none absolute right-3 top-[7.35rem] z-[11] w-[2.9rem] sm:right-4 sm:top-[7.6rem] sm:w-[3.5rem] lg:-left-[3.4rem] lg:bottom-8 lg:right-auto lg:top-auto lg:z-auto lg:w-[4.75rem] xl:-left-[4.5rem] xl:w-[5.5rem]"
    >
      <span data-sdm-touch="tooth" className="sdm-hit sdm-tooth-hop block">
        <ToothInBeanie shadow className="sdm-tooth-peek block w-full" />
      </span>
    </div>
  );
}

const glints: CSSProperties[] = [
  { left: "-2.1rem", top: "16%", width: 26, animationDelay: "0.2s" },
  { left: "-1rem", top: "29%", width: 13, animationDelay: "1.1s" },
  { right: "7%", bottom: "-2rem", width: 24, animationDelay: "0.6s" },
  { right: "19%", bottom: "-1.1rem", width: 12, animationDelay: "1.6s" },
  { left: "40%", top: "-2.2rem", width: 18, animationDelay: "0.9s" },
  { left: "47%", top: "-1.1rem", width: 9, animationDelay: "1.9s" },
  { left: "8%", bottom: "-1.6rem", width: 16, animationDelay: "1.3s" },
];
const phoneGlints: CSSProperties[] = [
  { left: "47%", top: "4.55rem", width: 14, animationDelay: "0.3s" },
  { left: "69%", top: "4.45rem", width: 10, animationDelay: "1.2s" },
  { left: "26%", top: "4.6rem", width: 9, animationDelay: "0.8s" },
];

/**
 * New Year (Dec 26–31): gold glints around the photo frame (and along the
 * phone band) that twinkle in as the layer hands over from Christmas.
 */
export function HeroNewYear() {
  return (
    <div aria-hidden="true" className="sdm-season-only sdm-newyear pointer-events-none absolute inset-0 z-[3]">
      {glints.map((style, index) => (
        <Glint key={index} className="sdm-glint sdm-loop absolute hidden h-auto lg:block" style={style} />
      ))}
      {phoneGlints.map((style, index) => (
        <Glint key={`m${index}`} className="sdm-glint sdm-loop absolute h-auto lg:hidden" style={style} />
      ))}
    </div>
  );
}

/**
 * Christmas Eve (Dec 24–25), once per session: a gold star shoots across
 * the photo's sky (the phone band's), then every bulb chases once. Played
 * by `HeroSeasonController` setting `data-sdm-eve` on the hero.
 */
export function HeroEve() {
  return (
    <div aria-hidden="true" className="sdm-season-only sdm-eve pointer-events-none absolute inset-x-0 top-[4.25rem] z-[2] h-24 overflow-hidden lg:inset-0 lg:h-auto lg:rounded-[22px]">
      <span className="sdm-comet absolute left-0 top-[34%] block lg:top-[20%]">
        <span className="sdm-comet-tail absolute right-[0.55rem] top-1/2 block" />
        <GoldStar className="sdm-comet-star relative block size-6 text-[#fff1c4] lg:size-10" />
      </span>
    </div>
  );
}

/**
 * Greeting chip above the hero headline, set in the display face with a
 * foil star medallion. It reads "Merry Christmas" through Advent, gains a
 * flourish on Christmas Eve and Day, and hands over to New Year on Dec 26.
 */
export function SeasonalGreeting() {
  return (
    <div className="sdm-season-only mb-4">
      <p className="sdm-chip inline-flex items-center gap-2 rounded-full border border-line bg-white/90 py-1.5 pl-1.5 pr-3.5 font-display text-[0.8rem] font-semibold tracking-[-0.005em] text-ink shadow-sm backdrop-blur">
        <span aria-hidden="true" className="sdm-medallion sdm-holdable relative grid size-6 shrink-0 place-items-center overflow-hidden rounded-full bg-night">
          <GoldStar className="sdm-chip-star size-4 text-[var(--sdm-noel-gold-soft)]" />
        </span>
        <span className="sdm-when-advent sdm-when-eve">Merry Christmas from Antelope</span>
        <span className="sdm-when-newyear">Happy New Year from Antelope</span>
        <span aria-hidden="true" className="sdm-when-eve sdm-flourish -ml-0.5 inline-flex items-center gap-0.5 text-[var(--sdm-noel-gold)]">
          <Glint className="size-2.5" />
          <Glint className="size-1.5" />
        </span>
      </p>
    </div>
  );
}

/** A gold bow pops on, then its ribbon draws itself under a word. */
export function SeasonalUnderline() {
  return (
    <span aria-hidden="true" className="sdm-season-only sdm-holdable pointer-events-none absolute -bottom-[0.3em] left-0 h-[0.42em] w-full">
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
        <defs>
          <linearGradient id="sdm-bow-foil" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6dc98" />
            <stop offset="0.5" stopColor="#d9a441" />
            <stop offset="1" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        <path d="M15 9c-5-7-13-8-13-2.5S10 13 15 9Zm0 0c5-7 13-8 13-2.5S20 13 15 9Z" fill="url(#sdm-bow-foil)" stroke="#a8761c" strokeWidth="1" />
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

/**
 * Footer greeting under Sacramento's skyline, drawn in gold and lit up,
 * with one slow foil sheen across it. Hands over to New Year on Dec 26.
 */
export function FooterGreeting() {
  return (
    <SeasonPlay className="sdm-season-only sdm-skyline-row mt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-7">
        <div aria-hidden="true" className="sdm-skyline relative aspect-[5/1] w-full max-w-[22rem] shrink-0">
          <span className="sdm-art sdm-art-skyline absolute inset-0" />
          <span className="sdm-art sdm-art-skyline-lights absolute inset-0" />
          <span className="sdm-skyline-sheen absolute inset-0 overflow-hidden">
            <span className="absolute inset-y-0 left-0 block w-1/3" />
          </span>
        </div>
        <p className="sdm-when-advent sdm-when-eve max-w-md pb-1 text-sm leading-6 text-white/70">
          Merry Christmas and happy holidays from all of us at Sacramento
          Dental Medicine. Wishing your family a bright, healthy new year.
        </p>
        <p className="sdm-when-newyear max-w-md pb-1 text-sm leading-6 text-white/70">
          Happy New Year from all of us at Sacramento Dental Medicine.
          Wishing your family a bright, healthy 2027.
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
        <ToothInBeanie shadow className="sdm-tooth-float relative w-16" />
      </div>
    </div>
  );
}
