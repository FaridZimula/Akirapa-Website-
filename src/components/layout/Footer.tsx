import { Link } from "react-router-dom";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const serviceAreaLinks = [
  { label: "Burlington, MA (HQ)", path: "/locations/burlington-ma" },
  { label: "Billerica, MA", path: "/locations/billerica-ma" },
  { label: "Lexington, MA", path: "/locations/lexington-ma" },
  { label: "Woburn, MA", path: "/locations/woburn-ma" },
  { label: "Bedford, MA", path: "/locations/bedford-ma" },
  { label: "Winchester, MA", path: "/locations/winchester-ma" },
  { label: "Concord, MA", path: "/locations/concord-ma" },
  { label: "Waltham, MA", path: "/locations/waltham-ma" },
  { label: "Arlington, MA", path: "/locations/arlington-ma" },
  { label: "Belmont, MA", path: "/locations/belmont-ma" },
  { label: "Boston, MA", path: "/locations/boston-ma" },
  { label: "Cambridge, MA", path: "/locations/cambridge-ma" },
  { label: "Newton, MA", path: "/locations/newton-ma" },
];

export const socialMediaLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/akirapahomecare/",
    icon: "fa-brands fa-instagram",
    hoverClass: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent",
    label: "@akirapahomecare on Instagram",
  },
  {
    name: "X (Twitter)",
    url: "https://x.com/akirapahomecare",
    icon: "fa-brands fa-x-twitter",
    hoverClass: "hover:bg-black hover:text-white hover:border-black",
    label: "@akirapahomecare on X",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61593883607014",
    icon: "fa-brands fa-facebook-f",
    hoverClass: "hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]",
    label: "Akirapa Home Care on Facebook",
  },
];

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#76248a] via-[#561868] to-[#561868] text-white pt-10 pb-5 relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1.5 xmas-candy-border z-10" />
      <ChristmasGarlandStrip className="absolute top-1.5 inset-x-0 z-10" />
      <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none" />
      <SantaSleighIllustration className="hidden lg:block absolute top-4 right-6 w-44 opacity-85 z-10 pointer-events-none" />
      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.8fr] gap-8 lg:gap-6 xl:gap-8 mb-6 text-center sm:text-left">
          {/* Brand Column */}
          <div className="space-y-2.5 flex flex-col items-center sm:items-start">
            <Link to="/" className="inline-block max-w-[240px]">
              <img
                src="/footer-logo.png"
                alt="Akirapa Home Care"
                width={621}
                height={272}
                className="h-16 sm:h-20 w-auto max-w-full object-contain object-center sm:object-left transition-transform hover:scale-105"
              />
            </Link>
            <p className="text-white/90 text-[13px] leading-snug max-w-xs">
              <strong className="text-[#fef08a] font-bold block mb-0.5">#1 Best Home Care Company in Massachusetts</strong>
              Providing compassionate, licensed in-home care tailored around your schedule. 24/7 peace of mind with AkiVault™ GPS verification.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold mb-3 text-[#fef08a] uppercase tracking-wider text-[13px]">
              Proof & Transparency
            </h4>
            <ul className="space-y-1.5">
              {[
                { label: "Transparent Pricing Guide", path: "/pricing" },
                { label: "Frequently Asked Questions (FAQ)", path: "/faqs" },
                { label: "See a Real Shift Report", path: "/sample-shift-report" },
                { label: "Our Standards & CNA Vetting", path: "/standards" },
                { label: "10 Questions to Ask Any Agency", path: "/questions-to-ask-a-home-care-agency" },
                { label: "Case Studies & Videos", path: "/case-studies" },
                { label: "AkiVault™ System", path: "/akivault" },
                { label: "MA Home Care Directory", path: "/ma-home-care-directory" },
                { label: "Free Care Assessment", path: "/contact" }
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-white/90 hover:text-[#fef08a] transition-colors text-[13px] leading-tight flex items-center justify-center sm:justify-start gap-1.5"
                  >
                    <span className="text-[#fef08a] text-[11px]">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold mb-3 text-[#fef08a] uppercase tracking-wider text-[13px]">
              Specialized Care
            </h4>
            <ul className="space-y-1.5">
              {[
                { label: "24/7 Daily & Live-In Care", path: "/services/24-hour-home-care" },
                { label: "Alzheimer's & Dementia Care", path: "/services/alzheimers-care" },
                { label: "Hospital-to-Home Recovery", path: "/services/post-hospitalization-care" },
                { label: "Respite Care for Families", path: "/services/respite-care" },
                { label: "Senior Transportation & Outings", path: "/services/transportation" },
                { label: "Care Consultancy & Advisory", path: "/services/consultancy" },
                { label: "Companion Care Services", path: "/services/companion-care" },
                { label: "Personal Care & ADLs", path: "/services/personal-care" },
                { label: "Skilled Nursing Oversight", path: "/services/skilled-nursing" },
              ].map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.path}
                    className="text-white/90 hover:text-[#fef08a] transition-colors text-[13px] leading-tight flex items-center justify-center sm:justify-start gap-1.5"
                  >
                    <span className="text-[#fef08a] text-[11px]">›</span>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold mb-3 text-[#fef08a] uppercase tracking-wider text-[13px]">
              Contact & Location
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-x-4 xl:gap-x-6 gap-y-4 items-start w-full">
              {/* Row 1 Left: Address, Phone & Email */}
              <ul className="space-y-2 text-[13px] leading-snug text-white/95">
                <li className="flex items-center sm:items-start justify-center sm:justify-start gap-2">
                  <i className="fa-solid fa-location-dot text-[#fef08a] text-sm shrink-0 mt-0.5"></i>
                  <span className="text-center sm:text-left">281 Cambridge Street, Burlington, MA 01803</span>
                </li>
                <li className="flex items-center sm:items-start justify-center sm:justify-start gap-2">
                  <i className="fa-solid fa-phone text-[#fef08a] text-sm shrink-0 mt-0.5"></i>
                  <div className="text-center sm:text-left">
                    <p className="font-bold text-white">
                      <a href="tel:+17812269910" className="hover:underline hover:text-[#fef08a] transition-colors">+1 781-226-9910</a>{" "}
                      <span className="text-[#fef08a] text-[11px] font-normal">(24/7 Service)</span>
                    </p>
                  </div>
                </li>
                <li className="flex items-center sm:items-start justify-center sm:justify-start gap-2">
                  <i className="fa-solid fa-envelope text-[#fef08a] text-sm shrink-0 mt-0.5"></i>
                  <p className="text-center sm:text-left break-words">info@akirapahomecareus.com</p>
                </li>
              </ul>

              {/* Row 1 Right: AkiVault System Portal Link (alongside address) */}
              <div className="flex flex-col items-center sm:items-start shrink-0">
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#fef08a] block mb-1.5 leading-tight">
                  AkiVault™ System
                </span>
                <a
                  href="https://akivualt.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="AkiVault Home Care System"
                  title="Open AkiVault Home Care System"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/15 hover:bg-[#15803d] text-white font-bold text-[13px] whitespace-nowrap transition-all duration-300 shadow-md border border-white/25 hover:border-[#fde047] hover:scale-105 group"
                >
                  <i className="fa-solid fa-shield-halved text-[#fef08a] text-sm"></i>
                  <span>AkiVault System</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[11px] text-[#fef08a]"></i>
                </a>
              </div>

              {/* Row 2 Left: Massachusetts Service Areas Dropdown */}
              <div className="flex flex-col items-center sm:items-start w-full">
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#fef08a] block mb-1.5 leading-tight">
                  Massachusetts Service Areas &amp; Communities (24/7 Care Dispatch)
                </span>
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      aria-label="Massachusetts Service Areas and Communities"
                      className="group w-full max-w-[230px] inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-[13px] transition-all duration-200 shadow-md border border-white/25 hover:border-[#fde047] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde047]"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <i className="fa-solid fa-map-location-dot text-[#fef08a] text-[13px]"></i>
                        <span>Select a Community</span>
                      </span>
                      <i className="fa-solid fa-chevron-down text-[11px] text-[#fef08a] transition-transform duration-200 group-data-[state=open]:rotate-180 shrink-0"></i>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    side="top"
                    align="start"
                    sideOffset={8}
                    collisionPadding={16}
                    className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-[220px] max-h-72 overflow-y-auto rounded-xl border border-white/25 bg-[#4a1459] text-white shadow-2xl p-1.5 z-50"
                  >
                    {serviceAreaLinks.map((area) => (
                      <DropdownMenuItem
                        key={area.path}
                        asChild
                        className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] text-white/95 font-medium focus:bg-white/15 focus:text-[#fef08a] hover:bg-white/15 hover:text-[#fef08a]"
                      >
                        <Link to={area.path} className="flex items-center gap-1.5 w-full">
                          <span className="text-[#fef08a] text-[11px]">›</span>
                          <span>{area.label}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator className="bg-white/20 my-1" />
                    <DropdownMenuItem
                      asChild
                      className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] text-[#fef08a] font-bold focus:bg-white/15 focus:text-[#fef08a] hover:bg-white/15 hover:text-[#fef08a]"
                    >
                      <Link to="/locations" className="flex items-center justify-between w-full">
                        <span>All Locations →</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Row 2 Right: Social Media Links (alongside dropdown) */}
              <div className="flex flex-col items-center sm:items-start shrink-0">
                <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#fef08a] block mb-1.5 leading-tight">
                  Connect With Us
                </span>
                <div className="flex items-center gap-2">
                  {socialMediaLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className={`w-8 h-8 rounded-lg bg-white/15 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 shadow-md border border-white/25 ${social.hoverClass}`}
                    >
                      <i className={`${social.icon} text-sm`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/20 pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-[13px] text-white/85 text-center md:text-left">
          <p>© {new Date().getFullYear()} Akirapa Home Care. All rights reserved.</p>
          
          {/* Quick Social Connect Links */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/75 hidden sm:inline">Follow Us:</span>
            {socialMediaLinks.map((social) => (
              <a
                key={`bottom-${social.name}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-[#15803d] text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <i className={`${social.icon} text-[13px]`}></i>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-5 text-xs sm:text-[13px]">
            <Link to="/ma-home-care-directory" className="hover:text-[#fef08a] transition-colors font-semibold">MA Care Directory</Link>
            <Link to="/privacy" className="hover:text-[#fef08a] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#fef08a] transition-colors">Terms of Service</Link>
            <Link to="/consumer-rights" className="hover:text-[#fef08a] transition-colors">Consumer Rights</Link>
            <Link to="/privacy#hipaa-notice" className="hover:text-[#fef08a] transition-colors text-white/75">HIPAA Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
