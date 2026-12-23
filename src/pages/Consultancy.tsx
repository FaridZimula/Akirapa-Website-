import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { useToast } from "@/hooks/use-toast";
import { useData } from "@/context/DataContext";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Expand,
  FileCheck2,
  FileText,
  Heart,
  Home,
  Laptop,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  UserCheck,
  Users,
  X,
} from "lucide-react";

const HERO_IMAGE = "/Consultancy/consultancy-hero.jpg";
const DISCOVERY_IMAGE = "/Consultancy/consultancy-discovery-call.jpg";
const GUIDANCE_IMAGE = "/Consultancy/consultancy-guidance-session.jpg";
const SERVING_IMAGE = "/Consultancy/consultancy-serving-success.jpg";
const POSTER_IMAGE = "/Consultancy/akirapa-consultancy-still-post.jpg";

const challengeQuestions = [
  "Which services should we apply for, and what does MassHealth expect from us?",
  "What documents, policies, and credentials must be in place before we submit?",
  "How do HCSIS, Virtual Gateway access, and provider orientation actually work?",
  "What happens after approval — how do we get ready to accept and serve clients?",
];

const whoWeHelpItems = [
  {
    title: "New agencies",
    description:
      "New home care agencies in Massachusetts preparing their first MassHealth provider application.",
    icon: Home,
  },
  {
    title: "Growing agencies",
    description:
      "Established private-pay agencies ready to add MassHealth waiver services and grow.",
    icon: Sprout,
  },
  {
    title: "Stuck applications",
    description:
      "Owners who started an application, got stuck, or were asked for corrections and need a clear way forward.",
    icon: LifeBuoy,
  },
  {
    title: "Teams getting ready",
    description:
      "Agency leaders who want their team ready for HCSIS, orientation, and day-one service delivery.",
    icon: Users,
  },
  {
    title: "Individuals",
    description:
      "Any person with a work authorization ready to work with the state as an individual provider.",
    icon: UserCheck,
  },
];

const servicesList = [
  {
    step: 1,
    title: "Readiness Assessment",
    description:
      "We review where your agency stands today — services, staffing, policies, and documentation — and give you a clear, honest picture of what is ready and what needs attention before you apply.",
    icon: ClipboardCheck,
  },
  {
    step: 2,
    title: "Application Guidance, Step by Step",
    description:
      "We walk with you through the MassHealth provider application from start to submission: what each section is really asking, what to prepare, and how to present your agency clearly and completely.",
    icon: FileCheck2,
  },
  {
    step: 3,
    title: "Document & Policy Preparation",
    description:
      "Policies, procedures, and supporting documents are where many applications slow down. Our legal team and experts help you navigate, organize, and prepare what MassHealth expects, so your submission is clean and consistent.",
    icon: FileText,
  },
  {
    step: 4,
    title: "HCSIS & Virtual Gateway Setup",
    description:
      "Approval is not the finish line. We guide you through getting your HCSIS and Virtual Gateway access in place, so your team can actually receive authorizations and serve waiver clients.",
    icon: Laptop,
  },
  {
    step: 5,
    title: "Provider Orientation Preparation",
    description:
      "We prepare you for provider orientation — what to expect, what to bring, and how to set up your internal processes so you are ready to deliver services as soon as you are cleared.",
    icon: Award,
  },
  {
    step: 6,
    title: "After Approval: Ready to Serve",
    description:
      "From your first referral to your first visit, we help you think through scheduling, documentation, compliance habits, and billing readiness — the practical systems that turn approval into a working, growing service.",
    icon: Rocket,
  },
];

const processSteps = [
  {
    step: 1,
    title: "Free discovery call",
    description:
      "Tell us about your agency and your goals. We listen first, then tell you honestly how we can help.",
    icon: PhoneCall,
  },
  {
    step: 2,
    title: "Readiness review & roadmap",
    description:
      "We review your readiness and map out your personal route to approval, with clear priorities.",
    icon: Compass,
  },
  {
    step: 3,
    title: "Guided preparation",
    description:
      "We work through your application and documents together, step by step, until you are ready to submit with confidence.",
    icon: FileCheck2,
  },
  {
    step: 4,
    title: "Approval to first client",
    description:
      "HCSIS access, orientation, and your first-client readiness — we stay with you until you are serving.",
    icon: BadgeCheck,
  },
];

const whyAkirapaPoints = [
  {
    title: "We have done it ourselves.",
    description:
      "We are state providers, and we have helped numerous agencies and individuals to successfully secure contracts with MassHealth, MassAbility, and DDS, approved to provide Adult Companion, Home Health Aide, Homemaker, and Personal Care services — and our caregivers are already serving families in Middlesex County, the Boston area, and Springfield.",
  },
  {
    title: "We know the full journey.",
    description:
      "We completed HCSIS access and provider orientation and moved from approval to active service — so our guidance covers the whole journey, not just the paperwork.",
  },
  {
    title: "We speak your language.",
    description:
      "No jargon, no intimidation. We explain every step in plain language and treat your agency's success like our own.",
  },
  {
    title: "We are local.",
    description:
      "As a fellow Massachusetts agency with offices in Burlington and Springfield, we understand the local landscape your business operates in.",
  },
];

const engagementOptions = [
  {
    eyebrow: "Discovery",
    title: "Free Discovery Call",
    highlightLabel: "Free",
    subLabel: "No obligation",
    description:
      "A friendly, no-obligation conversation about your agency and your goals. Leave with clarity on your next step — whether you work with us or not.",
    bullets: [
      "Understand your eligibility & best programs",
      "Get honest answers to your questions",
      "Leave with clarity on your next step",
    ],
    cta: "Book Free Call",
    featured: false,
    interestValue: "Free Discovery Call",
  },
  {
    eyebrow: "Full Partnership",
    title: "End-to-End Guidance",
    highlightLabel: "Tailored",
    subLabel: "Complete journey",
    description:
      "Our full partnership: readiness, application, HCSIS, orientation, and first-client readiness — guided at every step until you are serving.",
    bullets: [
      "Readiness review & personalized roadmap",
      "Application, policy & document guidance",
      "HCSIS & Virtual Gateway setup support",
      "Orientation & first-client readiness",
    ],
    cta: "Get Started",
    featured: true,
    badge: "Most Comprehensive",
    interestValue: "End-to-End Guidance",
  },
  {
    eyebrow: "Review",
    title: "Application Review",
    highlightLabel: "Focused",
    subLabel: "Correction plan",
    description:
      "Already preparing or submitted? We review your application and documents, flag gaps and risks, and give you a practical correction plan.",
    bullets: [
      "Gap & risk review of your submission",
      "Document & policy alignment feedback",
      "Practical step-by-step correction plan",
    ],
    cta: "Request Review",
    featured: false,
    interestValue: "Application Review",
  },
];

const faqs = [
  {
    question: "How long does it take to become a MassHealth provider?",
    answer:
      "Timelines vary depending on your agency's readiness and MassHealth's review. What we can control together is submitting a complete, well-prepared application the first time — that is where most delays are won or lost.",
  },
  {
    question: "Can you guarantee our approval?",
    answer:
      "No consultant honestly can — approval decisions rest with MassHealth. What we guarantee is thorough preparation, honest feedback, and guidance based on real, recent experience, so you give your application its best possible chance.",
  },
  {
    question: "We are a brand-new agency. Can you still help?",
    answer:
      "Yes. In fact, starting with the end in mind saves time and money. We will help you build your agency on a foundation that is ready for MassHealth from day one.",
  },
  {
    question: "Which services can we apply to provide?",
    answer:
      "That depends on your agency's capacity and the services, but there are thousands of state programs for which providers are needed in Massachusetts and other states at large. During your discovery call, we will talk through the options — such as Adult Companion, Home Health Aide, Homemaker, Personal Care, Housing Search and Transition Assistance (TA), Personal Care Management (PCM), Independent Support — and what fits your agency best.",
  },
  {
    question: "Do you only help agencies in Massachusetts?",
    answer:
      "Our consultancy focuses on Massachusetts and other states in New England where our direct experience lies. If you are outside Massachusetts, call us, and we will tell you honestly whether we can help.",
  },
  {
    question: "What do we need to get started?",
    answer:
      "Just your story. Book a free discovery call, tell us about your agency, and we will map out the rest together.",
  },
];

const consultancySchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://akirapahomecareus.com/services/consultancy#service",
  name: "MassHealth, MassAbility, DDS and Federal Provider Enrollment Consultancy",
  serviceType: "Healthcare Agency Provider Enrollment Consultancy",
  description:
    "Akirapa Home Care helps Massachusetts home care agencies and individuals become MassHealth providers with confidence — application guidance, HCSIS setup, provider orientation preparation, and step-by-step support.",
  provider: {
    "@type": ["MedicalBusiness", "MedicalOrganization", "LocalBusiness"],
    "@id": "https://akirapahomecareus.com/#organization",
    name: "Akirapa Home Care",
    url: "https://akirapahomecareus.com/",
    telephone: "+1 781-226-9910",
    email: "info@akirapahomecareus.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "281 Cambridge Street",
      addressLocality: "Burlington",
      addressRegion: "MA",
      postalCode: "01803",
      addressCountry: "US",
    },
  },
  areaServed: [
    { "@type": "State", name: "Massachusetts" },
    { "@type": "AdministrativeArea", name: "New England" },
  ],
};

export default function Consultancy() {
  const { toast } = useToast();
  const { sendMessage } = useData();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isPosterOpen, setIsPosterOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    agencyName: "",
    phone: "",
    email: "",
    stage: "New Agency",
    option: "Free Discovery Call",
    message: "",
  });

  useEffect(() => {
    if (!isPosterOpen && !isBookingOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPosterOpen(false);
        setIsBookingOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPosterOpen, isBookingOpen]);

  const openBookingModal = (selectedOption = "Free Discovery Call") => {
    setSubmitted(false);
    setFormData((prev) => ({ ...prev, option: selectedOption }));
    setIsBookingOpen(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await sendMessage({
        full_name: formData.fullName.trim(),
        email: formData.email.trim(),
        subject: `Agency Consultancy — ${formData.option}`,
        content: [
          `Engagement Option: ${formData.option}`,
          `Stage / Profile: ${formData.stage}`,
          `Agency / Organization: ${formData.agencyName || "N/A"}`,
          `Phone / WhatsApp: ${formData.phone}`,
          "",
          "Notes:",
          formData.message || "Requesting a free discovery call.",
        ].join("\n"),
      });
      setSubmitted(true);
      toast({
        title: "Discovery Call Request Received!",
        description:
          "Our consultancy team will reach out promptly to schedule your conversation.",
      });
    } catch {
      toast({
        title: "Could not send request",
        description: "Please call us directly at 781-226-9910.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="MassHealth, Massability, DDS and Federal Provider Enrollment Consultancy for Home Care Agencies | Akirapa Home Care"
        description="Akirapa Home Care helps Massachusetts home care agencies and individuals become MassHealth providers with confidence — application guidance, HCSIS setup, provider orientation preparation, and step-by-step support from a team that has done it. Book a free discovery call: 781-226-9910."
        keywords="MassHealth provider enrollment consultancy, home care agency consultancy Massachusetts, MassAbility provider enrollment, DDS provider consultancy MA, HCSIS setup guidance, Virtual Gateway access support, provider orientation preparation, Akirapa Home Care consultancy"
        path="/services/consultancy"
        image={`https://akirapahomecareus.com${HERO_IMAGE}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Consultancy", path: "/services/consultancy" },
        ]}
        faqs={faqs}
        schemaExtra={[consultancySchema]}
      />

      {/* ───────────────────────── HERO SECTION ───────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#faf7fd] to-[#f0fbfa] pt-10 pb-14 lg:pt-14 lg:pb-20">
        {/* Soft decorative organic shapes mirroring the mockup */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#76248a]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#40ddd3]/15 blur-3xl" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          className="pointer-events-none absolute bottom-0 left-0 w-full h-20 opacity-40"
          preserveAspectRatio="none"
        >
          <path
            d="M0,96 C320,160 640,20 960,96 C1200,152 1340,80 1440,60 L1440,160 L0,160 Z"
            fill="#e9f7f6"
          />
        </svg>

        <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#40ddd3]/60 bg-[#e6faf8] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#0f766e] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#14b8a6]" />
                Agency Consultancy
              </span>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.12] text-[#3f0e56]">
                Become a MassHealth Provider —{" "}
                <span className="text-[#0f766e]">Without the Guesswork</span>
              </h1>

              <div className="space-y-3.5 text-sm sm:text-base text-gray-600 leading-relaxed font-medium">
                <p>
                  You started your home care agency to serve families. Becoming a
                  MassHealth state provider opens the door to more clients,
                  steadier referrals, and a stronger business — but the
                  application process can feel long, confusing, and lonely.
                </p>
                <p>
                  We know, because we have walked this road ourselves. Akirapa
                  Home Care is an approved MassHealth provider, and today our
                  caregivers are already serving families across Massachusetts.
                  We proudly help fellow agency owners navigate the same journey —
                  smoothly, confidently, and without costly mistakes.
                </p>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal("Free Discovery Call")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6d365] via-[#f0bc42] to-[#d99f26] px-7 py-3.5 text-sm font-black text-[#2e0744] shadow-[0_10px_24px_-6px_rgba(217,159,38,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_rgba(217,159,38,0.7)] active:scale-95"
                >
                  <span>Book a Free Discovery Call</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="tel:+17812269910"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#76248a]/30 bg-white px-6 py-3.5 text-sm font-extrabold text-[#4c1163] shadow-sm transition-all duration-300 hover:border-[#76248a] hover:bg-purple-50"
                >
                  <Phone className="h-4 w-4 text-[#76248a]" />
                  <span>Call 781-226-9910</span>
                </a>
              </div>

              {/* Mini Trust Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-purple-100">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6faf8] text-[#0f766e]">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-black text-[#3f0e56]">
                      MassHealth
                    </div>
                    <div className="text-[11px] font-medium text-gray-500">
                      Focused Expertise
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-[#76248a]">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-black text-[#3f0e56]">
                      State Approved
                    </div>
                    <div className="text-[11px] font-medium text-gray-500">
                      MassHealth, MassAbility &amp; DDS
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-xs font-black text-[#3f0e56]">
                      Free
                    </div>
                    <div className="text-[11px] font-medium text-gray-500">
                      Discovery Call
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-6 relative">
              <div className="pointer-events-none absolute -top-5 -right-5 h-32 w-32 rounded-[2rem] bg-gradient-to-br from-[#76248a]/25 to-[#40ddd3]/30 blur-lg" />
              <div className="pointer-events-none absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-[#40ddd3]/30 blur-xl" />

              <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_24px_60px_-15px_rgba(76,17,99,0.28)] bg-purple-50">
                <img
                  src={HERO_IMAGE}
                  alt="Akirapa Home Care consultancy partners shaking hands in a bright modern office"
                  className="w-full h-[320px] sm:h-[420px] lg:h-[450px] object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3f0e56]/25 via-transparent to-transparent" />
              </div>

              {/* Floating Approved Badge */}
              <div className="absolute -bottom-5 left-4 sm:left-6 z-20 flex flex-col items-center rounded-2xl border border-purple-100 bg-white px-5 py-3.5 shadow-[0_18px_38px_-10px_rgba(46,7,68,0.25)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e6faf8] text-[#0f766e] mb-1.5">
                  <BadgeCheck className="h-6 w-6" />
                </span>
                <div className="text-xs font-black text-[#3f0e56]">
                  Approved
                </div>
                <div className="text-[10px] font-bold text-gray-500 whitespace-nowrap">
                  MassHealth Provider
                </div>
                <div className="mt-1 flex items-center gap-0.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── TRUST STRIP ───────────────────────── */}
      <div className="relative z-10 bg-gradient-to-r from-[#3f0e56] via-[#561868] to-[#3f0e56] text-white border-y border-[#76248a]/60">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-[13px] font-bold tracking-wide">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#40ddd3]" />
            Approved MassHealth Provider
          </span>
          <span className="hidden md:inline text-white/30">•</span>
          <span className="inline-flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-[#40ddd3]" />
            HCSIS &amp; Orientation Completed
          </span>
          <span className="hidden md:inline text-white/30">•</span>
          <span className="inline-flex items-center gap-2">
            <Heart className="h-4 w-4 text-[#40ddd3]" />
            Already Serving Families
          </span>
          <span className="hidden md:inline text-white/30">•</span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#40ddd3]" />
            Burlington &amp; Springfield
          </span>
        </div>
      </div>

      {/* ───────────────────────── THE CHALLENGE ───────────────────────── */}
      <section className="relative py-16 md:py-24 bg-white overflow-hidden">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Visible Resource Photo: Guidance Session */}
            <div className="lg:col-span-5 order-2 lg:order-1 relative">
              <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#76248a]/15 via-transparent to-[#40ddd3]/25 blur-lg" />
              <div className="relative rounded-3xl overflow-hidden border-2 border-purple-100 shadow-2xl bg-white">
                <img
                  src={GUIDANCE_IMAGE}
                  alt="Consultant guiding a home care agency owner through MassHealth enrollment checklist and laptop roadmap"
                  className="w-full h-[300px] sm:h-[380px] object-cover object-center"
                />
                <div className="p-4 bg-white border-t border-purple-50 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e6faf8] text-[#0f766e]">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <div className="text-left leading-tight">
                      <div className="text-xs font-black text-[#3f0e56]">
                        Clear Roadmap &amp; Checklists
                      </div>
                      <div className="text-[11px] font-medium text-gray-500">
                        Step-by-step preparation together
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Challenge Copy */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5 text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#561868]">
                The Challenge
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3f0e56] tracking-tight leading-tight">
                The Process Is Doable.{" "}
                <span className="text-[#0f766e]">
                  Doing It Alone Is the Hard Part.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
                Many good agencies stall — not because they are not ready to
                provide care, but because the path to approval is unclear:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {challengeQuestions.map((question, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-gradient-to-br from-[#faf7fd] to-white p-4 shadow-sm hover:border-[#40ddd3] transition-colors"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e6faf8] text-[#0f766e] text-xs font-black mt-0.5">
                      ?
                    </span>
                    <p className="text-xs sm:text-[13.5px] font-bold text-[#3f0e56] leading-snug">
                      {question}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border-l-4 border-[#0f766e] bg-[#f0fbfa] p-4 sm:p-5 space-y-1.5">
                <p className="text-sm font-extrabold text-[#3f0e56]">
                  One missing detail can send your application back and cost you
                  months.
                </p>
                <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                  You do not have to figure this out by trial and error. Learn
                  from an agency that has just completed the journey and is
                  already serving clients as a state provider.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── WHO WE HELP ───────────────────────── */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white via-[#faf9fd] to-[#f4eef9] border-t border-purple-50">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3f0e56] tracking-tight">
              Who We Help
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Wherever you are in the process, we meet you there — with honest
              guidance, practical checklists, and encouragement from people who
              understand exactly what you are going through.
            </p>
          </div>

          {/* 5 Cards — Balanced 3 + 2 grid on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {whoWeHelpItems.map((item, index) => {
              const Icon = item.icon;
              const spanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-2 lg:col-start-2"
                    : "lg:col-span-2 lg:col-start-4";
              return (
                <div
                  key={item.title}
                  className={`${spanClass} group rounded-3xl border border-purple-100/90 bg-white p-6 text-center shadow-[0_10px_30px_-14px_rgba(76,17,99,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-[#40ddd3] hover:shadow-[0_18px_36px_-14px_rgba(15,118,110,0.2)]`}
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#e6faf8] to-[#f0fbfa] text-[#0f766e] ring-4 ring-[#e6faf8]/60 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7 stroke-[1.8]" />
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-[#3f0e56] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────── HOW WE HELP (6 SERVICES) ───────────────────────── */}
      <section className="py-16 md:py-20 bg-[#f4eef9] relative overflow-hidden">
        {/* Subtle decorative background rings */}
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#40ddd3]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#76248a]/12 blur-3xl" />

        <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3f0e56] tracking-tight">
              How We Help You
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Comprehensive, hands-on support at every stage of your MassHealth
              provider enrollment journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.step}
                  className="group relative rounded-3xl border border-white bg-white p-6 pt-8 shadow-[0_12px_32px_-16px_rgba(76,17,99,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#40ddd3]/80"
                >
                  {/* Numbered Teal Corner Badge (matching mockup) */}
                  <span className="absolute -top-3 left-6 flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0f766e] text-xs font-black text-white shadow-md">
                    {service.step}
                  </span>

                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-base sm:text-lg font-black text-[#3f0e56] leading-snug group-hover:text-[#76248a] transition-colors">
                      {service.title}
                    </h3>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f0fbfa] text-[#0f766e] border border-[#40ddd3]/40">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────── OUR SIMPLE PROCESS ───────────────────────── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3f0e56] tracking-tight">
              Our Simple Process
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              A clear, proven path from your first conversation to serving your
              first MassHealth client.
            </p>
          </div>

          {/* Horizontal Connected Timeline */}
          <div className="relative">
            {/* Connecting dashed line (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 border-t-2 border-dashed border-[#40ddd3]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {processSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex flex-col items-center text-center space-y-3"
                  >
                    <div className="relative">
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white border-2 border-[#40ddd3] text-[#0f766e] shadow-[0_10px_28px_-10px_rgba(15,118,110,0.35)]">
                        <Icon className="h-8 w-8 stroke-[1.8]" />
                      </span>
                      <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#4c1163] text-xs font-black text-white ring-2 ring-white shadow">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-base font-black text-[#3f0e56] pt-1">
                      Step {item.step} — {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium max-w-[260px]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Visible Resource Photo Spotlight: Discovery Call */}
          <div className="mt-14 rounded-3xl overflow-hidden border border-purple-100 bg-gradient-to-r from-[#faf7fd] via-white to-[#f0fbfa] shadow-[0_16px_44px_-18px_rgba(76,17,99,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 h-64 sm:h-72 lg:h-full relative overflow-hidden">
                <img
                  src={DISCOVERY_IMAGE}
                  alt="Akirapa Home Care consultant smiling warmly on a free virtual discovery call"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#0f766e] shadow">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Step 1 • Free Call
                </span>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4 text-left">
                <h3 className="text-xl sm:text-2xl font-black text-[#3f0e56]">
                  Start With a Friendly, No-Pressure Discovery Call
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed font-medium">
                  Meet our consultancy team virtually or in person at our
                  Burlington or Springfield offices. Tell us where your agency
                  stands — and leave with honest, practical clarity on your next
                  steps.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openBookingModal("Free Discovery Call")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4c1163] hover:bg-[#3f0e56] px-6 py-3 text-xs sm:text-sm font-black text-white shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <span>Book Your Free Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="https://wa.me/17812269910"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0f766e]/40 bg-[#f0fbfa] hover:bg-[#e6faf8] px-5 py-3 text-xs sm:text-sm font-extrabold text-[#0f766e] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp 781-226-9910</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── WHY AKIRAPA (DEEP PURPLE BAND) ───────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2d0740] via-[#4c1163] to-[#3a0d54] text-white pt-16 pb-28 md:pt-20 md:pb-36">
        {/* Subtle background wash using guidance-session photo */}
        <img
          src={GUIDANCE_IMAGE}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.09] mix-blend-luminosity"
        />
        <div className="pointer-events-none absolute -top-24 -right-20 h-96 w-96 rounded-full bg-[#40ddd3]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#a855f7]/25 blur-3xl" />

        <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#40ddd3]">
                <Sparkles className="h-3.5 w-3.5" />
                Why Akirapa
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Why Agencies Choose Akirapa
              </h2>

              <ul className="space-y-4 pt-2">
                {whyAkirapaPoints.map((point) => (
                  <li key={point.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#40ddd3] text-[#2d0740] shadow-sm">
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <div className="text-xs sm:text-sm leading-relaxed text-white/90 font-medium">
                      <strong className="font-black text-white">
                        {point.title}
                      </strong>{" "}
                      {point.description}
                    </div>
                  </li>
                ))}
              </ul>

              <blockquote className="mt-6 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm text-sm sm:text-[15px] italic font-semibold text-[#e6faf8]">
                “Care that feels like family” is how we treat our clients — and
                it is how we treat the agencies we consult for, too.
              </blockquote>
            </div>

            {/* Right Photo Card: Serving Success */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white/90 shadow-[0_24px_56px_-12px_rgba(0,0,0,0.45)]">
                <img
                  src={SERVING_IMAGE}
                  alt="Akirapa Home Care team serving a happy Massachusetts senior at home"
                  className="w-full h-[300px] sm:h-[360px] object-cover object-center"
                />
              </div>
              {/* Floating white pill badge (matches mockup) */}
              <div className="relative sm:absolute sm:-bottom-5 sm:left-5 mt-3 sm:mt-0 inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-xl border border-purple-100">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e6faf8] text-[#0f766e]">
                  <Heart className="h-5 w-5 fill-current" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs font-black text-[#3f0e56]">
                    Care that reaches more families
                  </div>
                  <div className="text-[11px] font-semibold text-gray-500">
                    Across Massachusetts
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── WAYS TO WORK WITH US ───────────────────────── */}
      <section className="relative z-20 -mt-20 pb-16 md:pb-24">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[11px] font-black uppercase tracking-wider text-[#561868] shadow-md border border-purple-100">
              Ways to Work With Us
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {engagementOptions.map((option) => (
              <div
                key={option.title}
                className={`relative flex flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_20px_50px_-18px_rgba(46,7,68,0.22)] transition-all duration-300 hover:-translate-y-1 ${
                  option.featured
                    ? "border-[3px] border-[#4c1163] lg:-translate-y-3 ring-4 ring-[#f5c84c]/25"
                    : "border border-purple-100"
                }`}
              >
                {option.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#f6d365] to-[#d99f26] px-4 py-1 text-[11px] font-black uppercase tracking-wider text-[#2e0744] shadow-md">
                    {option.badge}
                  </span>
                )}

                <div>
                  <div className="text-[11px] font-black uppercase tracking-[0.15em] text-[#0f766e]">
                    {option.eyebrow}
                  </div>
                  <h3 className="mt-1 text-xl font-black text-[#3f0e56]">
                    {option.title}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-[#4c1163]">
                      {option.highlightLabel}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      • {option.subLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                    {option.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-purple-50 pt-4">
                    {option.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] font-semibold text-gray-700"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0f766e] mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() => openBookingModal(option.interestValue)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition-all duration-300 ${
                      option.featured
                        ? "bg-[#4c1163] hover:bg-[#3f0e56] text-white shadow-lg"
                        : "border-2 border-[#4c1163]/25 bg-white hover:border-[#4c1163] hover:bg-purple-50 text-[#4c1163]"
                    }`}
                  >
                    <span>{option.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs sm:text-sm font-medium text-gray-600 max-w-2xl mx-auto">
            Every agency is different, so consultancy is tailored to where you
            are. Contact us for a tailored quote after your{" "}
            <button
              type="button"
              onClick={() => openBookingModal("Free Discovery Call")}
              className="font-extrabold text-[#0f766e] hover:underline"
            >
              free discovery call
            </button>
            .
          </p>
        </div>
      </section>

      {/* ───────────────────────── FAQ SECTION ───────────────────────── */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-[#faf7fd] border-t border-purple-50">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#3f0e56] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-gray-600 font-medium">
              Answers to the questions we hear most from home care agency owners
              and individual providers.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? "border-[#40ddd3] bg-[#effbfa] shadow-sm"
                      : "border-purple-100 bg-white hover:border-[#40ddd3]/70"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                  >
                    <span className="text-sm sm:text-base font-black text-[#3f0e56]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? "border-[#0f766e] bg-[#0f766e] text-white rotate-180"
                          : "border-[#40ddd3] bg-white text-[#0f766e]"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-0.5 text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────── FINAL CTA & OFFICIAL FLYER ───────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#2d0740] via-[#4c1163] to-[#2b093f] text-white py-16 md:py-20">
        {/* Subtle hero photo background texture */}
        <img
          src={HERO_IMAGE}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.07] mix-blend-luminosity"
        />
        {/* Decorative gold & teal swooshes */}
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-[#f0bc42]/20 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[#40ddd3]/20 blur-3xl" />

        <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* CTA Copy */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-[#f6d365]">
                Ready to Get Started?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                Your Approval Journey Starts With{" "}
                <span className="underline decoration-[#40ddd3] decoration-4 underline-offset-4">
                  One Conversation
                </span>
              </h2>
              <p className="text-sm sm:text-base text-white/85 font-medium leading-relaxed max-w-2xl mx-auto lg:mx-0">
                You do not have to navigate the MassHealth provider process
                alone. Talk to a team that has completed the journey and is
                already serving families — and let us help your agency do the
                same.
              </p>

              {/* Contact Info Row */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm font-bold text-white/95">
                <a
                  href="tel:+17812269910"
                  className="inline-flex items-center gap-2 hover:text-[#40ddd3] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#f6d365]" />
                  <span>+1 781-226-9910 (24/7 helpline)</span>
                </a>
                <a
                  href="mailto:info@akirapahomecareus.com"
                  className="inline-flex items-center gap-2 hover:text-[#40ddd3] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#f6d365]" />
                  <span>info@akirapahomecareus.com</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#f6d365]" />
                  <span>281 Cambridge St, Burlington, MA</span>
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={() => openBookingModal("Free Discovery Call")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6d365] via-[#f0bc42] to-[#d99f26] px-7 py-3.5 text-sm font-black text-[#2e0744] shadow-xl transition-all hover:-translate-y-0.5"
                >
                  <span>Book a Free Discovery Call</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/60 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-extrabold text-white backdrop-blur-sm transition-colors"
                >
                  <span>Request Free Assessment</span>
                </Link>
              </div>
            </div>

            {/* Official Consultancy Flyer Preview (5th resource image!) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <button
                type="button"
                onClick={() => setIsPosterOpen(true)}
                className="group relative max-w-[300px] sm:max-w-[330px] rounded-3xl overflow-hidden border-2 border-[#f6d365]/60 bg-[#2d0740] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#40ddd3]"
                aria-label="Open full-size Akirapa Agency Consultancy flyer"
              >
                <img
                  src={POSTER_IMAGE}
                  alt="Akirapa Home Care Agency Consultancy — Become a MassHealth Provider Without the Guesswork"
                  className="w-full h-auto object-cover"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#2d0740]/90 px-3 py-1.5 text-[11px] font-bold text-white border border-white/25 backdrop-blur-sm group-hover:bg-[#0f766e] transition-colors">
                  <Expand className="h-3.5 w-3.5" />
                  View Flyer
                </span>
              </button>
            </div>
          </div>

          {/* Disclaimer Small Print */}
          <div className="mt-12 pt-6 border-t border-white/15">
            <p className="text-[11px] sm:text-xs text-white/65 leading-relaxed text-center max-w-4xl mx-auto font-medium">
              Akirapa Home Care consultancy provides guidance and preparation
              support based on our experience as a MassHealth provider. We are
              not a law firm and do not provide legal advice. Provider
              enrollment decisions are made solely by MassHealth (the
              Massachusetts Executive Office of Health and Human Services), and
              approval is never guaranteed.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────── FLYER LIGHTBOX MODAL ───────────────────────── */}
      {isPosterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Akirapa Home Care Consultancy Flyer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140321]/90 p-4 backdrop-blur-sm"
          onClick={() => setIsPosterOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-2xl overflow-hidden rounded-2xl border-2 border-[#f6d365]/70 bg-[#2d0740] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPosterOpen(false)}
              aria-label="Close flyer"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2d0740] shadow-lg hover:bg-[#0f766e] hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={POSTER_IMAGE}
              alt="Akirapa Home Care Agency Consultancy full-size flyer"
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}

      {/* ───────────────────────── DISCOVERY CALL BOOKING MODAL ───────────────────────── */}
      {isBookingOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book a Free Discovery Call"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140321]/80 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-purple-100 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsBookingOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 text-[#4c1163] hover:bg-purple-100 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e6faf8] text-[#0f766e]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-black text-[#3f0e56]">
                  You&apos;re All Set!
                </h3>
                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Our
                  consultancy team received your{" "}
                  <strong>{formData.option}</strong> request and will follow up
                  shortly. For immediate help, call{" "}
                  <a
                    href="tel:+17812269910"
                    className="font-bold text-[#0f766e] hover:underline"
                  >
                    781-226-9910
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="rounded-full bg-[#4c1163] px-6 py-2.5 text-sm font-black text-white hover:bg-[#3f0e56]"
                >
                  Back to Consultancy
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6faf8] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#0f766e]">
                    {formData.option}
                  </span>
                  <h3 className="mt-2 text-2xl font-black text-[#3f0e56]">
                    Book a Free Discovery Call
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 font-medium mt-1">
                    Tell us a little about your agency or goal. No obligation —
                    just clear, honest next steps.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                      Agency Name
                    </label>
                    <input
                      type="text"
                      value={formData.agencyName}
                      onChange={(e) =>
                        setFormData({ ...formData, agencyName: e.target.value })
                      }
                      placeholder="Optional"
                      className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="(781) 555-0123"
                      className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@agency.com"
                      className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                    Which best describes you?
                  </label>
                  <select
                    value={formData.stage}
                    onChange={(e) =>
                      setFormData({ ...formData, stage: e.target.value })
                    }
                    className="w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                  >
                    <option value="New Agency">
                      New agency preparing first application
                    </option>
                    <option value="Growing Agency">
                      Growing private-pay agency adding MassHealth
                    </option>
                    <option value="Stuck Application">
                      Stuck application / correction request
                    </option>
                    <option value="Team Readiness">
                      Team getting ready for HCSIS &amp; orientation
                    </option>
                    <option value="Individual Provider">
                      Individual provider with work authorization
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f0e56] mb-1">
                    How can we help?
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Share a quick note about your goals or timeline..."
                    className="w-full rounded-xl border border-purple-200 px-3.5 py-2.5 text-sm focus:border-[#0f766e] focus:outline-none focus:ring-2 focus:ring-[#40ddd3]/40"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f6d365] via-[#f0bc42] to-[#d99f26] px-6 py-3.5 text-sm font-black text-[#2e0744] shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60"
                >
                  <span>
                    {submitting ? "Sending Request..." : "Request Free Call"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
