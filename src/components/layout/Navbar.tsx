import { useState, useRef, useEffect, useId } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SantaHatOrnament } from "@/components/christmas/SantaHatOrnament";
import { useGoogleRating } from "@/hooks/useGoogleRating";

interface SubLink {
  name: string;
  path: string;
  description: string;
  icon: string;
}

interface NavLinkItem {
  name: string;
  path: string;
  subLinks?: SubLink[];
}

const navLinks: NavLinkItem[] = [
  { name: "Home", path: "/" },
  {
    name: "Care Services",
    path: "/services",
    subLinks: [
      {
        name: "Transportation",
        path: "/services/transportation",
        description: "Safe rides to doctor appointments & local errands",
        icon: "fa-solid fa-car",
      },
      {
        name: "Personal Care",
        path: "/services/personal-care",
        description: "Bathing, dressing, grooming & hygiene support",
        icon: "fa-solid fa-hand-holding-heart",
      },
      {
        name: "Daily Activities",
        path: "/services/activities-of-daily-living",
        description: "Safe transfers, mobility encouragement & toileting",
        icon: "fa-solid fa-person-walking",
      },
      {
        name: "All Services Overview",
        path: "/services",
        description: "Explore all 16 personalized home care programs",
        icon: "fa-solid fa-briefcase-medical",
      },
      {
        name: "Dementia Care",
        path: "/services/dementia-care",
        description: "Specialized memory support & gentle guidance",
        icon: "fa-solid fa-brain",
      },
      {
        name: "Alzheimer's Care",
        path: "/services/alzheimers-care",
        description: "Cognitive safety & certified memory aides",
        icon: "fa-solid fa-head-side-virus",
      },
      {
        name: "24-Hour Home Care",
        path: "/services/24-hour-home-care",
        description: "Continuous awake oversight & rotational shifts",
        icon: "fa-solid fa-clock",
      },
      {
        name: "Live-In Care",
        path: "/services/live-in-care",
        description: "Dedicated primary caregiver residing in the home",
        icon: "fa-solid fa-house-user",
      },
      {
        name: "Respite Care",
        path: "/services/respite-care",
        description: "Temporary contract-free relief for family caregivers",
        icon: "fa-solid fa-person-shelter",
      },
      {
        name: "Companion Care",
        path: "/services/companion-care",
        description: "Social engagement, walks, hobbies & conversation",
        icon: "fa-solid fa-user-group",
      },
      {
        name: "Post-Hospitalization Care",
        path: "/services/post-hospitalization-care",
        description: "Safe surgical transition & readmission prevention",
        icon: "fa-solid fa-hospital-user",
      },
      {
        name: "Skilled Nursing",
        path: "/services/skilled-nursing",
        description: "Clinical medication management & wound assessment",
        icon: "fa-solid fa-user-nurse",
      },
      {
        name: "Hospice Supportive Care",
        path: "/services/hospice-supportive-care",
        description: "Comfort, dignity & compassionate palliative care",
        icon: "fa-solid fa-dove",
      },
      {
        name: "Medication Assistance",
        path: "/services/medication-assistance",
        description: "Prescription compliance, tracking & administration",
        icon: "fa-solid fa-pills",
      },
      {
        name: "Meal Preparation",
        path: "/services/meal-preparation",
        description: "Fresh home-cooked nutrition & hydration monitoring",
        icon: "fa-solid fa-utensils",
      },
      {
        name: "Homemaker Services",
        path: "/services/homemaker-services",
        description: "Light housekeeping, fresh linens & tidy living",
        icon: "fa-solid fa-broom",
      },
      {
        name: "AkiVault",
        path: "/akivault",
        description: "GPS EVV verification & HIPAA live family portal",
        icon: "fa-solid fa-shield-halved",
      },
    ],
  },
  {
    name: "About",
    path: "/about",
    subLinks: [
      {
        name: "About Us",
        path: "/about",
        description: "Our mission, leadership & story",
        icon: "fa-solid fa-users",
      },
      {
        name: "Price",
        path: "/pricing",
        description: "Transparent hourly & 24/7 care rates",
        icon: "fa-solid fa-tag",
      },
      {
        name: "Shift Report",
        path: "/sample-shift-report",
        description: "Realistic dummy AkiVault™ shift report",
        icon: "fa-solid fa-file-waveform",
      },
      {
        name: "Standards",
        path: "/standards",
        description: "CNA vetting & 8-point welfare checks",
        icon: "fa-solid fa-clipboard-check",
      },
      {
        name: "FAQs",
        path: "/faqs",
        description: "Answers on home care, NEMT & staffing",
        icon: "fa-solid fa-circle-question",
      },
    ],
  },
  { name: "Locations", path: "/locations" },
  { name: "Blog", path: "/blog" },
  { name: "Careers", path: "/careers" },
  { name: "Contact", path: "/contact" },
  { name: "Consultancy", path: "/services/consultancy" },
];

const GoogleReviewPillContent = ({ rating }: { rating: number | null }) => {
  const effectiveRating = rating ?? 5;
  const gradientPrefix = useId();

  return (
    <>
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
      </svg>
      <span
        className="flex items-center gap-0.5 shrink-0"
        aria-label={rating !== null ? `${rating.toFixed(1)} out of 5 stars` : undefined}
      >
        {[0, 1, 2, 3, 4].map((index) => {
          const fillPercent = Math.max(0, Math.min(1, effectiveRating - index)) * 100;
          const gradId = `${gradientPrefix}-star-${index}`;
          return (
            <svg
              key={index}
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset={`${fillPercent}%`} stopColor="#fbbf24" />
                  <stop offset={`${fillPercent}%`} stopColor="#d1d5db" />
                </linearGradient>
              </defs>
              <path
                fill={`url(#${gradId})`}
                d="M12 2.25l2.95 6.08 6.7.97-4.85 4.73 1.15 6.67L12 17.55 6.05 20.7l1.15-6.67L2.35 9.3l6.7-.97L12 2.25z"
              />
            </svg>
          );
        })}
      </span>
      {rating !== null && (
        <span className="tabular-nums text-base font-black text-gray-900 leading-none">
          {rating.toFixed(1)}
        </span>
      )}
      <span>Leave a Review</span>
    </>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenMenus, setMobileOpenMenus] = useState<Record<string, boolean>>({});
  const navDockRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();
  const googleRating = useGoogleRating();

  const toggleMobileMenu = (name: string) => {
    setMobileOpenMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const isPathActive = (targetPath: string) => {
    if (location.pathname === targetPath) return true;
    if (targetPath === "/sample-shift-report" && location.pathname === "/shift-report") return true;
    if (targetPath === "/standards" && (location.pathname === "/our-standards" || location.pathname === "/standards")) return true;
    if (targetPath === "/pricing" && (location.pathname === "/pricing-guide" || location.pathname === "/pricing")) return true;
    if (targetPath === "/services" && location.pathname.startsWith("/services/") && location.pathname !== "/services/consultancy") return true;
    if (targetPath === "/akivault" && location.pathname === "/AkiVault.html") return true;
    return false;
  };

  const isItemActive = (link: NavLinkItem) => {
    if (isPathActive(link.path)) return true;
    if (link.subLinks && link.subLinks.some((sub) => isPathActive(sub.path))) {
      return true;
    }
    return false;
  };

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  // Close desktop dropdown on route change
  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  // Keep mobile menu expanded if an inner route is active
  useEffect(() => {
    const activeParent = navLinks.find(
      (l) => l.subLinks && l.subLinks.some((sub) => isPathActive(sub.path))
    );
    if (activeParent) {
      setMobileOpenMenus((prev) => ({ ...prev, [activeParent.name]: true }));
    }
  }, [location.pathname]);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navDockRef.current && !navDockRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Mobile Holiday Company Purple Header (Visible on screens < lg) */}
      <div className="bg-gradient-to-r from-[#561868] via-[#76248a] to-[#561868] text-white pt-3 pb-1 px-3.5 block lg:hidden border-b-2 border-[#fde047]/70 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 xmas-snow-dots opacity-50 pointer-events-none" />
        <div className="flex items-center justify-between gap-3 relative z-10 pb-2">
          {/* Left: Logo & Brand Name with Santa Hat */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 relative" title="Akirapa Home Care">
            <div className="relative">
              <SantaHatOrnament className="w-8 h-7 absolute -top-3.5 -left-2 z-20 -rotate-12 drop-shadow-sm" />
              <div className="w-11 h-11 rounded-full bg-white border-2 border-[#fde047] shadow-md flex items-center justify-center p-1 overflow-hidden shrink-0">
                <img src="/akirapa-logo.png" alt="Akirapa" className="w-full h-full object-contain" />
              </div>
            </div>
            <div>
              <span className="block text-xs font-black text-white uppercase tracking-wider leading-tight">
                Akirapa
              </span>
              <span className="block text-[10px] font-extrabold text-[#fef08a] uppercase">
                Home Care
              </span>
            </div>
          </Link>

          {/* Center: 1-Tap Helpline */}
          <div className="text-center">
            <a
              href="tel:+17812269910"
              className="text-base sm:text-lg font-black text-white block tracking-tight leading-none active:scale-95 transition-transform"
              title="Call 24/7 Helpline"
            >
              781-226-9910
            </a>
            <span className="text-[10px] text-[#fef08a] block mt-0.5 font-semibold">24/7 Helpline</span>
          </div>

          {/* Right: Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-all active:scale-90 min-h-[42px] min-w-[42px] flex items-center justify-center border border-white/30"
          >
            {isOpen ? (
              <i className="fa-solid fa-xmark text-xl transition-transform rotate-90 duration-300"></i>
            ) : (
              <i className="fa-solid fa-bars text-xl transition-transform duration-300"></i>
            )}
          </button>
        </div>
        <ChristmasGarlandStrip className="-mx-3.5 w-[calc(100%+1.75rem)]" />
      </div>

      {/* Prominent Desktop Bright Christmas Header Bar */}
      <div className="bg-gradient-to-r from-[#561868] via-[#76248a] to-[#561868] text-white hidden lg:block border-b-2 border-[#fde047]/70 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 xmas-snow-dots opacity-50 pointer-events-none" />
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 lg:pt-7 lg:pb-9 xl:pt-8 xl:pb-10 min-h-[120px] lg:min-h-[132px] xl:min-h-[140px] flex items-center justify-between gap-6 whitespace-nowrap relative z-10">
          {/* Left: Logo with Santa Hat */}
          <Link to="/" className="flex flex-col items-center group shrink-0 relative" title="Akirapa Home Care - Massachusetts">
            <div className="relative">
              <SantaHatOrnament className="w-11 h-9 xl:w-12 xl:h-10 absolute -top-4 -left-3 z-20 -rotate-12 drop-shadow-md transition-transform duration-300 group-hover:-rotate-6" />
              <div className="w-14 h-14 xl:w-16 xl:h-16 rounded-full bg-white border-2 xl:border-[3px] border-[#fde047] shadow-[0_0_18px_rgba(253,224,71,0.45)] flex items-center justify-center p-1.5 overflow-hidden transition-all duration-300 group-hover:scale-105">
                <img
                  src="/akirapa-logo.png"
                  alt="Akirapa Home Care"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <span className="mt-1 text-[11px] xl:text-xs font-black text-white tracking-wider uppercase text-center whitespace-nowrap drop-shadow-xs">
              Akirapa Home Care
            </span>
          </Link>

          {/* Center: Phone Number */}
          <div className="flex flex-col items-center justify-center text-center shrink-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#40ddd3] opacity-85"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#40ddd3]"></span>
              </span>
              <span className="text-[11px] xl:text-[12px] font-extrabold uppercase tracking-widest text-[#fef08a]">
                24/7 Helpline
              </span>
            </div>
            <a
              href="tel:+17812269910"
              className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[46px] font-black text-white hover:text-[#40ddd3] tracking-tight transition-colors duration-200 leading-none drop-shadow-sm flex items-center gap-3 group my-1.5"
              title="Call 24/7 Helpline +1 781-226-9910"
            >
              <i className="fa-solid fa-phone text-2xl sm:text-3xl lg:text-[36px] xl:text-[40px] text-[#40ddd3] group-hover:scale-110 transition-transform"></i>
              <span className="text-white group-hover:text-[#40ddd3] transition-colors">+1 781-226-9910</span>
            </a>
            <div className="flex items-center gap-3.5 mt-2 text-xs xl:text-[13.5px] text-white/95">
              <a
                href="mailto:info@akirapahomecareus.com"
                className="flex items-center gap-1.5 font-semibold hover:text-[#fef08a] transition-colors"
              >
                <i className="fa-solid fa-envelope text-[#fef08a] text-xs"></i>
                <span>info@akirapahomecareus.com</span>
              </a>
              <span className="text-white/50">•</span>
              <div className="flex items-center gap-1.5 text-white/90 font-medium">
                <i className="fa-solid fa-location-dot text-[#fef08a] text-xs"></i>
                <span>281 Cambridge St, Burlington, MA</span>
              </div>
            </div>
          </div>

          {/* Right: Social Icons + Leave a Review */}
          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="flex items-center gap-1.5">
              <a
                href="https://www.instagram.com/akirapahomecare/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @akirapahomecare"
                title="Follow Akirapa on Instagram"
                className="w-8 h-8 rounded-lg bg-white border-2 border-[#fde047] hover:bg-[#40ddd3] text-[#76248a] hover:text-[#561868] hover:border-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm"
              >
                <i className="fa-brands fa-instagram text-sm"></i>
              </a>
              <a
                href="https://x.com/akirapahomecare"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X @akirapahomecare"
                title="Follow Akirapa on X"
                className="w-8 h-8 rounded-lg bg-white border-2 border-[#fde047] hover:bg-[#40ddd3] text-[#76248a] hover:text-[#561868] hover:border-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm"
              >
                <i className="fa-brands fa-x-twitter text-sm"></i>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61593883607014"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Akirapa Home Care"
                title="Follow Akirapa on Facebook"
                className="w-8 h-8 rounded-lg bg-white border-2 border-[#fde047] hover:bg-[#40ddd3] text-[#76248a] hover:text-[#561868] hover:border-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm"
              >
                <i className="fa-brands fa-facebook-f text-sm"></i>
              </a>
            </div>
            <a
              href="https://www.google.com/search?q=Akirapa+Home+Care+Inc.+Burlington+MA#lrd=0x89e39f0e7f3ceda9:0xb8173043064ff6df,3,,,,"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white hover:bg-[#fef08a] text-gray-900 border-2 border-[#fde047] text-sm font-extrabold px-5 py-2.5 rounded-full shadow-md transition-all duration-200 hover:scale-105"
            >
              <GoogleReviewPillContent rating={googleRating} />
            </a>
          </div>
        </div>
        <ChristmasGarlandStrip className="absolute bottom-0 inset-x-0 z-10" />
      </div>

      {/* Centered Floating Nav Dock */}
      <div className="hidden lg:flex justify-center w-full px-4 pointer-events-none">
        <nav
          ref={navDockRef}
          className="pointer-events-auto bg-white/95 backdrop-blur-xl rounded-b-2xl xl:rounded-b-3xl border border-t-0 border-purple-200/90 shadow-[0_14px_36px_rgba(118,36,138,0.14),0_4px_12px_rgba(64,221,211,0.12)] px-3.5 xl:px-5 py-2 inline-flex flex-nowrap items-center justify-center gap-1 xl:gap-2 transition-all duration-300 hover:shadow-[0_18px_44px_rgba(118,36,138,0.18),0_6px_16px_rgba(253,224,71,0.18)]"
        >
          {navLinks.map((link) => {
            const isActive = isItemActive(link);
            const hasSubLinks = Boolean(link.subLinks && link.subLinks.length > 0);
            const isCareServices = link.name === "Care Services";
            const isDropdownOpen = openDropdown === link.name;

            if (hasSubLinks && link.subLinks) {
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown((prev) => (prev === link.name ? null : link.name))}
                    aria-expanded={isDropdownOpen}
                    aria-haspopup="true"
                    className={`group px-3 xl:px-3.5 py-1.5 rounded-xl text-xs xl:text-[13.5px] font-bold transition-all duration-300 ease-out whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                      isActive
                        ? "bg-[#76248a] text-white shadow-sm ring-1 ring-[#fde047] scale-105"
                        : "text-gray-700 hover:text-[#76248a] hover:bg-purple-50 hover:scale-105 active:scale-95"
                    }`}
                  >
                    <span>{link.name}</span>
                    <i
                      className={`fa-solid fa-chevron-down text-[9px] transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-180" : ""
                      } ${isActive ? "text-[#fef08a]" : "text-gray-400 group-hover:text-[#76248a]"}`}
                    ></i>
                  </button>

                  {/* Dropdown Menu Card */}
                  <div
                    className={`absolute top-full pt-2 z-50 transition-all duration-200 ease-out ${
                      isCareServices
                        ? "-left-16 xl:left-1/2 xl:-translate-x-1/3 w-[580px] xl:w-[680px] max-w-[calc(100vw-2rem)]"
                        : "left-1/2 -translate-x-1/2 w-80"
                    } ${
                      isDropdownOpen
                        ? "opacity-100 translate-y-0 pointer-events-auto visible"
                        : "opacity-0 -translate-y-2 pointer-events-none invisible"
                    }`}
                  >
                    <div className="bg-white rounded-2xl shadow-2xl border border-purple-100 p-3 overflow-hidden ring-1 ring-purple-900/5">
                      {/* Dropdown Header */}
                      <div className="px-3 py-2 mb-1.5 border-b border-purple-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <i
                            className={`${
                              isCareServices ? "fa-solid fa-hand-holding-heart" : "fa-solid fa-users"
                            } text-[#76248a] text-xs`}
                          ></i>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#561868]">
                            {isCareServices ? "Care Services Directory" : "About Akirapa"}
                          </span>
                        </div>
                        {isCareServices ? (
                          <Link
                            to="/services"
                            onClick={() => setOpenDropdown(null)}
                            className="text-[10px] bg-purple-100 hover:bg-[#76248a] text-[#561868] hover:text-white font-bold px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1"
                          >
                            <span>All 16 Programs</span>
                            <i className="fa-solid fa-arrow-right text-[8px]"></i>
                          </Link>
                        ) : (
                          <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full">
                            Proof &amp; Standards
                          </span>
                        )}
                      </div>

                      {/* Dropdown Links List */}
                      <div
                        className={
                          isCareServices
                            ? "grid grid-cols-1 sm:grid-cols-2 gap-1 max-h-[440px] overflow-y-auto overscroll-contain pr-1 custom-scrollbar"
                            : "flex flex-col gap-1"
                        }
                      >
                        {link.subLinks.map((sub) => {
                          const isSubActive = isPathActive(sub.path);
                          return (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              onClick={() => setOpenDropdown(null)}
                              className={`group/sub flex items-center gap-2.5 p-2 rounded-xl transition-all duration-200 ${
                                isSubActive
                                  ? "bg-purple-50 text-[#76248a] font-bold"
                                  : "text-gray-700 hover:text-[#76248a] hover:bg-purple-50/60"
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 ${
                                  isSubActive
                                    ? "bg-[#76248a] text-white shadow-xs"
                                    : "bg-purple-50 text-[#76248a] group-hover/sub:bg-[#76248a] group-hover/sub:text-white"
                                }`}
                              >
                                <i className={`${sub.icon} text-xs`}></i>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-bold block leading-tight truncate">
                                    {sub.name}
                                  </span>
                                  {isSubActive && (
                                    <i className="fa-solid fa-check text-[10px] text-[#76248a] shrink-0 ml-1"></i>
                                  )}
                                </div>
                                <p className="text-[11px] text-gray-500 font-normal leading-tight line-clamp-1 group-hover/sub:text-gray-600">
                                  {sub.description}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Quick Consultation Footer Bar */}
                      {isCareServices && (
                        <div className="mt-2 pt-2 border-t border-purple-100 px-3 py-1.5 bg-purple-50/40 rounded-xl flex items-center justify-between text-xs">
                          <span className="text-gray-600 font-medium text-[11px]">
                            Need help choosing the right care plan?
                          </span>
                          <Link
                            to="/contact"
                            onClick={() => setOpenDropdown(null)}
                            className="text-[#76248a] hover:text-[#561868] font-bold text-[11px] underline flex items-center gap-1"
                          >
                            <span>Free Assessment</span>
                            <i className="fa-solid fa-chevron-right text-[8px]"></i>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }

            const isConsultancy = link.name === "Consultancy";

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`group px-3 xl:px-3.5 py-1.5 rounded-xl text-xs xl:text-[13.5px] font-bold transition-all duration-300 ease-out whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                  isConsultancy
                    ? isActive
                      ? "consultancy-nav-cta text-[#461156] ring-2 ring-[#76248a] ring-offset-1 scale-105"
                      : "consultancy-nav-cta text-[#461156] hover:-translate-y-0.5 hover:scale-105 active:scale-95"
                    : isActive
                      ? "bg-[#76248a] text-white shadow-sm ring-1 ring-[#fde047] scale-105"
                      : "text-gray-700 hover:text-[#76248a] hover:bg-purple-50 hover:scale-105 active:scale-95"
                }`}
              >
                {isConsultancy && (
                  <svg
                    className="w-[13px] h-[13px] shrink-0"
                    viewBox="0 0 24 24"
                    fill="#561868"
                    aria-hidden="true"
                  >
                    <path d="M12 2l2.1 6.2L20 10.5l-5.9 2.3L12 19l-2.1-6.2L4 10.5l5.9-2.3L12 2z" />
                  </svg>
                )}
                <span>{link.name}</span>
                {isConsultancy && (
                  <svg
                    className="w-[11px] h-[11px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="#561868"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden py-4 border-t border-purple-100 animate-tab-slide bg-white max-h-[calc(100vh-5.5rem)] overflow-y-auto overscroll-contain shadow-2xl px-3">
          <div className="flex flex-col gap-1.5">
            {/* Quick CTA Buttons */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <Button variant="outline" asChild className="w-full h-11 border-2 border-[#76248a] text-[#76248a] font-bold rounded-xl text-xs active:scale-95">
                <Link to="/pricing" onClick={() => setIsOpen(false)}>
                  Pricing &amp; Rates
                </Link>
              </Button>
              <Button asChild className="w-full h-11 bg-[#76248a] hover:bg-[#561868] text-white font-black rounded-xl shadow-md text-xs active:scale-95 button-shimmer">
                <Link to="/contact" onClick={() => setIsOpen(false)}>
                  Free Assessment
                </Link>
              </Button>
            </div>

            {navLinks.map((link) => {
              const isActive = isItemActive(link);
              const hasSubLinks = Boolean(link.subLinks && link.subLinks.length > 0);
              const isMenuOpen = Boolean(mobileOpenMenus[link.name]);

              if (hasSubLinks && link.subLinks) {
                return (
                  <div key={link.name} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => toggleMobileMenu(link.name)}
                      className={`px-4 py-3 rounded-xl text-base font-bold transition-all duration-200 flex items-center justify-between ${
                        isActive
                          ? "bg-[#76248a] text-white shadow-sm"
                          : "text-gray-700 hover:text-[#76248a] hover:bg-purple-50"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{link.name}</span>
                        {isActive && (
                          <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full font-medium">
                            Active
                          </span>
                        )}
                      </span>
                      <i
                        className={`fa-solid fa-chevron-down text-xs transition-transform duration-200 ${
                          isMenuOpen ? "rotate-180" : ""
                        } ${isActive ? "text-[#fef08a]" : "text-gray-400"}`}
                      ></i>
                    </button>

                    {isMenuOpen && (
                      <div className="pl-3 pr-1 pt-1.5 pb-2 flex flex-col gap-1 bg-purple-50/50 rounded-xl mt-1 border border-purple-200/60 max-h-72 overflow-y-auto overscroll-contain">
                        {link.subLinks.map((sub) => {
                          const isSubActive = isPathActive(sub.path);
                          return (
                            <Link
                              key={sub.path}
                              to={sub.path}
                              onClick={() => {
                                setIsOpen(false);
                                setMobileOpenMenus({});
                              }}
                              className={`px-3 py-2.5 rounded-lg text-sm font-bold transition-all duration-150 flex items-center justify-between ${
                                isSubActive
                                  ? "bg-[#76248a] text-white shadow-xs"
                                  : "text-gray-700 hover:text-[#76248a] hover:bg-white"
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                <i
                                  className={`${sub.icon} text-xs ${
                                    isSubActive ? "text-[#fef08a]" : "text-[#76248a]"
                                  }`}
                                ></i>
                                <span>{sub.name}</span>
                              </span>
                              {isSubActive && <i className="fa-solid fa-check text-xs text-[#fef08a]"></i>}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              const isConsultancy = link.name === "Consultancy";

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-base font-bold transition-all duration-200 flex items-center justify-between ${
                    isConsultancy
                      ? isActive
                        ? "consultancy-nav-cta text-[#461156] ring-2 ring-[#76248a]"
                        : "consultancy-nav-cta text-[#461156]"
                      : isActive
                        ? "bg-[#76248a] text-white shadow-sm"
                        : "text-gray-700 hover:text-[#76248a] hover:bg-purple-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {isConsultancy && (
                      <svg
                        className="w-4 h-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="#561868"
                        aria-hidden="true"
                      >
                        <path d="M12 2l2.1 6.2L20 10.5l-5.9 2.3L12 19l-2.1-6.2L4 10.5l5.9-2.3L12 2z" />
                      </svg>
                    )}
                    <span>{link.name}</span>
                  </span>
                  {isActive ? (
                    <i
                      className={`fa-solid fa-check text-xs ${
                        isConsultancy ? "text-[#561868]" : "text-[#fef08a]"
                      }`}
                    ></i>
                  ) : (
                    isConsultancy && (
                      <svg
                        className="w-3.5 h-3.5 shrink-0"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="#561868"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    )
                  )}
                </Link>
              );
            })}

            {/* Contact Info + Social */}
            <div className="px-4 py-3 border-t border-purple-100 mt-2 space-y-2.5 text-sm text-gray-600 bg-purple-50/40 rounded-2xl">
              <div className="flex items-center gap-2 font-bold text-[#561868]">
                <i className="fa-solid fa-phone text-[#76248a]"></i>
                <a href="tel:+17812269910" className="hover:underline">
                  24/7 Helpline: +1 781-226-9910
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <i className="fa-solid fa-envelope text-[#76248a]"></i>
                <span>info@akirapahomecareus.com</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <i className="fa-solid fa-location-dot text-[#76248a]"></i>
                <span>281 Cambridge Street, Burlington, MA</span>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <span className="text-xs font-bold text-gray-700">Follow:</span>
                <a
                  href="https://www.instagram.com/akirapahomecare/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-xl bg-white shadow-xs border border-gray-200 hover:bg-[#76248a] text-[#76248a] hover:text-white flex items-center justify-center transition-all"
                >
                  <i className="fa-brands fa-instagram text-sm"></i>
                </a>
                <a
                  href="https://x.com/akirapahomecare"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="w-9 h-9 rounded-xl bg-white shadow-xs border border-gray-200 hover:bg-[#76248a] text-[#76248a] hover:text-white flex items-center justify-center transition-all"
                >
                  <i className="fa-brands fa-x-twitter text-sm"></i>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61593883607014"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-xl bg-white shadow-xs border border-gray-200 hover:bg-[#76248a] text-[#76248a] hover:text-white flex items-center justify-center transition-all"
                >
                  <i className="fa-brands fa-facebook-f text-sm"></i>
                </a>
              </div>
              <a
                href="https://www.google.com/search?q=Akirapa+Home+Care+Inc.+Burlington+MA#lrd=0x89e39f0e7f3ceda9:0xb8173043064ff6df,3,,,,"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2.5 w-full bg-white hover:bg-[#fef08a] text-gray-900 border-2 border-red-200 text-sm font-extrabold px-4 py-3 rounded-xl shadow-xs transition-all duration-200"
              >
                <GoogleReviewPillContent rating={googleRating} />
              </a>
            </div>

            {/* Quick Strategy Links for Families */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/questions-to-ask-a-home-care-agency"
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl bg-[#76248a] hover:bg-[#561868] text-white font-bold text-xs text-center shadow-xs transition-all"
              >
                <i className="fa-solid fa-list-check block mb-1 text-sm text-white"></i>
                10 Questions to Ask
              </Link>
              <Link
                to="/case-studies"
                onClick={() => setIsOpen(false)}
                className="p-2.5 rounded-xl bg-[#40ddd3] hover:bg-[#34c4ba] text-[#561868] font-bold text-xs text-center shadow-xs transition-all"
              >
                <i className="fa-solid fa-video block mb-1 text-sm text-[#561868]"></i>
                Case Studies &amp; Videos
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
