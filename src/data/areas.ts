export type ServiceAreaPage = {
  slug: string;
  city: string;
  searchTitle: string;
  searchDescription: string;
  eyebrow: string;
  title: string;
  answerCapsule: string;
  intro: string;
  routeDetails: string;
  commuterHighlight: string;
  reasons: string[];
  faqs: {
    question: string;
    answer: string;
    links?: { href: string; label: string }[];
  }[];
  featuredServices: { href: string; label: string }[];
  officePhotoSrc: string;
};

/**
 * Nearby community pages anchored explicitly to our single office at
 * 4320 Elverta Rd #3, Antelope, CA 95843. Never imply additional offices.
 */
export const serviceAreaPages: ServiceAreaPage[] = [
  {
    slug: "citrus-heights",
    city: "Citrus Heights",
    searchTitle: "Dentist Near Citrus Heights, CA | Open Until 7 PM",
    searchDescription:
      "Looking for a dentist near Citrus Heights? Visit Sacramento Dental Medicine on Elverta Rd in Antelope. Open until 7 PM Wed & Thu: (916) 727-6453.",
    eyebrow: "Serving Citrus Heights from Elverta Rd",
    title: "Family, Cosmetic & Emergency Dentist Near Citrus Heights, CA",
    answerCapsule:
      "Sacramento Dental Medicine serves Citrus Heights families from our single office just minutes northwest at 4320 Elverta Rd #3, Antelope, CA 95843. We offer preventive cleanings, crowns, dental implants, Invisalign, in-house root canal care with endodontist Dr. Lucas L. Sheppard, and evening hours until 7 PM on Wednesdays and Thursdays. Call (916) 727-6453 to verify your dental plan (we do not accept Medi-Cal).",
    intro:
      "Many of our long-term patients make the quick drive up Antelope Road or Greenback Lane from Citrus Heights for one simple reason: comprehensive family dentistry, calm anxious-patient pacing, and an in-house root canal specialist under one roof—without crossing town.",
    routeDetails:
      "From Sunrise Mall or Greenback Lane in Citrus Heights, head north via Antelope Road or Auburn Boulevard to Elverta Road; our storefront is at 4320 Elverta Rd #3 in Antelope with easy surface parking.",
    commuterHighlight:
      "Commuting along I-80? Wednesday and Thursday appointments run until 7:00 PM Pacific so Citrus Heights families can schedule checkups, crowns, or urgent exams after work and school.",
    reasons: [
      "Minutes north of Citrus Heights right on Elverta Road",
      "Open until 7 PM Wednesdays & Thursdays for after-work visits",
      "In-house endodontist Dr. Lucas L. Sheppard for complex root canals",
      "CBCT 3D imaging and The Wand STA computer-guided local numbing",
    ],
    faqs: [
      {
        question: "Where is your office located relative to Citrus Heights?",
        answer:
          "Our single office is at 4320 Elverta Rd #3, Antelope, CA 95843—just minutes northwest of Citrus Heights off Antelope Road and Walerga Road.",
      },
      {
        question: "Can Citrus Heights patients get evening or urgent dental care?",
        answer:
          "Yes—we stay open until 7 PM Wednesdays and Thursdays and fit in same-day emergency visits on weekdays whenever space allows. Visit our emergency dentist page or call (916) 727-6453 first.",
        links: [{ href: "/dental-emergencies", label: "emergency dentist" }],
      },
      {
        question: "Do you accept Citrus Heights dental insurance plans or Medi-Cal?",
        answer:
          "We do not accept Medi-Cal. For all other dental plans, call (916) 727-6453 before your visit so our desk can confirm whether we work with your plan.",
      },
    ],
    featuredServices: [
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/root-canal-therapy", label: "In-house root canals" },
      { href: "/dental-implants", label: "Dental implants" },
    ],
    officePhotoSrc: "/images/office-exterior.webp",
  },
  {
    slug: "north-highlands",
    city: "North Highlands",
    searchTitle: "Dentist Near North Highlands, CA | Antelope Office",
    searchDescription:
      "Trusted family, emergency & restorative dentist minutes north of North Highlands on Elverta Rd in Antelope. Open until 7 PM Wed & Thu: (916) 727-6453.",
    eyebrow: "Serving North Highlands from Elverta Rd",
    title: "Family & Emergency Dentist Near North Highlands, CA",
    answerCapsule:
      "Sacramento Dental Medicine welcomes North Highlands kids, adults, and seniors at our nearby office at 4320 Elverta Rd #3, Antelope, CA 95843—just a short drive north up Watt Avenue. We provide gentle cleanings, fillings, crowns, extractions, in-house root canals with Dr. Lucas L. Sheppard, and Wednesday/Thursday hours until 7 PM. Note: we do not accept Medi-Cal.",
    intro:
      "Right up Watt Avenue from North Highlands and McClellan Park, our Elverta Road office makes it easy for busy households to handle kids' checkups, urgent toothaches, deep cleanings, and tooth replacements with a steady neighborhood team.",
    routeDetails:
      "Head straight north on Watt Avenue from North Highlands and turn right onto Elverta Road to reach 4320 Elverta Rd #3 in Antelope.",
    commuterHighlight:
      "Need an appointment after a shift near McClellan or along I-80? Book Wednesday or Thursday evenings until 7 PM or early 8 AM Tuesday and Friday openings.",
    reasons: [
      "Direct drive north on Watt Avenue to 4320 Elverta Rd #3",
      "Kids, adults, and seniors cared for in one neighborhood office",
      "In-house wisdom teeth, extractions, and specialist root canal care",
      "Clear written estimates and zero lectures—even after years away",
    ],
    faqs: [
      {
        question: "How far is Sacramento Dental Medicine from North Highlands?",
        answer:
          "We are located right across the neighborhood line at 4320 Elverta Rd #3, Antelope, CA 95843—a short drive north up Watt Avenue.",
      },
      {
        question: "Do you treat dental emergencies for North Highlands residents?",
        answer:
          "Yes—call (916) 727-6453 first during weekday hours if you have sudden tooth pain, swelling, or a broken tooth. Learn more on our emergency dentist page.",
        links: [{ href: "/dental-emergencies", label: "emergency dentist" }],
      },
      {
        question: "Do you accept Medi-Cal or uninsured self-pay patients?",
        answer:
          "We do not accept Medi-Cal. Patients without dental insurance are always welcome—call (916) 727-6453 to ask what an initial exam costs and what payment options are currently available.",
      },
    ],
    featuredServices: [
      { href: "/dental-care-children", label: "Kids & family dentistry" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
      { href: "/gum-disease-treatment", label: "Gum disease & deep cleaning" },
      { href: "/tooth-extractions", label: "Tooth extractions" },
    ],
    officePhotoSrc: "/images/office-waiting.webp",
  },
  {
    slug: "west-roseville",
    city: "West Roseville",
    searchTitle: "Dentist Near West Roseville | Evening & Root Canal Care",
    searchDescription:
      "Minutes south of West Roseville at 4320 Elverta Rd #3 in Antelope. Open until 7 PM Wed & Thu with in-house endodontist Dr. Sheppard: (916) 727-6453.",
    eyebrow: "Serving West Roseville from Elverta Rd",
    title: "Dentist Near West Roseville: Evening Hours & In-House Endodontics",
    answerCapsule:
      "Located just south of the Roseville–Antelope border at 4320 Elverta Rd #3, Antelope, CA 95843, Sacramento Dental Medicine serves West Roseville families looking for Wednesday and Thursday appointments until 7 PM, comprehensive family care with Dr. Michael Narodovich, and in-house root canal specialist Dr. Lucas L. Sheppard. Call (916) 727-6453 to book or verify your dental plan.",
    intro:
      "For households along Baseline Road, Foothills Boulevard, and Fiddyment Road in West Roseville, our single Elverta Road office is right across the county line—offering late-evening weekday visits and in-house endodontic diagnosis without waiting weeks for an outside referral.",
    routeDetails:
      "From West Roseville, head south on Walerga Road or Foothills Boulevard/Watt Avenue to Elverta Road to arrive at 4320 Elverta Rd #3 in Antelope.",
    commuterHighlight:
      "Stay close to home after work: Wednesday and Thursday hours run until 7 PM Pacific, and in-house endodontics means root canals and crowns stay coordinated in one clinic.",
    reasons: [
      "Minutes across the border from West Roseville via Walerga Rd",
      "In-house endodontist Dr. Lucas L. Sheppard for complex toothaches",
      "Wednesday & Thursday evening appointments until 7:00 PM",
      "CBCT 3D dental imaging, Invisalign, implants, and family checkups",
    ],
    faqs: [
      {
        question: "Do you have a Roseville office or one Antelope office?",
        answer:
          "Sacramento Dental Medicine has one office at 4320 Elverta Rd #3, Antelope, CA 95843, directly south of West Roseville via Walerga Road.",
      },
      {
        question: "Why do West Roseville patients visit Dr. Sheppard for root canals?",
        answer:
          "Having endodontic specialist Dr. Lucas L. Sheppard in-house lets complex root canal diagnosis and follow-up crown coordination happen under one roof. See our root canal therapy page.",
        links: [{ href: "/root-canal-therapy", label: "root canal therapy" }],
      },
      {
        question: "Are evening dental appointments available near West Roseville?",
        answer:
          "Yes—our Elverta Road office stays open until 7 PM Wednesdays and Thursdays. Explore our evening dentist page for full weekday hours.",
        links: [{ href: "/evening-dentist-antelope", label: "evening dentist" }],
      },
    ],
    featuredServices: [
      { href: "/evening-dentist-antelope", label: "Evening dentist (7 PM)" },
      { href: "/root-canal-therapy", label: "In-house endodontist" },
      { href: "/invisalign", label: "Invisalign aligners" },
      { href: "/dental-implants", label: "Dental implants" },
    ],
    officePhotoSrc: "/images/office-scanner.webp",
  },
  {
    slug: "rio-linda-elverta",
    city: "Rio Linda & Elverta",
    searchTitle: "Dentist Near Rio Linda & Elverta, CA | Elverta Rd",
    searchDescription:
      "Neighboring family, restorative & emergency dentist right down Elverta Rd in Antelope for Rio Linda & Elverta families. Call (916) 727-6453.",
    eyebrow: "Serving Rio Linda & Elverta",
    title: "Family & Restorative Dentist Near Rio Linda & Elverta, CA",
    answerCapsule:
      "Sacramento Dental Medicine is directly east down Elverta Road at 4320 Elverta Rd #3, Antelope, CA 95843—making us the closest full-scope neighborhood dental office for Rio Linda and Elverta families. We offer preventive cleanings, fillings, crowns, dentures, wisdom teeth removal, in-house root canals, and Wed/Thu evening hours until 7 PM.",
    intro:
      "Living in Rio Linda or Elverta shouldn't mean driving all the way into downtown Sacramento for a crown, wisdom teeth exam, or root canal specialist. Our full-scope office sits straight down Elverta Road with easy parking and familiar faces.",
    routeDetails:
      "Drive east on Elverta Road past Rio Linda Boulevard and Watt Avenue straight to 4320 Elverta Rd #3 in Antelope.",
    commuterHighlight:
      "Early 8 AM appointments on Tuesdays and Fridays plus late 7 PM hours on Wednesdays and Thursdays fit rural commuters and school schedules easily.",
    reasons: [
      "Straight shot east along Elverta Road with effortless parking",
      "Full-scope family care from kids' checkups to dentures and implants",
      "In-house root canals, extractions, and wisdom teeth removal",
      "Unhurried pace and The Wand STA numbing for nervous visitors",
    ],
    faqs: [
      {
        question: "How easy is the drive from Rio Linda or Elverta to your office?",
        answer:
          "It is a direct drive east along Elverta Road to 4320 Elverta Rd #3 in Antelope—no freeway merges required.",
      },
      {
        question: "Do you offer dentures, crowns, and extractions close to Rio Linda?",
        answer:
          "Yes—we provide full and partial dentures as well as dental crowns alongside tooth extractions and implants all at our Elverta Road office.",
        links: [
          { href: "/dentures", label: "full and partial dentures" },
          { href: "/dental-crowns", label: "dental crowns" },
        ],
      },
      {
        question: "What if it has been several years since my last dental exam?",
        answer:
          "You are welcome here with zero judgment. Start with a straightforward exam and written plan—or explore our comfort & sedation page before booking.",
        links: [{ href: "/sedation-dentistry", label: "comfort & sedation" }],
      },
    ],
    featuredServices: [
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/dentures", label: "Full & partial dentures" },
      { href: "/dental-fillings", label: "Dental fillings" },
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
    ],
    officePhotoSrc: "/images/office-reception.webp",
  },
  {
    slug: "carmichael",
    city: "Carmichael",
    searchTitle: "Dentist Near Carmichael, CA | Antelope Office",
    searchDescription:
      "Family, implant, root canal & anxious-patient dentistry serving Carmichael from 4320 Elverta Rd #3 in Antelope. Open until 7 PM Wed & Thu: (916) 727-6453.",
    eyebrow: "Serving Carmichael from Elverta Rd",
    title: "Dentist Near Carmichael: Implants, Root Canals & Calm Care",
    answerCapsule:
      "Patients from Carmichael visit Sacramento Dental Medicine at 4320 Elverta Rd #3, Antelope, CA 95843 for 3D-guided dental implants, in-house endodontics with Dr. Lucas L. Sheppard, calm anxious-patient care with Dr. Michael Narodovich, and Wednesday/Thursday evening appointments until 7 PM.",
    intro:
      "Many Carmichael families make the straightforward trip north up Fair Oaks Boulevard or Garfield/Walerga to see Dr. Mike and Dr. Sheppard—especially when they want honest second opinions, complex root canals handled in-house, or a calm environment after years away.",
    routeDetails:
      "Head north from Carmichael via Garfield Avenue/Walerga Road or I-80 to Antelope Road and Elverta Road to reach 4320 Elverta Rd #3.",
    commuterHighlight:
      "Pair evening 7 PM Wednesday/Thursday availability with comprehensive care under one roof so you avoid juggling separate clinics across Sacramento.",
    reasons: [
      "Over 630 Google reviews highlighting zero-pressure, honest plans",
      "In-house endodontist Dr. Sheppard + CBCT 3D implant planning",
      "The Wand STA computer-guided numbing for gentle visits",
      "Evening weekday appointments until 7 PM Wed & Thu",
    ],
    faqs: [
      {
        question: "Why do Carmichael patients drive up to Antelope for dental care?",
        answer:
          "Patients tell us they value Dr. Narodovich's calm, zero-lecture communication, having endodontic specialist Dr. Sheppard in-house, and honest written estimates before treatment.",
      },
      {
        question: "Can I get a second opinion on a crown, root canal, or implant?",
        answer:
          "Yes—book an exam and bring any recent X-rays if you have them. We show you what we see on screen and compare every realistic option honestly.",
      },
      {
        question: "How do I check whether my dental insurance is accepted?",
        answer:
          "Call (916) 727-6453 with your dental plan details before visiting (note: we do not accept Medi-Cal). See our new-patient guide for what to bring.",
        links: [{ href: "/new-patients", label: "new-patient guide" }],
      },
    ],
    featuredServices: [
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/root-canal-therapy", label: "Root canal specialist" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
      { href: "/veneers", label: "Porcelain veneers" },
    ],
    officePhotoSrc: "/images/office-operatory.webp",
  },
  {
    slug: "fair-oaks",
    city: "Fair Oaks",
    searchTitle: "Dentist Near Fair Oaks, CA | Antelope & Sacramento",
    searchDescription:
      "Comprehensive dental care, 3D implants, cosmetic veneers & in-house root canals serving Fair Oaks from 4320 Elverta Rd #3 in Antelope: (916) 727-6453.",
    eyebrow: "Serving Fair Oaks from Elverta Rd",
    title: "Cosmetic, Implant & Family Dentist Near Fair Oaks, CA",
    answerCapsule:
      "Sacramento Dental Medicine serves Fair Oaks patients from our single Antelope office at 4320 Elverta Rd #3, Antelope, CA 95843. We offer preventive cleanings, porcelain veneers, teeth whitening, Invisalign, 3D-guided dental implants, and in-house root canal therapy with Dr. Lucas L. Sheppard, with evening appointments until 7 PM Wednesdays and Thursdays.",
    intro:
      "Just north across Madison Avenue and Greenback Lane from Fair Oaks, our Antelope clinic blends modern diagnostic technology—CBCT 3D imaging, digital intraoral scanning, and soft tissue laser care—with unhurried, neighborly dentistry.",
    routeDetails:
      "From Fair Oaks Village or Madison Avenue, head north via Sunrise Boulevard/Antelope Road to Elverta Road to arrive at 4320 Elverta Rd #3.",
    commuterHighlight:
      "Easy suburban access with no downtown parking hassle, plus evening hours until 7 PM on Wednesdays and Thursdays.",
    reasons: [
      "Natural-looking cosmetic veneers, bonding, whitening, and Invisalign",
      "CBCT 3D-planned dental implants and PRF/bone grafting",
      "In-house endodontic care coordinated with final crowns",
      "Plain-language treatment plans with written estimates first",
    ],
    faqs: [
      {
        question: "Do you offer cosmetic consultations for Fair Oaks patients?",
        answer:
          "Yes—Dr. Narodovich compares whitening, dental bonding, Invisalign, and porcelain veneers honestly around your face and bite. Explore our cosmetic dentistry page.",
        links: [{ href: "/cosmetic", label: "cosmetic dentistry" }],
      },
      {
        question: "What technology do you use for implants and crowns?",
        answer:
          "Our Elverta Road rooms feature CBCT 3D imaging, digital X-rays, digital intraoral scanning, and The Wand STA local numbing. Learn more on our dental technology page.",
        links: [{ href: "/technology", label: "dental technology" }],
      },
      {
        question: "Are you open on weekends?",
        answer:
          "We are open Monday through Friday (including until 7 PM Wednesdays and Thursdays) and closed Saturday and Sunday.",
      },
    ],
    featuredServices: [
      { href: "/cosmetic", label: "Cosmetic dentistry" },
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/dental-crowns", label: "Crowns & bridges" },
      { href: "/technology", label: "Dental technology" },
    ],
    officePhotoSrc: "/images/office-lounge.webp",
  },
  {
    slug: "orangevale",
    city: "Orangevale",
    searchTitle: "Dentist Near Orangevale, CA | Evening & Family Care",
    searchDescription:
      "Family, restorative, root canal & urgent dental care serving Orangevale from 4320 Elverta Rd #3 in Antelope. Open until 7 PM Wed & Thu: (916) 727-6453.",
    eyebrow: "Serving Orangevale from Elverta Rd",
    title: "Family, Restorative & Urgent Dentist Near Orangevale, CA",
    answerCapsule:
      "Orangevale households visit Sacramento Dental Medicine at 4320 Elverta Rd #3, Antelope, CA 95843 for family exams, gum disease treatment, crowns, wisdom teeth removal, in-house root canals with Dr. Lucas L. Sheppard, and Wednesday/Thursday evening visits until 7 PM.",
    intro:
      "A quick trip west along Greenback Lane or Old Auburn Road brings Orangevale families directly to our Antelope practice—where routine cleanings, children's visits, deep cleanings, and urgent toothaches stay with one trusted team.",
    routeDetails:
      "Head west from Orangevale via Greenback Lane or Old Auburn Road/Antelope Road to Elverta Road to reach 4320 Elverta Rd #3 in Antelope.",
    commuterHighlight:
      "Evening appointments until 7 PM Wednesdays and Thursdays make after-school checkups and post-work restorative visits simple.",
    reasons: [
      "Easy drive west from Orangevale with free surface parking",
      "Kids' dentistry, adult checkups, deep cleanings, and night guards",
      "In-house endodontist for complex root canals and deep tooth pain",
      "Same-day weekday emergency openings whenever schedule space permits",
    ],
    faqs: [
      {
        question: "Can my whole Orangevale family be seen at Sacramento Dental Medicine?",
        answer:
          "Yes—we welcome kids starting around age one, teens, adults, and seniors. Visit our kids & family dentistry page to see how we handle young visits.",
        links: [{ href: "/dental-care-children", label: "kids & family dentistry" }],
      },
      {
        question: "Do you handle wisdom teeth and tooth extractions in-house?",
        answer:
          "Yes—we perform wisdom teeth evaluations and extractions right at our Elverta Road office, with PRF or bone grafting evaluated case by case.",
        links: [{ href: "/wisdom-teeth", label: "wisdom teeth" }],
      },
      {
        question: "How do I book my first appointment from Orangevale?",
        answer:
          "Pick a time on our online scheduling page or call (916) 727-6453 during weekday office hours.",
        links: [{ href: "/schedule", label: "online scheduling" }],
      },
    ],
    featuredServices: [
      { href: "/preventive-care", label: "Exams & cleanings" },
      { href: "/gum-disease-treatment", label: "Gum disease & deep cleaning" },
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
      { href: "/bruxism", label: "Night guards & grinding" },
    ],
    officePhotoSrc: "/images/office-treatment.webp",
  },
  {
    slug: "folsom",
    city: "Folsom",
    searchTitle: "Dentist Serving Folsom, CA | Antelope Endodontics & Care",
    searchDescription:
      "Sacramento Dental Medicine welcomes Folsom patients on Elverta Rd in Antelope for in-house root canals, 3D implants & calm family care: (916) 727-6453.",
    eyebrow: "Serving Folsom from Elverta Rd",
    title: "Dental Care Serving Folsom: Endodontics, Implants & Calm Visits",
    answerCapsule:
      "Sacramento Dental Medicine welcomes patients from Folsom at our single office at 4320 Elverta Rd #3, Antelope, CA 95843. Many patients who moved to Folsom continue commuting back to Dr. Michael Narodovich and in-house endodontist Dr. Lucas L. Sheppard for honest plans, anxious-patient comfort, and Wednesday/Thursday hours until 7 PM.",
    intro:
      "Several long-term families who moved east to Folsom still drive back to Elverta Road because finding a dental team you genuinely trust—with zero upselling and an in-house root canal specialist—is worth the drive.",
    routeDetails:
      "From Folsom, take Greenback Lane or Highway 50/Sunrise Boulevard north to Antelope Road and Elverta Road to arrive at 4320 Elverta Rd #3 in Antelope.",
    commuterHighlight:
      "Plan multi-step visits efficiently under one roof: exams, CBCT 3D scans, specialist root canals, and final crowns are coordinated directly between Dr. Narodovich and Dr. Sheppard.",
    reasons: [
      "Decades-long patient loyalty across Greater Sacramento and Folsom",
      "In-house endodontist Dr. Sheppard + restorative coordination under one roof",
      "CBCT 3D-guided dental implants, crowns, bridges, and dentures",
      "Open until 7 PM Wednesdays & Thursdays",
    ],
    faqs: [
      {
        question: "Do you have a clinic in Folsom?",
        answer:
          "No—our single office is at 4320 Elverta Rd #3, Antelope, CA 95843, welcoming patients from Folsom, Roseville, Citrus Heights, North Highlands, and Greater Sacramento.",
      },
      {
        question: "What services do Folsom patients most often visit for?",
        answer:
          "Long-term preventive checkups, second opinions, in-house root canal care with Dr. Sheppard, and dental implants plus calm anxious-patient care.",
        links: [
          { href: "/root-canal-therapy", label: "in-house root canal care" },
          { href: "/dental-implants", label: "dental implants" },
        ],
      },
      {
        question: "How can I read reviews from long-term Sacramento-area patients?",
        answer:
          "Read our verified review breakdown and excerpts on our patient reviews page.",
        links: [{ href: "/reviews", label: "patient reviews" }],
      },
    ],
    featuredServices: [
      { href: "/root-canal-therapy", label: "Root canal specialist" },
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
      { href: "/reviews", label: "Patient reviews" },
    ],
    officePhotoSrc: "/images/office-hallway.webp",
  },
];

export const serviceAreaBySlug = new Map(
  serviceAreaPages.map((area) => [area.slug, area]),
);

/** Cities named in `contact.serviceArea` that have their own community page. */
export const areaPathByServedCity: Record<string, string> = {
  Roseville: "/areas-we-serve/west-roseville",
  "Citrus Heights": "/areas-we-serve/citrus-heights",
  "North Highlands": "/areas-we-serve/north-highlands",
  Folsom: "/areas-we-serve/folsom",
};

/** Communities that border or sit next to each other. */
const areaNeighbors: Record<string, string[]> = {
  "citrus-heights": ["orangevale", "fair-oaks", "west-roseville"],
  "north-highlands": ["rio-linda-elverta", "carmichael", "citrus-heights"],
  "west-roseville": ["citrus-heights", "rio-linda-elverta"],
  "rio-linda-elverta": ["north-highlands", "west-roseville"],
  carmichael: ["fair-oaks", "north-highlands", "citrus-heights"],
  "fair-oaks": ["orangevale", "carmichael", "citrus-heights"],
  orangevale: ["folsom", "fair-oaks", "citrus-heights"],
  folsom: ["orangevale", "fair-oaks"],
};

export function nearbyAreas(slug: string): ServiceAreaPage[] {
  return (areaNeighbors[slug] ?? [])
    .map((neighbor) => serviceAreaPages.find((area) => area.slug === neighbor))
    .filter((area): area is ServiceAreaPage => Boolean(area));
}
