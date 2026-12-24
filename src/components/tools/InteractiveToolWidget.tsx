"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertTriangle, ArrowRight, Check, Copy, Phone } from "lucide-react";
import { contact, mediCalNotice } from "@/data/site";
import type { ToolSlug } from "@/data/tools";
import { inlineLabel } from "@/lib/inline-label";
import { keepTogether } from "@/lib/keep-together";

function EmergencyCheckerWidget() {
  const [redFlag, setRedFlag] = useState<"no" | "yes">("no");
  const [symptom, setSymptom] = useState<
    "toothache" | "broken" | "knocked-out" | "crown" | "swelling"
  >("toothache");
  const [timing, setTiming] = useState<"weekday" | "evening" | "weekend">("weekday");

  const firstAid: Record<typeof symptom, { title: string; steps: string[]; link: { href: string; label: string } }> = {
    toothache: {
      title: "Severe or throbbing toothache",
      steps: [
        "Rinse gently with lukewarm salt water and floss carefully to dislodge trapped food.",
        "Apply a cold compress on the outside of your cheek for 10–15 minutes at a time.",
        "Never place aspirin or painkiller tablets directly on your gum—it can burn oral tissue.",
      ],
      link: { href: "/emergency-root-canal", label: "Learn about emergency root canal exams" },
    },
    broken: {
      title: "Chipped, cracked, or broken tooth",
      steps: [
        "Rinse your mouth gently with warm water and save any clean tooth pieces in a small container.",
        "Avoid biting or chewing on that side until a dentist evaluates the crack depth.",
        "Use a cold compress outside the cheek if the lip or gum feels tender or puffy.",
      ],
      link: { href: "/symptoms/chipped-or-broken-tooth", label: "Read chipped or broken tooth steps" },
    },
    "knocked-out": {
      title: "Knocked-out permanent tooth (time-sensitive)",
      steps: [
        "Pick up the tooth by the white chewing crown only—never touch or scrub the root.",
        "Rinse very briefly with milk or saline if dirty, then keep it moist in milk or tucked safely in your cheek.",
        "Minutes matter: call our office immediately during open weekday hours, or seek urgent local dental/ER care if we are closed.",
      ],
      link: { href: "/dental-emergencies", label: "Emergency dentist hours & instructions" },
    },
    crown: {
      title: "Crown or filling fell out",
      steps: [
        "Keep the detached crown in a clean zip bag or small case and bring it to your exam.",
        "Do not use household glue or superglue on a crown or tooth.",
        "Avoid very hot, icy, or sticky foods on that exposed tooth until we check it.",
      ],
      link: { href: "/symptoms/crown-or-filling-fell-out", label: "Read lost crown & filling guidance" },
    },
    swelling: {
      title: "Localized gum boil, pimple, or jaw tenderness",
      steps: [
        "Do not pop, squeeze, or lance a gum swelling at home.",
        "Rinse gently with warm salt water and watch closely for fever or spreading facial swelling.",
        "Call for a prompt dental evaluation—localized infections rarely resolve permanently on their own.",
      ],
      link: { href: "/symptoms/swollen-gums-or-cheek", label: "Read swollen gum or cheek guidance" },
    },
  };

  const active = firstAid[symptom];

  return (
    <div className="space-y-6 rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-ember-deep">Step 1 · Medical red flags</p>
        <p className="mt-2 font-display text-lg font-semibold text-ink">
          Do you have trouble breathing or swallowing, uncontrolled bleeding, swelling spreading toward your eye or neck, or a serious head/jaw injury?
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {(["no", "yes"] as const).map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setRedFlag(choice)}
              aria-pressed={redFlag === choice}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                redFlag === choice
                  ? choice === "yes"
                    ? "border-ember bg-ember text-white"
                    : "border-brand-deep bg-brand-deep text-white"
                  : "border-line bg-canvas text-ink hover:border-brand-deep"
              }`}
            >
              {choice === "yes" ? "Yes — medical red flag present" : "No — dental issue only"}
            </button>
          ))}
        </div>
      </div>

      {redFlag === "yes" ? (
        <div className="rounded-2xl border border-ember/40 bg-ember/10 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden="true" />
            <div>
              <p className="font-display text-xl font-semibold text-ink">
                Call 911 or go to the nearest emergency room immediately.
              </p>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                Airway compromise, spreading facial/neck swelling, uncontrolled bleeding, or head trauma requires hospital emergency care—do not wait for a dental office appointment.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 2 · What happened?</p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["toothache", "Severe toothache"],
                ["broken", "Chipped / broken tooth"],
                ["knocked-out", "Knocked-out tooth"],
                ["crown", "Lost crown or filling"],
                ["swelling", "Gum swelling / pimple"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSymptom(id as typeof symptom)}
                  aria-pressed={symptom === id}
                  className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    symptom === id
                      ? "border-brand-deep bg-brand-tint text-brand-ink"
                      : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 3 · When is this happening?</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {[
                ["weekday", "Weekday daytime (Mon–Fri)"],
                ["evening", "Wed or Thu evening (before 7 PM)"],
                ["weekend", "After hours or Sat–Sun"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTiming(id as typeof timing)}
                  aria-pressed={timing === id}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    timing === id
                      ? "border-brand-deep bg-brand-tint text-brand-ink"
                      : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-wash p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-deep">
              Recommended next step · {active.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink">
              {keepTogether(timing === "weekend"
                ? "Our Antelope office is closed evenings after closing (Mon 6 PM, Tue 5 PM, Wed/Thu 7 PM, Fri 2 PM) and Saturday–Sunday. Follow the first-aid steps below, watch for any medical red flags (call 911/ER if swelling spreads or fever spikes), and call us first thing when we reopen—or seek urgent care if pain cannot wait."
                : timing === "evening"
                  ? "We stay open until 7 PM on Wednesdays and Thursdays. Call (916) 727-6453 before driving to 4320 Elverta Rd #3 so our team can advise you and check remaining same-day openings."
                  : "Call (916) 727-6453 first during weekday hours. Speaking directly with our Antelope desk is the fastest way to get immediate guidance and check today's earliest opening.")}
            </p>
            <ul className="mt-4 space-y-2.5">
              {active.steps.map((step) => (
                <li key={step} className="flex gap-2.5 text-sm leading-6 text-ink-soft">
                  <Check className="mt-1 size-4 shrink-0 text-brand-deep" aria-hidden="true" />
                  <span>{keepTogether(step)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={contact.phoneHref} className="btn btn-ember h-11 px-4 text-sm">
                <Phone className="size-4" aria-hidden="true" />
                Call {contact.phoneDisplay}
              </a>
              <Link href={active.link.href} className="btn-text text-sm">
                {active.link.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function SaveOrReplaceWidget() {
  const [situation, setSituation] = useState<"deep-pain" | "cracked" | "missing">("deep-pain");
  const [priority, setPriority] = useState<"longevity" | "non-surgical">("longevity");

  const recommendations: Record<
    typeof situation,
    {
      headline: string;
      primary: string;
      alternatives: string;
      doctorNote: string;
      links: { href: string; label: string }[];
    }
  > = {
    "deep-pain": {
      headline: "Deep toothache, lingering cold/heat sensitivity, or infection",
      primary:
        "Saving the natural tooth with root canal therapy (often paired with a protective crown) is typically evaluated first whenever solid tooth structure remains.",
      alternatives:
        "If imaging shows decay or a fracture extending too far below the gumline, extraction followed by a dental implant, bridge, or partial denture is compared honestly.",
      doctorNote:
        "In-house endodontic specialist Dr. Lucas L. Sheppard evaluates complex root canal cases right here in Antelope and coordinates directly with Dr. Narodovich.",
      links: [
        { href: "/root-canal-therapy", label: "Root canal therapy" },
        { href: "/meet-dr-sheppard", label: "Meet Dr. Sheppard" },
        { href: "/dental-crowns", label: "Dental crowns" },
      ],
    },
    cracked: {
      headline: "Cracked, fractured, or heavily filled molar",
      primary:
        "A crack confined above the gumline can often be reinforced with a full-coverage crown (or root canal + crown if the nerve is affected). A vertical root fracture below the bone usually requires extraction.",
      alternatives:
        "After extraction, CBCT 3D imaging lets us compare a single-tooth dental implant (with PRF/bone grafting if needed) against a fixed dental bridge.",
      doctorNote:
        "CBCT 3D imaging in our Antelope office helps clarify crack depth and bone support before you commit to either path.",
      links: [
        { href: "/dental-crowns", label: "Dental crowns" },
        { href: "/tooth-extractions", label: "Tooth extractions" },
        { href: "/dental-implants", label: "Dental implants" },
      ],
    },
    missing: {
      headline: "Already missing one or more teeth",
      primary:
        priority === "non-surgical"
          ? "Non-surgical replacement paths include a fixed dental bridge (supported by neighboring teeth) or a custom removable partial/full denture."
          : "A 3D-planned dental implant replaces the missing root independently without reshaping neighboring healthy teeth.",
      alternatives:
        "At your consultation, we compare dental implants, dental bridges, and full/partial dentures side by side with timelines and written estimates.",
      doctorNote:
        "Dr. Narodovich uses CBCT 3D scans to check bone volume and whether PRF or bone grafting would help support an implant site.",
      links: [
        { href: "/dental-implants", label: "Dental implants" },
        { href: "/dental-bridges", label: "Dental bridges" },
        { href: "/dentures", label: "Full & partial dentures" },
      ],
    },
  };

  const result = recommendations[situation];

  return (
    <div className="space-y-6 rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 1 · Current tooth situation</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {[
            ["deep-pain", "Deep pain or possible infection"],
            ["cracked", "Cracked or broken molar"],
            ["missing", "Missing tooth / gap"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSituation(id as typeof situation)}
              aria-pressed={situation === id}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                situation === id
                  ? "border-brand-deep bg-brand-tint text-brand-ink"
                  : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Only the missing-tooth comparison changes with this answer. */}
      {situation === "missing" ? (
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 2 · What matters most to you?</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {[
              ["longevity", "Long-term chewing stability"],
              ["non-surgical", "Prefer non-surgical options if realistic"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPriority(id as typeof priority)}
                aria-pressed={priority === id}
                className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  priority === id
                    ? "border-brand-deep bg-brand-tint text-brand-ink"
                    : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="rounded-2xl border border-line bg-wash p-6 space-y-3">
        <p className="font-display text-xl font-semibold text-ink">{result.headline}</p>
        <p className="text-sm leading-7 text-ink-soft">
          <strong className="text-ink">Primary clinical focus:</strong> {result.primary}
        </p>
        <p className="text-sm leading-7 text-ink-soft">
          <strong className="text-ink">Alternatives we compare:</strong> {result.alternatives}
        </p>
        <p className="text-sm leading-7 text-ink-soft">
          <strong className="text-ink">How our Antelope office helps:</strong> {result.doctorNote}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
          <Link href={contact.bookingHref} className="btn btn-primary h-11 px-4 text-sm">
            Book an evaluation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          {result.links.map((item) => (
            <Link key={item.href} href={item.href} className="btn-text text-sm">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

const COMFORT_OPTIONS = [
  {
    id: "needles",
    label: "Fear of numbing shots / sharp syringe pressure",
    action: "Ask for The Wand STA computer-guided local anesthesia, which delivers numbing slowly and steadily.",
  },
  {
    id: "gap",
    label: "It's been years since my last visit — worried about judgment",
    action: "Request a zero-lecture first conversation and exam: we focus only on where you are today and what can wait.",
  },
  {
    id: "control",
    label: "Feeling rushed or losing control in the chair",
    action: "Agree on a raised-hand stop signal upfront and ask us to explain every step before we start.",
  },
  {
    id: "sensitive",
    label: "Sensitive teeth or tender gums during cleanings",
    action: "Let your hygienist know upfront so we slow the pace, adjust water/pressure, and check whether numbing helps.",
  },
  {
    id: "sedation",
    label: "Want to ask about sedation options for dental anxiety",
    action: "Call (916) 727-6453 before booking treatment to confirm which sedation methods are currently available in Antelope for your procedure and health history.",
  },
] as const;

function ComfortPlannerWidget() {
  const [selected, setSelected] = useState<string[]>(["needles", "control"]);
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setCopied(false);
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const chosen = COMFORT_OPTIONS.filter((opt) => selected.includes(opt.id));
  const summaryText = chosen.length
    ? `My Antelope dental visit comfort notes:\n${chosen.map((c) => `- ${c.label}: ${c.action}`).join("\n")}`
    : "Select one or more items above to build your comfort checklist.";

  const copyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6 rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">
          Check everything that makes dental visits stressful for you
        </p>
        <div className="mt-4 grid gap-3">
          {COMFORT_OPTIONS.map((opt) => {
            const active = selected.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggle(opt.id)}
                aria-pressed={active}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                  active
                    ? "border-brand-deep bg-brand-tint text-brand-ink"
                    : "border-line bg-canvas text-ink-soft hover:border-brand-deep"
                }`}
              >
                <span
                  className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded border ${
                    active ? "border-brand-deep bg-brand-deep text-white" : "border-ink-faint bg-white"
                  }`}
                >
                  {active ? <Check className="size-3.5" aria-hidden="true" /> : null}
                </span>
                <span className="font-medium text-ink">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-wash p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-xl font-semibold text-ink">
            Your personalized Antelope comfort plan
          </p>
          <button
            type="button"
            onClick={copyChecklist}
            disabled={!chosen.length}
            className="btn btn-outline h-9 px-3 text-xs"
          >
            <Copy className="size-3.5" aria-hidden="true" />
            {copied ? "Copied to clipboard" : "Copy checklist"}
          </button>
        </div>
        {chosen.length ? (
          <ul className="mt-4 space-y-3">
            {chosen.map((item) => (
              <li key={item.id} className="text-sm leading-6 text-ink-soft">
                <strong className="text-ink">{item.label}:</strong> {keepTogether(item.action)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-ink-soft">
            Select at least one item above to build your visit comfort notes.
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={contact.bookingHref} className="btn btn-primary h-11 px-4 text-sm">
            Book a comfort consultation
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a href={contact.phoneHref} className="btn btn-outline h-11 px-4 text-sm">
            <Phone className="size-4" aria-hidden="true" />
            Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

const COST_PROCEDURES = {
  implants: {
    label: "Dental implants",
    href: "/dental-implants",
    factors: [
      "CBCT 3D scan and diagnostic exam to measure bone volume and nerve pathways",
      "Whether a failing tooth needs extraction first or bone grafting / PRF is recommended",
      "Number of implants and whether the final restoration is a single crown, bridge, or denture",
    ],
  },
  rootCanal: {
    label: "Root canal therapy",
    href: "/root-canal-therapy",
    factors: [
      "Which tooth is affected (front teeth have fewer canals than multi-rooted back molars)",
      "Whether this is an initial root canal or retreatment of a complex canal with Dr. Sheppard",
      "Whether the tooth needs a buildup and protective dental crown afterward",
    ],
  },
  crowns: {
    label: "Crowns & bridges",
    href: "/dental-crowns",
    factors: [
      "How many teeth are involved (single crown vs. multi-unit dental bridge)",
      "Whether core buildup or decay removal is needed beneath the restoration",
      "Material selection suited to front-tooth aesthetics versus back-molar bite forces",
    ],
  },
  deepCleaning: {
    label: "Gum disease & deep cleaning",
    href: "/gum-disease-treatment",
    factors: [
      "How many quadrants of the mouth show deeper gum pockets on probing and X-rays",
      "Whether localized therapy or full-mouth scaling and root planing is indicated",
      "Recommended follow-up periodontal maintenance cadence after initial healing",
    ],
  },
  invisalign: {
    label: "Invisalign clear aligners",
    href: "/invisalign",
    factors: [
      "Complexity of crowding, spacing, or bite alignment and expected tray count",
      "What your written estimate includes for progress checks, refinement trays, and final retainers",
      "Any needed preventive checkup or cavity repair before aligner movement begins",
    ],
  },
  wisdom: {
    label: "Wisdom teeth removal",
    href: "/wisdom-teeth",
    factors: [
      "How many wisdom teeth are being removed and whether they are erupted or impacted",
      "Diagnostic imaging (digital X-rays or CBCT 3D) to map roots and nearby nerves",
      "Whether PRF/grafting or specific comfort planning applies to your visit",
    ],
  },
} as const;

function CostFactorsWidget() {
  const [proc, setProc] = useState<keyof typeof COST_PROCEDURES>("implants");
  const [coverage, setCoverage] = useState<"private" | "none" | "medi-cal">("private");
  const active = COST_PROCEDURES[proc];

  return (
    <div className="space-y-6 rounded-[24px] border border-line bg-white p-6 shadow-sm sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 1 · Select treatment to plan</p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(COST_PROCEDURES) as (keyof typeof COST_PROCEDURES)[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setProc(key)}
              aria-pressed={proc === key}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                proc === key
                  ? "border-brand-deep bg-brand-tint text-brand-ink"
                  : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
              }`}
            >
              {COST_PROCEDURES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-ink">Step 2 · Dental coverage status</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {[
            ["private", "Private / employer dental plan"],
            ["none", "Visiting without dental insurance"],
            ["medi-cal", "Medi-Cal Dental"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCoverage(id as typeof coverage)}
              aria-pressed={coverage === id}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                coverage === id
                  ? "border-brand-deep bg-brand-tint text-brand-ink"
                  : "border-line bg-canvas text-ink-soft hover:border-brand-deep hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-wash p-6 space-y-4">
        <p className="font-display text-xl font-semibold text-ink">
          What shapes your written estimate for {inlineLabel(active.label)}
        </p>
        <ul className="space-y-2.5">
          {active.factors.map((factor) => (
            <li key={factor} className="flex gap-2.5 text-sm leading-6 text-ink-soft">
              <Check className="mt-1 size-4 shrink-0 text-brand-deep" aria-hidden="true" />
              {factor}
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-line bg-white p-4 text-sm leading-6 text-ink-soft">
          <strong className="text-ink">Coverage note:</strong>{" "}
          {keepTogether(coverage === "medi-cal"
            ? `${mediCalNotice} If you have questions about self-pay exam fees or private coverage, call (916) 727-6453 before booking.`
            : coverage === "none"
              ? "Patients without dental insurance are always welcome. Call (916) 727-6453 before your visit to ask what an initial exam costs and which payment options are currently available. We always share a written estimate before treatment begins."
              : "Call (916) 727-6453 with your dental plan member details before your visit so our front desk can check whether we work with your plan, review annual maximums or waiting periods, and help you understand expected out-of-pocket costs after your exam.")}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a href={contact.phoneHref} className="btn btn-primary h-11 px-4 text-sm">
            <Phone className="size-4" aria-hidden="true" />
            Call {contact.phoneDisplay} to verify
          </a>
          <Link href={active.href} className="btn-text text-sm">
            Explore {inlineLabel(active.label)}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function InteractiveToolWidget({ slug }: { slug: ToolSlug }) {
  switch (slug) {
    case "dental-emergency-checker":
      return <EmergencyCheckerWidget />;
    case "save-or-replace-tooth":
      return <SaveOrReplaceWidget />;
    case "comfort-planner":
      return <ComfortPlannerWidget />;
    case "dental-cost-factors":
      return <CostFactorsWidget />;
  }
}
