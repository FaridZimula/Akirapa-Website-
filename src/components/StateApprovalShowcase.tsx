import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Expand,
  MapPin,
  Phone,
  Play,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const POSTER_SRC = "/Blog Posters/IMG-20261220-WA0011.jpg";
const VIDEO_SRC = "/Blog Posters/VID-20261220-WA0010.mp4";
const POSTER_POST_PATH = "/blog/now-state-approved-masshealth-hcbs-provider";
const VIDEO_POST_PATH =
  "/blog/watch-akirapa-home-care-now-state-approved-masshealth-provider";

export const StateApprovalShowcase = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoStarted, setIsVideoStarted] = useState(false);
  const [isPosterModalOpen, setIsPosterModalOpen] = useState(false);

  useEffect(() => {
    if (!isPosterModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPosterModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPosterModalOpen]);

  const handlePlayVideo = () => {
    setIsVideoStarted(true);
    const vid = videoRef.current;
    if (vid) {
      vid.play().catch(() => {
        // Fallback: native controls remain visible if browser blocks programmatic play
      });
    }
  };

  return (
    <section
      id="breaking-state-approval"
      aria-labelledby="state-approval-heading"
      className="relative overflow-hidden border-y border-white/15 bg-gradient-to-br from-[#2e0744] via-[#4c1163] to-[#1e3a8a] text-white"
    >
      {/* Subtle ambient glow accents */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl" />

      {/* Main Content Container */}
      <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Clean, Uncluttered Header */}
        <div className="text-center lg:text-left space-y-1.5 mb-5 max-w-2xl mx-auto lg:mx-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-200">
            Official MassHealth HCBS Provider · Dec 20, 2026
          </p>
          <h2
            id="state-approval-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight text-white"
          >
            Akirapa Home Care Is{" "}
            <span className="bg-gradient-to-r from-white via-blue-200 to-blue-300 bg-clip-text text-transparent">
              Proudly State Approved
            </span>
          </h2>
          <p className="text-xs sm:text-sm font-medium text-white/85">
            Serving Middlesex County, the Boston Area &amp; Springfield.
          </p>
        </div>

        {/* 2 Clean Horizontal Featured Cards Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
          {/* POST 1: Official State Approval Poster */}
          <article className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-white/20 bg-white text-[#2e0744] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl">
            {/* Unobstructed Poster Frame */}
            <div className="relative flex h-56 sm:h-auto sm:w-44 xl:w-48 shrink-0 items-center justify-center overflow-hidden bg-[#2e0744]">
              <button
                type="button"
                onClick={() => setIsPosterModalOpen(true)}
                className="relative h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                aria-label="Open full-size Proudly State Approved MassHealth poster"
              >
                <img
                  src={POSTER_SRC}
                  alt="Proudly State Approved — Akirapa Home Care MassHealth Home & Community-Based Services Provider poster"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </div>

            {/* Clean Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-4 gap-3 text-left min-w-0">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#76248a]">
                  Official Poster · Dec 20, 2026
                </p>
                <h3 className="text-base sm:text-lg font-black leading-snug text-gray-900 group-hover:text-[#76248a] transition-colors">
                  <Link to={POSTER_POST_PATH}>
                    Proudly State Approved: MassHealth HCBS Provider
                  </Link>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  Authorized for Adult Companion, Home Health Aide, Homemaker,
                  and Personal Care across Middlesex, Boston &amp; Springfield.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2.5 border-t border-gray-100">
                <Button
                  asChild
                  size="sm"
                  className="flex-1 bg-[#76248a] hover:bg-[#561868] text-white font-bold rounded-xl h-9 text-xs shadow-sm"
                >
                  <Link to={POSTER_POST_PATH}>
                    <span>Read Notice</span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setIsPosterModalOpen(true)}
                  className="border border-gray-200 text-[#561868] hover:bg-purple-50 font-semibold rounded-xl h-9 text-xs px-3"
                >
                  <Expand className="mr-1 h-3.5 w-3.5" />
                  Poster
                </Button>
              </div>
            </div>
          </article>

          {/* POST 2: Official State Approval Video Announcement */}
          <article className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-white/20 bg-white text-[#1e3a8a] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl">
            {/* Unobstructed Video Stage */}
            <div className="relative flex h-56 sm:h-auto sm:w-44 xl:w-48 shrink-0 items-center justify-center overflow-hidden bg-[#1e1b4b]">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                controls={isVideoStarted}
                playsInline
                preload="metadata"
                onPlay={() => setIsVideoStarted(true)}
                className="h-full w-full object-contain bg-[#1e1b4b]"
                aria-label="Akirapa Home Care — Proudly State Approved MassHealth Provider video announcement"
              >
                Your browser does not support HTML5 video playback.
              </video>

              {!isVideoStarted && (
                <button
                  type="button"
                  onClick={handlePlayVideo}
                  className="absolute inset-0 flex items-center justify-center bg-[#1e1b4b]/25 transition-all hover:bg-[#1e1b4b]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                  aria-label="Play Akirapa State Approval announcement video"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600/95 text-white shadow-[0_0_0_5px_rgba(255,255,255,0.3),0_8px_20px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-blue-700">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                </button>
              )}
            </div>

            {/* Clean Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-4 gap-3 text-left min-w-0">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700">
                  Video Announcement · 0:25
                </p>
                <h3 className="text-base sm:text-lg font-black leading-snug text-gray-900 group-hover:text-blue-700 transition-colors">
                  <Link to={VIDEO_POST_PATH}>
                    WATCH: Proudly State Approved Announcement
                  </Link>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  Watch the announcement from our Burlington &amp; Springfield
                  offices. Predictive Care. Connected Families.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2.5 border-t border-gray-100">
                <Button
                  type="button"
                  size="sm"
                  onClick={handlePlayVideo}
                  className="flex-1 bg-gradient-to-r from-blue-700 to-[#76248a] hover:from-blue-800 hover:to-[#561868] text-white font-bold rounded-xl h-9 text-xs shadow-sm"
                >
                  <Play className="mr-1.5 h-3.5 w-3.5 fill-current" />
                  <span>{isVideoStarted ? "Replay" : "Play Video"}</span>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border border-gray-200 text-blue-700 hover:bg-blue-50 font-semibold rounded-xl h-9 text-xs px-3"
                >
                  <Link to={VIDEO_POST_PATH}>
                    Story
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        </div>

        {/* Clean, Breathable Bottom Strip */}
        <div className="mt-4 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm flex flex-col md:flex-row items-center justify-between gap-2.5">
          <p className="inline-flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1 text-xs text-white/90">
            <MapPin className="h-3.5 w-3.5 text-blue-200 shrink-0" />
            <span className="font-semibold text-white">Serving:</span>
            <span>Middlesex County</span>
            <span className="text-white/40">•</span>
            <span>Boston Area</span>
            <span className="text-white/40">•</span>
            <span>Springfield</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-[#561868] shadow-sm transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-blue-600" />
              <span>781-226-9910</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-1.5 text-xs font-bold text-white transition-colors"
            >
              <span>Eligibility Check</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-200 hover:text-white px-1.5 transition-colors"
            >
              <span>All Posts</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Size Poster Lightbox Modal */}
      {isPosterModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Official State Approved Poster"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140321]/90 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsPosterModalOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-3xl overflow-hidden rounded-2xl border-2 border-blue-400 bg-[#2e0744] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPosterModalOpen(false)}
              aria-label="Close full-size poster"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#2e0744] hover:bg-blue-600 hover:text-white transition-colors shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={POSTER_SRC}
              alt="Proudly State Approved — Akirapa Home Care MassHealth Home & Community-Based Services Provider full poster"
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
