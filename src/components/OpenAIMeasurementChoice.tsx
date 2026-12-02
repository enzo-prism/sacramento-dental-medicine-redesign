"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  measurementChoice, OPENAI_CONSENT_EVENT, OPENAI_SETTINGS_EVENT,
  OPENAI_CONSENT_KEY, resetMemoryChoice, setMeasurementChoice,
  openaiAdsPixelId,
} from "@/lib/openai-measurement";

function subscribe(listener: () => void) {
  const storage = (event: StorageEvent) => {
    if (event.key === null || event.key === OPENAI_CONSENT_KEY) { resetMemoryChoice(); listener(); }
  };
  window.addEventListener(OPENAI_CONSENT_EVENT, listener);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(OPENAI_CONSENT_EVENT, listener);
    window.removeEventListener("storage", storage);
  };
}

export function OpenAIMeasurementChoice() {
  const choice = useSyncExternalStore(subscribe, measurementChoice, () => "");
  const [editing, setEditing] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  useEffect(() => {
    const open = (event: Event) => {
      opener.current = (event as CustomEvent<HTMLButtonElement>).detail;
      setEditing(true);
      requestAnimationFrame(() => details.current?.querySelector("summary")?.focus());
    };
    window.addEventListener(OPENAI_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPENAI_SETTINGS_EVENT, open);
  }, []);
  if (!openaiAdsPixelId() || !mounted || (choice && !editing)) return null;
  const choose = (value: "granted" | "denied") => {
    setMeasurementChoice(value);
    setEditing(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  };
  return (
    <section aria-label="Advertising measurement choice" className="measurement-choice rounded-2xl border border-line bg-white text-sm text-ink shadow-lg">
      <div className="min-h-0 overflow-y-auto px-4 pt-3">
        <p className="font-semibold">Optional advertising measurement</p>
        <p className="mt-1 text-ink-soft">Allow OpenAI Ads to measure completed appointment requests?</p>
        <details ref={details} className="mt-1 text-ink-soft">
          <summary className="w-fit cursor-pointer py-1 font-semibold text-brand-deep">What gets shared?</summary>
          <p className="pb-2 leading-6">
            We share a random event ID and an ad click reference, when available. If allowed, we store the ad click reference for up to 30 days.
            Your name, contact details, visit selection and notes are not sent to OpenAI. You can change this choice in Privacy Practices.
          </p>
        </details>
      </div>
      <div className="flex shrink-0 gap-3 px-4 pb-3 pt-1">
        <button type="button" onClick={() => choose("granted")} className="btn btn-outline">Allow</button>
        <button type="button" onClick={() => choose("denied")} className="btn btn-outline">Decline</button>
      </div>
    </section>
  );
}

export function OpenAIMeasurementSettings() {
  return <button type="button" className="btn btn-outline mt-5" onClick={(event) => window.dispatchEvent(new CustomEvent(OPENAI_SETTINGS_EVENT, { detail: event.currentTarget }))}>Advertising measurement settings</button>;
}
