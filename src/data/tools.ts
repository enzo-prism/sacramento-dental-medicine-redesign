export type ToolSlug =
  | "dental-emergency-checker"
  | "save-or-replace-tooth"
  | "comfort-planner"
  | "dental-cost-factors";

export type InteractiveTool = {
  slug: ToolSlug;
  name: string;
  eyebrow: string;
  title: string;
  searchTitle: string;
  searchDescription: string;
  answerCapsule: string;
  summary: string;
  officePhotoSrc: string;
  updatedDate: string;
  faqs: {
    question: string;
    answer: string;
    links?: { href: string; label: string }[];
  }[];
  relatedServices: { href: string; label: string }[];
  sources: { label: string; url: string }[];
};

export const interactiveTools: InteractiveTool[] = [
  {
    slug: "dental-emergency-checker",
    name: "Dental emergency triage checker",
    eyebrow: "Urgent care tool",
    title: "Dental Emergency Checker: ER, Call Now, or Next Opening?",
    searchTitle: "Dental Emergency Checker | Antelope & Sacramento",
    searchDescription:
      "Not sure if a toothache, swelling, or broken tooth needs 911, a same-day weekday call, or a planned visit? Use our Antelope dental triage checker.",
    answerCapsule:
      "Call 911 or visit an emergency room immediately for trouble breathing or swallowing, uncontrolled bleeding, or serious facial or jaw trauma. For severe toothaches, broken teeth, lost crowns, or localized gum swelling in Antelope or Sacramento, call Sacramento Dental Medicine at (916) 727-6453 first—we stay open until 7 PM Wednesdays and Thursdays and fit in urgent weekday exams whenever space allows.",
    summary:
      "Answer three quick questions about your tooth or gum symptom to get calm, ADA-aligned first-aid steps, clear 911 red flags, and the fastest path to care in Antelope.",
    officePhotoSrc: "/images/office-exterior.webp",
    updatedDate: "2026-12-09",
    faqs: [
      {
        question: "Does this dental emergency checker diagnose my tooth?",
        answer:
          "No. It provides general ADA-aligned first-aid guidance and helps you spot medical red flags that require 911. Only an in-person exam and imaging can diagnose a dental problem.",
      },
      {
        question: "Is Sacramento Dental Medicine open 24 hours or on weekends?",
        answer:
          "No. Our Antelope office is open Monday through Friday, including evening hours until 7 PM on Wednesdays and Thursdays, and is closed Saturday and Sunday. See our emergency dentist page for full Pacific hours.",
        links: [{ href: "/dental-emergencies", label: "emergency dentist" }],
      },
      {
        question: "Should I book online or call first for sudden tooth pain?",
        answer:
          "Call (916) 727-6453 first during weekday hours. Online booking does not guarantee a same-day urgent slot, whereas calling lets our desk check today's earliest opening.",
      },
    ],
    relatedServices: [
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/emergency-root-canal", label: "Emergency root canal" },
      { href: "/dental-crowns", label: "Dental crowns" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Dental Emergencies",
        url: "https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies",
      },
    ],
  },
  {
    slug: "save-or-replace-tooth",
    name: "Root canal vs. extraction vs. implant explorer",
    eyebrow: "Treatment decision tool",
    title: "Save or Replace a Tooth? Root Canal vs. Extraction & Implant Explorer",
    searchTitle: "Root Canal vs. Implant Explorer | Antelope Dentist",
    searchDescription:
      "Compare saving a painful tooth with in-house endodontist Dr. Sheppard versus tooth extraction, dental implants, or bridges in Antelope & Sacramento.",
    answerCapsule:
      "Whenever a tooth has solid remaining structure and a treatable root, saving it with root canal therapy and a protective restoration preserves your natural bite. When a crack runs deep below the gumline or too little tooth remains, extraction paired with a dental implant, bridge, or partial denture is typically more predictable. At Sacramento Dental Medicine in Antelope, endodontist Dr. Lucas L. Sheppard and Dr. Michael Narodovich evaluate both paths under one roof.",
    summary:
      "Select your tooth's position, symptom, and main priority to compare saving the natural tooth versus replacing it—so you arrive at your exam with sharp questions.",
    officePhotoSrc: "/images/office-operatory.webp",
    updatedDate: "2026-12-09",
    faqs: [
      {
        question: "Can both root canal evaluation and implant planning happen in Antelope?",
        answer:
          "Yes. In-house endodontic specialist Dr. Lucas L. Sheppard evaluates complex root canals right on Elverta Road alongside Dr. Michael Narodovich's restorative and dental implant planning.",
        links: [
          { href: "/meet-dr-sheppard", label: "Dr. Lucas L. Sheppard" },
          { href: "/dental-implants", label: "dental implant" },
        ],
      },
      {
        question: "What imaging helps decide whether a tooth can be saved?",
        answer:
          "Digital X-rays and CBCT 3D imaging show hidden root canals, vertical fractures, bone support, and infection depth so your dentist can give an honest recommendation.",
        links: [{ href: "/technology", label: "CBCT 3D imaging" }],
      },
      {
        question: "Will I receive a written estimate comparing my options?",
        answer:
          "Yes. After your exam we walk through what we see on screen and provide a written estimate before you choose any treatment.",
      },
    ],
    relatedServices: [
      { href: "/root-canal-therapy", label: "Root canal therapy" },
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/dental-bridges", label: "Dental bridges" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Root Canals",
        url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals",
      },
      {
        label: "ADA MouthHealthy: Implants",
        url: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      },
    ],
  },
  {
    slug: "comfort-planner",
    name: "Dental anxiety comfort planner",
    eyebrow: "Anxious-patient tool",
    title: "Dental Anxiety Comfort Planner for Nervous Visits in Antelope",
    searchTitle: "Dental Anxiety Comfort Planner | Antelope Dentist",
    searchDescription:
      "Build a personalized, zero-judgment comfort plan before your visit in Antelope: pacing, stop signals, The Wand STA numbing, and sedation questions.",
    answerCapsule:
      "If dental visits make you tense or it has been years since your last checkup, you can start with a conversation and exam at Sacramento Dental Medicine in Antelope without lectures or pressure. We use unhurried pacing, agreed stop signals, and The Wand STA computer-guided local anesthesia, and you can call (916) 727-6453 to confirm which sedation options currently apply to your health history and visit.",
    summary:
      "Check what makes dental visits hard for you to generate a personalized comfort checklist and the exact questions to share with our Elverta Road team.",
    officePhotoSrc: "/images/office-waiting.webp",
    updatedDate: "2026-12-09",
    faqs: [
      {
        question: "Does this comfort planner store or send my personal health answers?",
        answer:
          "No. Everything runs locally in your browser—nothing is sent to our servers or stored as medical information. You can copy or print your checklist if you want to bring it along.",
      },
      {
        question: "Does online booking automatically reserve sedation?",
        answer:
          "No. Online scheduling reserves a regular office visit or consultation. Always call (916) 727-6453 before booking treatment to confirm which sedation options are available at our Antelope office. See our comfort & sedation page for details.",
        links: [{ href: "/sedation-dentistry", label: "comfort & sedation" }],
      },
      {
        question: "Can my first appointment just be an exam and conversation?",
        answer:
          "Yes. Many anxious patients start with an exam, digital X-rays where needed, and a straightforward talk about options before scheduling any treatment.",
      },
    ],
    relatedServices: [
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
      { href: "/technology", label: "The Wand STA numbing" },
      { href: "/new-patients", label: "New-patient guide" },
      { href: "/meet-dr-narodovich", label: "Meet Dr. Narodovich" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Anesthesia and Sedation",
        url: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      },
    ],
  },
  {
    slug: "dental-cost-factors",
    name: "Dental estimate & coverage planner",
    eyebrow: "Cost & planning tool",
    title: "Dental Estimate & Insurance Coverage Planner (Antelope & Sacramento)",
    searchTitle: "Dental Estimate & Coverage Planner | Antelope, CA",
    searchDescription:
      "See which clinical steps, imaging, and dental plan details shape a written treatment estimate in Antelope & Sacramento before you book your exam.",
    answerCapsule:
      "Accurate dental estimates depend on an in-person exam, diagnostic imaging, tooth complexity, and how your specific dental plan applies. Sacramento Dental Medicine in Antelope provides a written estimate before any treatment starts, welcomes patients with or without dental insurance, and does not accept Medi-Cal. Call (916) 727-6453 to verify your dental plan before your visit.",
    summary:
      "Pick a dental service and coverage situation to see every clinical factor that affects a written estimate plus the exact questions to ask your insurer and our desk.",
    officePhotoSrc: "/images/office-reception.webp",
    updatedDate: "2026-12-09",
    faqs: [
      {
        question: "Why does Sacramento Dental Medicine give written estimates after an exam?",
        answer:
          "Two patients asking for a crown, deep cleaning, or dental implant can need very different preparatory steps. Showing you X-rays and writing an itemized estimate after an exam prevents surprises.",
      },
      {
        question: "Do you accept Medi-Cal?",
        answer:
          "We do not accept Medi-Cal. If you carry another dental plan, call (916) 727-6453 and our front desk will confirm whether it is accepted before your appointment.",
      },
      {
        question: "Can I visit Sacramento Dental Medicine without dental insurance?",
        answer:
          "Yes. Call (916) 727-6453 before booking to ask what an initial exam costs and which payment options are currently available. See our new-patient guide for visit details.",
        links: [{ href: "/new-patients", label: "new-patient guide" }],
      },
    ],
    relatedServices: [
      { href: "/new-patients", label: "New patients & coverage" },
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/dental-crowns", label: "Crowns & bridges" },
      { href: "/invisalign", label: "Invisalign aligners" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Crowns",
        url: "https://www.mouthhealthy.org/all-topics-a-z/crowns",
      },
      {
        label: "ADA MouthHealthy: Implants",
        url: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      },
    ],
  },
];

export const interactiveToolBySlug = new Map(
  interactiveTools.map((tool) => [tool.slug, tool]),
);
