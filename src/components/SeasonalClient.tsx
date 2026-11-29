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
