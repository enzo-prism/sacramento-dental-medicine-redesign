export type SymptomPage = {
  slug: string;
  label: string;
  eyebrow: string;
  title: string;
  searchTitle: string;
  searchDescription: string;
  answerCapsule: string;
  summary: string;
  urgentCallFirst?: boolean;
  officePhotoSrc: string;
  updatedDate: string;
  immediateSteps: string[];
  possibleCauses: string[];
  examExpectation: string;
  faqs: {
    question: string;
    answer: string;
    links?: { href: string; label: string }[];
  }[];
  relatedServices: { href: string; label: string }[];
  toolLink: { href: string; label: string };
  sources: { label: string; url: string }[];
};

export const symptomPages: SymptomPage[] = [
  {
    slug: "chipped-or-broken-tooth",
    label: "Chipped or broken tooth",
    eyebrow: "Urgent tooth repair",
    title: "Chipped or Broken Tooth in Antelope & Sacramento: What to Do Next",
    searchTitle: "Chipped or Broken Tooth Repair | Antelope Dentist",
    searchDescription:
      "Chipped, cracked, or broken tooth in Antelope or Sacramento? Immediate first-aid steps and how bonding, crowns, or root canals restore it: (916) 727-6453.",
    answerCapsule:
      "If you chip or break a tooth, rinse gently with warm water, save any clean tooth pieces, avoid biting on that side, and call Sacramento Dental Medicine at (916) 727-6453 during weekday hours—including until 7 PM Wednesdays and Thursdays. Small chips are often smoothed with tooth-colored bonding, while deeper cracks may need a dental crown or root canal evaluation.",
    summary:
      "Whether it is a sharp minor edge chip on a front tooth or a split back molar that hurts when you bite, an exam and digital X-ray show how deep the crack goes.",
    urgentCallFirst: true,
    officePhotoSrc: "/images/office-treatment.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Rinse your mouth gently with lukewarm water and save any clean broken fragment in a small container.",
      "Avoid chewing on the broken tooth and cover any sharp edge with orthodontic wax if it rubs your tongue.",
      "Use a cold compress outside your cheek for 10–15 minutes if the lip or gum feels sore.",
    ],
    possibleCauses: [
      "Biting down on ice, hard nuts, popcorn kernels, or an unexpected pit",
      "Older large fillings that weakened surrounding enamel walls over time",
      "Nighttime teeth grinding (bruxism) causing gradual hairline fractures",
      "Sports impact, falls, or hidden decay undermining the tooth structure",
    ],
    examExpectation:
      "We take crisp digital X-rays (and CBCT 3D imaging if a deeper root fracture is suspected), show you the tooth on screen, and compare conservative bonding or fillings against full-coverage crowns or endodontic care before you decide.",
    faqs: [
      {
        question: "Can a chipped front tooth be repaired in one visit?",
        answer:
          "Minor enamel chips are often smoothed or restored conservatively with dental bonding in a single visit, while larger breaks may call for porcelain veneers or a crown.",
        links: [
          { href: "/dental-bonding", label: "dental bonding" },
          { href: "/veneers", label: "porcelain veneers" },
        ],
      },
      {
        question: "What if a broken tooth hurts when I breathe air or drink cold water?",
        answer:
          "Sharp cold or air sensitivity means the inner dentin or nerve layer may be exposed. Call (916) 727-6453 first so we can check our earliest weekday opening.",
      },
      {
        question: "When does a cracked tooth need a crown versus a root canal?",
        answer:
          "A crack above the gumline without nerve inflammation is often protected with a dental crown while nerve infection requires root canal care with Dr. Sheppard first.",
        links: [
          { href: "/dental-crowns", label: "dental crown" },
          { href: "/root-canal-therapy", label: "root canal care" },
        ],
      },
    ],
    relatedServices: [
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/dental-bonding", label: "Dental bonding" },
      { href: "/dental-crowns", label: "Dental crowns" },
      { href: "/root-canal-therapy", label: "Root canal therapy" },
    ],
    toolLink: { href: "/tools/dental-emergency-checker", label: "Use the Dental Emergency Checker" },
    sources: [
      { label: "ADA MouthHealthy: Dental Emergencies", url: "https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies" },
    ],
  },
  {
    slug: "throbbing-tooth-pain-at-night",
    label: "Throbbing tooth pain at night",
    eyebrow: "Toothache relief",
    title: "Throbbing Tooth Pain at Night? Causes & Relief in Antelope",
    searchTitle: "Throbbing Tooth Pain at Night | Antelope Dentist",
    searchDescription:
      "Waking up with throbbing tooth pain in Antelope or Sacramento? Learn why pain worsens lying down, safe home steps, and when to call (916) 727-6453.",
    answerCapsule:
      "Throbbing tooth pain often feels worse at night because lying flat increases blood pressure in the head and inside an already inflamed tooth nerve. Keep your head elevated, rinse gently with warm water, avoid placing aspirin on the gum, and call Sacramento Dental Medicine at (916) 727-6453 when weekday hours open—our in-house endodontist Dr. Lucas L. Sheppard diagnoses deep tooth pain directly in Antelope.",
    summary:
      "Lingering, pulsing toothaches that wake you up are a clear signal that the inner nerve or surrounding bone needs a thorough dental exam.",
    urgentCallFirst: true,
    officePhotoSrc: "/images/office-operatory.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Prop your head up with an extra pillow to reduce throbbing pressure when lying down.",
      "Floss gently around the aching tooth and rinse with lukewarm salt water to clear trapped debris.",
      "Avoid icy, hot, or sweet drinks and never place aspirin directly against your gums.",
      "Call 911 or visit an ER immediately if facial swelling spreads toward your eye or neck or breathing/swallowing becomes difficult.",
    ],
    possibleCauses: [
      "Deep decay reaching the inner pulp chamber of the tooth",
      "An infected root canal or localized dental abscess at the root tip",
      "A cracked tooth or leaking filling irritating the nerve when biting",
      "Impacted wisdom tooth pressure or sinus congestion mimicking upper molar pain",
    ],
    examExpectation:
      "During an urgent exam, we pinpoint the exact tooth using digital X-rays and diagnostic testing so we know whether a filling, crown, emergency root canal with Dr. Sheppard, or extraction is the right fix.",
    faqs: [
      {
        question: "Why does a toothache get worse at night when I lie down?",
        answer:
          "Lying flat lets more blood flow toward your head, raising pressure inside an inflamed pulp space that has nowhere to expand inside hard tooth enamel.",
      },
      {
        question: "If throbbing pain suddenly stops on its own, am I in the clear?",
        answer:
          "Not necessarily. Sometimes pain pauses because the nerve inside the tooth has died while infection remains active at the root. An exam and X-ray confirm what is really happening.",
      },
      {
        question: "Do you have an endodontist in Antelope for severe root canal pain?",
        answer:
          "Yes—endodontic specialist Dr. Lucas L. Sheppard practices in-house at our Elverta Road office. See our emergency root canal page for details.",
        links: [{ href: "/emergency-root-canal", label: "emergency root canal" }],
      },
    ],
    relatedServices: [
      { href: "/emergency-root-canal", label: "Emergency root canal" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/root-canal-therapy", label: "Root canal therapy" },
      { href: "/meet-dr-sheppard", label: "Meet Dr. Sheppard" },
    ],
    toolLink: { href: "/tools/dental-emergency-checker", label: "Check urgency with our Emergency Checker" },
    sources: [
      { label: "ADA MouthHealthy: Root Canals", url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals" },
    ],
  },
  {
    slug: "swollen-gums-or-cheek",
    label: "Swollen gums or cheek",
    eyebrow: "Infection & gum alert",
    title: "Swollen Gums or Cheek From a Tooth? When to Call a Dentist or 911",
    searchTitle: "Swollen Gums or Cheek From a Tooth | Antelope, CA",
    searchDescription:
      "Dealing with a swollen gum, gum boil, or puffy cheek in Antelope or Sacramento? Know 911 warning signs vs. urgent weekday dental care: (916) 727-6453.",
    answerCapsule:
      "Spreading facial or neck swelling, fever, or any trouble breathing or swallowing is a medical emergency—call 911 or go to an ER immediately. For localized gum swelling, a small pimple on the gums, or tender puffiness around one tooth, never squeeze or pop it; call Sacramento Dental Medicine at (916) 727-6453 during weekday hours so we can diagnose the underlying source.",
    summary:
      "Swelling near a tooth or gumline almost always points to trapped irritation or infection—knowing when to call 911 versus calling our Antelope office keeps you safe.",
    urgentCallFirst: true,
    officePhotoSrc: "/images/office-exterior.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Check red flags first: call 911 or go to an ER immediately for trouble swallowing/breathing, fever, or swelling spreading toward the eye or neck.",
      "Never try to pop, lance, or squeeze a gum boil at home.",
      "Rinse gently with warm salt water and apply a cool compress on the outside of the cheek.",
    ],
    possibleCauses: [
      "A tooth root infection (abscess) draining toward the gum tissue",
      "A periodontal (gum pocket) infection or trapped popcorn hull beneath the gumline",
      "An erupting or partially impacted wisdom tooth irritating surrounding gum tissue",
      "Generalized gum inflammation (gingivitis or periodontitis)",
    ],
    examExpectation:
      "Digital X-rays and a gentle gum evaluation let us distinguish a root infection from a gum-pocket issue so we treat the root cause—not just temporary symptoms.",
    faqs: [
      {
        question: "What is a small pimple or bump on my gums near a tooth?",
        answer:
          "A recurring gum bump (fistula) is often a drainage tract from a deeper root or gum infection—even if it doesn't hurt badly. Book an exam promptly so the source can be diagnosed.",
      },
      {
        question: "Will antibiotics alone cure a swollen tooth infection permanently?",
        answer:
          "Antibiotics may help calm spreading bacteria temporarily when prescribed, but they cannot remove dead nerve tissue or tartar inside a tooth. Definitive dental care such as root canal therapy or deep cleaning or extraction is needed to resolve the source.",
        links: [
          { href: "/root-canal-therapy", label: "root canal therapy" },
          { href: "/gum-disease-treatment", label: "deep cleaning" },
        ],
      },
      {
        question: "Can I be seen after work on Wednesday or Thursday?",
        answer:
          "Our Antelope office stays open until 7 PM Wednesdays and Thursdays. Call (916) 727-6453 first so we can check urgent openings.",
      },
    ],
    relatedServices: [
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/emergency-root-canal", label: "Emergency root canal" },
      { href: "/gum-disease-treatment", label: "Gum disease treatment" },
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
    ],
    toolLink: { href: "/tools/dental-emergency-checker", label: "Use the Dental Emergency Checker" },
    sources: [
      { label: "ADA MouthHealthy: Dental Emergencies", url: "https://www.mouthhealthy.org/all-topics-a-z/dental-emergencies" },
      { label: "ADA MouthHealthy: Gum Disease", url: "https://www.mouthhealthy.org/all-topics-a-z/gum-disease" },
    ],
  },
  {
    slug: "crown-or-filling-fell-out",
    label: "Crown or filling fell out",
    eyebrow: "Lost restoration care",
    title: "Crown or Filling Fell Out? What to Do in Antelope & Sacramento",
    searchTitle: "Crown or Filling Fell Out | Antelope Dentist",
    searchDescription:
      "Did a dental crown come loose or a filling fall out in Antelope or Sacramento? Safe steps until your visit, what to avoid, and when to call (916) 727-6453.",
    answerCapsule:
      "If a dental crown or filling falls out, keep the crown clean in a small bag or case, avoid chewing on the exposed tooth, and never use household glue. Call Sacramento Dental Medicine at (916) 727-6453 during weekday hours—open until 7 PM Wednesdays and Thursdays—so we can check whether the crown can be recemented or whether underlying decay needs repair first.",
    summary:
      "A loose crown or missing filling leaves sensitive inner tooth structure exposed. Protecting it cleanly for a day or two makes repair much simpler.",
    urgentCallFirst: true,
    officePhotoSrc: "/images/office-scanner.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Rinse the detached crown gently with warm water and store it safely in a clean case to bring to your visit.",
      "Never use superglue or household adhesive—those chemicals damage the tooth and prevent proper recementing.",
      "Avoid very hot, icy, hard, or sticky foods on that side and brush the exposed tooth gently.",
    ],
    possibleCauses: [
      "Normal aging of dental cement after years of chewing",
      "Sticky candies or biting hard food pulling a restoration loose",
      "New decay sneaking under the edge of an older crown or filling",
      "Nighttime teeth grinding flexing older restorations loose",
    ],
    examExpectation:
      "We inspect the tooth and take a quick digital X-ray. If the underlying tooth is healthy and the crown still fits tightly, recementing may be straightforward; if decay or a crack caused the crown to loosen, we explain replacement options and give a written estimate first.",
    faqs: [
      {
        question: "Can my existing dental crown be glued back on?",
        answer:
          "Often yes—if the crown is intact and there is no new decay or fracture underneath. Bring the crown with you so Dr. Narodovich can check its fit at our Antelope office.",
      },
      {
        question: "What if the tooth feels sensitive to cold air after losing a filling?",
        answer:
          "Exposed dentin reacts quickly to temperature and sweet foods. Avoid chewing on that side and call (916) 727-6453 to check for an urgent weekday exam for dental fillings or crown repair.",
        links: [{ href: "/dental-fillings", label: "dental fillings" }],
      },
      {
        question: "How long can I wait if a crown falls off and doesn't hurt?",
        answer:
          "Don't wait weeks—even a painless exposed tooth can shift slightly or decay quickly, which can keep the old crown from fitting back on. Call us promptly to get checked.",
      },
    ],
    relatedServices: [
      { href: "/dental-crowns", label: "Dental crowns" },
      { href: "/dental-fillings", label: "Dental fillings" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/bruxism", label: "Night guards" },
    ],
    toolLink: { href: "/tools/dental-emergency-checker", label: "Use the Dental Emergency Checker" },
    sources: [
      { label: "ADA MouthHealthy: Crowns", url: "https://www.mouthhealthy.org/all-topics-a-z/crowns" },
    ],
  },
  {
    slug: "bleeding-gums-when-brushing",
    label: "Bleeding gums when brushing",
    eyebrow: "Gum health symptom",
    title: "Why Do My Gums Bleed When Brushing or Flossing?",
    searchTitle: "Bleeding Gums When Brushing | Antelope Dentist",
    searchDescription:
      "Noticing pink in the sink when brushing or flossing in Antelope or Sacramento? Learn what causes bleeding gums and when a gum exam or deep cleaning helps.",
    answerCapsule:
      "Healthy gums should not bleed routinely during gentle brushing or flossing. Most often, bleeding gums signal plaque and tartar buildup causing gingivitis or early periodontal disease beneath the gumline. A gentle gum evaluation and digital X-rays at Sacramento Dental Medicine in Antelope show whether a routine cleaning or deep cleaning (scaling and root planing) is the right next step.",
    summary:
      "Bleeding gums are one of the body's earliest, most treatable warning signs—catching inflammation early helps protect the bone holding your teeth.",
    officePhotoSrc: "/images/office-operatory.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Keep brushing twice daily with a soft-bristled toothbrush—stopping brushing lets plaque thicken and worsens bleeding.",
      "Floss gently against the side of each tooth rather than snapping floss into the gum.",
      "Schedule a preventive exam and gum check so we can measure pocket depths and remove hardened tartar.",
    ],
    possibleCauses: [
      "Plaque and hardened tartar along or beneath the gumline (gingivitis or periodontitis)",
      "Brushing too aggressively with a hard-bristled toothbrush",
      "Hormonal changes (such as pregnancy gingivitis) or certain medications",
      "Long gaps between professional cleanings allowing calculus buildup",
    ],
    examExpectation:
      "We measure gum pockets comfortably, check digital X-rays for bone levels, and explain honestly whether a standard preventive cleaning or deep cleaning (scaling and root planing) fits your mouth—with zero lectures.",
    faqs: [
      {
        question: "Should I stop flossing if my gums bleed?",
        answer:
          "No—gentle daily flossing and soft brushing help clear the plaque irritating your gums. If bleeding persists beyond a week or two, book a gum exam so hardened tartar can be removed professionally.",
      },
      {
        question: "Do bleeding gums always mean I need a deep cleaning?",
        answer:
          "Not always. Early gingivitis often responds well to a thorough routine cleaning and home care, whereas deeper pockets or tartar below the gumline call for gum disease treatment at our office.",
        links: [{ href: "/gum-disease-treatment", label: "gum disease treatment" }],
      },
      {
        question: "What if I'm nervous because it's been years since my last cleaning?",
        answer:
          "Our Antelope team sees returning patients every week with zero guilt or judgment. Tell us upfront and explore our comfort planner before your visit.",
        links: [{ href: "/tools/comfort-planner", label: "comfort planner" }],
      },
    ],
    relatedServices: [
      { href: "/gum-disease-treatment", label: "Gum disease & deep cleaning" },
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
    ],
    toolLink: { href: "/tools/comfort-planner", label: "Build your Comfort Plan" },
    sources: [
      { label: "ADA MouthHealthy: Gum Disease", url: "https://www.mouthhealthy.org/all-topics-a-z/gum-disease" },
      { label: "ADA MouthHealthy: Scaling and Root Planing", url: "https://www.mouthhealthy.org/all-topics-a-z/scaling-and-root-planing" },
    ],
  },
  {
    slug: "sensitive-teeth-cold-hot",
    label: "Sensitive teeth to cold or hot",
    eyebrow: "Sensitivity symptom",
    title: "Teeth Sensitive to Cold, Hot, or Sweets? What It Means",
    searchTitle: "Sensitive Teeth to Cold or Hot | Antelope Dentist",
    searchDescription:
      "Zing from cold water or lingering ache from hot coffee? Learn what causes tooth sensitivity and when a quick exam in Antelope prevents bigger problems.",
    answerCapsule:
      "A brief zing from cold drinks often stems from exposed root surfaces, thin enamel, or nighttime grinding, while sharp pain that lingers for 30+ seconds after hot or cold exposure can signal deeper decay, a cracked tooth, or nerve inflammation. An exam and digital X-rays at Sacramento Dental Medicine in Antelope pinpoint the exact cause quickly.",
    summary:
      "Not all tooth sensitivity is the same—knowing the difference between a fleeting cold zing and lingering heat pain tells you how soon to schedule.",
    officePhotoSrc: "/images/office-treatment.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Switch to a soft toothbrush and a desensitizing toothpaste with potassium nitrate or stannous fluoride.",
      "Limit acidic sodas, citrus sipping, and aggressive scrubbing along the gumline.",
      "Notice whether pain vanishes in seconds or lingers—share that clue at your dental exam.",
    ],
    possibleCauses: [
      "Gum recession exposing sensitive dentin along the root surface",
      "Enamel wear from acidic drinks or nighttime teeth clenching and grinding",
      "A small new cavity, worn filling edge, or hairline crack in a molar",
      "Deeper nerve inflammation (especially when hot drinks trigger lingering throbbing)",
    ],
    examExpectation:
      "We check enamel, gumlines, bite pressure, and digital X-rays so we can recommend the simplest fix—whether that's fluoride/desensitizing care, a custom night guard, a small composite filling, or an endodontic check.",
    faqs: [
      {
        question: "When is tooth sensitivity a sign I might need a root canal?",
        answer:
          "Pain from hot or cold that lingers well after the drink is gone, or spontaneous throbbing, warrants a prompt check with our team and in-house endodontist Dr. Sheppard. Read our root canal signs guide for detail.",
        links: [{ href: "/guides/signs-you-need-a-root-canal-beyond-pain", label: "root canal signs guide" }],
      },
      {
        question: "Can teeth whitening make sensitive teeth worse?",
        answer:
          "Over-the-counter strips can trigger zings if you have untreated cavities or recession. Dentist-supervised teeth whitening lets us check your enamel first and pace treatment for sensitive teeth.",
        links: [{ href: "/teeth-whitening", label: "teeth whitening" }],
      },
      {
        question: "Do you offer gentle cleanings for sensitive teeth?",
        answer:
          "Yes—many reviewers mention how gentle our hygienists are on sensitive teeth. Let us know upfront at booking.",
      },
    ],
    relatedServices: [
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/dental-fillings", label: "Dental fillings" },
      { href: "/bruxism", label: "Night guards & grinding" },
      { href: "/root-canal-therapy", label: "Root canal therapy" },
    ],
    toolLink: { href: "/tools/save-or-replace-tooth", label: "Explore Save-or-Replace Tooth Options" },
    sources: [
      { label: "ADA MouthHealthy: Sensitive Teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth" },
    ],
  },
  {
    slug: "jaw-clicking-and-morning-headaches",
    label: "Jaw clicking & morning headaches",
    eyebrow: "Bite & grinding symptom",
    title: "Jaw Clicking, Sore Jaw, or Morning Headaches? Checking Bruxism & Bite",
    searchTitle: "Jaw Clicking & Morning Headaches | Antelope Dentist",
    searchDescription:
      "Waking up with a tight jaw, worn teeth, or morning headaches in Antelope or Sacramento? Learn how bite checks and custom night guards protect your smile.",
    answerCapsule:
      "Waking up with a sore jaw, temple headaches, chipped tooth edges, or jaw clicking often points to nighttime teeth grinding or clenching (bruxism) and jaw-joint strain. At Sacramento Dental Medicine in Antelope, we check tooth wear patterns, bite balance, and jaw comfort, and fit custom-molded night guards designed to cushion grinding forces while you sleep.",
    summary:
      "Many people grind or clench at night without realizing it until teeth chip, crowns loosen, or morning jaw tightness sets in.",
    officePhotoSrc: "/images/office-scanner.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Give tired jaw muscles a break: skip gum chewing, ice crunching, and very chewy foods during flare-ups.",
      "Apply a warm compress along your cheeks/jaw muscles before bed to ease tightness.",
      "Check whether your teeth touch during the day—at rest, lips can stay closed while teeth stay slightly apart.",
    ],
    possibleCauses: [
      "Sleep bruxism (unconscious nighttime clenching or grinding)",
      "Daytime stress clenching while working or driving",
      "Uneven bite contacts or jaw joint (TMJ) strain",
      "Worn enamel or fractured restorations changing how upper and lower teeth meet",
    ],
    examExpectation:
      "Dr. Narodovich inspects enamel wear facets, existing crowns/fillings, and jaw movement—then explains whether a custom-fitted night guard, bite adjustment, or restorative protection makes sense.",
    faqs: [
      {
        question: "How is a custom dentist night guard different from a store-bought guard?",
        answer:
          "Boil-and-bite guards are often bulky and can throw off your bite. A custom night guard is shaped precisely to your teeth to distribute clenching pressure evenly and protect enamel and crowns.",
        links: [{ href: "/bruxism", label: "custom night guard" }],
      },
      {
        question: "Can nighttime grinding crack healthy teeth or crowns?",
        answer:
          "Yes—clenching forces during sleep can be surprisingly strong, gradually flattening enamel edges, triggering sensitivity, and fracturing fillings or dental crowns over time.",
        links: [{ href: "/dental-crowns", label: "dental crowns" }],
      },
      {
        question: "What if my jaw locks or hurts severely when opening?",
        answer:
          "Call (916) 727-6453 to schedule a prompt evaluation so we can assess joint tenderness, bite alignment, and next steps.",
      },
    ],
    relatedServices: [
      { href: "/bruxism", label: "Teeth grinding & night guards" },
      { href: "/dental-crowns", label: "Dental crowns" },
      { href: "/orthodontics", label: "Bite & orthodontic evaluation" },
    ],
    toolLink: { href: "/tools/comfort-planner", label: "Build your Comfort Plan" },
    sources: [
      { label: "ADA MouthHealthy: Teeth Grinding", url: "https://www.mouthhealthy.org/all-topics-a-z/teeth-grinding" },
    ],
  },
  {
    slug: "wisdom-tooth-pain-and-swelling",
    label: "Wisdom tooth pain & gum flap",
    eyebrow: "Oral surgery symptom",
    title: "Wisdom Tooth Pain or Swollen Back Gums? When to Get Checked",
    searchTitle: "Wisdom Tooth Pain & Swelling | Antelope Dentist",
    searchDescription:
      "Back molar throbbing or swollen gum flap behind your last tooth in Antelope or Sacramento? Learn about pericoronitis, 3D imaging & wisdom teeth exams.",
    answerCapsule:
      "Aching behind your back molars or a tender, swollen gum flap over an erupting wisdom tooth often happens when food and bacteria get trapped around a partially erupted or impacted tooth. Rinse gently with warm salt water, never ignore spreading jaw swelling or fever (call 911 for breathing/swallowing trouble), and call Sacramento Dental Medicine at (916) 727-6453 for an Antelope wisdom teeth exam and digital imaging.",
    summary:
      "Wisdom tooth flare-ups often come and go for months before getting louder—a quick exam and imaging show whether monitoring or removal is the safer move.",
    urgentCallFirst: true,
    officePhotoSrc: "/images/office-hallway.webp",
    updatedDate: "2026-12-09",
    immediateSteps: [
      "Rinse gently with warm salt water after meals to help flush trapped debris around the back gum flap.",
      "Keep the area clean with a soft brush without poking sharp objects under the gum.",
      "Call 911 or visit an ER immediately if swelling spreads into your neck/throat or makes swallowing or opening your mouth difficult.",
    ],
    possibleCauses: [
      "Partially erupted wisdom tooth trapping food and plaque under a gum flap (pericoronitis)",
      "Impacted wisdom tooth angled against the neighboring second molar",
      "Hidden cavity in a hard-to-reach back wisdom tooth or the molar in front of it",
      "Jaw crowding causing pressure along the back ridge",
    ],
    examExpectation:
      "Digital X-rays or CBCT 3D imaging show root position, angle, and proximity to nearby nerves so we can tell you honestly whether wisdom teeth removal makes sense now or can simply be monitored.",
    faqs: [
      {
        question: "Can wisdom teeth be removed right at your Antelope office?",
        answer:
          "Yes—we perform wisdom teeth evaluations and gentle in-house removal at 4320 Elverta Rd #3, with PRF or grafting evaluated case by case. See our wisdom teeth page.",
        links: [{ href: "/wisdom-teeth", label: "wisdom teeth" }],
      },
      {
        question: "What does recovery look like if my wisdom teeth do need to come out?",
        answer:
          "Use our interactive wisdom teeth post-op tracker to see typical day-by-day healing milestones and soft-food tips ahead of time.",
        links: [{ href: "/post-op/wisdom-teeth", label: "wisdom teeth post-op tracker" }],
      },
      {
        question: "Should I call first if my wisdom tooth hurts right now?",
        answer:
          "Yes—call (916) 727-6453 during weekday hours so our team can advise you and check our earliest opening.",
      },
    ],
    relatedServices: [
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
    ],
    toolLink: { href: "/tools/dental-emergency-checker", label: "Use the Dental Emergency Checker" },
    sources: [
      { label: "ADA MouthHealthy: Wisdom Teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/wisdom-teeth" },
    ],
  },
];

export const symptomPageBySlug = new Map(
  symptomPages.map((page) => [page.slug, page]),
);
