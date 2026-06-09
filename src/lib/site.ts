// Central clinic data — swap these placeholders for the real details.
export const site = {
  name: "Nerul Smile Studio",
  tagline: "Advanced & Gentle Dentistry",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappHref:
    "https://wa.me/919876543210?text=Hi%20Nerul%20Smile%20Studio%2C%20I%27d%20like%20to%20book%20an%20appointment.",
  email: "care@nerulsmilestudio.in",
  emailHref: "mailto:care@nerulsmilestudio.in",
  address: "Shop 7, Palm Beach Road, Sector 19, Nerul (E), Navi Mumbai 400706",
  mapsHref: "https://maps.google.com/?q=Nerul+Navi+Mumbai",
  hours: [
    { day: "Mon – Fri", time: "10:00 AM – 8:30 PM" },
    { day: "Saturday", time: "10:00 AM – 6:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  stats: [
    { value: "15+", label: "Years of care" },
    { value: "12,000+", label: "Smiles treated" },
    { value: "4.9", label: "Google rating" },
    { value: "100%", label: "Sterilised, single-use" },
  ],
};

export type Service = {
  title: string;
  desc: string;
  points: string[];
  icon: "tooth" | "sparkle" | "align" | "implant" | "child" | "shield";
};

export const services: Service[] = [
  {
    title: "General & Preventive",
    desc: "Routine check-ups, scaling, fillings and root canals that keep your natural teeth healthy for life.",
    points: ["Painless RCT", "Tooth-coloured fillings", "Deep cleaning"],
    icon: "tooth",
  },
  {
    title: "Cosmetic & Smile Design",
    desc: "Teeth whitening, veneers and full smile makeovers digitally previewed before we begin.",
    points: ["Laser whitening", "Porcelain veneers", "Digital smile design"],
    icon: "sparkle",
  },
  {
    title: "Orthodontics & Aligners",
    desc: "Discreet clear aligners and modern braces to straighten teeth at any age.",
    points: ["Clear aligners", "Ceramic braces", "Free assessment"],
    icon: "align",
  },
  {
    title: "Implants & Restoration",
    desc: "Permanent, natural-looking tooth replacement with guided, precision implant surgery.",
    points: ["Single & full-arch", "CBCT-guided", "Crowns & bridges"],
    icon: "implant",
  },
  {
    title: "Kids' Dentistry",
    desc: "Gentle, friendly care that helps children build a lifetime of healthy dental habits.",
    points: ["Fluoride & sealants", "Anxiety-free visits", "Habit guidance"],
    icon: "child",
  },
  {
    title: "Emergency & Gum Care",
    desc: "Same-day relief for pain, swelling and trauma, plus complete periodontal treatment.",
    points: ["Same-day relief", "Gum therapy", "Extractions"],
    icon: "shield",
  },
];

export const doctors = [
  {
    name: "Dr. Aarti Deshmukh",
    role: "Founder & Implantologist",
    creds: "BDS, MDS — Oral Implantology",
    bio: "15+ years placing implants with a calm, precise, patient-first approach.",
    initials: "AD",
  },
  {
    name: "Dr. Rohan Kulkarni",
    role: "Cosmetic & Smile Design",
    creds: "BDS, Fellowship in Aesthetics",
    bio: "Designs natural smiles using digital previews so you see results first.",
    initials: "RK",
  },
  {
    name: "Dr. Sneha Menon",
    role: "Orthodontist",
    creds: "BDS, MDS — Orthodontics",
    bio: "Aligner-certified specialist making teeth-straightening simple and discreet.",
    initials: "SM",
  },
];

export const testimonials = [
  {
    quote:
      "I genuinely used to fear the dentist. The team here is so calm and gentle that my root canal was completely painless. Best clinic in Nerul.",
    name: "Priya S.",
    detail: "Seawoods • Root canal",
  },
  {
    quote:
      "My aligner journey took 9 months and the results are stunning. They explained every step and the pricing was transparent from day one.",
    name: "Aniket J.",
    detail: "Vashi • Clear aligners",
  },
  {
    quote:
      "Got two implants done last year. Spotless hygiene, modern equipment, and Dr. Aarti is incredibly reassuring. Highly recommend.",
    name: "Mr. Fernandes",
    detail: "Nerul • Dental implants",
  },
  {
    quote:
      "My 6-year-old actually looks forward to visits now. The kids' area and the friendly staff make all the difference.",
    name: "Reshma K.",
    detail: "Kharghar • Kids' dentistry",
  },
];

export const faqs = [
  {
    q: "Do I need an appointment or can I walk in?",
    a: "We recommend booking so we can keep your wait short, but we always reserve slots for same-day dental emergencies. Call or WhatsApp us and we'll fit you in.",
  },
  {
    q: "Is the treatment painful?",
    a: "Modern dentistry is far more comfortable than most people expect. We use topical numbing before injections and gentle techniques, and procedures like root canals are typically painless.",
  },
  {
    q: "How do you maintain hygiene and sterilisation?",
    a: "We follow strict protocols: autoclave sterilisation, single-use disposables wherever possible, and fully sanitised operatories between every patient.",
  },
  {
    q: "Do you offer EMI or payment plans?",
    a: "Yes. For implants, aligners and smile makeovers we offer no-cost EMI options and transparent, itemised estimates before any treatment begins.",
  },
  {
    q: "Where exactly are you located in Nerul?",
    a: "We're on Palm Beach Road, Sector 19, Nerul (East), Navi Mumbai — a short drive from Nerul and Seawoods stations with parking available.",
  },
];
