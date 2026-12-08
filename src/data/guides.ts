export type PatientGuide = {
  slug: string;
  title: string;
  searchTitle: string;
  searchDescription: string;
  eyebrow: string;
  summary: string;
  publishedDate: string;
  updatedDate: string;
  officePhotoSrc: string;
  takeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
    links?: { href: string; label: string }[];
  }[];
  relatedServices: { href: string; label: string }[];
  relatedGuides: string[];
  sources: { label: string; url: string }[];
};

/**
 * Evergreen, clinically conservative patient guides targeting high-intent
 * local questions in Antelope and Greater Sacramento. Every guide avoids
 * unverified fees, insurance lists, or guaranteed outcomes and routes readers
 * to verified service pages, clinician profiles, and booking/call paths.
 */
export const patientGuides: PatientGuide[] = [
  {
    slug: "dental-implant-cost-factors-sacramento",
    title: "What Affects Dental Implant Cost in Antelope & Sacramento?",
    searchTitle: "Dental Implant Cost Factors | Antelope & Sacramento",
    searchDescription:
      "Wondering what goes into a dental implant estimate in Antelope & Sacramento? Learn how exams, CBCT 3D scans, grafting, and crowns shape your plan.",
    eyebrow: "Tooth replacement guide",
    summary:
      "Dental implant estimates vary because no two mouths need the exact same steps. Here is what an exam and CBCT 3D scan check before we write an itemized estimate.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-scanner.webp",
    takeaways: [
      "An implant estimate covers distinct phases: 3D planning, the implant post, the connector (abutment), and the custom crown or prosthesis.",
      "Supporting procedures—like removing a failing tooth or adding bone grafting or PRF—depend on what CBCT 3D imaging shows.",
      "You should always receive a written, itemized plan before deciding between an implant, a dental bridge, or a denture.",
    ],
    sections: [
      {
        heading: "Why dental implant estimates are not one-size-fits-all",
        paragraphs: [
          "When patients in Antelope, Roseville, or Sacramento search for dental implant pricing, they often see wide ranges online. That happens because 'one implant' can mean very different clinical work depending on whether a tooth is already missing, how thick the jawbone is, and whether one tooth or several teeth are being replaced.",
          "At Sacramento Dental Medicine on Elverta Road, every implant conversation starts with a physical exam and CBCT 3D imaging. Seeing bone height, width, sinus position, and nerve pathways in three dimensions lets us map out the exact steps your mouth actually needs instead of guessing.",
        ],
      },
      {
        heading: "The main building blocks of an implant plan",
        paragraphs: [
          "A single-tooth dental implant generally involves a few separate components rather than one lump procedure:",
        ],
        bullets: [
          "Diagnostic exam and CBCT 3D scan to measure bone volume and plan exact placement.",
          "Preparatory work if needed—such as gentle tooth extraction, bone grafting, or platelet-rich fibrin (PRF) to support the site.",
          "The implant post placed into the jawbone to act as an artificial tooth root.",
          "The abutment and custom-shaded crown designed to match your bite and neighboring teeth.",
        ],
      },
      {
        heading: "Comparing implants with bridges and dentures",
        paragraphs: [
          "Implant care is not the only way to replace missing teeth. Depending on your oral health, timeline, and budget, a fixed dental bridge or a full or partial denture may also be reasonable options. During your consultation, we walk through the pros, maintenance needs, and written estimates for each realistic alternative so you can choose without pressure.",
          "Because dental insurance benefits vary widely—and some plans contribute toward portions of implant restoration while others do not—call our front desk at (916) 727-6453 before your visit so we can check whether we work with your plan (note: we do not accept Medi-Cal).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I get a written estimate before starting dental implant treatment?",
        answer:
          "Yes. After your exam and imaging at our Antelope office, we review each recommended phase and provide a written estimate before any treatment begins.",
      },
      {
        question: "Does every dental implant require bone grafting or PRF?",
        answer:
          "No. Many patients already have healthy bone volume. We only recommend bone grafting or PRF & grafting when 3D imaging shows extra site support will help the long-term result.",
        links: [{ href: "/platelet-rich-fibrin", label: "PRF & grafting" }],
      },
      {
        question: "What alternatives can I compare with dental implants?",
        answer:
          "During your exam, we can compare dental implants side by side with crowns and bridges or full and partial dentures so you understand the trade-offs of each choice.",
        links: [
          { href: "/dental-crowns", label: "crowns and bridges" },
          { href: "/dentures", label: "full and partial dentures" },
        ],
      },
    ],
    relatedServices: [
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
      { href: "/dentures", label: "Full & partial dentures" },
      { href: "/technology", label: "CBCT 3D imaging" },
    ],
    relatedGuides: [
      "root-canal-vs-tooth-extraction",
      "wisdom-teeth-recovery-timeline",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Implants",
        url: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      },
    ],
  },
  {
    slug: "root-canal-vs-tooth-extraction",
    title: "Root Canal vs. Tooth Extraction: How a Dentist Decides",
    searchTitle: "Root Canal vs. Tooth Extraction | Antelope Endodontist",
    searchDescription:
      "Facing deep tooth pain in Antelope or Sacramento? Learn how dentists and in-house endodontist Dr. Sheppard weigh saving a tooth vs. extraction.",
    eyebrow: "Endodontics & restorative guide",
    summary:
      "When a tooth hurts deeply or is infected, the big question is whether it can be predictably saved. Here is what an exam and imaging look for before recommending root canal care or extraction.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-operatory.webp",
    takeaways: [
      "Keeping a healthy natural root preserves natural chewing feel and helps prevent neighboring teeth from shifting.",
      "Having an in-house endodontic specialist (Dr. Lucas L. Sheppard, DMD) lets our Antelope office diagnose complex roots under one roof.",
      "When a fracture runs too deep below the gumline or too little structure remains, extraction plus replacement planning is often the smarter call.",
    ],
    sections: [
      {
        heading: "Why saving the natural tooth is usually evaluated first",
        paragraphs: [
          "Nothing matches the natural ligament and bite sensation of your own tooth. When decay or trauma reaches the inner nerve space (pulp), root canal therapy removes the inflamed or infected tissue, cleans and seals the inside of the root, and lets you keep the tooth—typically reinforced with a filling or protective crown afterward.",
          "At Sacramento Dental Medicine, endodontic specialist Dr. Lucas L. Sheppard evaluates complex root canal cases right in our Antelope office, coordinating seamlessly with Dr. Michael Narodovich on your follow-up crown or restoration.",
        ],
      },
      {
        heading: "When tooth extraction makes more clinical sense",
        paragraphs: [
          "Not every damaged tooth should be saved. A dentist or endodontist may recommend removing the tooth instead when imaging and exams reveal:",
        ],
        bullets: [
          "A vertical root fracture extending deep below the gumline.",
          "Decay so extensive that too little solid tooth remains to hold a crown reliably.",
          "Advanced bone loss around the tooth that leaves it without stable support.",
        ],
      },
      {
        heading: "Thinking beyond the day of treatment",
        paragraphs: [
          "Extracting a painful tooth can feel simpler in the moment, but leaving an empty gap in a chewing zone allows neighboring teeth to tilt and opposing teeth to drift. Comparing the total plan—root canal plus crown versus extraction plus a dental implant, bridge, or partial denture—gives you a much clearer picture of long-term comfort and cost.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to go to a separate specialist office for a root canal?",
        answer:
          "Often no. In-house endodontic specialist Dr. Lucas L. Sheppard, DMD practices right on Elverta Road in Antelope, so complex root canal diagnosis and treatment can stay with the team you already know.",
        links: [{ href: "/meet-dr-sheppard", label: "Dr. Lucas L. Sheppard, DMD" }],
      },
      {
        question: "What if my toothache feels urgent right now?",
        answer:
          "Call (916) 727-6453 first during weekday hours so our team can guide you and check for urgent openings. Visit our emergency dentist page for office hours and medical-emergency guidance.",
        links: [{ href: "/dental-emergencies", label: "emergency dentist" }],
      },
      {
        question: "Will a tooth always need a crown after a root canal?",
        answer:
          "Back molars and heavily damaged teeth often need a dental crown afterward to protect against cracking under chewing pressure, while some front teeth need only a filling. We explain the exact restoration plan before you decide.",
        links: [{ href: "/dental-crowns", label: "dental crown" }],
      },
    ],
    relatedServices: [
      { href: "/root-canal-therapy", label: "Root canal therapy" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
      { href: "/dental-crowns", label: "Crowns & bridges" },
      { href: "/dental-implants", label: "Dental implants" },
    ],
    relatedGuides: [
      "toothache-broken-tooth-what-to-do",
      "dental-implant-cost-factors-sacramento",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Root Canals",
        url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals",
      },
      {
        label: "ADA MouthHealthy: Extractions",
        url: "https://www.mouthhealthy.org/all-topics-a-z/extractions",
      },
    ],
  },
  {
    slug: "deep-cleaning-vs-regular-dental-cleaning",
    title: "Deep Cleaning vs. Regular Cleaning: Signs You Need Scaling & Root Planing",
    searchTitle: "Deep Cleaning vs. Regular Cleaning | Antelope Dentist",
    searchDescription:
      "Not sure why a dentist recommends a deep cleaning instead of a routine polish? Learn how gum measurements and X-rays guide gum care in Antelope.",
    eyebrow: "Gum health guide",
    summary:
      "A regular cleaning maintains healthy gums above the gumline. A deep cleaning (scaling and root planing) treats plaque, tartar, and inflammation tucked beneath the gums.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-treatment.webp",
    takeaways: [
      "Routine cleanings remove plaque and tartar at or above the gumline when gums and bone are healthy.",
      "Deep cleaning (scaling and root planing) cleans below the gumline when pocket measurements and X-rays show gum disease.",
      "Catching bleeding or tender gums early helps protect the bone that anchors your teeth.",
    ],
    sections: [
      {
        heading: "What a routine cleaning (prophylaxis) does",
        paragraphs: [
          "When your gums hug your teeth snugly and digital X-rays show healthy supporting bone, a routine preventive cleaning gently removes plaque, hardened tartar, and surface stain at and above the gumline. Paired with daily brushing and flossing, regular checkups keep inflammation from taking hold.",
        ],
      },
      {
        heading: "When a deep cleaning (scaling & root planing) is recommended",
        paragraphs: [
          "If tartar hardens underneath the gumline, bacteria irritate the surrounding tissue and gradually deepen the tiny spaces (pockets) around each tooth. A standard polish cannot safely reach down into deeper pockets. During a gum evaluation at our Antelope office, we measure pocket depths around each tooth and review X-rays with you on screen.",
        ],
        bullets: [
          "Gums that bleed easily when brushing or flossing.",
          "Red, swollen, or tender gum tissue or persistent bad breath.",
          "Deeper gum pockets or visible gum recession.",
          "Signs of tartar below the gumline or early bone changes on digital X-rays.",
        ],
      },
      {
        heading: "Comfort and ongoing maintenance afterward",
        paragraphs: [
          "Deep cleaning is typically paired with local numbing—including The Wand STA computer-guided anesthesia—so sensitive areas stay comfortable while we clear beneath the gums and smooth root surfaces. Afterward, we review simple home care and set a periodontal maintenance schedule so your gums have the best chance to tighten and stay calm.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will I see why a deep cleaning is recommended before agreeing?",
        answer:
          "Yes. We show you your digital X-rays, walk through your gum pocket measurements, and give you a written estimate before any gum disease treatment starts.",
        links: [{ href: "/gum-disease-treatment", label: "gum disease treatment" }],
      },
      {
        question: "Does a deep cleaning hurt?",
        answer:
          "We numb the treated area beforehand—and offer gentle pacing plus The Wand STA local numbing—so you stay comfortable. If dental cleanings make you anxious, tell us upfront or review our comfort & sedation page.",
        links: [{ href: "/sedation-dentistry", label: "comfort & sedation" }],
      },
      {
        question: "Can I just ask for a regular cleaning if I have gum disease?",
        answer:
          "Polishing only the top of the tooth leaves active tartar and infection trapped underneath the gums, which can allow bone loss to continue quietly. We explain what your exam shows so you understand the difference.",
      },
    ],
    relatedServices: [
      { href: "/gum-disease-treatment", label: "Gum disease & deep cleaning" },
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
    ],
    relatedGuides: [
      "dental-anxiety-comfort-options-antelope",
      "toothache-broken-tooth-what-to-do",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Gum Disease",
        url: "https://www.mouthhealthy.org/all-topics-a-z/gum-disease",
      },
      {
        label: "ADA MouthHealthy: Scaling and Root Planing",
        url: "https://www.mouthhealthy.org/all-topics-a-z/scaling-and-root-planing",
      },
    ],
  },
  {
    slug: "toothache-broken-tooth-what-to-do",
    title: "Severe Toothache or Broken Tooth? What to Do Before Your Dental Visit",
    searchTitle: "Toothache or Broken Tooth Guide | Antelope Dentist",
    searchDescription:
      "Sudden toothache, chipped tooth, or lost crown in Antelope or Sacramento? Practical first steps and when to call (916) 727-6453 or 911.",
    eyebrow: "Urgent care guide",
    summary:
      "Dental pain and broken teeth rarely wait for a convenient moment. Follow these calm, practical steps until a dentist examines the tooth.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-exterior.webp",
    takeaways: [
      "Call 911 or go to an emergency room immediately for trouble breathing or swallowing, uncontrolled bleeding, or serious facial/head trauma.",
      "For weekday dental emergencies in Antelope, call (916) 727-6453 first—we stay open until 7 PM Wednesdays and Thursdays.",
      "Save any knocked-out tooth or broken piece safely and avoid chewing on the injured side until your exam.",
    ],
    sections: [
      {
        heading: "First, rule out a medical emergency",
        paragraphs: [
          "Sacramento Dental Medicine is a weekday dental office, not a 24-hour hospital clinic. If swelling spreads toward your eye or neck, you have trouble breathing or swallowing, bleeding will not stop, or you sustained a serious head or jaw injury, call 911 or go straight to the nearest emergency department.",
        ],
      },
      {
        heading: "Practical steps for common urgent dental problems",
        paragraphs: [
          "While you arrange an exam, simple first-aid steps protect the tooth and keep irritation down:",
        ],
        bullets: [
          "Sudden toothache: Rinse gently with warm water and floss carefully to dislodge trapped food. Never place aspirin directly against the gum—it can burn tissue.",
          "Chipped or broken tooth: Rinse your mouth with warm water, keep any clean tooth fragment in a small container, and apply a cold compress on the outside cheek for swelling.",
          "Knocked-out permanent tooth: Hold it only by the crown (chewing surface), rinse briefly without scrubbing the root, and keep it moist in milk or saline—time matters, so call right away.",
          "Loose or fallen crown: Keep the crown safe and avoid biting down on that side; do not use household glue.",
        ],
      },
      {
        heading: "Calling our Antelope office for weekday urgent care",
        paragraphs: [
          "Call (916) 727-6453 before driving to 4320 Elverta Rd #3 so our team can hear what happened and check our earliest weekday availability—including evening hours until 7 PM on Wednesdays and Thursdays. Having both general restorative care and in-house endodontist Dr. Sheppard means we can diagnose deep tooth pain directly at one office.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are you open evenings for after-work dental emergencies?",
        answer:
          "Yes—our Antelope office stays open until 7 PM on Wednesdays and Thursdays (closed Saturday and Sunday). Always call (916) 727-6453 first to check current openings and confirm holiday hours.",
      },
      {
        question: "Should I book online or call for an urgent toothache?",
        answer:
          "Call (916) 727-6453 first. Online scheduling is designed for planned visits and does not guarantee a same-day urgent slot. See our emergency dentist page for full hours.",
        links: [{ href: "/dental-emergencies", label: "emergency dentist" }],
      },
      {
        question: "Can a cracked or deeply aching tooth still be saved?",
        answer:
          "Often yes, depending on how deep the crack or infection goes. Digital X-rays and an exam let us tell you honestly whether a filling, crown, extraction, or root canal therapy is the right fix.",
        links: [{ href: "/root-canal-therapy", label: "root canal therapy" }],
      },
    ],
    relatedServices: [
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/root-canal-therapy", label: "Root canal therapy" },
      { href: "/dental-crowns", label: "Crowns & bridges" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
    ],
    relatedGuides: [
      "root-canal-vs-tooth-extraction",
      "dental-anxiety-comfort-options-antelope",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Dental Emergencies",
        url: "https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies",
      },
    ],
  },
  {
    slug: "wisdom-teeth-recovery-timeline",
    title: "Wisdom Teeth Removal Recovery Timeline: What to Expect Day by Day",
    searchTitle: "Wisdom Teeth Recovery Timeline | Antelope Dentist",
    searchDescription:
      "Planning wisdom teeth removal in Antelope or Sacramento? Learn typical day-by-day recovery stages, soft foods, swelling care, and when to call.",
    eyebrow: "Oral surgery guide",
    summary:
      "Every mouth heals at its own pace, especially when teeth are impacted. Knowing the typical day-by-day milestones helps you plan work, school, and soft meals ahead of time.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-hallway.webp",
    takeaways: [
      "Protect the blood clot in the first 24–72 hours: skip straws, smoking, vaping, and vigorous rinsing.",
      "Swelling often peaks around day 2 to day 3 before gradually easing over the rest of the first week.",
      "Follow the specific written post-op guidance your dentist gives you after your exam and procedure.",
    ],
    sections: [
      {
        heading: "Day 1: Rest and protect the healing site",
        paragraphs: [
          "Immediately after wisdom teeth removal, gentle pressure on gauze helps a stable blood clot form—this clot is the foundation of normal healing. Plan to rest at home, keep your head slightly elevated, stick to cool or lukewarm soft foods, and avoid straws or spitting forcefully.",
        ],
      },
      {
        heading: "Days 2 to 3: Peak swelling and gentle routines",
        paragraphs: [
          "It is common for cheek swelling and jaw stiffness to feel most noticeable around 48 to 72 hours after surgery before starting to come down. Continue eating soft, easy-to-chew foods (like yogurt, mashed potatoes, scrambled eggs, or blended soups that are not piping hot) and follow your dentist's instructions for gentle hygiene.",
        ],
      },
      {
        heading: "Days 4 to 7 and beyond: Steady return to normal",
        paragraphs: [
          "Many patients feel noticeably more comfortable by the end of the first week and gradually reintroduce firmer foods as tenderness fades. Deeper tissue and bone remodeling continues quietly over the following weeks. When clinically appropriate for a surgical site, your dentist may also discuss PRF & bone grafting ahead of the procedure.",
        ],
        bullets: [
          "Call the office promptly if pain suddenly worsens around day 3–5 instead of improving (a possible sign of dry socket).",
          "Call if bleeding does not slow with firm gauze pressure, swelling keeps expanding after day 3, or you develop a fever.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do all wisdom teeth need to be removed?",
        answer:
          "No. Wisdom teeth that come in straight, healthy, and easy to clean may simply be monitored at routine checkups. Digital imaging at our Antelope office shows whether removal makes sense.",
        links: [{ href: "/wisdom-teeth", label: "Wisdom teeth" }],
      },
      {
        question: "Can PRF be used after wisdom teeth removal?",
        answer:
          "We evaluate PRF & grafting case by case when site anatomy suggests extra biological support could help—never automatically, and without promising a guaranteed healing speed.",
        links: [{ href: "/platelet-rich-fibrin", label: "PRF & grafting" }],
      },
      {
        question: "What if a wisdom tooth is hurting right now?",
        answer:
          "Call (916) 727-6453 during weekday office hours so we can check our earliest exam opening, or review our dental emergencies page if you have swelling or severe pain.",
        links: [{ href: "/dental-emergencies", label: "dental emergencies" }],
      },
    ],
    relatedServices: [
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
    ],
    relatedGuides: [
      "dental-anxiety-comfort-options-antelope",
      "dental-implant-cost-factors-sacramento",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Wisdom Teeth",
        url: "https://www.mouthhealthy.org/all-topics-a-z/wisdom-teeth",
      },
    ],
  },
  {
    slug: "dental-anxiety-comfort-options-antelope",
    title: "Anxious About the Dentist? How Pacing, The Wand STA & Sedation Planning Help",
    searchTitle: "Dental Anxiety & Comfort Guide | Antelope Dentist",
    searchDescription:
      "Nervous about seeing a dentist in Antelope or Sacramento? Learn how calm pacing, The Wand STA local numbing, and honest sedation planning work.",
    eyebrow: "Patient comfort guide",
    summary:
      "Avoiding the dentist for years is more common than most people admit. Here is how our Antelope office helps nervous patients get back on track without lectures or surprises.",
    publishedDate: "2026-12-07",
    updatedDate: "2026-12-07",
    officePhotoSrc: "/images/office-waiting.webp",
    takeaways: [
      "You can book an initial conversation and exam with zero treatment pressure—just clear answers and a written plan.",
      "The Wand STA delivers computer-guided local anesthesia slowly and gently to reduce the sharp pinch of traditional syringes.",
      "If you want to ask about sedation options, call (916) 727-6453 before booking treatment so we can confirm what fits your health history and visit.",
    ],
    sections: [
      {
        heading: "Start with a conversation, not a lecture",
        paragraphs: [
          "Across hundreds of Google reviews for Sacramento Dental Medicine, anxious patients mention the same turning point: nobody judged them for how long it had been, and every step was explained before anyone picked up an instrument.",
          "When you tell us you're nervous—whether it's fear of pain, a strong gag reflex, past rushed visits, or embarrassment about overdue teeth—we slow the appointment down, agree on hand signals to pause anytime, and show you your digital X-rays on screen so you stay in control.",
        ],
      },
      {
        heading: "Gentler local numbing with The Wand STA",
        paragraphs: [
          "For many patients, the hardest part of dental care is the numbing shot itself. Much of that sting comes from uneven pressure, not the needle. Our Antelope office uses The Wand STA, a computer-guided system that delivers anesthetic steadily and slowly so numbing feels noticeably gentler.",
        ],
      },
      {
        heading: "Planning ahead if you want to ask about sedation",
        paragraphs: [
          "Because appropriate sedation depends on your medical history, current medications, and the exact procedure planned, call our front desk at (916) 727-6453 before scheduling treatment. We will confirm which comfort or sedation options are currently available at our Elverta Road office, who provides them, whether a referral applies, and what a consultation costs.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does booking a consultation online automatically reserve IV sedation?",
        answer:
          "No. Online scheduling reserves a regular office visit or conversation. Always call (916) 727-6453 first to confirm current Antelope sedation availability and requirements. See our comfort & sedation page for details.",
        links: [{ href: "/sedation-dentistry", label: "comfort & sedation" }],
      },
      {
        question: "What if it has been 5 or 10 years since my last dental cleaning?",
        answer:
          "You are welcome here—no guilt, no lectures. We start with a gentle exam, separate what truly needs care now from what can wait, and work at your pace. Read our new-patient guide to see what a first visit looks like.",
        links: [{ href: "/new-patients", label: "new-patient guide" }],
      },
      {
        question: "Where can I learn more about Dr. Narodovich's approach and credentials?",
        answer:
          "Visit Dr. Michael Narodovich's profile page to read his background and view direct California Dental Board license and permit verification links.",
        links: [{ href: "/meet-dr-narodovich", label: "Dr. Michael Narodovich's profile" }],
      },
    ],
    relatedServices: [
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
      { href: "/technology", label: "The Wand STA & technology" },
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/new-patients", label: "New patients" },
    ],
    relatedGuides: [
      "deep-cleaning-vs-regular-dental-cleaning",
      "wisdom-teeth-recovery-timeline",
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Anesthesia and Sedation",
        url: "https://www.mouthhealthy.org/all-topics-a-z/anesthesia-and-sedation",
      },
    ],
  },
];

export const patientGuideBySlug = new Map(
  patientGuides.map((guide) => [guide.slug, guide]),
);
