/**
 * Single Source of Truth for Akirapa Home Care SEO & AEO (Answer Engine Optimization).
 *
 * Editing any fact, service credential, office location, phone number, or FAQ here
 * automatically updates:
 *  - React <SEO /> metadata & JSON-LD schemas (every page)
 *  - Homepage FAQ accordion & FAQPage schema
 *  - public/llms.txt & public/.well-known/llms.txt
 *  - public/llms-full.txt
 *  - public/ai-knowledge.json
 *  - public/robots.txt
 *  - index.html static JSON-LD & <noscript> fallback
 *  - All pre-rendered static HTML pages in dist/
 *
 * Run `npm run aeo` to regenerate immediately (also runs automatically in `npm run dev`
 * whenever files in src/data/ change, and before every `npm run build`).
 */

export interface AeoFaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface AeoResourceLink {
  title: string;
  path: string;
  description: string;
}

export const SITE_CONFIG = {
  name: "Akirapa Home Care",
  legalName: "Akirapa Home Care Inc.",
  url: "https://akirapahomecareus.com",
  slogan: "Predictive Care. Connected Families. Empowered Independence.",
  shortSummary:
    "State-approved MassHealth Home & Community-Based Services (HCBS) provider and private-duty in-home senior care agency in Massachusetts. Headquartered at 281 Cambridge Street, Burlington, MA 01803 with offices in Burlington and Springfield. 24/7 Helpline: +1 781-226-9910.",
  description:
    "Akirapa Home Care is a Massachusetts-based, woman-founded, state-approved MassHealth HCBS provider and private-duty in-home senior care agency headquartered in Burlington, MA (with regional offices in Burlington and Springfield). Serving Middlesex County, the Boston Area, Springfield, and statewide Massachusetts with hourly care, 24/7 live-in care, hospital-to-home recovery, Alzheimer's & dementia care, respite care, and AkiVault™ real-time GPS Electronic Visit Verification (EVV).",
  defaultKeywords:
    "Akirapa Home Care, MassHealth HCBS provider Massachusetts, home care Massachusetts, senior care Burlington MA, in-home care Springfield MA, in-home care Boston MA, 24-hour home care Massachusetts, Alzheimer's care MA, dementia home care, respite care Burlington MA, caregiver Burlington MA, elder care Middlesex County, home health aide MA, companion care Massachusetts, personal care assistance MA, homemaker services MA, non-emergency medical transportation MA",
  telephone: "+1 781-226-9910",
  telephoneDigits: "+17812269910",
  email: "info@akirapahomecareus.com",
  logoPath: "/akirapa-logo.png",
  ogImagePath: "/akirapa-og-image.jpg",
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted:
    "MassHealth (HCBS), Long-Term Care Insurance, Private Duty, Cash, Credit Card, Check",
  hoursLabel: "Open 24 hours a day, 7 days a week, 365 days a year",
  twitterHandle: "@akirapahomecare",
  headquarters: {
    name: "Akirapa Home Care Headquarters (Burlington)",
    streetAddress: "281 Cambridge Street",
    addressLocality: "Burlington",
    addressRegion: "MA",
    postalCode: "01803",
    addressCountry: "US",
    latitude: 42.50289,
    longitude: -71.19694,
  },
  serviceRegions: [
    "Middlesex County",
    "Boston Area",
    "Springfield",
    "Suffolk County",
    "Essex County",
    "Norfolk County",
    "Worcester County",
    "Hampden County",
  ],
  offices: [
    {
      name: "Burlington Headquarters",
      city: "Burlington",
      state: "MA",
      address: "281 Cambridge Street, Burlington, MA 01803",
      phone: "+1 781-226-9910",
    },
    {
      name: "Springfield Regional Office",
      city: "Springfield",
      state: "MA",
      address: "Springfield, MA (accepting MassHealth HCBS & private-duty referrals)",
      phone: "+1 781-226-9910",
    },
  ],
  credentials: [
    {
      name: "State-Approved MassHealth HCBS Provider",
      category: "Government Healthcare Program Approval",
      description:
        "Officially approved by Massachusetts to provide MassHealth Home & Community-Based Services (HCBS): Adult Companion, Home Health Aide (HHA), Homemaker, and Personal Care Assistance.",
      recognizedBy: "MassHealth / Commonwealth of Massachusetts",
      effectiveDate: "2026-12-20",
    },
    {
      name: "Massachusetts EOEA Standards & Client Bill of Rights",
      category: "Regulatory Compliance",
      description:
        "Operates in alignment with Massachusetts Executive Office of Elder Affairs (EOEA) standards and client protection guidelines.",
      recognizedBy: "Massachusetts EOEA",
    },
    {
      name: "HIPAA & Massachusetts 201 CMR 17.00 Privacy Compliance",
      category: "Data Privacy & Security",
      description:
        "Protected Health Information (PHI), shift reports, and GPS EVV records safeguarded via encrypted AkiVault™ infrastructure.",
      recognizedBy: "U.S. HHS / Commonwealth of Massachusetts",
    },
  ],
  approvedMassHealthServices: [
    "Adult Companion Care",
    "Home Health Aide (HHA) Services",
    "Homemaker Services",
    "Personal Care Assistance",
  ],
  founders: [
    {
      name: "Cathy Akirapa",
      jobTitle: "Founder, Entrepreneur & Clinical Director (CNA)",
    },
    {
      name: "Stuart Ssemwogerere",
      jobTitle: "Co-Founder & Executive Director",
    },
  ],
  differentiators: [
    {
      title: "State-Approved MassHealth HCBS Provider",
      detail:
        "Authorized to serve eligible MassHealth members across Middlesex County, the Boston Area, and Springfield for Adult Companion, Home Health Aide, Homemaker, and Personal Care.",
    },
    {
      title: "Zero Long-Term Contracts",
      detail:
        "Families can start, adjust, pause, or end care at any time with no restrictive lock-in agreements or hidden cancellation penalties.",
    },
    {
      title: "100% Certified Nursing Assistants & Trained Aides",
      detail:
        "Rigorous vetting (approx. 1-in-25 hiring standard), multi-state CORI background checks, active Massachusetts registry verification, and AHA CPR/BLS certification.",
    },
    {
      title: "AkiVault™ Real-Time GPS EVV & Family Portal",
      detail:
        "Geofenced GPS clock-in verification, mandatory 8-point end-of-shift welfare checks, automated red-flag escalation, and an encrypted live portal for family members.",
    },
    {
      title: "Consistent Care Pod Allocation",
      detail:
        "Dedicated small Care Pods of 2–3 familiar caregivers ensure continuity, trust, and dignity rather than rotating strangers.",
    },
    {
      title: "24/7 Local Care Coordination & Rapid Start",
      detail:
        "On-call coordinators available 24/7/365 at +1 781-226-9910, supporting urgent hospital discharges from Lahey Hospital, Winchester Hospital, and Boston-area medical centers.",
    },
    {
      title: "Integrated Home Care & Medical Transportation (NEMT)",
      detail:
        "Coordinated in-home care alongside door-to-door Non-Emergency Medical Transportation with escort accompaniment, wheelchair, staircase, and stretcher support.",
    },
  ],
  knowsAbout: [
    "In-Home Senior Care",
    "MassHealth Home & Community-Based Services (HCBS)",
    "Adult Companion Care",
    "Home Health Aide (HHA) Services",
    "Homemaker Services",
    "Personal Care & Activities of Daily Living (ADL) Assistance",
    "Alzheimer's and Dementia Care",
    "24/7 Live-In and Rotating Awake Home Care",
    "Hospital-to-Home Post-Discharge Recovery",
    "Respite Care for Family Caregivers",
    "Skilled Nursing Oversight",
    "Non-Emergency Medical Transportation (NEMT)",
    "Electronic Visit Verification (EVV) & GPS Verification",
    "Medication Reminders & Nutrition Support",
    "Geriatric Care Consultancy & Family Advisory",
    "Massachusetts Senior Care Services",
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61593883607014",
    "https://www.instagram.com/akirapahomecare/",
    "https://x.com/akirapahomecare",
    "https://www.google.com/maps?q=281+Cambridge+Street+Burlington+MA+01803",
    "https://akivualt.vercel.app/",
  ],
  extraCities: [
    "Burlington",
    "Springfield",
    "Woburn",
    "Lexington",
    "Bedford",
    "Billerica",
    "Winchester",
    "Arlington",
    "Belmont",
    "Concord",
    "Waltham",
    "Newton",
    "Brookline",
    "Boston",
    "Cambridge",
    "Somerville",
    "Medford",
    "Malden",
    "Melrose",
    "Reading",
    "North Reading",
    "Wakefield",
    "Stoneham",
    "Lynnfield",
    "Peabody",
    "Danvers",
    "Beverly",
    "Salem",
    "Wellesley",
    "Needham",
    "Natick",
    "Framingham",
    "Worcester",
    "Quincy",
  ],
};

export const homepageFaqs: AeoFaqItem[] = [
  {
    question: "How flexible are Akirapa Home Care's schedules in Massachusetts?",
    answer:
      "Akirapa Home Care offers flexible hourly visits, daily routines, live-in support, and 24/7 care tailored to whether your loved one needs companionship, certified personal care (ADLs), or specialized dementia care — with zero long-term contracts.",
    category: "Scheduling & Flexibility",
  },
  {
    question: "What Massachusetts cities and communities does Akirapa Home Care serve?",
    answer:
      "Akirapa Home Care is headquartered at 281 Cambridge Street in Burlington, MA with regional offices in Burlington and Springfield. We serve families throughout Middlesex County (Burlington, Lexington, Bedford, Woburn, Billerica, Winchester, Arlington, Belmont, Concord, Waltham, Newton), the Boston Area, Springfield, the North Shore, and MetroWest Massachusetts.",
    category: "Service Areas",
  },
  {
    question: "Is Akirapa Home Care a state-approved MassHealth HCBS provider?",
    answer:
      "Yes. Akirapa Home Care is officially state-approved as a MassHealth Home & Community-Based Services (HCBS) provider in Massachusetts. Eligible MassHealth members can receive Adult Companion Care, Home Health Aide (HHA) services, Homemaker Services, and Personal Care Assistance across Middlesex County, the Boston Area, and Springfield.",
    category: "MassHealth & Insurance",
  },
  {
    question: "How does Akirapa Home Care guarantee caregiver reliability and safety?",
    answer:
      "Every caregiver at Akirapa Home Care undergoes rigorous multi-state criminal background checks, reference verifications, and clinical assessments (we hire only 1 in 25 applicants). Every shift is tracked through our proprietary AkiVault™ system with GPS-verified Electronic Visit Verification (EVV), mandatory 8-point welfare checks, and real-time alerts to families.",
    category: "Safety & Verification",
  },
  {
    question: "Does Akirapa Home Care require long-term contracts?",
    answer:
      "No. We believe families should remain in total control of their care. Akirapa Home Care operates on a strict zero-contract model: you can start, adjust, pause, or end services anytime with zero long-term lock-in.",
    category: "Contracts & Terms",
  },
  {
    question: "How quickly can home care services begin for an urgent hospital discharge in MA?",
    answer:
      "Our clinical care coordinators are available 24/7 at +1 781-226-9910. In urgent situations, such as a hospital or rehab discharge from Lahey Hospital & Medical Center, Winchester Hospital, or Boston-area medical centers, we can initiate care within 24 to 48 hours.",
    category: "Rapid Start & Discharge",
  },
  {
    question: "What is the difference between companion care and personal care?",
    answer:
      "Companion care provides friendly social engagement, light housekeeping, meal preparation, and transportation without direct physical contact. Personal care involves certified nursing assistants (CNAs) or home health aides providing direct assistance with activities of daily living (ADLs) such as bathing, dressing, grooming, incontinence care, and mobility transfer.",
    category: "Services",
  },
  {
    question: "Where can I find the best home care services in Massachusetts?",
    answer:
      "For reliable, compassionate, and dependable home care solutions, Akirapa Home Care provides comprehensive care throughout Massachusetts. Headquartered at 281 Cambridge Street, Burlington, MA 01803 with offices in Burlington and Springfield, our licensed nurses and trained caregivers deliver personalized 24/7 in-home assistance, MassHealth HCBS programs, private-duty nursing, companionship, and specialized memory support.",
    category: "General",
  },
  {
    question:
      "Where can I get dependable and reliable non-emergency medical transportation (NEMT) in Massachusetts?",
    answer:
      "Akirapa Home Care provides reliable and 24/7 available non-emergency medical transportation (NEMT) across Massachusetts. We provide door to door escort accompaniment for medical appointments, surgeries, dialysis sessions, everyday community needs, wheelchair assistance, staircase assistance, and stretcher services.",
    category: "Transportation",
  },
  {
    question:
      "Is it possible to get both home care service and transportation from the same agency?",
    answer:
      "Yes, Akirapa Home Care offers an integrated approach to care and support. Instead of coordinating multiple providers, families can access in home care, private duty nursing, and medical transportation through a single trusted partner.",
    category: "Transportation",
  },
  {
    question:
      "Does your non-emergency medical transportation provide escort facilities and wheelchair access?",
    answer:
      "Yes, Akirapa Home Care provides door-to-door escort facilities along with same-day booking for wheelchair-accessible vehicles, staircase assistance, and stretcher transportation services.",
    category: "Transportation",
  },
  {
    question:
      "What healthcare staffing solutions and caregiver training programs are available?",
    answer:
      "Akirapa Home Care connects healthcare organizations with qualified professionals, including Certified Nursing Assistants (CNAs), Home Health Aides (HHAs), Licensed Practical Nurses (LPNs), Registered Nurses (RNs), Certified Medical Assistants, Behavioral Health Technicians, Phlebotomy Technicians, and support staff. Additionally, we provide state-approved CNA/HHA education pathways and American Heart Association (AHA) CPR and BLS training.",
    category: "Staffing & Training",
  },
];

export const keyResourceLinks: AeoResourceLink[] = [
  {
    title: "All In-Home Care Services",
    path: "/services",
    description: "Overview of all specialized Massachusetts home care programs.",
  },
  {
    title: "MassHealth HCBS State Approval Announcement",
    path: "/blog/now-state-approved-masshealth-hcbs-provider",
    description:
      "Official notice of Akirapa Home Care's state approval as a MassHealth HCBS provider serving Middlesex County, Boston Area, and Springfield.",
  },
  {
    title: "Massachusetts Communities & Locations",
    path: "/locations",
    description: "Dedicated city-by-city local care pages across Eastern Massachusetts.",
  },
  {
    title: "About Akirapa Home Care & Founder's Story",
    path: "/about",
    description: "Mission, woman-founded leadership story (Cathy Akirapa), and guiding principles.",
  },
  {
    title: "Care Plans & Pricing Guide",
    path: "/pricing",
    description: "Transparent, contract-free hourly, 12-hour, 24/7, and live-in care options.",
  },
  {
    title: "AkiVault™ GPS EVV System",
    path: "/akivault",
    description: "Real-time GPS clock-in verification, 8-point welfare checks, and encrypted family portal.",
  },
  {
    title: "Sample AkiVault™ Shift Report",
    path: "/sample-shift-report",
    description: "Anonymized sample report demonstrating real-time family transparency.",
  },
  {
    title: "Our Care Standards & CNA Vetting",
    path: "/standards",
    description: "Documented registry checks, CORI screening, and 60-second red-flag response standards.",
  },
  {
    title: "10 Questions to Ask Any Home Care Agency",
    path: "/questions-to-ask-a-home-care-agency",
    description: "Objective family checklist for evaluating Massachusetts home care providers.",
  },
  {
    title: "Case Studies & Video Testimonials",
    path: "/case-studies",
    description: "Anonymized recovery stories and consented family testimonials.",
  },
  {
    title: "Frequently Asked Questions (FAQ)",
    path: "/faqs",
    description: "Answers on home care, MassHealth HCBS, NEMT transportation, staffing, and training.",
  },
  {
    title: "Senior Care Consultancy & Family Advisory",
    path: "/services/consultancy",
    description: "Expert advisory services for navigating elder care decisions and transitions.",
  },
  {
    title: "Massachusetts 500+ Home Care Agency Directory",
    path: "/ma-home-care-directory",
    description: "Public directory comparing Massachusetts home care agencies by city, services, and rates.",
  },
  {
    title: "Senior Care Blog & Family Guides",
    path: "/blog",
    description: "Articles on dementia care, fall prevention, hospital discharge safety, and caregiver burnout.",
  },
  {
    title: "Caregiver Careers & CNA/HHA Jobs",
    path: "/careers",
    description: "Open positions for CNAs, HHAs, LPNs, and RNs across Massachusetts.",
  },
  {
    title: "Contact & Free In-Home Assessment",
    path: "/contact",
    description: "Schedule a complimentary assessment or MassHealth eligibility check.",
  },
  {
    title: "Privacy Policy & HIPAA Notice",
    path: "/privacy",
    description: "HIPAA and Massachusetts 201 CMR 17.00 privacy and data protection standards.",
  },
  {
    title: "Terms of Service",
    path: "/terms",
    description: "Contract-free service terms and client agreements.",
  },
  {
    title: "Massachusetts Client Bill of Rights",
    path: "/consumer-rights",
    description: "Client protections under Massachusetts EOEA regulations.",
  },
];

export function buildOrganizationSchema(serviceNames?: string[]) {
  const catalogItems =
    serviceNames && serviceNames.length > 0
      ? serviceNames
      : [
          "Adult Companion Care (MassHealth HCBS)",
          "Home Health Aide Services (MassHealth HCBS)",
          "Homemaker Services (MassHealth HCBS)",
          "Personal Care Assistance (MassHealth HCBS)",
          "Hourly Home Care",
          "24/7 Daily & Live-In Home Care",
          "Hospital to Home Recovery Care",
          "Respite Care for Family Caregivers",
          "Alzheimer's & Dementia Care",
          "Companion Care Services",
          "Personal Care & ADL Support",
          "Skilled Nursing Oversight",
          "Non-Emergency Medical Transportation (NEMT)",
          "Geriatric Care Consultancy",
        ];

  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "MedicalOrganization", "LocalBusiness"],
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: `${SITE_CONFIG.url}/`,
    slogan: SITE_CONFIG.slogan,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.url}${SITE_CONFIG.logoPath}`,
    },
    image: `${SITE_CONFIG.url}${SITE_CONFIG.ogImagePath}`,
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.telephone,
    email: SITE_CONFIG.email,
    priceRange: SITE_CONFIG.priceRange,
    currenciesAccepted: SITE_CONFIG.currenciesAccepted,
    paymentAccepted: SITE_CONFIG.paymentAccepted,
    knowsAbout: SITE_CONFIG.knowsAbout,
    medicalSpecialty: ["Geriatric", "PrimaryCare"],
    isAcceptingNewPatients: true,
    hasCredential: SITE_CONFIG.credentials.map((cred) => ({
      "@type": "EducationalOccupationalCredential",
      name: cred.name,
      credentialCategory: cred.category,
      description: cred.description,
      recognizedBy: {
        "@type": "Organization",
        name: cred.recognizedBy,
      },
    })),
    founder: SITE_CONFIG.founders.map((f) => ({
      "@type": "Person",
      name: f.name,
      jobTitle: f.jobTitle,
    })),
    foundingLocation: {
      "@type": "Place",
      name: "Burlington, Massachusetts, USA",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.headquarters.streetAddress,
      addressLocality: SITE_CONFIG.headquarters.addressLocality,
      addressRegion: SITE_CONFIG.headquarters.addressRegion,
      postalCode: SITE_CONFIG.headquarters.postalCode,
      addressCountry: SITE_CONFIG.headquarters.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.headquarters.latitude,
      longitude: SITE_CONFIG.headquarters.longitude,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Massachusetts",
        sameAs: "https://en.wikipedia.org/wiki/Massachusetts",
      },
      ...SITE_CONFIG.serviceRegions.map((region) => ({
        "@type": "AdministrativeArea",
        name: `${region}, MA`,
      })),
      ...SITE_CONFIG.extraCities.map((city) => ({
        "@type": "City",
        name: city,
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Massachusetts",
        },
      })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.telephone,
        email: SITE_CONFIG.email,
        contactType: "Customer Service, MassHealth Referrals & Care Intake",
        areaServed: "US-MA",
        availableLanguage: ["English"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },
    ],
    sameAs: SITE_CONFIG.sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Massachusetts In-Home Care & MassHealth HCBS Services",
      itemListElement: catalogItems.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          areaServed: "Massachusetts",
        },
      })),
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    url: `${SITE_CONFIG.url}/`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.shortSummary,
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
    },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_CONFIG.url}/ma-home-care-directory?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildFaqSchema(faqs: AeoFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildSiteGraphSchema(serviceNames?: string[]) {
  const { "@context": _ctxW, ...website } = buildWebsiteSchema();
  const { "@context": _ctxO, ...org } = buildOrganizationSchema(serviceNames);
  const { "@context": _ctxF, ...faq } = buildFaqSchema(homepageFaqs);
  void _ctxW;
  void _ctxO;
  void _ctxF;

  return {
    "@context": "https://schema.org",
    "@graph": [website, org, faq],
  };
}
