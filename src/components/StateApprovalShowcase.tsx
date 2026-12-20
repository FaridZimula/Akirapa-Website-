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
  { label: "Middlesex County", note: "Burlington HQ" },
  { label: "Boston Area", note: "Greater Boston" },
  { label: "Springfield", note: "Springfield Office" },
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
      className="relative overflow-hidden border-y-4 border-[#fde047] bg-gradient-to-br from-[#2e0744] via-[#4c1163] to-[#134e5e] text-white"
    >
      {/* Top animated brand ribbon */}
      <div className="h-1.5 w-full xmas-candy-border" />

      {/* Subtle ambient glow accents */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#40ddd3]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#fde047]/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 xmas-snow-dots opacity-30" />

      {/* Urgent Breaking News Ticker Bar */}
      <div className="relative z-10 border-b border-white/15 bg-[#230435]/85 backdrop-blur-sm">
        <div className="container-narrow mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2 px-4 sm:px-6 lg:px-8 py-2.5 text-xs font-extrabold tracking-wide">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-white shadow-md ring-1 ring-[#fde047]/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#fef08a] opacity-90" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fef08a]" />
              </span>
              Breaking News
            </span>
            <span className="text-[#fef08a] uppercase tracking-wider text-[11px] sm:text-xs">
              Major State Approval Milestone • Dec 20, 2026
            </span>
          </div>
          <a
            href="tel:+17812269910"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#40ddd3] hover:text-[#fef08a] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Accepting Referrals: 781-226-9910</span>
          </a>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="container-narrow relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Section Heading */}
        <div className="mx-auto max-w-4xl text-center space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#fde047]/60 bg-[#fde047]/15 px-4 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wider text-[#fef08a] shadow-sm backdrop-blur-sm">
            <Megaphone className="h-4 w-4 text-[#fde047]" />
            <span>Official Massachusetts State Provider Announcement</span>
          </div>

          <h2
            id="state-approval-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white"
          >
            Akirapa Home Care Is{" "}
            <span className="bg-gradient-to-r from-[#fef08a] via-[#fde047] to-[#40ddd3] bg-clip-text text-transparent">
              Now State Approved!
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-sm sm:text-lg font-medium text-white/90 leading-relaxed">
            We are officially approved as a{" "}
            <strong className="font-extrabold text-[#fef08a]">
              MassHealth Home &amp; Community-Based Services (HCBS) Provider
            </strong>
            . Eligible families across Middlesex County, the Boston Area, and
            Springfield can now access our trusted, predictive in-home care.
          </p>

          {/* Approved Services Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {approvedServices.map((service) => (
              <span
                key={service}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#40ddd3]/45 bg-white/10 px-3.5 py-1 text-xs sm:text-sm font-bold text-white backdrop-blur-sm"
              >
                <BadgeCheck className="h-4 w-4 text-[#40ddd3] shrink-0" />
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* 2 Featured Front Posts Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* POST 1: Official State Approval Poster */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#fde047]/80 bg-white text-gray-900 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-12px_rgba(253,224,71,0.28)]">
            {/* Top Priority Strip */}
            <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#561868] to-[#76248a] px-4 sm:px-5 py-2.5 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fde047] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-gray-950 shrink-0">
                  <Sparkles className="h-3 w-3" />
                  Crucial #1
                </span>
                <span className="truncate text-xs font-extrabold uppercase tracking-wider text-white/95">
                  Official Announcement Poster
                </span>
              </div>
              <span className="shrink-0 text-[11px] font-bold text-[#fef08a]">
                Dec 20, 2026
              </span>
            </div>

            {/* Full Poster Display (uncropped so all text is readable) */}
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#2e0744] via-[#3c0958] to-[#2e0744]">
              <button
                type="button"
                onClick={() => setIsPosterModalOpen(true)}
                className="relative h-full w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fde047]"
                aria-label="Open full-size Now State Approved MassHealth poster"
              >
                <img
                  src={POSTER_SRC}
                  alt="Now State Approved! Akirapa Home Care MassHealth Home & Community-Based Services Provider poster"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
              <button
                type="button"
                onClick={() => setIsPosterModalOpen(true)}
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-gray-950/75 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition-all hover:bg-[#fde047] hover:text-gray-950"
                aria-label="Zoom poster image"
              >
                <Expand className="h-3.5 w-3.5" />
                <span>Full View</span>
              </button>
            </div>

            {/* Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
              <div className="space-y-2.5 text-left">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#76248a]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-0.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    MassHealth HCBS Approved
                  </span>
                  <span className="text-gray-500">4 min read</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black leading-snug text-gray-900 group-hover:text-[#76248a] transition-colors">
                  <Link to={POSTER_POST_PATH}>
                    NOW STATE APPROVED: Official MassHealth Home &amp;
                    Community-Based Services Provider
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Akirapa Home Care is now state approved to deliver{" "}
                  <strong className="text-gray-800">
                    Adult Companion, Home Health Aide, Homemaker, and Personal
                    Care
                  </strong>{" "}
                  across Middlesex, the Boston Area, and Springfield.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-purple-100">
                <Button
                  asChild
                  className="flex-1 bg-[#76248a] hover:bg-[#561868] text-white font-extrabold rounded-xl h-11 shadow-md button-shimmer"
                >
                  <Link to={POSTER_POST_PATH}>
                    <span>Read Full Notice</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsPosterModalOpen(true)}
                  className="border-2 border-[#76248a]/30 text-[#561868] hover:bg-purple-50 font-bold rounded-xl h-11"
                >
                  <Expand className="mr-1.5 h-4 w-4" />
                  View Poster
                </Button>
              </div>
            </div>
          </article>

          {/* POST 2: Official State Approval Video Announcement */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#40ddd3]/80 bg-white text-gray-900 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-12px_rgba(64,221,211,0.28)]">
            {/* Top Priority Strip */}
            <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#0f525c] via-[#136f7d] to-[#561868] px-4 sm:px-5 py-2.5 text-white">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#40ddd3] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-gray-950 shrink-0">
                  <Play className="h-3 w-3 fill-current" />
                  Crucial #2
                </span>
                <span className="truncate text-xs font-extrabold uppercase tracking-wider text-white/95">
                  Official Video Announcement
                </span>
              </div>
              <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-bold text-[#fef08a]">
                <Volume2 className="h-3.5 w-3.5" />
                0:25
              </span>
            </div>

            {/* Vertical Video Stage matching Poster aspect ratio */}
            <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#230435] via-[#350a4e] to-[#0f3d47]">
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

              {/* Sleek Play Overlay shown before user starts playback */}
              {!isVideoStarted && (
                <button
                  type="button"
                  onClick={handlePlayVideo}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-[#1f0330]/80 via-[#1f0330]/25 to-transparent transition-all hover:bg-[#1f0330]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#40ddd3]"
                  aria-label="Play Akirapa State Approval announcement video"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#fde047] text-[#3b0764] shadow-[0_0_0_8px_rgba(253,224,71,0.28),0_12px_32px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-9 w-9 translate-x-0.5 fill-current" />
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-gray-950/75 px-4 py-1.5 text-xs font-black uppercase tracking-wider text-white backdrop-blur-md">
                    <Volume2 className="h-3.5 w-3.5 text-[#40ddd3]" />
                    Watch Official Announcement (0:25)
                  </span>
                </button>
              )}
            </div>

            {/* Card Copy & Actions */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
              <div className="space-y-2.5 text-left">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0f6d75]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5">
                    <Megaphone className="h-3.5 w-3.5" />
                    Watch Now • Sound On
                  </span>
                  <span className="text-gray-500">25 sec spotlight</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black leading-snug text-gray-900 group-hover:text-[#0f6d75] transition-colors">
                  <Link to={VIDEO_POST_PATH}>
                    WATCH: Big News — Akirapa Home Care Is Now State Approved!
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Hear the official announcement covering our new MassHealth
                  HCBS approval and offices in{" "}
                  <strong className="text-gray-800">
                    Burlington &amp; Springfield
                  </strong>
                  . Predictive Care. Connected Families. Empowered Independence.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-teal-100">
                <Button
                  type="button"
                  onClick={handlePlayVideo}
                  className="flex-1 bg-gradient-to-r from-[#0f6d75] to-[#561868] hover:from-[#0c575d] hover:to-[#431251] text-white font-extrabold rounded-xl h-11 shadow-md button-shimmer"
                >
                  <Play className="mr-2 h-4 w-4 fill-current" />
                  <span>{isVideoStarted ? "Replay / Focus Video" : "Play Video Now"}</span>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-[#0f6d75]/35 text-[#0f525c] hover:bg-teal-50 font-bold rounded-xl h-11"
                >
                  <Link to={VIDEO_POST_PATH}>
                    Read Story
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </article>
        </div>

        {/* Crucial Regional & Call-To-Action Strip */}
        <div className="mt-8 sm:mt-10 rounded-3xl border border-[#fde047]/45 bg-white/10 p-5 sm:p-6 backdrop-blur-md shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            {/* Service Regions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-center sm:text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fde047] text-[#3b0764] shadow-md">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-black uppercase tracking-wider text-[#fef08a]">
                  Now Accepting MassHealth &amp; Private-Duty Referrals
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  {serviceRegions.map((region) => (
                    <span
                      key={region.label}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#230435]/60 px-2.5 py-1 text-xs font-bold text-white border border-white/15"
                    >
                      <span>{region.label}</span>
                      <span className="text-[#40ddd3] font-semibold">
                        · {region.note}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
              <a
                href="tel:+17812269910"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#fde047] hover:bg-[#fef08a] px-6 py-3.5 text-sm sm:text-base font-black text-gray-950 shadow-lg transition-all hover:scale-105 active:scale-95 button-shimmer"
              >
                <Phone className="h-4 w-4 text-[#561868]" />
                <span>Call 781-226-9910</span>
              </a>
              <Button
                asChild
                variant="outline"
                className="rounded-2xl border-2 border-[#40ddd3] bg-white/10 text-white hover:bg-[#40ddd3] hover:text-gray-950 font-extrabold h-auto py-3.5 px-5 transition-all"
              >
                <Link to="/contact">
                  <span>Request Eligibility Check</span>
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center border-t border-white/15 pt-3">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#fef08a] hover:text-[#40ddd3] transition-colors"
            >
              <span>Explore All Official Updates &amp; Senior Care Blog Posts</span>
              <ArrowRight className="h-3.5 w-3.5" />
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
