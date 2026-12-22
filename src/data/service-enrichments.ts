import type { GoogleReviewExcerpt } from "@/data/site";

export type ServiceComparison = {
  heading: string;
  intro: string;
  columns: [string, string, string];
  rows: [string, string, string][];
};

export type ServiceEnrichment = {
  officePhotoSrc: string;
  reviewTheme: GoogleReviewExcerpt["theme"];
  guideLink?: { href: string; label: string };
  comparison?: ServiceComparison;
};

/**
 * Verified real Elverta Road office photography (`officePhotos` in site.ts),
 * matched patient review themes, clinical comparisons, and guide cross-links
 * for every service route. Keeps clinical explanations general and exam-led.
 */
export const serviceEnrichments: Record<string, ServiceEnrichment> = {
  "our-services": {
    officePhotoSrc: "/images/office-reception.webp",
    reviewTheme: "Team",
    guideLink: { href: "/guides", label: "Browse all patient dental guides" },
  },
  "preventive-care": {
    officePhotoSrc: "/images/office-operatory.webp",
    reviewTheme: "Team",
    guideLink: {
      href: "/guides/deep-cleaning-vs-regular-dental-cleaning",
      label: "Read: Deep cleaning vs. regular dental cleaning",
    },
  },
  "dental-care-children": {
    officePhotoSrc: "/images/office-lounge.webp",
    reviewTheme: "Long-term care",
    guideLink: {
      href: "/guides/dental-anxiety-comfort-options-antelope",
      label: "Read: Calm comfort options for nervous visits",
    },
  },
  cosmetic: {
    officePhotoSrc: "/images/office-waiting.webp",
    reviewTheme: "Communication",
    comparison: {
      heading: "Comparing common cosmetic options",
      intro:
        "During a cosmetic consultation in Antelope, Dr. Narodovich compares conservative options first so you only do what matches your teeth and goals.",
      columns: ["Option", "Common goals", "Typical considerations"],
      rows: [
        [
          "Professional whitening",
          "Lift surface and deeper stains on natural enamel",
          "Fastest, non-invasive option; does not lighten existing fillings or crowns",
        ],
        [
          "Tooth-colored bonding",
          "Smooth small chips, minor gaps, or worn edges",
          "Conservative single-visit touch-up; may need periodic polishing or repair",
        ],
        [
          "Porcelain veneers",
          "Reshape multiple visible front teeth evenly",
          "Custom lab-crafted shells; requires an exam of enamel thickness and bite",
        ],
        [
          "Invisalign aligners",
          "Straighten crowding, gaps, or bite alignment",
          "Moves your natural teeth gradually; requires consistent daily wear and retainers",
        ],
      ],
    },
  },
  "teeth-whitening": {
    officePhotoSrc: "/images/office-treatment.webp",
    reviewTheme: "Communication",
    comparison: {
      heading: "In-office vs. take-home whitening",
      intro:
        "Both options are dentist-supervised after checking for cavities, gum irritation, or restorations that won't change shade.",
      columns: ["Approach", "How it works", "Best fit for"],
      rows: [
        [
          "In-office whitening",
          "Supervised brightening performed at our Elverta Road office",
          "Patients who want faster noticeable results before an upcoming event",
        ],
        [
          "Custom take-home trays",
          "Fitted trays worn at home on a schedule tailored to sensitivity",
          "Gradual brightening with easy future touch-ups and sensitive teeth",
        ],
      ],
    },
  },
  veneers: {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    comparison: {
      heading: "Porcelain veneers vs. composite veneers vs. crowns",
      intro:
        "All three can change how a front tooth looks. They differ in how much of the tooth is involved and how easily they can be repaired.",
      columns: ["Option", "What it is", "What to weigh"],
      rows: [
        [
          "Porcelain veneer",
          "Thin lab-made shell bonded to the front of the tooth",
          "Strong and stain-resistant; needs some enamel removed, so it is not reversible",
        ],
        [
          "Composite veneer or bonding",
          "Tooth-colored resin shaped directly on the tooth",
          "Fewer visits, less enamel removal, and simpler repairs; stains and wears sooner",
        ],
        [
          "Dental crown",
          "Cap that covers the whole visible tooth",
          "Better suited to a tooth that is badly cracked, decayed, or heavily filled",
        ],
      ],
    },
  },
  bruxism: {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Comfort",
  },
  "dental-fillings": {
    officePhotoSrc: "/images/office-treatment.webp",
    reviewTheme: "Communication",
    comparison: {
      heading: "Tooth-colored filling vs. dental crown",
      intro:
        "The size of the cavity or fracture—and how much healthy tooth structure remains—determines whether a filling or crown protects the tooth best.",
      columns: ["Restoration", "When it typically fits", "What to expect"],
      rows: [
        [
          "Tooth-colored filling",
          "Small to moderate decay or minor edge chips with strong surrounding enamel",
          "Conservative single-visit repair matched to your natural tooth shade",
        ],
        [
          "Dental crown",
          "Deep fractures, large failing fillings, or teeth weakened after a root canal",
          "Full-coverage cap that distributes chewing pressure across the whole tooth",
        ],
      ],
    },
  },
  "dental-crowns": {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/guides/root-canal-vs-tooth-extraction",
      label: "Read: Root canal vs. tooth extraction",
    },
    comparison: {
      heading: "Crown vs. filling vs. dental bridge",
      intro:
        "Your exam and digital X-rays show whether a tooth can be repaired conservatively or needs full-coverage support.",
      columns: ["Option", "Primary role", "Key exam factor"],
      rows: [
        [
          "Tooth-colored filling",
          "Repairs smaller cavities or chips",
          "Needs enough sound surrounding tooth walls",
        ],
        [
          "Dental crown",
          "Reinforces a cracked, heavily filled, or root-canal-treated tooth",
          "Covers the visible tooth above the gumline",
        ],
        [
          "Dental bridge",
          "Replaces one or more missing teeth using neighboring teeth for support",
          "Compared directly with dental implants and partial dentures",
        ],
      ],
    },
  },
  "sedation-dentistry": {
    officePhotoSrc: "/images/office-waiting.webp",
    reviewTheme: "Comfort",
    guideLink: {
      href: "/guides/dental-anxiety-comfort-options-antelope",
      label: "Read: Comfort options for anxious dental visits",
    },
    comparison: {
      heading: "Comfort steps vs. sedation planning",
      intro:
        "Many nervous patients feel dramatically better with pacing and gentle local numbing alone; others prefer to discuss sedation options with the office first.",
      columns: ["Comfort layer", "What it addresses", "How to plan it"],
      rows: [
        [
          "Unhurried exam & stop signals",
          "Fear of being rushed, lectured, or surprised",
          "Built into any visit—tell us upfront when you book",
        ],
        [
          "The Wand STA numbing",
          "Fear of sharp syringe pressure during local anesthesia",
          "Computer-guided steady numbing available in our Antelope rooms",
        ],
        [
          "Sedation planning",
          "Stronger dental anxiety or longer procedures",
          "Call (916) 727-6453 to confirm current Antelope options, clinician, and health review",
        ],
      ],
    },
  },
  orthodontics: {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    comparison: {
      heading: "Orthodontic evaluation: kids vs. adults",
      intro:
        "An alignment evaluation checks both how teeth look and how the upper and lower jaws meet during chewing.",
      columns: ["Patient stage", "What we check", "Common next step"],
      rows: [
        [
          "Children (around age 7+)",
          "Jaw growth, incoming permanent teeth, spacing, and bite habits",
          "Monitor growth calmly or coordinate early guidance if helpful",
        ],
        [
          "Teens & adults",
          "Crowding, gaps, shifting after past braces, and bite wear",
          "Confirm whether Invisalign clear aligners or another orthodontic route fits best",
        ],
      ],
    },
  },
  invisalign: {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/guides/invisalign-vs-braces-for-adults",
      label: "Read: Invisalign vs. braces for adults",
    },
    comparison: {
      heading: "What to check before starting clear aligners",
      intro:
        "We walk through the full course of care—from first digital scan to final retainers—before you commit.",
      columns: ["Stage", "What happens", "Good question to ask at your exam"],
      rows: [
        [
          "Evaluation & scan",
          "Check gums, teeth, and bite alignment with digital imaging",
          "Are clear aligners predictable for my specific bite?",
        ],
        [
          "Active aligner wear",
          "Change removable trays on schedule with brief progress checks",
          "How often are checkups and are refinement trays included?",
        ],
        [
          "Retention",
          "Wear retainers afterward so teeth stay in their new positions",
          "What retainer style and long-term wear schedule will I need?",
        ],
      ],
    },
  },
  "tooth-extractions": {
    officePhotoSrc: "/images/office-treatment.webp",
    reviewTheme: "Comfort",
    guideLink: {
      href: "/guides/root-canal-vs-tooth-extraction",
      label: "Read: Root canal vs. tooth extraction",
    },
  },
  "dental-implants": {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/guides/dental-implant-cost-factors-sacramento",
      label: "Read: What affects dental implant cost in Antelope & Sacramento",
    },
    comparison: {
      heading: "Dental implant vs. bridge vs. partial denture",
      intro:
        "Missing-tooth options differ in how they anchor, how neighboring teeth are affected, and overall timeline.",
      columns: ["Option", "How it stays in place", "Key considerations"],
      rows: [
        [
          "Dental implant",
          "Titanium post placed in jawbone topped with a custom crown",
          "Does not rely on neighboring teeth; planned with CBCT 3D imaging",
        ],
        [
          "Dental bridge",
          "Fixed restoration anchored to adjacent teeth",
          "Shorter timeline in some cases; reshapes neighboring support teeth",
        ],
        [
          "Partial or full denture",
          "Removable appliance replacing multiple missing teeth",
          "Non-surgical option; can also be compared with implant-supported choices",
        ],
      ],
    },
  },
  dentures: {
    officePhotoSrc: "/images/office-lounge.webp",
    reviewTheme: "Long-term care",
    guideLink: {
      href: "/guides/dental-implant-cost-factors-sacramento",
      label: "Read: Comparing tooth replacement & implant factors",
    },
    comparison: {
      heading: "Full dentures vs. partial dentures vs. implants",
      intro:
        "We compare comfort, fit, maintenance, and long-term jawbone support honestly at your exam.",
      columns: ["Option", "When it fits", "Daily care & fit notes"],
      rows: [
        [
          "Partial denture",
          "Several missing teeth with healthy remaining anchor teeth",
          "Removable for cleaning; helps keep remaining teeth from drifting",
        ],
        [
          "Full denture",
          "Replacing a complete upper or lower arch of teeth",
          "Custom-fitted for speech and chewing; periodic relines help maintain comfort",
        ],
        [
          "Dental implants",
          "Patients wanting fixed or extra-stable tooth replacement",
          "Requires CBCT 3D bone evaluation; can replace single teeth or support prosthetics",
        ],
      ],
    },
  },
  "gum-disease-treatment": {
    officePhotoSrc: "/images/office-operatory.webp",
    reviewTheme: "Team",
    guideLink: {
      href: "/guides/deep-cleaning-vs-regular-dental-cleaning",
      label: "Read: Deep cleaning vs. regular dental cleaning",
    },
    comparison: {
      heading: "Routine cleaning vs. deep cleaning (scaling & root planing)",
      intro:
        "Gum pocket measurements and digital X-rays determine which type of cleaning matches your gum health.",
      columns: ["Treatment", "Target area", "Common signs you may need it"],
      rows: [
        [
          "Routine cleaning",
          "Plaque and tartar at and above the gumline",
          "Healthy gums with normal pocket depths and routine maintenance visits",
        ],
        [
          "Deep cleaning (SRP)",
          "Buildup beneath the gumline along tooth roots",
          "Bleeding or tender gums, deeper pockets, gum recession, or bone loss on X-rays",
        ],
        [
          "Periodontal maintenance",
          "Ongoing follow-up cleanings after gum therapy",
          "Recommended after deep cleaning to keep pockets calm and stable",
        ],
      ],
    },
  },
  "dental-emergencies": {
    officePhotoSrc: "/images/office-exterior.webp",
    reviewTheme: "Urgent care",
    guideLink: {
      href: "/guides/toothache-broken-tooth-what-to-do",
      label: "Read: What to do for a toothache or broken tooth before your visit",
    },
  },
  "root-canal-therapy": {
    officePhotoSrc: "/images/office-operatory.webp",
    reviewTheme: "Urgent care",
    guideLink: {
      href: "/guides/root-canal-vs-tooth-extraction",
      label: "Read: Root canal vs. tooth extraction — how a dentist decides",
    },
    comparison: {
      heading: "Saving a tooth with root canal care vs. extraction",
      intro:
        "Having endodontic specialist Dr. Lucas L. Sheppard in-house lets us evaluate both options objectively in one Antelope office.",
      columns: ["Path", "Goal", "What follows"],
      rows: [
        [
          "Root canal therapy",
          "Clear infection inside the tooth while keeping your natural root",
          "Usually followed by a filling or protective crown to restore strength",
        ],
        [
          "Tooth extraction",
          "Remove a tooth that is cracked beyond repair or cannot be saved",
          "Discuss healing support (such as PRF/grafting) and replacement options like an implant or bridge",
        ],
      ],
    },
  },
  "wisdom-teeth": {
    officePhotoSrc: "/images/office-hallway.webp",
    reviewTheme: "Comfort",
    guideLink: {
      href: "/post-op/wisdom-teeth",
      label: "Read: Wisdom teeth removal recovery timeline",
    },
  },
  "platelet-rich-fibrin": {
    officePhotoSrc: "/images/office-treatment.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/post-op/tooth-extraction",
      label: "Read: Tooth extraction recovery, day by day",
    },
  },
  "evening-dentist-antelope": {
    officePhotoSrc: "/images/office-exterior.webp",
    reviewTheme: "Team",
    guideLink: {
      href: "/areas-we-serve",
      label: "See driving routes from neighboring cities",
    },
  },
  "emergency-root-canal": {
    officePhotoSrc: "/images/office-operatory.webp",
    reviewTheme: "Urgent care",
    guideLink: {
      href: "/guides/signs-you-need-a-root-canal-beyond-pain",
      label: "Read: Signs you may need a root canal",
    },
  },
  "dental-bridges": {
    officePhotoSrc: "/images/office-scanner.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/guides/single-tooth-implant-vs-dental-bridge",
      label: "Read: Single-tooth implant vs. dental bridge",
    },
  },
  "dental-bonding": {
    officePhotoSrc: "/images/office-treatment.webp",
    reviewTheme: "Communication",
    guideLink: {
      href: "/symptoms/chipped-or-broken-tooth",
      label: "Read: Chipped or broken tooth repair steps",
    },
  },
};
