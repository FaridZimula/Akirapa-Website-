import { Link } from "react-router-dom";
import { FairyLightsStrand } from "@/components/christmas/FairyLightsStrand";
import { FestiveCornerFlourish } from "@/components/christmas/FestiveCornerFlourish";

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
    <footer className="bg-gradient-to-b from-[#631c75] via-[#4a1259] to-[#10382b] text-white pt-16 pb-8 border-t-4 border-[#d4af37] relative overflow-hidden">
      <div className="absolute inset-0 christmas-snow-pattern opacity-20 pointer-events-none" />
      <FairyLightsStrand className="absolute top-0 inset-x-0 opacity-90" />
      <FestiveCornerFlourish position="top-left" variant="gold" className="opacity-20" />
      <FestiveCornerFlourish position="top-right" variant="gold" className="opacity-20" />
      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12 text-center sm:text-left">
          {/* Brand Column */}
          <div className="space-y-4 flex flex-col items-center sm:items-start">
            <Link to="/" className="inline-block py-2 max-w-[280px]">
              <img
                src="/footer-logo.png"
                alt="Akirapa Home Care"
                className="h-16 sm:h-20 w-auto max-w-[240px] sm:max-w-[280px] object-contain transition-transform hover:scale-105"
              />
            </Link>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-sm">
              <strong className="text-[#40ddd3] font-bold block mb-1">#1 Best Home Care Company in Massachusetts</strong>
              Providing compassionate, licensed in-home care tailored around your schedule. 24/7 peace of mind with AkiVault™ GPS verification.
            </p>

            {/* Social Media Links */}
            <div className="pt-2 w-full flex flex-col items-center sm:items-start">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#40ddd3] block mb-2.5">
                Connect With Us
              </span>
              <div className="flex items-center gap-3">
                {socialMediaLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className={`w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 shadow-md border border-white/15 ${social.hoverClass}`}
                  >
                    <i className={`${social.icon} text-lg`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-[#40ddd3] uppercase tracking-wider text-sm">
              Proof & Transparency
            </h4>
            <ul className="space-y-3">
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
                    className="text-white/80 hover:text-[#40ddd3] transition-colors text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2"
                  >
                    <span className="text-[#40ddd3] text-xs">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-[#40ddd3] uppercase tracking-wider text-sm">
              Specialized Care
            </h4>
            <ul className="space-y-2.5">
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
                    className="text-white/80 hover:text-[#40ddd3] transition-colors text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2"
                  >
                    <span className="text-[#40ddd3] text-xs">›</span>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col items-center sm:items-start">
            <h4 className="font-bold text-lg mb-6 text-[#40ddd3] uppercase tracking-wider text-sm">
              Contact & Location
            </h4>
            <ul className="space-y-4 text-base text-white/90">
              <li className="flex items-center sm:items-start justify-center sm:justify-start gap-3">
                <i className="fa-solid fa-location-dot text-[#40ddd3] text-lg shrink-0 mt-1"></i>
                <span className="text-center sm:text-left">281 Cambridge Street, Burlington, MA 01803</span>
              </li>
              <li className="flex items-center sm:items-start justify-center sm:justify-start gap-3">
                <i className="fa-solid fa-phone text-[#40ddd3] text-lg shrink-0 mt-1"></i>
                <div className="text-center sm:text-left">
                  <p className="font-bold text-white">
                    <a href="tel:+17812269910" className="hover:underline hover:text-[#40ddd3] transition-colors">+1 781-226-9910</a> <span className="text-[#40ddd3] text-xs font-normal">(24/7 Service)</span>
                  </p>
                </div>
              </li>
              <li className="flex items-center sm:items-start justify-center sm:justify-start gap-3">
                <i className="fa-solid fa-envelope text-[#40ddd3] text-lg shrink-0 mt-1"></i>
                <div className="space-y-0.5 text-sm text-center sm:text-left">
                  <p>info@akirapahomecareus.com</p>
                </div>
              </li>
            </ul>

            {/* AkiVault System Portal Link */}
            <div className="pt-5 w-full flex flex-col items-center sm:items-start">
              <span className="text-[11px] uppercase font-extrabold tracking-wider text-[#40ddd3] block mb-2">
                AkiVault™ System
              </span>
              <a
                href="https://akivualt.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AkiVault Home Care System"
                title="Open AkiVault Home Care System"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-[#40ddd3] text-white hover:text-gray-950 font-bold text-sm transition-all duration-300 shadow-md border border-white/15 hover:border-[#40ddd3] hover:scale-105 group"
              >
                <i className="fa-solid fa-shield-halved text-[#40ddd3] group-hover:text-gray-950 transition-colors text-base"></i>
                <span>AkiVault System</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs text-[#40ddd3] group-hover:text-gray-950 transition-colors"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Massachusetts Communities Service Grid in Footer */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="text-center sm:text-left mb-4">
            <h5 className="font-bold text-xs uppercase tracking-wider text-[#40ddd3]">
              Massachusetts Service Areas &amp; Communities (24/7 Care Dispatch):
            </h5>
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-xs text-white/80">
            <Link to="/locations/burlington-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Burlington, MA (HQ)</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/billerica-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Billerica, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/lexington-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Lexington, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/woburn-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Woburn, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/bedford-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Bedford, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/winchester-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Winchester, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/concord-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Concord, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/waltham-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Waltham, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/arlington-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Arlington, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/belmont-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Belmont, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/boston-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Boston, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/cambridge-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Cambridge, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations/newton-ma" className="hover:text-[#40ddd3] transition-colors font-semibold">Newton, MA</Link>
            <span className="text-white/30">•</span>
            <Link to="/locations" className="text-[#40ddd3] font-bold hover:underline">All Locations →</Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70 text-center md:text-left">
          <p>© {new Date().getFullYear()} Akirapa Home Care. All rights reserved.</p>
          
          {/* Quick Social Connect Links */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/60 hidden sm:inline">Follow Us:</span>
            {socialMediaLinks.map((social) => (
              <a
                key={`bottom-${social.name}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-[#40ddd3] text-white hover:text-gray-950 flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <i className={`${social.icon} text-sm`}></i>
              </a>
            ))}
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-xs sm:text-sm">
            <Link to="/ma-home-care-directory" className="hover:text-[#40ddd3] transition-colors font-semibold">MA Care Directory</Link>
            <Link to="/privacy" className="hover:text-[#40ddd3] transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#40ddd3] transition-colors">Terms of Service</Link>
            <Link to="/consumer-rights" className="hover:text-[#40ddd3] transition-colors">Consumer Rights</Link>
            <Link to="/privacy#hipaa-notice" className="hover:text-[#40ddd3] transition-colors text-white/60">HIPAA Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
