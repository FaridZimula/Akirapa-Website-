import { ReactNode, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ChatBot from "../ChatBot";
import CookieConsent from "../CookieConsent";
import { SnowfallOverlay } from "../christmas/SnowfallOverlay";

interface LayoutProps {
  children: ReactNode;
}

const FIRST_FOUR_TAB_PREFIXES = [
  "/",
  "/services",
  "/dementia-care",
  "/post-hospital-recovery",
  "/post-hospitalization-care",
  "/24-hour-care",
  "/24-hour-home-care",
  "/about",
  "/pricing",
  "/pricing-guide",
  "/sample-shift-report",
  "/shift-report",
  "/standards",
  "/our-standards",
  "/faqs",
  "/faq",
  "/profile",
  "/leadership",
  "/locations",
];

const isChristmasTabRoute = (pathname: string) => {
  if (pathname === "/") return true;
  return FIRST_FOUR_TAB_PREFIXES.some(
    (prefix) => prefix !== "/" && (pathname === prefix || pathname.startsWith(`${prefix}/`))
  );
};

const Layout = ({ children }: LayoutProps) => {
  const { pathname } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const showFestiveSnow = isChristmasTabRoute(pathname);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when page is scrolled down 400px
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip w-full bg-[#fdfbf7]">
      {showFestiveSnow && <SnowfallOverlay />}
      <Navbar />
      <main className="flex-1 pt-20 md:pt-32 w-full overflow-x-clip">{children}</main>
      <Footer />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-5 left-4 sm:bottom-8 sm:left-8 z-40 p-3 sm:p-4 rounded-full bg-gradient-to-br from-[#76248a] to-[#14533c] border border-[#f3d98b]/60 text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.45)] focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 min-h-[44px] min-w-[44px] flex items-center justify-center ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Floating 24/7 AI / Live Chat Widget (hidden on home page) */}
      {pathname !== "/" && <ChatBot />}

      {/* Interactive Cookie, Privacy & HIPAA Compliance Banner */}
      <CookieConsent />
    </div>
  );
};

export default Layout;
