// Single source of truth for site-wide content.
//
// NOTE FOR REVIEW: all clinical and pricing copy below is a first draft written
// from the practice brief. Dr. Ukata should read and approve it before launch.

export const site = {
  name: "Bliss Mind",
  tagline: "Mental health. Mindful living. Real support.",
  description:
    "Virtual psychiatric care in Kansas with Dr. Jemimah Ukata, PMHNP. Treating anxiety, depression, ADHD, PTSD, OCD, sleep disorders and postpartum depression. Free 15-minute consultation.",
  url: "https://blissmind.netlify.app",
};

export const provider = {
  name: "Dr. Jemimah Ukata",
  credentials: "PMHNP",
  role: "Psychiatric Mental Health Nurse Practitioner",
  shortBio:
    "A psychiatric mental health nurse practitioner who believes good care starts with being genuinely heard.",
  bio: [
    "Dr. Jemimah Ukata is a Psychiatric Mental Health Nurse Practitioner providing virtual psychiatric care to adults across Kansas. Her practice is built on a simple idea: people do better when they feel heard before they feel treated.",
    "She works with anxiety, depression, ADHD, PTSD, OCD, sleep difficulties and postpartum depression. Her approach combines careful evaluation, evidence-based treatment and medication management where it is appropriate, always at a pace that feels right for you.",
  ],
  // TODO: add further qualifications, license numbers and affiliations here.
  qualifications: [
    "Psychiatric Mental Health Nurse Practitioner (PMHNP)",
    "Licensed in the State of Kansas",
  ],
};

export const practice = {
  state: "Kansas",
  modality: "Telehealth only",
  // No physical address yet; the practice is fully virtual.
  hasOfficeAddress: false,
  locationNote:
    "Bliss Mind is a fully virtual practice. The free consultation is a voice call, full sessions are held by secure video, and you will need to be physically located in Kansas at the time of your appointment.",
};

export const contact = {
  email: "blissmindss@gmail.com",
  // Leaving this empty hides every phone link on the site.
  phone: "+1 (785) 701-8333",
  hours: "Monday to Friday, by appointment",
};

// Dialable form of the number above, e.g. "tel:+17857018333".
export const phoneHref = contact.phone
  ? `tel:${contact.phone.replace(/[^\d+]/g, "")}`
  : "";

export const socials = [
  {
    name: "Instagram",
    handle: "@bliss__mind",
    url: "https://instagram.com/bliss__mind",
    icon: "instagram",
  },
  {
    name: "TikTok",
    handle: "@bliss.mind",
    url: "https://tiktok.com/@bliss.mind",
    icon: "tiktok",
  },
];

// One Google Apps Script web app backs both the callback form and, later,
// online booking. See apps-script/Code.gs and docs/BOOKING-SETUP.md.
//
// Until `url` is set, the callback form and the booking widget both show a
// "reach us by email" fallback rather than silently failing.
export const api = {
  url: "https://script.google.com/macros/s/AKfycbw0FrUqNM4lkJQ2N9Ou3SZV-MxcvKTGEGo-Wb9uLf4TY4qKPtCyTFdS0yYnLGSUPb1R/exec",
};

export const booking = {
  // Off by choice: people call or request a callback, and Dr. Ukata sets
  // session dates on the free call. Flip to true to show the online calendar.
  enabled: false,
  daysVisible: 28,
  timezoneLabel: "Central Time (CT)",
  reasons: [
    "New patient consultation",
    "Question about fees",
    "Existing patient: admin question",
    "Something else",
  ],
  heardVia: [
    "Google search",
    "Social media",
    "Referred by a friend or family member",
    "Referred by another provider",
    "Somewhere else",
  ],
};

export const consult = {
  headline: "Your first appointment is free.",
  duration: "15 minutes",
  summary:
    "A short, no-pressure conversation to get to know you, answer your questions, and decide together whether Bliss Mind is the right fit. If it is, we’ll set a date for your first session. There’s no cost and no obligation.",
  points: [
    "It’s a voice call, not video. We’ll call you at the number you give us.",
    "You’ll need to be physically located in Kansas at the time of the call.",
    "Please don’t include medical details when you get in touch. We’ll cover all of that in the conversation, privately.",
    "This consultation is not a clinical evaluation or treatment.",
  ],
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

// Scrolling announcement bar. Keep these short and factual.
export const announcements = [
  "Now accepting new patients",
  "Free 15-minute consultation",
  "100% virtual care across Kansas",
  "Secure video appointments",
];

export const conditions = [
  {
    icon: "wave",
    name: "Anxiety",
    desc: "Persistent worry, panic, restlessness, or a mind that will not switch off.",
  },
  {
    icon: "cloud",
    name: "Depression",
    desc: "Low mood, loss of interest, exhaustion, or feeling flat for weeks at a time.",
  },
  {
    icon: "bolt",
    name: "ADHD",
    desc: "Difficulty with focus, follow-through, organization, restlessness or impulsivity.",
  },
  {
    icon: "shield",
    name: "PTSD",
    desc: "Distress, flashbacks, hypervigilance or avoidance after a traumatic experience.",
  },
  {
    icon: "loop",
    name: "OCD",
    desc: "Intrusive thoughts and repetitive behaviors that take more time than you want.",
  },
  {
    icon: "moon",
    name: "Sleep Disorders",
    desc: "Trouble falling asleep, staying asleep, or waking up without feeling rested.",
  },
  {
    icon: "heart",
    name: "Postpartum Depression",
    desc: "Sadness, anxiety or overwhelm in the weeks and months after having a baby.",
  },
];

export const careApproach = [
  {
    icon: "chat",
    title: "Psychiatric Evaluation",
    desc: "A careful, unhurried assessment of your history, symptoms and goals. Everything that follows is built on it.",
  },
  {
    icon: "pill",
    title: "Medication Management",
    desc: "Where medication is appropriate, it is prescribed thoughtfully and reviewed regularly, with side effects taken seriously.",
  },
  {
    icon: "leaf",
    title: "Ongoing Support",
    desc: "Follow-up appointments that track what is working, adjust what is not, and keep you moving forward.",
  },
];

export const steps = [
  {
    title: "Book your free consult",
    desc: "Arrange a 15-minute voice call. No cost, no commitment.",
  },
  {
    title: "Talk it through",
    desc: "We get to know you, hear what you are dealing with, and see whether this is the right fit.",
  },
  {
    title: "Set a date",
    desc: "If we go ahead, we choose a date for your first full session and build a plan around you.",
  },
  {
    title: "Get ongoing care",
    desc: "Regular sessions with adjustments as your needs change.",
  },
];

// Set `visible: false` to hide every price on the site without removing copy.
export const pricing = {
  visible: true,
  currencyNote: "All fees are in USD. Bliss Mind is a self-pay practice.",
  plans: [
    {
      name: "Initial Consultation",
      price: "Free",
      unit: "15-minute voice call",
      highlight: true,
      desc: "A short, no-cost conversation to get to know you and, if it feels right, set a date for your first session.",
      includes: [
        "No cost and no obligation",
        "Get to know each other",
        "Decide if we are the right fit",
        "Set a date for your first session",
      ],
      cta: "Book your free consult",
    },
    {
      name: "First Session",
      price: "$250",
      unit: "new clients",
      highlight: false,
      desc: "Your first full session, on the date we choose together after your free consultation.",
      includes: [
        "Full psychiatric evaluation",
        "Time to go through your history and goals",
        "A care plan built around you",
        "Secure video appointment",
      ],
      cta: "Start with a free consult",
    },
    {
      name: "Returning Clients",
      price: "$200",
      unit: "per session",
      highlight: false,
      desc: "Every session after your first, scheduled at the frequency that suits your care plan.",
      includes: [
        "Ongoing follow-up and adjustments",
        "Medication management where appropriate",
        "Secure video appointments",
      ],
      cta: "Get in touch",
      // TODO: confirm wording if longer or more complex sessions are billed higher.
      footnote:
        "Longer or more complex sessions may be quoted above this rate.",
    },
  ],
};

export const faqs = [
  {
    q: "Where do you practice?",
    a: "Bliss Mind is a fully virtual practice based in Kansas. The free consultation is a voice call, full sessions are held by secure video, and you will need to be physically located in Kansas at the time of your appointment.",
  },
  {
    q: "What happens in the first appointment?",
    a: "Your first appointment is a free 15-minute consultation by voice call. It is a short conversation to get to know you, answer your questions, and see whether we are the right fit. If we are, we set a date for your first full session.",
  },
  {
    q: "Do you take insurance?",
    a: "Bliss Mind is currently a self-pay practice. The initial 15-minute consultation is free, your first session is $250, and each session after that is $200. If you are self-paying you are entitled to a Good Faith Estimate of your costs before you begin. Just ask.",
  },
  {
    q: "What do you treat?",
    a: "Anxiety, depression, ADHD, PTSD, OCD, sleep disorders and postpartum depression. If you are not sure whether your concern fits, the free consultation is a good place to ask.",
  },
  {
    q: "Do you prescribe medication?",
    a: "Medication management is part of care where it is clinically appropriate. It is always discussed with you first, reviewed regularly, and never the only thing on the table.",
  },
  {
    q: "Is what I share confidential?",
    a: "Yes. What you discuss in your appointments is confidential and protected. Please note the contact form on this site is not a secure channel, so keep it to your contact details. We will discuss anything clinical with you directly.",
  },
];

export const crisis = {
  note: "If you are in crisis or this is a medical emergency, do not use this site.",
  line: "Call or text 988 for the Suicide & Crisis Lifeline, or dial 911.",
};
