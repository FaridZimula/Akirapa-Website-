import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  Expand,
  MapPin,
  Megaphone,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const POSTER_SRC = "/Blog Posters/IMG-20261220-WA0011.jpg";
const VIDEO_SRC = "/Blog Posters/VID-20261220-WA0010.mp4";
const POSTER_POST_PATH = "/blog/now-state-approved-masshealth-hcbs-provider";
const VIDEO_POST_PATH =
  "/blog/watch-akirapa-home-care-now-state-approved-masshealth-provider";

const approvedServices = [
  "Adult Companion",
  "Home Health Aide",
  "Homemaker",
  "Personal Care",
];

const serviceRegions = [
  "Middlesex County",
  "Boston Area",
  "Springfield",
];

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
      className="relative overflow-hidden border-y-2 border-[#fde047] bg-gradient-to-br from-[#2e0744] via-[#4c1163] to-[#134e5e] text-white"
    >
      {/* Top animated brand ribbon */}
      <div className="h-1 w-full xmas-candy-border" />

      {/* Subtle ambient glow accents */}
      <div className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-[#40ddd3]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#fde047]/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 xmas-snow-dots opacity-25" />

      {/* Compact Breaking News Ticker Bar */}
      <div className="relative z-10 border-b border-white/15 bg-[#230435]/85 backdrop-blur-sm">
        <div className="container-narrow mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 px-4 sm:px-6 lg:px-8 py-1.5 text-[11px] font-extrabold tracking-wide">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-sm ring-1 ring-[#fde047]/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fef08a] opacity-90" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#fef08a]" />
              </span>
              Breaking News
            </span>
            <span className="text-[#fef08a] uppercase tracking-wider">
              Official MassHealth State Approval • Dec 20, 2026
            </span>
          </div>
          <a
            href="tel:+17812269910"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#40ddd3] hover:text-[#fef08a] transition-colors"
          >
            <Phone className="h-3 w-3" />
            <span>Accepting Referrals: 781-226-9910</span>
          </a>
        </div>
      </div>

      {/* Main Compact Content Container */}
      <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Compact Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-5">
          <div className="space-y-1.5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#fde047]/55 bg-[#fde047]/15 px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#fef08a]">
              <Megaphone className="h-3.5 w-3.5 text-[#fde047]" />
              <span>Official Massachusetts State Provider</span>
            </div>
            <h2
              id="state-approval-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight text-white"
            >
              Akirapa Home Care Is{" "}
              <span className="bg-gradient-to-r from-[#fef08a] via-[#fde047] to-[#40ddd3] bg-clip-text text-transparent">
                Now State Approved!
              </span>
            </h2>
            <p className="text-xs sm:text-sm font-medium text-white/90">
              Official{" "}
              <strong className="font-extrabold text-[#fef08a]">
                MassHealth Home &amp; Community-Based Services (HCBS) Provider
              </strong>{" "}
              serving Middlesex County, the Boston Area &amp; Springfield.
            </p>
          </div>

          {/* Approved Services Chips */}
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-1.5 shrink-0">
            {approvedServices.map((service) => (
              <span
                key={service}
                className="inline-flex items-center gap-1 rounded-full border border-[#40ddd3]/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm"
              >
                <BadgeCheck className="h-3.5 w-3.5 text-[#40ddd3] shrink-0" />
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* 2 Compact Horizontal Featured Front Posts Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5 items-stretch">
          {/* POST 1: Official State Approval Poster */}
          <article className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border-2 border-[#fde047]/80 bg-white text-gray-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(253,224,71,0.3)]">
            {/* Compact Portrait Poster Frame (matches 4:5 poster naturally) */}
            <div className="relative flex h-56 sm:h-auto sm:w-44 xl:w-48 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b from-[#2e0744] via-[#3c0958] to-[#2e0744]">
              <button
                type="button"
                onClick={() => setIsPosterModalOpen(true)}
                className="relative h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde047]"
                aria-label="Open full-size Now State Approved MassHealth poster"
              >
                <img
                  src={POSTER_SRC}
                  alt="Now State Approved! Akirapa Home Care MassHealth Home & Community-Based Services Provider poster"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#fde047] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-gray-950 shadow">
                <Sparkles className="h-2.5 w-2.5" />
                Crucial #1
              </span>
              <button
                type="button"
                onClick={() => setIsPosterModalOpen(true)}
                className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-gray-950/80 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition-colors hover:bg-[#fde047] hover:text-gray-950"
                aria-label="Zoom poster image"
              >
                <Expand className="h-3 w-3" />
                <span>Zoom</span>
              </button>
            </div>

            {/* Compact Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-4 space-y-3 text-left min-w-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-extrabold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-[#76248a]">
                    <ShieldCheck className="h-3 w-3" />
                    Official Poster
                  </span>
                  <span className="text-gray-400">Dec 20, 2026</span>
                </div>
                <h3 className="text-base sm:text-lg font-black leading-snug text-gray-900 group-hover:text-[#76248a] transition-colors">
                  <Link to={POSTER_POST_PATH}>
                    NOW STATE APPROVED: Official MassHealth HCBS Provider
                  </Link>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  Authorized to provide Adult Companion, Home Health Aide,
                  Homemaker, and Personal Care across Middlesex, Boston &amp;
                  Springfield.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-purple-100">
                <Button
                  asChild
                  size="sm"
                  className="flex-1 bg-[#76248a] hover:bg-[#561868] text-white font-extrabold rounded-xl h-9 text-xs shadow-sm button-shimmer"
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
                  className="border-[#76248a]/35 text-[#561868] hover:bg-purple-50 font-bold rounded-xl h-9 text-xs px-3"
                >
                  <Expand className="mr-1 h-3.5 w-3.5" />
                  Poster
                </Button>
              </div>
            </div>
          </article>

          {/* POST 2: Official State Approval Video Announcement */}
          <article className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border-2 border-[#40ddd3]/80 bg-white text-gray-900 shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(64,221,211,0.3)]">
            {/* Compact Portrait Video Stage */}
            <div className="relative flex h-56 sm:h-auto sm:w-44 xl:w-48 shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b from-[#230435] via-[#350a4e] to-[#0f3d47]">
              <video
                ref={videoRef}
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                controls={isVideoStarted}
                playsInline
                preload="metadata"
                onPlay={() => setIsVideoStarted(true)}
                className="h-full w-full object-contain bg-[#230435]"
                aria-label="Big News: Akirapa Home Care is now State Approved MassHealth Provider video announcement"
              >
                Your browser does not support HTML5 video playback.
              </video>

              <span className="pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#40ddd3] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-gray-950 shadow z-10">
                <Play className="h-2.5 w-2.5 fill-current" />
                Crucial #2
              </span>

              {!isVideoStarted && (
                <button
                  type="button"
                  onClick={handlePlayVideo}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-t from-[#1f0330]/80 via-[#1f0330]/25 to-transparent transition-all hover:bg-[#1f0330]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#40ddd3]"
                  aria-label="Play Akirapa State Approval announcement video"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fde047] text-[#3b0764] shadow-[0_0_0_5px_rgba(253,224,71,0.28),0_8px_20px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-gray-950/75 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-sm">
                    <Volume2 className="h-3 w-3 text-[#40ddd3]" />
                    0:25 Video
                  </span>
                </button>
              )}
            </div>

            {/* Compact Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-4 space-y-3 text-left min-w-0">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-extrabold uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[#0f6d75]">
                    <Megaphone className="h-3 w-3" />
                    Video Announcement
                  </span>
                  <span className="text-gray-400">0:25 watch</span>
                </div>
                <h3 className="text-base sm:text-lg font-black leading-snug text-gray-900 group-hover:text-[#0f6d75] transition-colors">
                  <Link to={VIDEO_POST_PATH}>
                    WATCH: Big News — Akirapa Home Care Is Now State Approved!
                  </Link>
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                  Watch the announcement from our Burlington &amp; Springfield
                  offices. Predictive Care. Connected Families. Empowered
                  Independence.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-teal-100">
                <Button
                  type="button"
                  size="sm"
                  onClick={handlePlayVideo}
                  className="flex-1 bg-gradient-to-r from-[#0f6d75] to-[#561868] hover:from-[#0c575d] hover:to-[#431251] text-white font-extrabold rounded-xl h-9 text-xs shadow-sm button-shimmer"
                >
                  <Play className="mr-1.5 h-3.5 w-3.5 fill-current" />
                  <span>{isVideoStarted ? "Replay" : "Play Video"}</span>
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-[#0f6d75]/35 text-[#0f525c] hover:bg-teal-50 font-bold rounded-xl h-9 text-xs px-3"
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

        {/* Compact Bottom Regional & Referral Strip */}
        <div className="mt-4 rounded-2xl border border-[#fde047]/40 bg-white/10 px-4 py-2.5 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs font-bold text-white">
            <span className="inline-flex items-center gap-1.5 text-[#fef08a] font-black uppercase tracking-wider text-[11px]">
              <MapPin className="h-3.5 w-3.5" />
              Now Serving:
            </span>
            {serviceRegions.map((region) => (
              <span
                key={region}
                className="rounded-md bg-[#230435]/60 px-2 py-0.5 text-[11px] border border-white/15"
              >
                {region}
              </span>
            ))}
            <span className="hidden xl:inline text-[11px] text-white/75 font-medium">
              • Offices in Burlington &amp; Springfield
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#fde047] hover:bg-[#fef08a] px-4 py-1.5 text-xs font-black text-gray-950 shadow-md transition-all hover:scale-105"
            >
              <Phone className="h-3.5 w-3.5 text-[#561868]" />
              <span>Call 781-226-9910</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 rounded-xl border border-[#40ddd3]/70 bg-white/10 hover:bg-[#40ddd3] hover:text-gray-950 px-3.5 py-1.5 text-xs font-extrabold text-white transition-all"
            >
              <span>Eligibility Check</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#fef08a] hover:text-[#40ddd3] px-1.5 transition-colors"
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
          aria-label="Official Now State Approved Poster"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsPosterModalOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-3xl overflow-hidden rounded-2xl border-2 border-[#fde047] bg-[#2e0744] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPosterModalOpen(false)}
              aria-label="Close full-size poster"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gray-950/80 text-white hover:bg-[#fde047] hover:text-gray-950 transition-colors shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={POSTER_SRC}
              alt="Now State Approved! Akirapa Home Care MassHealth Home & Community-Based Services Provider full poster"
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
};
