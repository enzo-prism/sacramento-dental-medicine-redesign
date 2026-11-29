"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import {
  SEASON_ATTRIBUTE,
  activeSeason,
  buildSeasonScript,
  seasonalMotionAllowed,
  seasonIsOn,
  snowFlurryStorageKey,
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

const FLURRY_MS = 4_800;

// Snowflakes drifting down the hero photo (desktop only; see globals.css). Each flake's fall (delay +
// duration) ends by 4.8s (WCAG 2.2.2). Positions are fixed so server and
// client markup match.
const flakes = [
  { left: "6%", size: "1.0rem", duration: "3.9s", delay: "0.05s", drift: "1.1rem", crystal: true },
  { left: "14%", size: "0.56rem", duration: "3.5s", delay: "0.6s", drift: "-0.8rem", crystal: false },
  { left: "22%", size: "0.78rem", duration: "4.1s", delay: "0.25s", drift: "0.9rem", crystal: true },
  { left: "31%", size: "0.5rem", duration: "3.6s", delay: "0.9s", drift: "1.2rem", crystal: false },
  { left: "38%", size: "1.19rem", duration: "4.2s", delay: "0.1s", drift: "-1rem", crystal: true },
  { left: "47%", size: "0.62rem", duration: "3.7s", delay: "0.7s", drift: "0.7rem", crystal: false },
  { left: "55%", size: "0.88rem", duration: "4s", delay: "0.35s", drift: "-1.2rem", crystal: true },
  { left: "63%", size: "0.53rem", duration: "3.4s", delay: "1.1s", drift: "0.9rem", crystal: false },
  { left: "70%", size: "1.06rem", duration: "4.1s", delay: "0.15s", drift: "1rem", crystal: true },
  { left: "78%", size: "0.62rem", duration: "3.6s", delay: "0.8s", drift: "-0.7rem", crystal: false },
  { left: "86%", size: "0.83rem", duration: "3.9s", delay: "0.45s", drift: "-1.1rem", crystal: true },
  { left: "93%", size: "0.55rem", duration: "3.5s", delay: "1s", drift: "0.8rem", crystal: false },
  { left: "10%", size: "0.62rem", duration: "3.3s", delay: "1.35s", drift: "0.6rem", crystal: false },
  { left: "51%", size: "0.75rem", duration: "3.2s", delay: "1.45s", drift: "-0.9rem", crystal: true },
  { left: "82%", size: "0.58rem", duration: "3.3s", delay: "1.3s", drift: "0.7rem", crystal: false },
];

function Crystal() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />
        <path d="M9.5 3.8 12 6l2.5-2.2M9.5 20.2 12 18l2.5 2.2M4 10.6l3.2-.6-1-3.2M20 13.4l-3.2.6 1 3.2M4 13.4l3.2.6-1 3.2M20 10.6l-3.2-.6 1-3.2" />
      </g>
    </svg>
  );
}

/**
 * A short snow flurry over the hero photo. Plays once per session, only in
 * season, only when the photo is on screen, and never for reduced-motion or
 * Save-Data visitors. `className` places the layer over the photo.
 */
export function SnowFlurry({ className = "" }: { className?: string }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [falling, setFalling] = useState(false);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || !activeSeason || !seasonIsOn() || !seasonalMotionAllowed()) return;
    if (typeof IntersectionObserver === "undefined") return;

    const key = snowFlurryStorageKey(activeSeason);
    let session: Storage | null = null;
    try {
      session = window.sessionStorage;
      if (session.getItem(key) === "1") return;
    } catch {
      // Storage is blocked: still snow once for this page view.
    }

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          session?.setItem(key, "1");
        } catch {
          // Best effort only.
        }
        setFalling(true);
        timer = window.setTimeout(() => setFalling(false), FLURRY_MS + 200);
      },
      { threshold: 0.6 },
    );
    observer.observe(layer);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={`sdm-season-only sdm-flurry pointer-events-none absolute overflow-hidden ${className}`}
    >
      {falling
        ? flakes.map((flake, index) => (
            <span
              key={index}
              className="sdm-flake"
              style={
                {
                  left: flake.left,
                  "--size": flake.size,
                  "--duration": flake.duration,
                  "--delay": flake.delay,
                  "--drift": flake.drift,
                } as CSSProperties
              }
            >
              <span className="sdm-flake-sway">{flake.crystal ? <Crystal /> : <span className="sdm-flake-dot" />}</span>
            </span>
          ))
        : null}
    </div>
  );
}
