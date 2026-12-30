import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { careServices } from "@/data/careServices";
import { testimonials } from "@/data/testimonials";
import { leaders } from "@/data/leadership";
import { BurlingtonCareQuestions } from "@/components/BurlingtonCareQuestions";
import { GoogleReviewsCarousel } from "@/components/GoogleReviewsCarousel";
import { StateApprovalShowcase } from "@/components/StateApprovalShowcase";
import { massachusettsLocations } from "@/data/massachusettsLocations";

const heroHeadlineWords = ["In-Home", "Senior", "Care", "in", "Burlington,", "MA"];

const heroHeadlineContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const heroHeadlineWordVariants = {
  hidden: {
    y: "115%",
    opacity: 0,
    rotateZ: 3,
    filter: "blur(8px)",
  },
  visible: {
    y: "0%",
    opacity: 1,
    rotateZ: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const heroSlides = [
  {
    id: 1,
    title: "Concierge In-Home Care. Sophisticated Clinical Management.",
    subtitle: "Managed securely via the AkiVault System, providing real-time documentation, automated Electronic Visit Verification (EVV), and an exclusive, fully encrypted 24/7 client family portal.",
    bgImage: "/CARE GIVER  (4).jpg"
  },
  {
    id: 2,
    title: "Elite Private-Duty Care Management Powered by Secured Infrastructure.",
    subtitle: "Premium in-home care designed for discerning families and institutional payers. Advanced technology meets exceptional clinical expertise at your convenience.",
    bgImage: "/CARE GIVER  (16).jpg"
  }
];

const whyChooseCards = [
  {
    icon: "fa-user-doctor",
    title: "Daily care experts",
    description: "We specialize in around the clock care to help seniors live well at home.",
    bg: "bg-[#6b1d6f]"
  },
  {
    icon: "fa-headset",
    title: "Available 24/7",
    description: "We are available 24 hours a day to provide your loved one with a caregiver.",
    bg: "bg-[#aa2a78]"
  },
  {
    icon: "fa-wheelchair",
    title: "Balanced care",
    description: "Our unique approach to care promotes healthy mind, body and spirit.",
    bg: "bg-[#e03b4e]"
  },
  {
    icon: "fa-heart-pulse",
    title: "High caliber caregivers",
    description: "We typically hire only 1 in 25 applicants and provide ongoing training.",
    bg: "bg-[#f29807]"
  },
  {
    icon: "fa-gem",
    title: "Peace of mind",
    description: "Independent industry surveys place our client satisfaction rate at 97%.",
    bg: "bg-[#65b741]"
  },
  {
    icon: "fa-user-shield",
    title: "A trusted partner",
    description: "Akirapa Home Care is the trusted referral choice for elder care professionals.",
    bg: "bg-[#23509e]"
  },
  {
    icon: "fa-flask",
    title: "Cognitive therapeutics",
    description: "Fun yet effective activities designed by experts to keep aging minds sharp.",
    bg: "bg-[#1b99a4]"
  },
  {
    icon: "fa-file-contract",
    title: "No long term contract",
    description: "Use our services only as long as you're 100% satisfied.",
    bg: "bg-[#158d88]"
  }
];

const technologyPillars = [
  {
    icon: "fa-triangle-exclamation",
    title: "Instant Red-Flag Safeguards",
    description:
      "Any concerning welfare check response instantly triggers high-priority alerts to Care Coordinators and family members.",
    badge: "Real-Time Protection",
  },
  {
    icon: "fa-shield-halved",
    title: "HIPAA Family Portal & Messaging",
    description:
      "Encrypted messaging and real-time activity feeds keep family members informed of shift completions, vitals, and caregiver updates.",
    badge: "Family Transparency",
  },
  {
    icon: "fa-file-shield",
    title: "Immutable Compliance & Audits",
    description:
      "Complete timestamped audit logging tracks every shift modification, location override, and coordinator review for total compliance.",
    badge: "Regulatory Standard",
  },
  {
    icon: "fa-user-group",
    title: "Smart Care Pod Allocation",
    description:
      "Algorithmically assigns primary and backup caregivers to form consistent Care Pods, ensuring clients never receive a stranger at their door.",
    badge: "Care Continuity",
  },
  {
    icon: "fa-clipboard-check",
    title: "8-Point Welfare Diagnostics",
    description:
      "Standardized end-of-shift questions track appetite drops, medication compliance, mood shifts, fall risks, and pain levels in real time.",
    badge: "Clinical Intelligence",
  },
  {
    icon: "fa-location-dot",
    title: "GPS-Verified EVV & Geofencing",
    description:
      "Automated Electronic Visit Verification confirms caregivers are physically on site before clocking in, preventing shift fraud and ensuring punctuality.",
    badge: "Verification Engine",
  },
];

const homepageFaqs = [
  {
    question: "How flexible are Akirapa Home Care's schedules in Massachusetts?",
    answer: "Akirapa Home Care offers flexible hourly visits, daily routines, live-in support, and 24/7 care tailored to whether your loved one needs companionship, certified personal care (ADLs), or specialized dementia care — with zero long-term contracts."
  },
  {
    question: "What Massachusetts cities and communities does Akirapa Home Care serve?",
    answer: "Akirapa Home Care is headquartered at 281 Cambridge Street in Burlington, MA and serves families throughout Middlesex County (Burlington, Lexington, Bedford, Woburn, Billerica, Winchester, Arlington, Belmont, Concord, Waltham, Newton), Greater Boston, the North Shore, and MetroWest Massachusetts."
  },
  {
    question: "How does Akirapa Home Care guarantee caregiver reliability and safety?",
    answer: "Every caregiver at Akirapa Home Care undergoes rigorous multi-state criminal background checks, reference verifications, and clinical assessments (we hire only 1 in 25 applicants). Every shift is tracked through our proprietary AkiVault™ system with GPS-verified Electronic Visit Verification (EVV), mandatory 8-point welfare checks, and real-time alerts to families."
  },
  {
    question: "Does Akirapa Home Care require long-term contracts?",
    answer: "No. We believe families should remain in total control of their care. Akirapa Home Care operates on a strict zero-contract model: you can start, adjust, pause, or end services anytime with zero long-term lock-in."
  },
  {
    question: "How quickly can home care services begin for an urgent hospital discharge in MA?",
    answer: "Our clinical care coordinators are available 24/7 at +1 781-226-9910. In urgent situations, such as a hospital or rehab discharge from Lahey Hospital & Medical Center, Winchester Hospital, or Boston-area medical centers, we can initiate care within 24 to 48 hours."
  },
  {
    question: "What is the difference between companion care and personal care?",
    answer: "Companion care provides friendly social engagement, light housekeeping, meal preparation, and transportation without direct physical contact. Personal care involves certified nursing assistants (CNAs) or home health aides providing direct assistance with activities of daily living (ADLs) such as bathing, dressing, grooming, incontinence care, and mobility transfer."
  },
  {
    question: "Where can I find the best home care services in Massachusetts?",
    answer: "For reliable, compassionate, and dependable home care solutions, Akirapa Home Care provides comprehensive care throughout Massachusetts. Headquartered at 281 Cambridge Street, Burlington, MA 01803, our licensed nurses and trained caregivers deliver personalized 24/7 in-home assistance, private-duty nursing, companionship, and specialized memory support."
  },
  {
    question: "Where can I get dependable and reliable non-emergency medical transportation (NEMT) in Massachusetts?",
    answer: "Akirapa Home Care provides reliable and 24/7 available non-emergency medical transportation (NEMT) across Massachusetts. We provide door to door escort accompaniment for medical appointments, surgeries, dialysis sessions, everyday community needs, wheelchair assistance, staircase assistance, and stretcher services."
  },
  {
    question: "Is it possible to get both home care service and transportation from the same agency?",
    answer: "Yes, Akirapa Home Care offers an integrated approach to care and support. Instead of coordinating multiple providers, families can access in home care, private duty nursing, and medical transportation through a single trusted partner."
  },
  {
    question: "Does your non-emergency medical transportation provide escort facilities and wheelchair access?",
    answer: "Yes, Akirapa Home Care provides door-to-door escort facilities along with same-day booking for wheelchair-accessible vehicles, staircase assistance, and stretcher transportation services."
  },
  {
    question: "What healthcare staffing solutions and caregiver training programs are available?",
    answer: "Akirapa Home Care connects healthcare organizations with qualified professionals, including Certified Nursing Assistants (CNAs), Home Health Aides (HHAs), Licensed Practical Nurses (LPNs), Registered Nurses (RNs), Certified Medical Assistants, Behavioral Health Technicians, Phlebotomy Technicians, and support staff. Additionally, we provide state-approved CNA/HHA education pathways and American Heart Association (AHA) CPR and BLS training."
  }
];

const Index = () => {
  const { toast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const [reviewAuthor, setReviewAuthor] = useState("");
  const [reviewRelation, setReviewRelation] = useState("");
  const [reviewLocation, setReviewLocation] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const handleTestimonialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitted(true);
    toast({
      title: "Testimonial Submitted!",
      description: "Thank you for sharing your feedback with Akirapa Home Care.",
    });
  };

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const slide = heroSlides[currentSlide];

  return (
    <Layout>
      <SEO
        title="Akirapa Home Care | In-Home Senior Care in Massachusetts"
        description="Akirapa Home Care provides licensed, compassionate in-home care in Burlington & across Massachusetts. 24/7 care, CNAs, Alzheimer's support. Call +1 781-226-9910."
        keywords="Akirapa Home Care, home care Massachusetts, senior care Burlington MA, in-home care MA, 24-hour home care Massachusetts, Alzheimer's care MA, dementia home care, respite care Burlington MA, caregiver Burlington MA, elder care Middlesex County, home health aide MA"
        path="/"
        faqs={homepageFaqs}
      />

      {/* Enhanced Hero Section with Seamless Photographic Gradient Blend */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative pt-8 pb-20 sm:pt-24 sm:pb-24 md:pt-32 md:pb-28 lg:pt-36 lg:pb-32 bg-white text-gray-900 overflow-hidden border-b border-gray-100 min-h-[460px] sm:min-h-[580px] md:min-h-[660px] flex items-start sm:items-center"
      >
        {/* Animated Background Landscape Images with Smooth Zoom Effect & Living Canvas */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((item, index) => (
            <img
              key={item.id}
              src={item.bgImage}
              alt="Hero Caregiver Background"
              className={`absolute inset-0 w-full h-full object-cover object-[70%_center] md:object-right transition-all duration-1000 ease-in-out transform ${
                index === currentSlide
                  ? "opacity-100 scale-100 z-0 animate-ken-burns"
                  : "opacity-0 scale-105 -z-10"
              }`}
            />
          ))}

          {/* Dynamic Living Aurora Ambient Glows */}
          <div className="absolute top-1/4 -right-10 w-96 h-96 rounded-full bg-[#76248a]/20 blur-3xl pointer-events-none animate-aurora" />
          <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-[#40ddd3]/20 blur-3xl pointer-events-none animate-aurora [animation-delay:4s]" />

          {/* Seamless directional gradient: crisp white backing on the left where typography sits, gently feathering into the natural image on the right */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-white via-white/95 via-35% md:via-white/90 md:via-48% lg:via-white/85 lg:via-52% to-transparent" />
          {/* Subtle mobile overlay for crystal-clear readability on small portrait screens */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-white/95 via-white/85 to-white/40 md:hidden" />
          {/* Smooth bottom feathering to naturally transition into the helpline banner below */}
          <div className="absolute bottom-0 inset-x-0 h-24 z-10 pointer-events-none bg-gradient-to-t from-white via-white/60 to-transparent" />
        </div>

        {/* Floating Glassmorphic Verification Badge on Hero Caregiver */}
        <div className="hidden lg:flex absolute right-12 bottom-28 z-20 items-center gap-3 floating-photo-badge py-2.5 px-4 rounded-2xl animate-float-bob">
          <div className="w-10 h-10 rounded-xl bg-[#76248a] text-white flex items-center justify-center font-black text-sm shadow-md">
            <i className="fa-solid fa-user-shield text-[#40ddd3] text-base"></i>
          </div>
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-900">EVV-GPS Active</span>
            </div>
            <span className="text-[10px] text-gray-600 font-semibold">100% Background-Checked Care</span>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 sm:bottom-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? "w-8 bg-[#76248a]"
                  : "w-2.5 bg-gray-400/80 hover:bg-[#76248a]/70"
              }`}
            />
          ))}
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <div className="max-w-2xl lg:max-w-3xl space-y-6 text-left">
            <div className="space-y-4">
              <motion.h1
                variants={shouldReduceMotion ? undefined : heroHeadlineContainerVariants}
                initial={shouldReduceMotion ? false : "hidden"}
                animate="visible"
                className="text-4xl lg:text-5xl font-black text-[#76248a] tracking-tight leading-[1.15] text-left"
              >
                {heroHeadlineWords.map((word, index) => (
                  <span key={word}>
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              y: [0, -10, 0],
                              scale: [1, 1.06, 1],
                              rotateZ: [0, -1.8, 0],
                              opacity: [1, 0.82, 1],
                            }
                      }
                      transition={
                        shouldReduceMotion
                          ? undefined
                          : {
                              duration: 1.4,
                              ease: [0.45, 0, 0.55, 1],
                              repeat: Infinity,
                              repeatDelay: 2.0,
                              delay: 1.1 + index * 0.2,
                            }
                      }
                      className="inline-block will-change-transform origin-bottom"
                    >
                      <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                        <motion.span
                          variants={shouldReduceMotion ? undefined : heroHeadlineWordVariants}
                          className="inline-block will-change-transform origin-bottom-left"
                        >
                          {word}
                        </motion.span>
                      </span>
                    </motion.span>
                    {index < heroHeadlineWords.length - 1 ? " " : null}
                  </span>
                ))}
              </motion.h1>
              <p className="text-xs sm:text-sm font-bold text-gray-500 -mt-2 text-left">
                Akirapa Home Care · Concierge Home Care Serving Greater Boston
              </p>

              <div key={slide.id} className="space-y-4 transition-all duration-700 ease-in-out animate-fadeIn">
                <p className="text-base sm:text-lg lg:text-xl font-bold text-[#561868] text-left animate-word-fade">
                  {slide.title}
                </p>

                <p className="text-sm sm:text-base lg:text-lg text-gray-700 font-medium leading-relaxed max-w-2xl text-left animate-word-fade [animation-delay:150ms]">
                  {slide.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-start items-stretch sm:items-center pt-2">
              <Button asChild size="lg" className="w-full sm:w-auto bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold text-sm sm:text-base h-12 sm:h-14 px-6 sm:px-8 rounded-xl shadow-lg shadow-[#40ddd3]/20 border-none transition-all duration-300 hover:scale-105 active:scale-95 button-shimmer">
                <Link to="/contact">Free In-Home Assessment</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/90 hover:bg-white border-2 border-[#76248a] text-[#76248a] font-bold text-sm sm:text-base h-12 sm:h-14 px-6 sm:px-8 rounded-xl shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm">
                <Link to="/services">View Care Services</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white/90 hover:bg-white border-2 border-gray-300 text-gray-700 font-bold text-sm sm:text-base h-12 sm:h-14 px-6 sm:px-8 rounded-xl shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-300 backdrop-blur-sm">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 font-medium text-left pt-1">
              Not ready to talk yet?{" "}
              <Link to="/blog" className="text-[#76248a] font-bold hover:underline">
                Read our Senior Care Planning Guide →
              </Link>
            </p>

            <div className="pt-4 sm:pt-6 border-t border-gray-300/70 flex flex-wrap justify-start gap-x-5 gap-y-2.5 sm:gap-7 text-xs sm:text-sm font-bold text-gray-700">
              <div className="flex items-center gap-2 group transition-transform duration-200 hover:translate-x-1">
                <i className="fa-solid fa-circle-check text-[#0d9488] text-base group-hover:scale-125 transition-transform"></i>
                <span>Licensed Caregivers</span>
              </div>
              <div className="flex items-center gap-2 group transition-transform duration-200 hover:translate-x-1">
                <i className="fa-solid fa-circle-check text-[#0d9488] text-base group-hover:scale-125 transition-transform"></i>
                <span>24/7 Premium Support</span>
              </div>
              <div className="flex items-center gap-2 group transition-transform duration-200 hover:translate-x-1">
                <i className="fa-solid fa-circle-check text-[#0d9488] text-base group-hover:scale-125 transition-transform"></i>
                <span>Burlington & Greater Boston</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State Approved MassHealth Provider — Featured Showcase Immediately After Hero */}
      <StateApprovalShowcase />

      {/* High Impact Helpline Callout Banner */}
      <section className="bg-gray-50/80 pt-10 pb-4">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-xl border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 relative z-20 card-hover-pro card-shine group">
            <div className="flex items-center gap-3 sm:gap-4 text-center sm:text-left flex-col sm:flex-row">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-[#76248a] text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <i className="fa-solid fa-phone-volume text-xl sm:text-2xl text-white"></i>
              </div>
              <div className="space-y-1.5 sm:space-y-1">
                <h3 className="text-lg sm:text-2xl font-black text-gray-900 group-hover:text-[#76248a] transition-colors">Need Care Right Away?</h3>
                <p className="text-gray-600 text-xs sm:text-sm max-w-xs sm:max-w-none mx-auto sm:mx-0">
                  Speak directly with our senior care coordinator in Burlington, MA.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto shrink-0">
              <a
                href="tel:+17812269910"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#76248a] hover:bg-[#561868] text-white font-extrabold px-5 sm:px-6 py-3 sm:py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-base hover:scale-105 active:scale-95 button-shimmer"
              >
                <i className="fa-solid fa-phone text-base sm:text-lg text-[#40ddd3] animate-pulse"></i>
                <span className="text-base sm:text-lg font-black text-[#40ddd3]">+1 781-226-9910</span>
              </a>

              <Button asChild size="lg" className="w-full sm:w-auto bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold text-sm sm:text-base h-12 sm:h-14 px-5 sm:px-6 rounded-2xl shadow-md button-shimmer hover:scale-105 active:scale-95 transition-all duration-300">
                <Link to="/contact">Request Immediate Callback</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Exotic Live Google Business Profile Reviews Carousel */}
      <GoogleReviewsCarousel />

      {/* Put Proof Where Families Look Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
              Verifiable Proof, Not Empty Promises
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              When an adult daughter is in crisis, she needs three things: reassurance, clear care standards, and rapid availability. We document everything we claim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: See a Real Shift Report */}
            <div className="bg-gradient-to-br from-purple-900 to-[#561868] text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col justify-between group hover:scale-[1.02] transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#40ddd3] text-gray-950 flex items-center justify-center font-bold text-lg shadow-sm">
                  <i className="fa-solid fa-file-waveform"></i>
                </div>
                <h3 className="text-xl font-black text-white">See a Real Shift Report</h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  Interactive dummy AkiVault report featuring GPS-verified clock-in, 8-point welfare check, and CNA shift notes. Never real client data.
                </p>
              </div>
              <div className="pt-6">
                <Button asChild size="sm" className="w-full bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-black text-xs h-10 rounded-xl">
                  <Link to="/sample-shift-report">Explore Sample Report</Link>
                </Button>
              </div>
            </div>

            {/* Card 2: Flexible, Contract-Free Care */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-sm flex flex-col justify-between group hover:border-[#76248a]/30 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  <i className="fa-solid fa-calendar-check"></i>
                </div>
                <h3 className="text-xl font-black text-gray-900">Flexible, Contract-Free Care</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Licensed CNAs in Burlington on your schedule. No long-term contracts. Rapid same-day and 24-hr crisis intake.
                </p>
              </div>
              <div className="pt-6">
                <Button asChild variant="outline" size="sm" className="w-full border-2 border-[#76248a] text-[#76248a] font-bold text-xs h-10 rounded-xl hover:bg-[#76248a] hover:text-white">
                  <Link to="/contact">Schedule Care Consultation</Link>
                </Button>
              </div>
            </div>

            {/* Card 3: Our Standards */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-sm flex flex-col justify-between group hover:border-[#76248a]/30 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h3 className="text-xl font-black text-gray-900">Documented Standards</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  How caregivers are verified with the MA registry, what a red flag triggers in 60s, and what GPS EVV does and does not do.
                </p>
              </div>
              <div className="pt-6">
                <Button asChild variant="outline" size="sm" className="w-full border-2 border-[#76248a] text-[#76248a] font-bold text-xs h-10 rounded-xl hover:bg-[#76248a] hover:text-white">
                  <Link to="/standards">Review Standards</Link>
                </Button>
              </div>
            </div>

            {/* Card 4: Questions to Ask */}
            <div className="bg-gray-50 rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-sm flex flex-col justify-between group hover:border-[#76248a]/30 hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                  <i className="fa-solid fa-list-check"></i>
                </div>
                <h3 className="text-xl font-black text-gray-900">10 Questions to Ask</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Fair trap questions families should ask any home care agency before signing anything, with plain-language facts.
                </p>
              </div>
              <div className="pt-6">
                <Button asChild variant="outline" size="sm" className="w-full border-2 border-[#76248a] text-[#76248a] font-bold text-xs h-10 rounded-xl hover:bg-[#76248a] hover:text-white">
                  <Link to="/questions-to-ask-a-home-care-agency">Read 10 Questions</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Technology Pillars of AkiVault Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
              AkiVault Features
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Six technological pillars ensuring security, transparency, and clinical excellence in every shift.
            </p>
            <div className="pt-4">
              <Button asChild size="lg" className="bg-[#76248a] hover:bg-[#561868] text-white font-bold text-base h-12 px-6 rounded-2xl shadow-md button-shimmer hover:scale-105 active:scale-95 transition-all duration-300">
                <Link to="/akivault">
                  Explore AkiVault Features →
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologyPillars.map((pillar, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg card-hover-pro card-shine group relative overflow-hidden"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#76248a] text-white flex items-center justify-center mb-6 shadow-md group-hover:bg-[#40ddd3] group-hover:text-gray-950 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <i className={`fa-solid ${pillar.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2 group-hover:text-[#76248a] transition-colors">{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Showcase Section with Images from Public Folder */}
      <section className="py-16 md:py-20 bg-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-10">
          {/* Main Headline */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#76248a] tracking-tight leading-tight text-left">
            Would you rather stay at home than go into a health care facility or nursing home?
          </h2>

          {/* Sub-row with Teal Line and Button */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-16 h-1 bg-[#40ddd3] rounded-full shrink-0 mt-3 hidden sm:block"></div>
              <p className="text-sm sm:text-lg text-gray-700 font-medium leading-relaxed text-left">
                Akirapa Home Care Inc provides the following home health care programs with flexible schedules tailored to your family's needs.
              </p>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold uppercase text-xs sm:text-sm h-12 sm:h-14 px-6 sm:px-8 rounded-xl shadow-md border-none shrink-0 button-shimmer hover:scale-105 active:scale-95 transition-all duration-300">
              <Link to="/services">View Care Services</Link>
            </Button>
          </div>

          {/* Mobile Swipe Cue */}
          <div className="lg:hidden flex items-center justify-between gap-3 text-xs text-[#76248a] font-bold px-1 pt-1 -mb-2">
            <span className="flex items-center gap-1.5 min-w-0">
              <i className="fa-solid fa-arrows-left-right text-[#40ddd3] animate-pulse shrink-0"></i>
              <span className="truncate">Swipe to view all 7 services</span>
            </span>
            <span className="text-[10px] bg-[#76248a] text-white px-2.5 py-1 rounded-full font-black whitespace-nowrap shrink-0 shadow-xs">7 Services</span>
          </div>

          {/* 7 Services Images Grid (Horizontal Scroll on Mobile, 7-Col Grid on Desktop) */}
          <div className="flex overflow-x-auto gap-4 sm:gap-6 pt-2 pb-4 snap-x snap-mandatory scrollbar-none no-scrollbar touch-scroll-x -mx-4 px-4 sm:-mx-12 sm:px-12 lg:grid lg:grid-cols-7 lg:gap-4 xl:gap-6 lg:mx-0 lg:px-0 lg:overflow-visible">
            {/* Service 1 */}
            <Link to="/services/companion-care" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (1).jpg"
                  alt="Companion care in Burlington, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  Flexible Hours
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Companion care in Burlington, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 2 */}
            <Link to="/services/24-hour-home-care" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (5).jpg"
                  alt="24-hour home care in Burlington, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  24/7 Dedicated
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>24-hour home care in Burlington, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 3 */}
            <Link to="/services/post-hospitalization-care" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (8).jpg"
                  alt="Post-hospitalization care in Burlington, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  RN Supervised
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Post-hospitalization care in Burlington, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 4 */}
            <Link to="/services/respite-care" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (14).jpg"
                  alt="Respite care in Lexington, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  Family Relief
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Respite care in Lexington, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 5 */}
            <Link to="/services/dementia-care" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (16).jpg"
                  alt="Dementia care in Burlington, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  Clinical Care
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Dementia care in Burlington, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 6 */}
            <Link to="/services/transportation" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (7).jpg"
                  alt="Senior transportation in Bedford, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  Door-Through-Door
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Senior transportation in Bedford, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>

            {/* Service 7 */}
            <Link to="/services/consultancy" className="group space-y-3.5 text-center w-[220px] sm:w-[250px] shrink-0 snap-start lg:w-auto lg:shrink picture-card-pro">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-all duration-500 border border-gray-100 bg-gray-50 relative picture-glaze">
                <img
                  src="/CARE GIVER  (9).jpg"
                  alt="Care consultancy in Woburn, MA"
                  className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 floating-photo-badge text-[#76248a] text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-sm z-10">
                  Care Advisory
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#76248a] group-hover:text-[#0d9488] transition-all duration-300 flex items-center justify-center gap-1.5">
                <span>Care consultancy in Woburn, MA</span>
                <i className="fa-solid fa-arrow-right text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0 text-[#0d9488]"></i>
              </h3>
            </Link>
          </div>
        </div>
      </section>

      {/* 24/7 Helpline Purple CTA Banner with 27% Opacity Background Image & Ken Burns Motion */}
      <section className="relative min-h-[320px] py-12 md:py-16 bg-[#76248a] text-white overflow-hidden flex items-center justify-center">
        {/* Background Image with Cinematic Ken Burns Motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/CARE GIVER  (10).jpg"
            alt="Akirapa Caregivers"
            className="w-full h-full object-cover opacity-[0.27] mix-blend-luminosity scale-105 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#76248a]/90 via-[#76248a]/75 to-[#561868]/90" />
          {/* Subtle Aurora orb */}
          <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-[#40ddd3]/20 blur-3xl pointer-events-none animate-aurora" />
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10 w-full">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight animate-word-fade">
            Ready to Begin Your Home Care Journey?
          </h2>
          <p className="text-white/90 text-lg sm:text-xl max-w-2xl mx-auto font-medium">
            Call our 24/7 helpline today or request a free, contract-free in-home assessment in Burlington, MA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-3 bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-black text-xl px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 button-shimmer animate-btn-pulse"
            >
              <i className="fa-solid fa-phone text-xl text-gray-950"></i>
              <span>Call Us Now</span>
            </a>
            <Button asChild variant="outline" size="lg" className="border-2 border-white bg-transparent text-white hover:bg-white/10 font-bold text-lg h-14 px-8 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95">
              <Link to="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Akirapa Home Care Section with Seamless Infinite Loop Auto-Scroll */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-100 overflow-hidden">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-10">
          {/* Section Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#76248a] tracking-tight leading-tight text-left">
            Why choose akirapa home care?
          </h2>

          {/* Sub-row with Teal Accent Line and Button */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-16 h-1 bg-[#40ddd3] rounded-full shrink-0 mt-3 hidden sm:block"></div>
              <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed text-left">
                We are committed to being your shoulder to lean on and providing honest advice for your loved one's situation during this delicate time.
              </p>
            </div>

            <Button asChild size="lg" className="bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold uppercase text-sm h-14 px-8 rounded-xl shadow-md border-none shrink-0 button-shimmer hover:scale-105 active:scale-95 transition-all duration-300">
              <a href="#testimonials">READ TESTIMONIALS</a>
            </Button>
          </div>

          {/* 8 Colorful Feature Cards Automatic Infinite Looping Marquee */}
          <div className="overflow-hidden pt-4 pb-6 -mx-6 px-6 sm:-mx-12 sm:px-12 lg:-mx-16 lg:px-16">
            <div className="animate-marquee flex gap-6">
              {[...whyChooseCards, ...whyChooseCards].map((card, idx) => (
                <div
                  key={idx}
                  className={`${card.bg} text-white p-8 rounded-2xl space-y-4 shadow-md card-hover-pro flex flex-col justify-between min-h-[250px] w-[280px] sm:w-[320px] shrink-0 group`}
                >
                  <div className="space-y-4">
                    <i className={`fa-solid ${card.icon} text-4xl text-white icon-bounce-hover`}></i>
                    <h3 className="text-xl font-bold text-white leading-tight capitalize">{card.title}</h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured 99% Satisfaction & Client Review Highlight Section */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-10">
          {/* Main Headline */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#76248a] tracking-tight leading-tight text-left">
            Our 99% client satisfaction rate is unparalleled in our field.
          </h2>

          {/* Sub-row with Teal Line and Button */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-16 h-1 bg-[#40ddd3] rounded-full shrink-0 mt-3 hidden sm:block"></div>
              <p className="text-sm sm:text-lg text-gray-700 font-medium leading-relaxed text-left">
                Read below what our clients have to say and learn more about what makes us the premier provider of in-home senior care.
              </p>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold uppercase text-xs sm:text-sm h-12 sm:h-14 px-6 sm:px-8 rounded-xl shadow-md border-none shrink-0 button-shimmer hover:scale-105 active:scale-95 transition-all duration-300">
              <a href="#submit-testimonial">WRITE REVIEW</a>
            </Button>
          </div>

          {/* Split Feature Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 min-h-[340px] sm:min-h-[380px] card-hover-pro group">
            {/* Left Card */}
            <div className="order-2 lg:order-1 lg:col-span-6 bg-[#218981] text-white p-6 sm:p-10 md:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                  Shara M.
                </h3>
                <p className="text-white/80 text-sm sm:text-lg font-normal">
                  caregiving daughter
                </p>
              </div>

              <div className="space-y-4">
                <i className="fa-solid fa-quote-left text-2xl sm:text-4xl text-[#40ddd3] transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-1"></i>
                <p className="text-white text-sm sm:text-lg font-medium leading-relaxed italic">
                  "Your help and assistance in caring for my mother has been nothing short of extraordinary. The peace of mind your team provides is priceless."
                </p>
              </div>
            </div>

            {/* Right Card */}
            <div className="order-1 lg:order-2 lg:col-span-6 relative min-h-[250px] sm:min-h-[320px] lg:min-h-full overflow-hidden picture-glaze">
              <img
                src="/CARE GIVER  (13).jpg"
                alt="Shara M. Caregiver and Mother"
                className="absolute inset-0 w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating Verified Family Badge */}
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 floating-photo-badge py-1.5 px-3 sm:py-2 sm:px-3.5 rounded-2xl animate-float-reverse z-10 flex items-center gap-2">
                <i className="fa-solid fa-circle-check text-emerald-500 text-xs sm:text-sm"></i>
                <div className="text-left">
                  <span className="text-[10px] sm:text-[11px] font-extrabold text-gray-900 block leading-tight">Verified Client Story</span>
                  <span className="text-[8px] sm:text-[9px] text-gray-500 font-medium">99% Satisfaction Benchmark</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massachusetts Communities We Serve (Local SEO & Authority Hub) */}
      <section className="py-16 md:py-20 bg-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Massachusetts Communities We Serve
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Headquartered at 281 Cambridge Street in Burlington, MA. We provide 100% Certified Nursing Assistants (CNAs), real-time GPS clock-in verification, and contract-free in-home care across these local towns:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {massachusettsLocations.map((loc) => {
              const isHQ = loc.slug === "burlington-ma";
              return (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className={`p-4 rounded-2xl border transition-all duration-200 group flex flex-col justify-between ${
                    isHQ
                      ? "bg-purple-50/70 border-[#76248a] shadow-xs hover:shadow-md"
                      : "bg-gray-50/60 hover:bg-white border-gray-200 hover:border-[#76248a]/40 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#76248a] mb-1">
                      <span>{isHQ ? "★ Headquarters" : loc.county}</span>
                      <i className="fa-solid fa-arrow-right text-[10px] opacity-0 group-hover:opacity-100 transition-opacity"></i>
                    </div>
                    <h3 className="font-extrabold text-gray-900 group-hover:text-[#76248a] transition-colors text-base">
                      {loc.cityName}, MA
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">
                      {loc.distanceFromHQ}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-[#76248a] mt-3 block">
                    View Care Options →
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/locations"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#76248a] hover:text-[#561868] hover:underline"
            >
              <span>Explore All Massachusetts Care Service Areas</span>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Service × Location Cross-Link Hub — SEO authority matrix */}
      <section className="py-14 md:py-20 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
              Explore Our 16 Care Services Across 13 Massachusetts Communities
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Whether your loved one is in Burlington, Lexington, Newton, or beyond — Akirapa delivers concierge in-home care close to home.
            </p>
          </div>

          {/* 8 featured service+location pairings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { label: "Dementia care in Burlington, MA", to: "/services/dementia-care", icon: "fa-brain" },
              { label: "Alzheimer's care in Lexington, MA", to: "/services/alzheimers-care", icon: "fa-heart-pulse" },
              { label: "24-hour home care in Newton, MA", to: "/services/24-hour-home-care", icon: "fa-clock" },
              { label: "Post-hospitalization care in Winchester, MA", to: "/services/post-hospitalization-care", icon: "fa-hospital" },
              { label: "Respite care in Concord, MA", to: "/services/respite-care", icon: "fa-hands-holding-child" },
              { label: "Personal care in Bedford, MA", to: "/services/personal-care", icon: "fa-user-nurse" },
              { label: "Companion care in Cambridge, MA", to: "/services/companion-care", icon: "fa-handshake-simple" },
              { label: "Skilled nursing in Boston, MA", to: "/services/skilled-nursing", icon: "fa-stethoscope" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-200 hover:border-[#76248a]/40 hover:shadow-md transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#76248a] text-white flex items-center justify-center shrink-0 group-hover:bg-[#561868] transition-all duration-200">
                  <i className={`fa-solid ${item.icon} text-sm`}></i>
                </div>
                <span className="text-sm font-bold text-gray-800 group-hover:text-[#76248a] transition-colors leading-tight">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>

          {/* All services + all locations two-column sub-grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto pt-4">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h3 className="text-base font-black text-[#76248a] flex items-center gap-2">
                <i className="fa-solid fa-list-check text-[#40ddd3]"></i>
                All 16 Care Services
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {[
                  { label: "Companion Care", slug: "companion-care" },
                  { label: "Skilled Nursing", slug: "skilled-nursing" },
                  { label: "Hospice Support", slug: "hospice-supportive-care" },
                  { label: "Personal Care", slug: "personal-care" },
                  { label: "Dementia Care", slug: "dementia-care" },
                  { label: "Alzheimer's Care", slug: "alzheimers-care" },
                  { label: "Respite Care", slug: "respite-care" },
                  { label: "Live-In Care", slug: "live-in-care" },
                  { label: "24-Hour Care", slug: "24-hour-home-care" },
                  { label: "Medication Assistance", slug: "medication-assistance" },
                  { label: "Meal Preparation", slug: "meal-preparation" },
                  { label: "Transportation", slug: "transportation" },
                  { label: "Homemaker Services", slug: "homemaker-services" },
                  { label: "Post-Hospital Care", slug: "post-hospitalization-care" },
                  { label: "Daily Living Activities", slug: "activities-of-daily-living" },
                  { label: "Care Consultancy", slug: "consultancy" },
                ].map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/services/${s.slug}`}
                      className="text-xs font-semibold text-gray-700 hover:text-[#76248a] hover:underline flex items-center gap-1 group"
                    >
                      <i className="fa-solid fa-angle-right text-[#40ddd3] text-[10px]"></i>
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-4">
              <h3 className="text-base font-black text-[#76248a] flex items-center gap-2">
                <i className="fa-solid fa-map-location-dot text-[#40ddd3]"></i>
                All 13 Service Areas
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {massachusettsLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      to={`/locations/${loc.slug}`}
                      className="text-xs font-semibold text-gray-700 hover:text-[#76248a] hover:underline flex items-center gap-1 group"
                    >
                      <i className="fa-solid fa-angle-right text-[#40ddd3] text-[10px]"></i>
                      {loc.cityName}, MA
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/locations"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#76248a] hover:underline pt-2"
              >
                View All Service Areas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stories of Care & Trust (Moved from About Us to Home Tab with Full Testimonials & Feedback Form) */}
      <section id="testimonials" className="py-16 md:py-24 bg-gray-50/70 border-b border-gray-100">        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Testimonials List */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
                  Stories of Care & Trust
                </h2>
                <p className="text-gray-600 text-sm sm:text-base">
                  Real feedback from family members across Burlington, Bedford, Lexington, and surrounding Massachusetts communities.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {testimonials.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3 card-hover-pro">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating || 5)].map((_, i) => (
                        <i key={i} className="fa-solid fa-star text-sm transition-transform duration-200 hover:scale-125"></i>
                      ))}
                    </div>
                    <p className="text-gray-700 italic text-sm sm:text-base leading-relaxed">"{item.text}"</p>
                    <div className="text-xs font-bold text-gray-900 flex items-center gap-2">
                      <span className="text-[#76248a]">{item.author}</span>
                      <span className="text-gray-400">•</span>
                      <span className="font-normal text-gray-500">{item.relation || "Family"} ({item.location})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Submit Your Review */}
            <div id="submit-testimonial" className="lg:col-span-5">
              <div className="bg-[#76248a] text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-6 border border-white/10 card-hover-pro card-shine">
                <div className="flex items-center gap-3">
                  <i className="fa-solid fa-comment-dots text-2xl text-[#40ddd3]"></i>
                  <h3 className="text-2xl font-black text-white">Share Your Feedback</h3>
                </div>
                <p className="text-white/80 text-xs sm:text-sm">
                  Has your family experienced care from Akirapa Home Care? We welcome your testimonial.
                </p>
                <a
                  href="https://www.google.com/search?q=Akirapa+Home+Care+Inc.+Burlington+MA#lrd=0x89e39f0e7f3ceda9:0xb8173043064ff6df,3,,,,"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-white text-[#76248a] hover:bg-[#40ddd3] hover:text-gray-950 font-extrabold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-md transition-all duration-200"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                  </svg>
                  <span>Leave a Review on Google</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
                </a>

                {!reviewSubmitted ? (
                  <form onSubmit={handleTestimonialSubmit} className="space-y-4 text-gray-900">
                    <div>
                      <Label htmlFor="reviewAuthor" className="text-white text-xs font-bold">Your Name</Label>
                      <Input
                        id="reviewAuthor"
                        placeholder="e.g. Mary Higgins"
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        required
                        className="bg-white mt-1 rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor="reviewRelation" className="text-white text-xs font-bold">Relation</Label>
                        <Input
                          id="reviewRelation"
                          placeholder="e.g. Daughter"
                          value={reviewRelation}
                          onChange={(e) => setReviewRelation(e.target.value)}
                          required
                          className="bg-white mt-1 rounded-xl"
                        />
                      </div>
                      <div>
                        <Label htmlFor="reviewLocation" className="text-white text-xs font-bold">Location</Label>
                        <Input
                          id="reviewLocation"
                          placeholder="e.g. Burlington, MA"
                          value={reviewLocation}
                          onChange={(e) => setReviewLocation(e.target.value)}
                          required
                          className="bg-white mt-1 rounded-xl"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="reviewRating" className="text-white text-xs font-bold">Rating (1 to 5 Stars)</Label>
                      <select
                        id="reviewRating"
                        value={reviewRating}
                        onChange={(e) => setReviewRating(parseInt(e.target.value))}
                        className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:outline-none mt-1"
                      >
                        <option value={5}>5 Stars - Excellent Care</option>
                        <option value={4}>4 Stars - Very Good</option>
                        <option value={3}>3 Stars - Satisfactory</option>
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="reviewText" className="text-white text-xs font-bold">Your Review / Comments</Label>
                      <Textarea
                        id="reviewText"
                        placeholder="Describe how Akirapa Home Care helped your family..."
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        required
                        className="bg-white h-24 mt-1 rounded-xl"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-black text-base h-12 rounded-xl button-shimmer hover:scale-105 transition-all">
                      Submit Feedback
                    </Button>
                  </form>
                ) : (
                  <div className="bg-white/10 p-6 rounded-2xl text-center space-y-2 animate-fadeIn">
                    <i className="fa-solid fa-circle-check text-4xl text-[#40ddd3] mx-auto"></i>
                    <h4 className="font-bold text-white text-lg">Thank You!</h4>
                    <p className="text-white/80 text-xs">Your testimonial has been submitted for review.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Massachusetts Service Areas & Regional Coverage Hub */}
      <section className="py-16 md:py-24 bg-white border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
              Proudly Serving Massachusetts Families
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Headquartered at 281 Cambridge Street in Burlington, MA, Akirapa Home Care deploys licensed, background-checked caregivers to private residences, senior communities, and healthcare facilities across the Commonwealth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Region 1 */}
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm space-y-4 hover:border-[#76248a]/30 transition-all card-hover-pro">
              <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                <i className="fa-solid fa-map-location-dot text-[#40ddd3]"></i>
              </div>
              <h3 className="text-lg font-black text-gray-900">Middlesex County (HQ)</h3>
              <p className="text-xs text-gray-500 font-medium">Immediate Same-Day Assessment</p>
              <ul className="text-xs text-gray-700 space-y-2 pt-1 border-t border-gray-200/60">
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i><strong>Burlington</strong> (Headquarters)</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Woburn & Lexington</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Bedford & Billerica</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Winchester & Arlington</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Concord, Waltham & Newton</li>
              </ul>
              <Link to="/contact" className="text-xs font-bold text-[#76248a] hover:text-[#0d9488] flex items-center gap-1.5 pt-2">
                <span>Request Middlesex Care</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </Link>
            </div>

            {/* Region 2 */}
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm space-y-4 hover:border-[#76248a]/30 transition-all card-hover-pro">
              <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                <i className="fa-solid fa-city text-[#40ddd3]"></i>
              </div>
              <h3 className="text-lg font-black text-gray-900">Greater Boston</h3>
              <p className="text-xs text-gray-500 font-medium">Urban & Inner Suburban Hub</p>
              <ul className="text-xs text-gray-700 space-y-2 pt-1 border-t border-gray-200/60">
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Boston & Cambridge</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Brookline & Somerville</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Medford & Malden</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Melrose & Everett</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Belmont & Watertown</li>
              </ul>
              <Link to="/contact" className="text-xs font-bold text-[#76248a] hover:text-[#0d9488] flex items-center gap-1.5 pt-2">
                <span>Request Boston Care</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </Link>
            </div>

            {/* Region 3 */}
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm space-y-4 hover:border-[#76248a]/30 transition-all card-hover-pro">
              <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                <i className="fa-solid fa-compass text-[#40ddd3]"></i>
              </div>
              <h3 className="text-lg font-black text-gray-900">North Shore & Essex</h3>
              <p className="text-xs text-gray-500 font-medium">Coastal & Northern Route 128</p>
              <ul className="text-xs text-gray-700 space-y-2 pt-1 border-t border-gray-200/60">
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Reading & North Reading</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Wakefield & Stoneham</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Lynnfield & Peabody</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Danvers & Beverly</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Salem & Swampscott</li>
              </ul>
              <Link to="/contact" className="text-xs font-bold text-[#76248a] hover:text-[#0d9488] flex items-center gap-1.5 pt-2">
                <span>Request North Shore Care</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </Link>
            </div>

            {/* Region 4 */}
            <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm space-y-4 hover:border-[#76248a]/30 transition-all card-hover-pro">
              <div className="w-12 h-12 rounded-2xl bg-[#76248a] text-white flex items-center justify-center font-bold text-lg shadow-sm">
                <i className="fa-solid fa-tree text-[#40ddd3]"></i>
              </div>
              <h3 className="text-lg font-black text-gray-900">MetroWest & Central MA</h3>
              <p className="text-xs text-gray-500 font-medium">Route 9 & I-90 Corridor</p>
              <ul className="text-xs text-gray-700 space-y-2 pt-1 border-t border-gray-200/60">
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Wellesley & Needham</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Natick & Framingham</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Wayland & Sudbury</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Marlborough & Westborough</li>
                <li className="flex items-center gap-2"><i className="fa-solid fa-check text-xs text-[#0d9488]"></i>Greater Worcester</li>
              </ul>
              <Link to="/contact" className="text-xs font-bold text-[#76248a] hover:text-[#0d9488] flex items-center gap-1.5 pt-2">
                <span>Request MetroWest Care</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </Link>
            </div>
          </div>

          {/* Directory Comparison Banner */}
          <div className="bg-gradient-to-r from-[#76248a] to-[#561868] text-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-[#40ddd3] text-gray-950 font-black px-3 py-0.5 rounded-full text-xs uppercase mb-1">
                <span>Massachusetts Industry Index</span>
              </div>
              <h3 className="text-2xl font-black text-white">Compare 500 Home Care Agencies Across Massachusetts</h3>
              <p className="text-white/80 text-sm max-w-2xl">
                Compare ratings, care specialties, and service options for licensed agencies across MA in our comprehensive directory.
              </p>
            </div>
            <Button asChild size="lg" className="bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold rounded-2xl h-12 px-6 shrink-0 button-shimmer hover:scale-105 transition-all">
              <Link to="/ma-home-care-directory">Open MA Directory →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section with Interactive Accordion */}
      <section className="py-10 md:py-14 bg-gray-50/70 border-b border-gray-100">
        <div className="container-narrow mx-auto px-6 sm:px-12 lg:px-16 space-y-7">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight">
              Common Questions About Home Care in Massachusetts
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Clear, transparent answers from our Burlington clinical coordination team to help you make informed decisions.
            </p>
          </div>

          {/* High-Intent Burlington Plain Language Answers */}
          <div className="max-w-4xl mx-auto">
            <BurlingtonCareQuestions />
          </div>

          <div className="max-w-4xl mx-auto space-y-2">
            {homepageFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-gray-200/80 shadow-xs overflow-hidden transition-all duration-200 hover:border-[#76248a]/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 font-bold text-gray-900 hover:text-[#76248a] transition-colors focus:outline-none"
                  >
                    <span className="text-sm sm:text-[15px] leading-snug">{faq.question}</span>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-[#76248a] text-white" : "bg-gray-100 text-gray-600"}`}>
                      <i className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"} text-[10px]`}></i>
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-3 pt-2 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <p className="text-gray-600 text-xs sm:text-sm mb-2">
              Have a question specific to your family's care situation?
            </p>
            <div className="inline-flex flex-wrap gap-3 justify-center">
              <a
                href="tel:+17812269910"
                className="inline-flex items-center gap-2 text-[#76248a] font-black hover:text-[#0d9488] text-sm"
              >
                <i className="fa-solid fa-phone"></i>
                <span>Call +1 781-226-9910</span>
              </a>
              <span className="text-gray-400">•</span>
              <Link to="/contact" className="text-[#76248a] font-bold hover:underline text-sm">
                Request Free Care Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
