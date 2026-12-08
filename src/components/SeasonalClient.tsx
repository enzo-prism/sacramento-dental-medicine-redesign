"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  HOLD_ATTRIBUTE,
  PAUSED_ATTRIBUTE,
  SEASON_ATTRIBUTE,
  SEASON_MOTION_KEY,
  activeSeason,
  buildSeasonScript,
  eveMomentStorageKey,
  readSeasonPhase,
  seasonalMotionAllowed,
  seasonIsOn,
} from "@/lib/seasonal";

/**
 * Client half of the seasonal layer, mounted once in the root layout.
 *
 * 1. Fallback: Next serves unmatched URLs as a client-rendered error shell
 *    whose <head> never ran the server-rendered season script (React-
 *    inserted inline scripts do not execute). Re-run the same script once.
 * 2. Swaps the favicon links for the seasonal SVG. Next can re-insert its
 *    metadata <link>s later (streamed metadata), so a MutationObserver
 *    re-applies the swap to any icon link added afterwards. Apple touch
 *    icons are left alone.
 */
export function SeasonRuntime() {
  useEffect(() => {
    if (!activeSeason) return;
    const root = document.documentElement;
    if (!root.hasAttribute(SEASON_ATTRIBUTE) && !root.dataset.sdmSeasonChecked) {
      root.dataset.sdmSeasonChecked = "true";
      const script = document.createElement("script");
      script.text = buildSeasonScript(activeSeason);
      document.head.appendChild(script);
      script.remove();
    }
    if (!seasonIsOn()) return;
    const icon = activeSeason.icon;
    const originals = new Map<HTMLLinkElement, { href: string; type: string | null }>();

    const swap = () => {
      for (const link of document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')) {
        const href = link.getAttribute("href") ?? "";
        if (href === icon) continue;
        originals.set(link, { href, type: link.getAttribute("type") });
        link.setAttribute("href", icon);
        link.setAttribute("type", "image/svg+xml");
      }
    };

    swap();
    const observer = new MutationObserver(swap);
    observer.observe(document.head, { childList: true });
    return () => {
      observer.disconnect();
      for (const [link, original] of originals) {
        link.setAttribute("href", original.href);
        if (original.type) link.setAttribute("type", original.type);
        else link.removeAttribute("type");
      }
    };
  }, []);

  return null;
}

/**
 * Marks its box with `data-play` the first time it is mostly on screen, so
 * one-off seasonal CSS animations run where visitors can see them. Never
 * plays out of season, for reduced motion, or for Save-Data visitors.
 */
export function SeasonPlay({
  children,
  className = "",
  ariaHidden = false,
}: {
  children: ReactNode;
  className?: string;
  ariaHidden?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seasonIsOn() || !seasonalMotionAllowed()) return;
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setPlay(true);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-play={play ? "true" : undefined}
      aria-hidden={ariaHidden || undefined}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero snow: three depth layers (far, mid, near), CSS-only. Up to 40 flakes
// on desktop and 20 on phones (CSS hides the rest). Each flake falls through
// its layer's container (container query units), sways, and the near layer
// uses a pre-rendered soft-edged sprite instead of a live blur. Loops are
// allowed because the hero carries a pause control; they also pause when
// the hero is off screen. Reduced motion / Save-Data: a still scatter.
// ---------------------------------------------------------------------------

type Flake = {
  layer: "far" | "mid" | "near";
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  sway: number;
  stillY: number;
  spin: number;
  crystal: boolean;
};

const LAYER_PATTERN = ["far", "mid", "far", "near", "mid", "far", "mid", "near"] as const;

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const flakes: Flake[] = (() => {
  const random = seeded(1225);
  const between = (min: number, max: number) => Math.round((min + random() * (max - min)) * 100) / 100;
  return Array.from({ length: 40 }, (_, index) => {
    const layer = LAYER_PATTERN[index % LAYER_PATTERN.length];
    const crystal = layer === "mid" && index % 3 === 1;
    const size = layer === "far" ? between(2.4, 3.6) : layer === "mid" ? (crystal ? between(9, 12) : between(4.5, 6.5)) : between(12, 18);
    const duration = layer === "far" ? between(13, 18) : layer === "mid" ? between(9, 12) : between(6.2, 8.2);
    const drift = (layer === "far" ? 8 : layer === "mid" ? 16 : 28) * (random() < 0.5 ? -1 : 1) * between(0.6, 1);
    return {
      layer,
      crystal,
      // Spread evenly across the width, then jitter.
      left: Math.round(((index * 37) % 40) * 2.5 + between(0, 2.4)),
      size,
      duration,
      delay: -between(0, duration),
      drift: Math.round(drift),
      sway: between(3.2, 5.6),
      stillY: Math.round(between(4, 92)),
      spin: between(-200, 200),
    };
  });
})();

function Crystal() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g strokeLinecap="round" fill="none">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2M4 10.6l3.2-.6-1-3.2M20 13.4l-3.2.6 1 3.2M4 13.4l3.2.6-1 3.2M20 10.6l-3.2-.6 1-3.2" stroke="rgba(60,92,160,0.35)" strokeWidth="3.4" />
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2M4 10.6l3.2-.6-1-3.2M20 13.4l-3.2.6 1 3.2M4 13.4l3.2.6-1 3.2M20 10.6l-3.2-.6 1-3.2" stroke="#ffffff" strokeWidth="1.8" />
      </g>
    </svg>
  );
}

const noop = () => () => {};
const seasonOnSnapshot = () => seasonIsOn();
const offSnapshot = () => false;

/**
 * Layered snowfall inside the hero photo (desktop) or the hero's top band
 * (phones). Renders nothing until hydration, and nothing out of season.
 * `className` places the layer.
 */
export function HeroSnow({ className = "" }: { className?: string }) {
  const on = useSyncExternalStore(noop, seasonOnSnapshot, offSnapshot);
  return (
    <div aria-hidden="true" className={`sdm-season-only sdm-snow pointer-events-none absolute overflow-hidden ${className}`}>
      {on
        ? flakes.map((flake, index) => (
            <span
              key={index}
              className={`sdm-flake sdm-flake--${flake.layer} sdm-loop`}
              style={
                {
                  left: `${flake.left}%`,
                  "--size": `${flake.size}px`,
                  "--duration": `${flake.duration}s`,
                  "--delay": `${flake.delay}s`,
                  "--drift": `${flake.drift}px`,
                  "--sway": `${flake.sway}s`,
                  "--still-y": `${flake.stillY}cqh`,
                  "--spin": `${flake.spin}deg`,
                } as CSSProperties
              }
            >
              <span className="sdm-flake-sway sdm-loop">
                {flake.crystal ? <span className="sdm-flake-spin sdm-loop"><Crystal /></span> : <span className="sdm-flake-sprite" />}
              </span>
            </span>
          ))
        : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Hero controller: pause control, consent-card hold, Christmas Eve moment,
// tap reactions, and pausing the loops while the hero is off screen.
// ---------------------------------------------------------------------------

const MOTION_EVENT = "sdm:season-motion";
const CONSENT_CARD = 'section[aria-label="Advertising measurement choice"]';
/** How long to wait for the consent card to mount before releasing the hold. */
const CARD_GRACE_MS = 1_200;
const EVE_MS = 7_500;

function subscribeMotion(listener: () => void) {
  window.addEventListener(MOTION_EVENT, listener);
  return () => window.removeEventListener(MOTION_EVENT, listener);
}
const pausedSnapshot = () => document.documentElement.hasAttribute(PAUSED_ATTRIBUTE);
const controlSnapshot = () => seasonIsOn() && seasonalMotionAllowed();

function overlaps(a: DOMRect, b: DOMRect) {
  return a.width > 0 && a.height > 0 && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

/** Releases the hero's one-off reveal from the consent-card hold. */
function holdUntilConsentAnswered(hero: HTMLElement) {
  const root = document.documentElement;
  if (!root.hasAttribute(HOLD_ATTRIBUTE)) return () => {};
  const holdables = Array.from(hero.querySelectorAll<HTMLElement>(".sdm-holdable"));
  let seen = false;
  const stop = () => {
    observer.disconnect();
    window.clearTimeout(grace);
  };
  const release = () => {
    root.removeAttribute(HOLD_ATTRIBUTE);
    stop();
  };
  const check = () => {
    const card = document.querySelector(CONSENT_CARD);
    if (!card) {
      if (seen) release();
      return;
    }
    seen = true;
    // Pieces the card does not cover play now; covered ones wait.
    const cardBox = card.getBoundingClientRect();
    for (const piece of holdables) {
      if (!overlaps(piece.getBoundingClientRect(), cardBox)) piece.setAttribute("data-sdm-go", "");
    }
  };
  const observer = new MutationObserver(check);
  observer.observe(document.body, { childList: true });
  const grace = window.setTimeout(() => {
    if (!document.querySelector(CONSENT_CARD)) release();
  }, CARD_GRACE_MS);
  check();
  // Unmounting only stops watching; the head script's own timer still
  // releases the hold after HOLD_MS.
  return stop;
}

const swing = (amplitude: number) => [
  { transform: "rotate(0deg)" },
  { transform: `rotate(${amplitude}deg)` },
  { transform: `rotate(${-amplitude * 0.62}deg)` },
  { transform: `rotate(${amplitude * 0.3}deg)` },
  { transform: "rotate(0deg)" },
];

/** Small pointer reactions on the signature pieces (no sound, no focus). */
function react(kind: string, target: HTMLElement, event: PointerEvent) {
  if (target.dataset.sdmBusy) return;
  const done = (animation?: Animation) => {
    target.dataset.sdmBusy = "1";
    const clear = () => delete target.dataset.sdmBusy;
    if (animation) animation.finished.then(clear, clear);
    else window.setTimeout(clear, 900);
  };
  if (kind === "strand") {
    const svg = target.parentElement?.querySelector("svg");
    if (!svg) return;
    const box = svg.getBoundingClientRect();
    const at = ((event.clientX - box.left) / Math.max(box.width, 1)) * 100;
    let last: Animation | undefined;
    for (const bulb of svg.querySelectorAll<SVGGElement>(".sdm-bulb-swing")) {
      const distance = Math.abs(Number(bulb.dataset.x) - at);
      const delay = distance * 8;
      const amplitude = Math.max(5, 18 - distance * 0.22);
      last = bulb.animate(swing(amplitude), { duration: 950, delay, easing: "ease-out" });
      bulb.querySelector(".sdm-bulb-flash")?.animate([{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0 }], { duration: 700, delay, easing: "ease-out" });
    }
    done(last);
  } else if (kind === "tooth") {
    const arm = target.querySelector<SVGGElement>(".sdm-tooth-arm");
    arm?.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(-26deg)" },
        { transform: "rotate(8deg)" },
        { transform: "rotate(-24deg)" },
        { transform: "rotate(6deg)" },
        { transform: "rotate(0deg)" },
      ],
      { duration: 1200, easing: "ease-in-out" },
    );
    done(
      target.animate(
        [{ transform: "none" }, { transform: "translateY(-7px)" }, { transform: "none" }, { transform: "translateY(-3px)" }, { transform: "none" }],
        { duration: 1200, easing: "ease-out" },
      ),
    );
  } else if (kind === "bough") {
    done(target.animate(swing(4.5), { duration: 1700, easing: "ease-out" }));
  }
}

/**
 * Mounted once in the Home hero (inside the photo frame). Renders the
 * "Pause holiday animations" toggle while looping decorations can run,
 * and wires up the hold, the Eve moment and the tap reactions.
 */
export function HeroSeasonController() {
  const anchor = useRef<HTMLSpanElement>(null);
  const paused = useSyncExternalStore(subscribeMotion, pausedSnapshot, offSnapshot);
  const showControl = useSyncExternalStore(noop, controlSnapshot, offSnapshot);

  useEffect(() => {
    const hero = anchor.current?.closest("section");
    if (!hero || !activeSeason || !seasonIsOn()) return;
    const cleanups: (() => void)[] = [holdUntilConsentAnswered(hero)];
    if (!seasonalMotionAllowed()) return () => cleanups.forEach((cleanup) => cleanup());

    // Pause loops while the hero is off screen.
    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver(([entry]) => {
        hero.toggleAttribute("data-sdm-offscreen", !entry.isIntersecting);
      });
      observer.observe(hero);
      cleanups.push(() => observer.disconnect());
    }

    // Christmas Eve and Day: once per session.
    if (readSeasonPhase() === "eve" && !document.documentElement.hasAttribute(PAUSED_ATTRIBUTE)) {
      const key = eveMomentStorageKey(activeSeason);
      let played = false;
      try {
        played = window.sessionStorage.getItem(key) === "1";
        window.sessionStorage.setItem(key, "1");
      } catch {
        // Storage is blocked: play once for this page view.
      }
      if (!played) {
        hero.setAttribute("data-sdm-eve", "play");
        const timer = window.setTimeout(() => hero.setAttribute("data-sdm-eve", "done"), EVE_MS);
        cleanups.push(() => window.clearTimeout(timer));
      }
    }

    // Tap (and fine-pointer hover) reactions.
    const hover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    for (const target of hero.querySelectorAll<HTMLElement>("[data-sdm-touch]")) {
      const kind = target.dataset.sdmTouch ?? "";
      const handler = (event: PointerEvent) => react(kind, target, event);
      target.addEventListener("pointerdown", handler);
      if (hover) target.addEventListener("pointerenter", handler);
      cleanups.push(() => {
        target.removeEventListener("pointerdown", handler);
        target.removeEventListener("pointerenter", handler);
      });
    }
    hero.setAttribute("data-sdm-touch-ready", "");
    cleanups.push(() => hero.removeAttribute("data-sdm-touch-ready"));

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  const toggle = () => {
    const next = !paused;
    document.documentElement.toggleAttribute(PAUSED_ATTRIBUTE, next);
    try {
      if (next) window.localStorage.setItem(SEASON_MOTION_KEY, "paused");
      else window.localStorage.removeItem(SEASON_MOTION_KEY);
    } catch {
      // Storage is blocked: the choice lasts for this page view.
    }
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  return (
    <>
      <span ref={anchor} hidden />
      {showControl ? (
        <button
          type="button"
          aria-pressed={paused}
          aria-label="Pause holiday animations"
          title={paused ? "Play holiday animations" : "Pause holiday animations"}
          onClick={toggle}
          className="sdm-season-only sdm-pause absolute left-4 top-[4.75rem] z-[12] size-8 rounded-full border border-white/70 text-brand-ink shadow-[0_4px_14px_rgba(13,27,46,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-deep lg:bottom-3 lg:left-auto lg:right-3 lg:top-auto"
        >
          <span className="grid size-full place-items-center">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[1.15rem]">
              <g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none">
                <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
                <path d="M9.8 4.6 12 6.6l2.2-2M9.8 19.4l2.2-2 2.2 2M4.6 10.4l2.9-.5-.9-2.8M19.4 13.6l-2.9.5.9 2.8M4.6 13.6l2.9.5-.9 2.8M19.4 10.4l-2.9-.5.9-2.8" />
              </g>
            </svg>
          </span>
          <span aria-hidden="true" className="sdm-pause-badge absolute -bottom-0.5 -right-0.5 grid size-3.5 place-items-center rounded-full bg-night text-[var(--sdm-noel-gold-soft)] ring-2 ring-white">
            {paused ? (
              <svg viewBox="0 0 10 10" className="size-2"><path d="M3 2v6l5-3Z" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 10 10" className="size-2"><path d="M2.6 2h1.6v6H2.6ZM5.8 2h1.6v6H5.8Z" fill="currentColor" /></svg>
            )}
          </span>
        </button>
      ) : null}
    </>
  );
}

// ---------------------------------------------------------------------------
// Hero light strands & coloured pools — rendered from a small client module
// so Next does not duplicate ~160 KB of decorative SVG nodes into the RSC
// Flight payload on `/`, while still SSR-rendering identical markup.
// ---------------------------------------------------------------------------
type Bulb = { x: number; y: number; angle: number; color: BulbColor; order: number };
type BulbColor = (typeof BULB_COLORS)[number];
type Swag = [number, number, number, number, number, number];
const BULB_COLORS = ["gold", "berry", "peri", "pine", "warm"] as const;
const BULB_GLASS: Record<BulbColor, [string, string, string, string]> = {
  gold: ["#fff6d2", "#f4bd3f", "#b47c14", "255 196 72"],
  berry: ["#ffd0d3", "#de4a57", "#8f1f2b", "255 92 104"],
  peri: ["#eef3ff", "#86a6e6", "#3e5ea6", "128 160 255"],
  pine: ["#d4f5e3", "#3aae7d", "#1b6146", "88 214 150"],
  warm: ["#ffffff", "#fff1c8", "#d9b56a", "255 236 186"],
};
const roundCoord = (n: number) => Math.round(n * 10) / 10;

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
      return { x: roundCoord(x), y: roundCoord(y), angle: roundCoord(angle), color: BULB_COLORS[order % BULB_COLORS.length], order };
    }),
  );
  const wire = swags.map(([x0, y0, cx, cy, x1, y1]) => `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`).join("");
  return { bulbs, wire };
}

const DESKTOP_STRAND = { width: 560, height: 70, ...strand([[8, 6, 146, 52, 282, 8], [282, 8, 418, 52, 552, 6]], 7) };
const PHONE_STRAND = { width: 390, height: 64, ...strand([[38, 20, 102, 50, 166, 24], [166, 24, 236, 50, 306, 38]], 6) };
const TABLET_STRAND = {
  width: 768,
  height: 64,
  ...strand([[38, 20, 145, 50, 253, 24], [253, 24, 360, 52, 468, 24], [468, 24, 566, 52, 663, 46]], 6),
};

function LightStrand({ variant }: { variant: "d" | "m" | "t" }) {
  const geometry = variant === "d" ? DESKTOP_STRAND : variant === "t" ? TABLET_STRAND : PHONE_STRAND;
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
          <g className="sdm-bulb-swing" data-x={roundCoord((bulb.x / geometry.width) * 100)}>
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

function lightPools(geometry: typeof DESKTOP_STRAND, drop: number, size: string) {
  return geometry.bulbs
    .map((bulb) => {
      const rgb = BULB_GLASS[bulb.color][3];
      return `radial-gradient(${size} at ${roundCoord((bulb.x / geometry.width) * 100)}% ${roundCoord(bulb.y + drop)}px, rgb(${rgb} / 0.6), rgb(${rgb} / 0) 75%)`;
    })
    .join(",");
}
const DESKTOP_POOLS = lightPools(DESKTOP_STRAND, 16, "4.4% 36px");
const PHONE_POOLS = lightPools(PHONE_STRAND, 22, "9% 46px");
const TABLET_POOLS = lightPools(TABLET_STRAND, 22, "4.6% 46px");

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
