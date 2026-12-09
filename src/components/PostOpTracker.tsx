"use client";

import { useState } from "react";
import { AlertTriangle, Check, X } from "lucide-react";
import type { PostOpGuide } from "@/data/post-op";

export function PostOpTracker({ stages }: { stages: PostOpGuide["stages"] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex] ?? stages[0];

  return (
    <div className="rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Recovery stage">
        {stages.map((stage, index) => (
          <button
            key={stage.label}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              index === activeIndex
                ? "border-brand-deep bg-brand-deep text-white"
                : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-line bg-canvas p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
            What&apos;s typically normal
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {current.normalSigns.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-ink-soft">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-deep" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-wash p-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep">
            Recommended care steps
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {current.careSteps.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-ink-soft">
                <Check className="mt-1 size-4 shrink-0 text-brand-deep" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-ember/25 bg-ember/5 p-5">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-ember">
            <AlertTriangle className="size-3.5" aria-hidden="true" />
            Avoid during this stage
          </p>
          <ul className="mt-3.5 space-y-2.5">
            {current.avoid.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-ink-soft">
                <X className="mt-1 size-4 shrink-0 text-ember" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
