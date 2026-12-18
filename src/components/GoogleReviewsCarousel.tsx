import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Sparkles } from "lucide-react";
import { GoogleReview, useGoogleBusinessProfile } from "@/hooks/useGoogleRating";

const GOOGLE_PROFILE_LINK = "https://share.google/QYAcphdsVR1yjwdLo";
const GOOGLE_WRITE_REVIEW_LINK =
  "https://www.google.com/search?q=Akirapa+Home+Care+Inc.+Burlington+MA#lrd=0x89e39f0e7f3ceda9:0xb8173043064ff6df,3,,,,";

function computeReadTimeMs(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.min(6000, Math.max(3500, 2200 + words * 80));
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "A";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const ProportionalStars = ({ rating, sizeClass = "w-3.5 h-3.5" }: { rating: number; sizeClass?: string }) => {
  const prefix = useId();
  return (
    <span className="inline-flex items-center gap-0.5 shrink-0" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((index) => {
        const fillPercent = Math.max(0, Math.min(1, rating - index)) * 100;
        const gradId = `${prefix}-s-${index}`;
        return (
          <svg key={index} className={`${sizeClass} shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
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
  );
};

const GoogleGlyph = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
  </svg>
);

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -48 : 48,
    opacity: 0,
    scale: 0.98,
  }),
};

export const GoogleReviewsCarousel = () => {
  const { rating, userRatingCount, reviews, isLoading } = useGoogleBusinessProfile();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  const elapsedRef = useRef(0);

  const safeIndex = reviews.length > 0 ? activeIndex % reviews.length : 0;
  const activeReview: GoogleReview | null = reviews[safeIndex] ?? null;
  const readTimeMs = activeReview ? computeReadTimeMs(activeReview.text) : 4500;

  const goTo = (nextIdx: number, dir: number) => {
    if (reviews.length === 0) return;
    elapsedRef.current = 0;
    setProgress(0);
    setDirection(dir);
    setActiveIndex((nextIdx + reviews.length) % reviews.length);
  };

  const handleNext = () => goTo(safeIndex + 1, 1);
  const handlePrev = () => goTo(safeIndex - 1, -1);

  useEffect(() => {
    elapsedRef.current = 0;
    setProgress(0);
  }, [activeReview?.id]);

  useEffect(() => {
    if (!activeReview || reviews.length <= 1 || isPaused || isHovered) {
      return;
    }

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTimestamp;
      lastTimestamp = now;
      elapsedRef.current += delta;

      const pct = Math.min(100, (elapsedRef.current / readTimeMs) * 100);
      setProgress(pct);

      if (elapsedRef.current >= readTimeMs) {
        elapsedRef.current = 0;
        setProgress(0);
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % reviews.length);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeReview, readTimeMs, reviews.length, isPaused, isHovered]);

  if (!isLoading && reviews.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Verified Google Business Profile Reviews"
      className="relative overflow-hidden py-8 sm:py-10 bg-gradient-to-br from-[#340944] via-[#561868] to-[#76248a] text-white border-b-2 border-[#fde047]/60"
    >
      {/* Exotic Ambient Orbs & Starry Backdrop */}
      <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none" />
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#40ddd3]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#fde047]/20 blur-3xl pointer-events-none" />

      <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-4xl">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
          <div className="space-y-1.5">
            <a
              href={GOOGLE_PROFILE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-[#fde047]/60 rounded-full px-3.5 py-1 text-xs font-extrabold text-[#fef08a] transition-all"
            >
              <GoogleGlyph className="w-3.5 h-3.5" />
              <span>Verified Google Business Profile</span>
              <Sparkles className="w-3 h-3 text-[#40ddd3]" />
            </a>
            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black tracking-tight leading-tight text-white">
              Trusted Voices From Families We Care For
            </h2>
          </div>

          {rating !== null && (
            <a
              href={GOOGLE_PROFILE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 self-start sm:self-auto bg-white text-gray-900 border-2 border-[#fde047] rounded-2xl px-4 py-2 shadow-lg hover:scale-[1.03] transition-transform shrink-0"
            >
              <GoogleGlyph className="w-4 h-4" />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-black tabular-nums leading-none text-gray-950">
                    {rating.toFixed(1)}
                  </span>
                  <ProportionalStars rating={rating} sizeClass="w-3.5 h-3.5" />
                </div>
                {userRatingCount !== null && (
                  <span className="text-[11px] font-bold text-gray-500 mt-0.5">
                    {userRatingCount} Google Reviews
                  </span>
                )}
              </div>
            </a>
          )}
        </div>

        {/* Exotic Carousel Card */}
        {isLoading ? (
          <div className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 animate-pulse h-40" />
        ) : activeReview ? (
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsHovered(true)}
            onBlurCapture={() => setIsHovered(false)}
            className="relative"
          >
            {/* Subtle Exotic Depth Halo */}
            <div className="hidden sm:block absolute -inset-x-3 top-2.5 bottom-1 rounded-3xl bg-gradient-to-r from-[#40ddd3]/25 via-fuchsia-400/20 to-[#fde047]/25 blur-sm -rotate-[0.5deg] pointer-events-none" />

            <div className="relative rounded-2xl bg-white/95 backdrop-blur-xl text-gray-900 border-2 border-[#fde047] shadow-[0_18px_44px_rgba(17,5,28,0.42)] overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#76248a] via-[#40ddd3] to-[#fde047]" />

              <div className="px-5 py-5 sm:px-8 sm:py-6 min-h-[156px] flex flex-col justify-between">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeReview.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3.5"
                  >
                    {/* Top Meta Row: Author + Stars + View Link */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-3 min-w-0">
                        {activeReview.authorPhotoUrl && !failedAvatars[activeReview.id] ? (
                          <img
                            src={activeReview.authorPhotoUrl}
                            alt={activeReview.authorName}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedAvatars((prev) => ({ ...prev, [activeReview.id]: true }))
                            }
                            className="w-10 h-10 rounded-full object-cover ring-2 ring-[#fde047] shadow-sm shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#561868] to-[#8e24aa] text-[#fef08a] font-black text-xs flex items-center justify-center ring-2 ring-[#fde047] shadow-sm shrink-0">
                            {getInitials(activeReview.authorName)}
                          </div>
                        )}

                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-black text-gray-950 text-sm sm:text-base truncate">
                              {activeReview.authorName}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                              <GoogleGlyph className="w-2.5 h-2.5" />
                              Google
                            </span>
                          </div>
                          <p className="text-xs font-medium text-gray-500">
                            {activeReview.relativeTime}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="inline-flex items-center gap-1.5 bg-purple-50 border border-purple-200/80 rounded-full px-3 py-1">
                          <ProportionalStars rating={activeReview.rating} sizeClass="w-3.5 h-3.5" />
                          <span className="text-xs font-black text-[#561868] tabular-nums">
                            {activeReview.rating.toFixed(1)}
                          </span>
                        </div>

                        {activeReview.reviewUrl && (
                          <a
                            href={activeReview.reviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${activeReview.authorName}'s review on Google`}
                            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#76248a] hover:text-[#561868] hover:underline"
                          >
                            <span className="hidden sm:inline">View on Google</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote
                      title={activeReview.text}
                      className="text-base sm:text-[17px] font-semibold text-gray-800 leading-relaxed line-clamp-4"
                    >
                      “{activeReview.text}”
                    </blockquote>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Adaptive Read-Time Progress Track */}
              {reviews.length > 1 && (
                <div className="h-1.5 w-full bg-purple-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#76248a] via-[#40ddd3] to-[#fbbf24] transition-none"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>

            {/* Controls Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {reviews.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Google review"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#561868] border border-white/30 flex items-center justify-center transition-all shadow-sm"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Google review"
                      className="w-8 h-8 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#561868] border border-white/30 flex items-center justify-center transition-all shadow-sm"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPaused((prev) => !prev)}
                      aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
                      className="inline-flex items-center gap-1.5 px-3 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/30 text-xs font-bold transition-all"
                    >
                      {isPaused ? (
                        <>
                          <Play className="w-3 h-3 text-[#fef08a]" />
                          <span>Paused</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3 h-3 text-[#40ddd3]" />
                          <span>Auto</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>

              {reviews.length > 1 && (
                <div className="flex items-center gap-1.5">
                  {reviews.map((rev, idx) => (
                    <button
                      key={rev.id}
                      type="button"
                      onClick={() => goTo(idx, idx >= safeIndex ? 1 : -1)}
                      aria-label={`Show review by ${rev.authorName}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === safeIndex
                          ? "w-7 bg-[#fde047] shadow-[0_0_8px_rgba(253,224,71,0.8)]"
                          : "w-2 bg-white/35 hover:bg-white/65"
                      }`}
                    />
                  ))}
                </div>
              )}

              <a
                href={GOOGLE_WRITE_REVIEW_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#fef08a] hover:bg-white text-gray-950 font-black text-xs px-3.5 py-2 rounded-full shadow-md border border-white/60 transition-all hover:scale-105"
              >
                <GoogleGlyph className="w-3.5 h-3.5" />
                <span>Leave a Google Review</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};
