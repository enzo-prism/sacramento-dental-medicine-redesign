export type PostOpGuide = {
  slug: string;
  procedureName: string;
  eyebrow: string;
  title: string;
  searchTitle: string;
  searchDescription: string;
  answerCapsule: string;
  summary: string;
  officePhotoSrc: string;
  updatedDate: string;
  stages: {
    label: string;
    normalSigns: string[];
    careSteps: string[];
    avoid: string[];
  }[];
  callOfficeSigns: string[];
  faqs: {
    question: string;
    answer: string;
    links?: { href: string; label: string }[];
  }[];
  relatedServices: { href: string; label: string }[];
  sources: { label: string; url: string }[];
};

export const postOpGuides: PostOpGuide[] = [
  {
    slug: "wisdom-teeth",
    procedureName: "Wisdom teeth removal",
    eyebrow: "Oral surgery post-op",
    title: "Wisdom Teeth Recovery Timeline & Post-Op Instructions",
    searchTitle: "Wisdom Teeth Recovery Timeline & Post-Op Care | Antelope",
    searchDescription:
      "Day-by-day wisdom teeth post-op care from Sacramento Dental Medicine in Antelope: swelling timeline, soft foods, dry socket prevention & when to call.",
    answerCapsule:
      "After wisdom teeth removal, protect the healing blood clot for the first 72 hours by avoiding straws, smoking, vaping, and forceful spitting. Swelling typically peaks around days 2 to 3 before easing over the first week. Call Sacramento Dental Medicine at (916) 727-6453 if pain worsens after day 3, bleeding will not slow, or fever develops—and call 911 for trouble breathing or swallowing.",
    summary:
      "Use the day-by-day recovery tracker below to see what is typical at each stage after wisdom teeth removal and when to call our Antelope office.",
    officePhotoSrc: "/images/office-hallway.webp",
    updatedDate: "2026-12-22",
    stages: [
      {
        label: "Day 1 (First 24 hours)",
        normalSigns: [
          "Light pink oozing in saliva as the blood clot stabilizes",
          "Gradual numbness wearing off over several hours",
          "Early cheek puffiness and mild jaw stiffness",
        ],
        careSteps: [
          "Bite gently on clean gauze as instructed until active oozing slows.",
          "Rest with your head elevated and apply a cold compress on the outside cheek in 15-minute intervals.",
          "Eat cool or lukewarm soft foods (yogurt, smoothies with a spoon, applesauce, mashed potatoes).",
        ],
        avoid: [
          "No drinking through straws, smoking, vaping, or forceful spitting",
          "No vigorous swishing or brushing directly over the surgical sockets",
          "No crunchy, seeded, spicy, or piping-hot foods",
        ],
      },
      {
        label: "Days 2–3",
        normalSigns: [
          "Swelling and mild bruising often peak around 48 to 72 hours",
          "Jaw opening may still feel tight when chewing soft foods",
          "Mild throbbing that stays manageable with your post-op plan",
        ],
        careSteps: [
          "Begin very gentle warm salt-water rinses after meals if advised by your dentist—let water fall out rather than spitting forcefully.",
          "Brush your other teeth normally while staying gentle near the back sites.",
          "Keep drinking plenty of water from a cup.",
        ],
        avoid: [
          "No heavy lifting or strenuous workouts that raise blood pressure at the surgical site",
          "Still avoid straws, tobacco, and crunchy foods that can pack into sockets",
        ],
      },
      {
        label: "Days 4–7",
        normalSigns: [
          "Swelling and jaw stiffness should noticeably begin coming down",
          "Gum edges start closing smoothly over the extraction areas",
          "Gradual comfort returning to softer regular meals",
        ],
        careSteps: [
          "Slowly reintroduce softer everyday foods as tenderness allows.",
          "Continue gentle salt-water rinses after meals to keep debris clear.",
          "Attend any scheduled post-op check if one was arranged for your visit.",
        ],
        avoid: [
          "Avoid sharp chips, popcorn hulls, or nuts until the sockets close comfortably",
          "Do not ignore worsening pain or bad taste around day 3–5 (possible dry socket)",
        ],
      },
      {
        label: "Week 2 & beyond",
        normalSigns: [
          "Most everyday comfort returns while deeper jawbone remodeling continues quietly for weeks",
          "Small indentations where teeth sat gradually smooth out",
        ],
        careSteps: [
          "Resume normal brushing and flossing gently around the healed gums.",
          "Call our desk if any spot stays tender or traps food persistently.",
        ],
        avoid: [
          "Never poke inside a healing socket with toothpicks or sharp instruments",
        ],
      },
    ],
    callOfficeSigns: [
      "Pain that suddenly spikes or radiates toward your ear around days 3–5 instead of improving",
      "Active bright-red bleeding that does not slow after firm, steady gauze pressure",
      "Swelling that keeps expanding after day 3, pus drainage, or a fever",
      "Call 911 immediately for trouble breathing or swallowing or uncontrolled bleeding",
    ],
    faqs: [
      {
        question: "When can I brush my teeth after wisdom teeth removal?",
        answer:
          "You can usually brush your other teeth gently starting the night of or morning after surgery, while keeping the bristles away from the fresh surgical sockets and avoiding forceful spitting.",
      },
      {
        question: "What are the warning signs of dry socket after wisdom tooth surgery?",
        answer:
          "A dry socket often causes throbbing pain that worsens around day 3 to day 5 after initially feeling better, sometimes radiating toward the ear or jaw. Call (916) 727-6453 so we can examine and soothe the site.",
      },
      {
        question: "How long does it take to recover from wisdom teeth removal?",
        answer:
          "Swelling usually peaks around day 2 or 3, and many patients feel noticeably more comfortable by the end of the first week. Deeper tissue and bone keep healing for weeks after that. Impacted teeth can take longer, so follow the written instructions from your dentist.",
      },
      {
        question: "Can PRF be used after wisdom teeth removal?",
        answer:
          "We consider PRF & grafting case by case, when the site suggests extra support could help. It is never automatic, and we do not promise a particular healing speed.",
        links: [{ href: "/platelet-rich-fibrin", label: "PRF & grafting" }],
      },
      {
        question: "Do all wisdom teeth need to be removed?",
        answer:
          "No. Wisdom teeth that come in straight, stay healthy, and are easy to clean can often just be watched. Imaging and an exam show whether wisdom teeth removal makes sense.",
        links: [{ href: "/wisdom-teeth", label: "wisdom teeth removal" }],
      },
    ],
    relatedServices: [
      { href: "/wisdom-teeth", label: "Wisdom teeth removal" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
      { href: "/sedation-dentistry", label: "Comfort & sedation" },
      { href: "/dental-emergencies", label: "Emergency dentist" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Wisdom Teeth",
        url: "https://www.mouthhealthy.org/all-topics-a-z/wisdom-teeth",
      },
    ],
  },
  {
    slug: "tooth-extraction",
    procedureName: "Tooth extraction",
    eyebrow: "Oral surgery post-op",
    title: "Tooth Extraction Post-Op Instructions & Healing Guide",
    searchTitle: "Tooth Extraction Post-Op Care | Antelope Dentist",
    searchDescription:
      "Clear day-by-day tooth extraction aftercare from Sacramento Dental Medicine in Antelope: clot protection, eating, rinsing, swelling & when to call.",
    answerCapsule:
      "Following a tooth extraction, keep firm, steady gauze pressure until oozing slows and protect the blood clot for at least 72 hours by avoiding straws, smoking, and vigorous rinsing. Eat soft foods on the opposite side, transition to gentle salt-water rinses after 24 hours, and call Sacramento Dental Medicine at (916) 727-6453 if pain worsens after day 3 or bleeding persists.",
    summary:
      "Step-by-step aftercare for single or multiple tooth extractions, plus how healing prepares the site if you plan a future dental implant or bridge.",
    officePhotoSrc: "/images/office-treatment.webp",
    updatedDate: "2026-12-09",
    stages: [
      {
        label: "Day 1 (First 24 hours)",
        normalSigns: [
          "Slight pink tint in saliva while the socket clot forms",
          "Local numbness fading gradually over a few hours",
          "Mild localized tenderness at the extraction site",
        ],
        careSteps: [
          "Keep steady, gentle biting pressure on folded gauze as directed by your dentist.",
          "Stick to cool soft foods chewed on the opposite side of your mouth.",
          "Rest quietly and keep your head elevated while lying down.",
        ],
        avoid: [
          "No straws, smoking, vaping, alcohol, or forceful spitting",
          "No rinsing or probing the socket with your tongue or fingers",
        ],
      },
      {
        label: "Days 2–3",
        normalSigns: [
          "Mild swelling or tenderness peaking before tapering down",
          "Whitish-gray granulation tissue may appear in the socket—this is normal healing, not food to scrape out",
        ],
        careSteps: [
          "Rinse very gently with warm salt water after meals if advised, letting water drain into the sink.",
          "Brush remaining teeth gently while avoiding direct trauma to the extraction socket.",
        ],
        avoid: [
          "Do not disturb sutures or any bone-grafting / PRF material placed in the socket",
          "Avoid crunchy snacks, seeds, or strenuous exertion",
        ],
      },
      {
        label: "Days 4–7",
        normalSigns: [
          "Discomfort steadily decreasing each day",
          "Gums tightening cleanly over the site",
        ],
        careSteps: [
          "Gradually return to firmer foods as comfort allows.",
          "Follow up as scheduled if non-dissolving stitches were placed or if you are planning tooth replacement.",
        ],
        avoid: [
          "Avoid biting hard objects directly over the healing gum ridge",
        ],
      },
      {
        label: "Week 2 & tooth replacement",
        normalSigns: [
          "Surface gum tissue looks calm while underlying bone continues healing over the coming months",
        ],
        careSteps: [
          "Schedule your follow-up if you plan to compare a dental implant, bridge, or partial denture.",
        ],
        avoid: [
          "Do not leave a back chewing gap unmonitored long-term without discussing shifting teeth with your dentist",
        ],
      },
    ],
    callOfficeSigns: [
      "Worsening throbbing pain around day 3–5 (possible dry socket)",
      "Persistent bleeding that does not slow with 30 minutes of firm gauze pressure",
      "Expanding swelling after day 3, fever, or foul drainage",
      "Call 911 immediately for trouble breathing or swallowing",
    ],
    faqs: [
      {
        question: "What is the white tissue inside my tooth extraction socket?",
        answer:
          "A pale whitish or creamy layer often forms as healthy healing tissue (granulation tissue) protects the socket. Do not scrape or brush it away—call us if you also have worsening pain or fever.",
      },
      {
        question: "How soon can we discuss replacing an extracted tooth?",
        answer:
          "Often we plan tooth replacement before or right around extraction so bone support is protected. Explore our dental implants and dental bridges pages to compare options.",
        links: [
          { href: "/dental-implants", label: "dental implants" },
          { href: "/dental-bridges", label: "dental bridges" },
        ],
      },
      {
        question: "What if bone grafting or PRF was placed during my extraction?",
        answer:
          "You may notice tiny sandy granules early on—that can be normal with grafting. Avoid disturbing the area and visit our PRF & grafting page or call (916) 727-6453 with any questions.",
        links: [{ href: "/platelet-rich-fibrin", label: "PRF & grafting" }],
      },
    ],
    relatedServices: [
      { href: "/tooth-extractions", label: "Tooth extractions" },
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Extractions",
        url: "https://www.mouthhealthy.org/all-topics-a-z/extractions",
      },
    ],
  },
  {
    slug: "root-canal",
    procedureName: "Root canal therapy",
    eyebrow: "Endodontics post-op",
    title: "Root Canal Post-Op Care & Crown Follow-Up Guide",
    searchTitle: "Root Canal Post-Op Instructions | Antelope Endodontist",
    searchDescription:
      "What to expect after root canal treatment at Sacramento Dental Medicine in Antelope: numbness, chewing care, temporary fillings & crown follow-up.",
    answerCapsule:
      "After a root canal, avoid chewing on the treated tooth until numbness wears off completely—and continue protecting it from hard or crunchy foods until your permanent filling or protective dental crown is placed. Mild tenderness when biting for a few days is common; call Sacramento Dental Medicine at (916) 727-6453 if swelling develops, your bite feels uneven, or pain worsens.",
    summary:
      "Clear post-op guidance for patients treated by our in-house endodontist Dr. Lucas L. Sheppard or coordinating their final restoration with Dr. Narodovich.",
    officePhotoSrc: "/images/office-operatory.webp",
    updatedDate: "2026-12-09",
    stages: [
      {
        label: "Day 1 (First 24 hours)",
        normalSigns: [
          "Lip, cheek, or tongue numbness for a few hours after local anesthesia",
          "Mild soreness in the jaw from keeping your mouth open",
          "Slight sensitivity when tapping or biting on the treated tooth",
        ],
        careSteps: [
          "Wait until all numbness fades completely before eating or drinking hot liquids so you don't bite your cheek or lip.",
          "Chew on the opposite side of your mouth and follow any pain-relief instructions your clinician recommended.",
        ],
        avoid: [
          "No biting hard nuts, ice, or chewy candy on a tooth with a temporary filling",
          "Do not skip brushing and gentle flossing around the rest of your mouth",
        ],
      },
      {
        label: "Days 2–3",
        normalSigns: [
          "Deep toothache pain from infection should be subsiding",
          "Mild lingering ligament tenderness when chewing is still normal",
        ],
        careSteps: [
          "Continue brushing normally and slide floss out gently rather than snapping it upward next to a temporary restoration.",
          "Confirm your follow-up appointment for the permanent filling or protective dental crown.",
        ],
        avoid: [
          "Avoid testing the tooth repeatedly by biting down hard on it",
        ],
      },
      {
        label: "Days 4–7",
        normalSigns: [
          "Tooth generally feels calm during everyday brushing and light eating",
        ],
        careSteps: [
          "Keep your restorative follow-up appointment on schedule—temporary seals are not built to last months.",
        ],
        avoid: [
          "Do not delay your final crown or permanent filling once the tooth feels better, or the tooth risks cracking",
        ],
      },
      {
        label: "Final crown & long-term care",
        normalSigns: [
          "Once permanently restored, the saved tooth functions naturally with routine checkups",
        ],
        careSteps: [
          "Coordinate seamlessly under one roof on Elverta Road for your final crown or filling and routine preventive cleanings.",
        ],
        avoid: [
          "Avoid chewing ice or using teeth as tools to open packages",
        ],
      },
    ],
    callOfficeSigns: [
      "Visible swelling inside your mouth or cheek after treatment",
      "Pain that worsens significantly instead of easing over several days",
      "Your temporary filling comes out completely or your bite feels noticeably high/uneven",
      "Call 911 immediately for trouble breathing or swallowing",
    ],
    faqs: [
      {
        question: "Why does my tooth still feel tender for a few days after a root canal?",
        answer:
          "Even after the inner nerve is cleaned and sealed, the surrounding ligaments and bone that were irritated by infection need a few days to calm down. Call us if tenderness increases or swelling appears.",
      },
      {
        question: "Why do I still need a dental crown after a root canal?",
        answer:
          "Back molars and heavily filled teeth lose internal moisture and strength after decay and root canal treatment. A dental crown wraps and protects the tooth from splitting under chewing pressure.",
        links: [{ href: "/dental-crowns", label: "dental crown" }],
      },
      {
        question: "Who handles complex root canal follow-up at Sacramento Dental Medicine?",
        answer:
          "In-house endodontist Dr. Lucas L. Sheppard coordinates directly with Dr. Michael Narodovich at our Elverta Road office so your imaging along with root canal care and final restoration stay together.",
        links: [
          { href: "/meet-dr-sheppard", label: "Dr. Lucas L. Sheppard" },
          { href: "/root-canal-therapy", label: "root canal care" },
        ],
      },
    ],
    relatedServices: [
      { href: "/root-canal-therapy", label: "Root canal therapy" },
      { href: "/dental-crowns", label: "Dental crowns" },
      { href: "/meet-dr-sheppard", label: "Meet Dr. Sheppard" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Root Canals",
        url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals",
      },
    ],
  },
  {
    slug: "dental-implants",
    procedureName: "Dental implant placement",
    eyebrow: "Implantology post-op",
    title: "Dental Implant Post-Op Instructions & Healing Timeline",
    searchTitle: "Dental Implant Post-Op Care | Antelope & Sacramento",
    searchDescription:
      "Day-by-day dental implant post-op recovery care from Sacramento Dental Medicine in Antelope: swelling, diet, hygiene, osseointegration & follow-up.",
    answerCapsule:
      "After dental implant placement, protect the surgical site with soft foods, gentle cold compresses, and clean hygiene without brushing directly over fresh stitches. Swelling usually peaks around days 2 to 3, while deeper bone integration (osseointegration) continues over the coming months before your final custom crown is attached. Call (916) 727-6453 if swelling worsens after day 3, bleeding persists, or a healing cap feels loose.",
    summary:
      "Track early healing and long-term integration stages after dental implant placement so you know how to protect your new implant from day one.",
    officePhotoSrc: "/images/office-scanner.webp",
    updatedDate: "2026-12-09",
    stages: [
      {
        label: "Day 1 (First 24 hours)",
        normalSigns: [
          "Minor oozing in saliva and localized numbness wearing off",
          "Early puffiness around the cheek or gumline",
        ],
        careSteps: [
          "Rest with your head elevated and apply a cold compress externally in 15-minute intervals.",
          "Eat cool, soft, nutrient-rich foods chewed away from the implant site.",
        ],
        avoid: [
          "No smoking, vaping, drinking through straws, or alcohol",
          "Do not poke the implant site or healing abutment with your tongue or fingers",
        ],
      },
      {
        label: "Days 2–3",
        normalSigns: [
          "Swelling and mild bruising may peak before easing",
          "Gums feel snug around any small metal healing cap or stitches",
        ],
        careSteps: [
          "Use any prescribed rinse or gentle warm salt-water rinses as instructed.",
          "Brush your other teeth carefully while avoiding direct scrubbing over the surgical incision.",
        ],
        avoid: [
          "No strenuous exercise or biting directly on the healing implant area",
        ],
      },
      {
        label: "Days 4–14",
        normalSigns: [
          "Gum tissue calms noticeably and tenderness fades",
          "Follow-up check confirms clean gum healing and stitch removal if needed",
        ],
        careSteps: [
          "Keep your post-op checkup on schedule so your dentist can verify early gum healing.",
          "Maintain gentle, consistent plaque control around adjacent teeth.",
        ],
        avoid: [
          "Continue avoiding hard, crunchy chewing directly on an unrestored implant site",
        ],
      },
      {
        label: "Months 2+ (Bone integration & crown)",
        normalSigns: [
          "Jawbone bonds steadily to the titanium implant post (osseointegration) beneath calm gums",
        ],
        careSteps: [
          "Return for your digital scan and custom crown attachment once your dentist confirms full stability.",
          "Keep routine preventive cleanings to protect the gums around your implant for the long run.",
        ],
        avoid: [
          "Do not skip routine checkups or allow plaque buildup around implant gums",
        ],
      },
    ],
    callOfficeSigns: [
      "Swelling or pain that worsens after day 3 instead of improving",
      "A healing cap feels loose, or numbness lingers unexpectedly past the first day",
      "Fever, pus drainage, or bleeding that will not slow with gentle gauze pressure",
      "Call 911 immediately for trouble breathing or swallowing",
    ],
    faqs: [
      {
        question: "Why is avoiding smoking or vaping so important after a dental implant?",
        answer:
          "Nicotine restricts blood flow to healing gums and jawbone, which can slow tissue recovery and raise the risk of implant complications.",
      },
      {
        question: "When will my final tooth crown be placed on the dental implant?",
        answer:
          "Timing depends on bone density, whether grafting or PRF was needed, and your healing checkups. Explore our dental implants page and implant cost factors guide for the full sequence.",
        links: [
          { href: "/dental-implants", label: "dental implants" },
          { href: "/guides/dental-implant-cost-factors-sacramento", label: "implant cost factors guide" },
        ],
      },
      {
        question: "How do I care for a dental implant after the crown is attached?",
        answer:
          "Brush twice daily, clean carefully between teeth, and keep regular preventive exams so the gums and bone supporting the implant stay healthy.",
        links: [{ href: "/preventive-care", label: "preventive exams" }],
      },
    ],
    relatedServices: [
      { href: "/dental-implants", label: "Dental implants" },
      { href: "/platelet-rich-fibrin", label: "PRF & bone grafting" },
      { href: "/preventive-care", label: "Exams & cleanings" },
    ],
    sources: [
      {
        label: "ADA MouthHealthy: Implants",
        url: "https://www.mouthhealthy.org/all-topics-a-z/implants",
      },
    ],
  },
];

export const postOpGuideBySlug = new Map(
  postOpGuides.map((guide) => [guide.slug, guide]),
);
