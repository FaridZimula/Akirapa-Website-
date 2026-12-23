import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useData } from "@/context/DataContext";
import { BlogPost } from "@/data/blogPosts";
import FacebookVideoEmbed from "@/components/blog/FacebookVideoEmbed";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";

const TOPICS = [
  { id: "all", label: "All Topics", icon: "fa-newspaper" },
  { id: "Official Announcement", label: "Official Announcement", icon: "fa-bullhorn" },
  { id: "Senior Transportation", label: "Senior Transportation", icon: "fa-car-side" },
  { id: "Care Advisory & Planning", label: "Care Advisory & Planning", icon: "fa-clipboard-user" },
  { id: "Caregiver Support", label: "Caregiver Support", icon: "fa-heart-pulse" },
  { id: "Respite Care", label: "Respite Care", icon: "fa-couch" },
  { id: "Senior Safety", label: "Senior Safety", icon: "fa-shield-halved" },
  { id: "Senior Living", label: "Senior Living", icon: "fa-house-user" },
  { id: "Memory & Dementia", label: "Memory & Dementia", icon: "fa-brain" },
  { id: "Post-Hospital Recovery", label: "Post-Hospital Recovery", icon: "fa-hospital-user" },
  { id: "Nutrition & Wellness", label: "Nutrition & Wellness", icon: "fa-apple-whole" },
];

const POSTS_PER_PAGE = 6; // 6 posts per page (2 rows of 3 columns, or 3 rows of 2 columns)

const getPostViews = (post: BlogPost): number => {
  try {
    const key = `akirapa_blog_views_${post.id}`;
    const stored = localStorage.getItem(key);
    return stored ? parseInt(stored, 10) : post.initialViews || 350;
  } catch {
    return post.initialViews || 350;
  }
};

const Blog = () => {
  const { blogPosts } = useData();
  const publishedPosts = blogPosts.filter((post) => post.status !== "draft");
  const videoPosts = publishedPosts.filter((post) => Boolean(post.videoEmbed));
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewsMap, setViewsMap] = useState<Record<string, number>>({});

  // Floating topics widget state
  const [isTopicsOpen, setIsTopicsOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [cardPosition, setCardPosition] = useState(() => {
    if (typeof window !== "undefined") {
      return { x: Math.max(16, window.innerWidth - 330), y: 220 };
    }
    return { x: 24, y: 220 };
  });
  const [isVibrating, setIsVibrating] = useState(false);
  const dragDistanceRef = React.useRef(0);
  const startPosRef = React.useRef({ x: 0, y: 0 });
  const navCardRef = React.useRef<HTMLDivElement>(null);

  // 100x Hyper-Speed Vibration: Buzzes for exactly 1 second, waits for 5 seconds, continuous loop
  useEffect(() => {
    let stopTimer: ReturnType<typeof setTimeout>;
    const triggerVibration = () => {
      setIsVibrating(true);
      stopTimer = setTimeout(() => {
        setIsVibrating(false);
      }, 1000); // 1 second high-speed vibration
    };

    triggerVibration();
    const interval = setInterval(triggerVibration, 6000); // 1s vibrate + 5s wait = 6s cycle

    return () => {
      clearInterval(interval);
      clearTimeout(stopTimer);
    };
  }, []);

  // Load view counts on mount
  useEffect(() => {
    const map: Record<string, number> = {};
    publishedPosts.forEach((post) => {
      map[post.id] = getPostViews(post);
    });
    setViewsMap(map);
  }, []);

  // Filter posts by topic
  const filteredPosts = selectedTopic === "all"
    ? publishedPosts
    : publishedPosts.filter((post) => post.category === selectedTopic);

  // Pagination calculation
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handleTopicSelect = (topicId: string) => {
    setSelectedTopic(topicId);
    setCurrentPage(1);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    startPosRef.current = { x: e.clientX, y: e.clientY };
    dragDistanceRef.current = 0;
    setIsDragging(true);
    const rect = navCardRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dist = Math.hypot(e.clientX - startPosRef.current.x, e.clientY - startPosRef.current.y);
    dragDistanceRef.current = dist;
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    setCardPosition({
      x: Math.max(8, Math.min(window.innerWidth - 290, newX)),
      y: Math.max(120, Math.min(window.innerHeight - 100, newY)),
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    startPosRef.current = { x: touch.clientX, y: touch.clientY };
    dragDistanceRef.current = 0;
    setIsDragging(true);
    const rect = navCardRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const dist = Math.hypot(touch.clientX - startPosRef.current.x, touch.clientY - startPosRef.current.y);
    dragDistanceRef.current = dist;
    const newX = touch.clientX - dragOffset.x;
    const newY = touch.clientY - dragOffset.y;
    setCardPosition({
      x: Math.max(8, Math.min(window.innerWidth - 290, newX)),
      y: Math.max(80, Math.min(window.innerHeight - 100, newY)),
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleHeaderClick = () => {
    if (dragDistanceRef.current < 8) {
      setIsTopicsOpen((prev) => !prev);
    }
  };

  return (
    <Layout>
      <SEO
        title="Senior Care Insights, Guides & Family Resources in Massachusetts | Akirapa Blog"
        description="Expert senior home care guides, caregiver burnout tips, fall prevention, Alzheimer's support, and elder care advice from certified healthcare professionals at Akirapa Home Care."
        keywords="senior care blog Massachusetts, caregiver resources Burlington MA, elder care advice MA, Alzheimer's care guides, in-home care tips"
        path="/blog"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Senior Care Blog", path: "/blog" }
        ]}
      />

      {/* Desktop Floating Interactive & Draggable Topics Navigator Widget */}
      <div
        ref={navCardRef}
        className={`hidden md:block fixed z-40 w-80 overflow-hidden rounded-2xl border-2 border-[#fde047] bg-white shadow-2xl animate-purple-glow transition-all duration-200 ${
          isVibrating ? "animate-vibrate-hyper ring-2 ring-[#fde047] shadow-[0_0_30px_rgba(118,36,138,0.45)]" : ""
        }`}
        style={{ left: `${cardPosition.x}px`, top: `${cardPosition.y}px` }}
      >
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={handleHeaderClick}
          style={{ cursor: isDragging ? "grabbing" : "pointer" }}
          className="flex items-center justify-between bg-gradient-to-r from-[#8e24aa] via-[#76248a] to-[#561868] px-4 py-3.5 text-white select-none button-shimmer shadow-md transition-all hover:brightness-105"
          title="Click anywhere to shrink/expand topics, or drag to move"
        >
          <div className="flex items-center gap-3">
            <span className="relative flex h-3.5 w-3.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#40ddd3] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#40ddd3] shadow-[0_0_8px_rgba(64,221,211,0.85)]"></span>
            </span>
            <i className="fa-solid fa-layer-group text-[#fef08a] text-base"></i>
            <div>
              <span className="text-xs font-black uppercase tracking-wider block">Blog Topics Navigator</span>
              <span className="text-[10px] text-purple-200 block font-medium -mt-0.5">
                Click to {isTopicsOpen ? "shrink" : "explore 7 topics"} • Drag to move
              </span>
            </div>
          </div>
          <div className="rounded-lg p-1.5 bg-purple-950/40 hover:bg-purple-900/60 border border-[#fde047]/40 transition-transform duration-300">
            <i className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 ${isTopicsOpen ? "rotate-180 text-[#fef08a]" : "rotate-0 text-white"}`}></i>
          </div>
        </div>

        {isTopicsOpen && (
          <nav className="max-h-80 space-y-1.5 overflow-y-auto p-3 bg-white animate-fadeIn" aria-label="Blog Topics">
            {TOPICS.map((topic) => {
              const isSelected = selectedTopic === topic.id;
              const count = topic.id === "all"
                ? publishedPosts.length
                : publishedPosts.filter((p) => p.category === topic.id).length;

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicSelect(topic.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-[#76248a] to-[#561868] text-white shadow-md shadow-purple-950/15 scale-[1.02]"
                      : "text-gray-700 hover:bg-purple-50 hover:text-[#76248a]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <i className={`fa-solid ${topic.icon} w-4 text-center ${isSelected ? "text-[#40ddd3]" : "text-[#76248a]"}`}></i>
                    <span>{topic.label}</span>
                  </div>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                    isSelected ? "bg-[#fef08a] text-gray-950 font-black shadow-sm" : "bg-purple-50 text-[#76248a] border border-purple-100"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Mobile Floating Topics Action Button & Drawer */}
      <div className="md:hidden fixed bottom-20 right-4 z-40 flex flex-col items-end">
        {isTopicsOpen && (
          <div className="mb-2 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border-2 border-[#fde047] bg-white shadow-2xl p-2.5 space-y-1 animate-tab-slide">
            <div className="flex items-center justify-between px-2 py-1.5 border-b border-purple-100 text-xs font-extrabold text-[#76248a]">
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-layer-group text-[#40ddd3]"></i>
                Filter by Topic
              </span>
              <button
                type="button"
                onClick={() => setIsTopicsOpen(false)}
                className="text-gray-400 hover:text-gray-700 text-sm font-bold p-1"
                aria-label="Close topics menu"
              >
                ✕
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-1 pt-1">
              {TOPICS.map((topic) => {
                const isSelected = selectedTopic === topic.id;
                const count = topic.id === "all"
                  ? publishedPosts.length
                  : publishedPosts.filter((p) => p.category === topic.id).length;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => { handleTopicSelect(topic.id); setIsTopicsOpen(false); }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-[#76248a] text-white"
                        : "text-gray-700 hover:bg-purple-50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <i className={`fa-solid ${topic.icon} w-4 text-center ${isSelected ? "text-[#40ddd3]" : "text-[#76248a]"}`}></i>
                      <span>{topic.label}</span>
                    </div>
                    <span className="text-[10px] font-extrabold bg-purple-50 text-[#76248a] px-1.5 py-0.5 rounded-full border border-purple-100">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsTopicsOpen(!isTopicsOpen)}
          className="flex items-center gap-2 bg-[#76248a] hover:bg-[#561868] text-white px-3.5 py-2.5 rounded-full shadow-2xl border-2 border-[#fde047] font-black text-xs transition-transform active:scale-95"
          aria-label="Toggle blog topics filter"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#40ddd3] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#40ddd3]"></span>
          </span>
          <i className="fa-solid fa-layer-group text-[#40ddd3] text-sm"></i>
          <span>Topics</span>
        </button>
      </div>

      {/* Hero Header with Bright Christmas Company Purple Backdrop */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 left-0 right-0 z-20" />
        <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none z-0" />
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/CARE GIVER  (4).jpg"
            alt="Akirapa Senior Care Blog"
            className="w-full h-full object-cover opacity-[0.22] mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#76248a]/70 via-[#561868]/65 to-[#76248a]/80" />
        </div>

        {/* Santa Sleigh flying subtly in upper sky */}
        <div className="hidden lg:block absolute top-14 right-8 w-56 opacity-90 pointer-events-none z-10">
          <SantaSleighIllustration className="w-full h-auto" />
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-[#fef08a] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-[#fde047]/40">
            <i className="fa-solid fa-snowflake text-[#40ddd3]"></i>
            <i className="fa-solid fa-book-open"></i> Senior Care Insights & Guides
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white drop-shadow-sm">
            Our Senior Care Blog
          </h1>
          <p className="text-white/95 text-lg max-w-2xl mx-auto font-medium">
            Expert insights, caregiver burnout strategies, fall prevention tips, and family guidance from Akirapa Home Care specialists.
          </p>

          {/* Inline Quick Topic Filter Chips */}
          <div className="flex overflow-x-auto no-scrollbar touch-scroll-x sm:flex-wrap items-center justify-start sm:justify-center gap-2 pt-4 pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleTopicSelect(topic.id)}
                className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all shrink-0 cursor-pointer ${
                  selectedTopic === topic.id
                    ? "bg-[#40ddd3] text-[#561868] shadow-md scale-105"
                    : "bg-white/15 text-white hover:bg-white/25 border border-white/20"
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
        <SnowDriftDivider fillColor="#f0f9ff" className="z-10" />
      </section>

      {/* Main Blog List View with Pagination */}
      <section className="section-padding xmas-winter-sky">
        <div className="container-narrow mx-auto space-y-10">
          {/* Active Filter Status & Count */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-2 border-b border-purple-100">
            <div className="text-sm font-semibold text-gray-600">
              Showing <span className="text-[#76248a] font-bold">{filteredPosts.length === 0 ? 0 : startIndex + 1}</span> to{" "}
              <span className="text-[#76248a] font-bold">
                {Math.min(startIndex + POSTS_PER_PAGE, filteredPosts.length)}
              </span>{" "}
              of <span className="text-gray-900 font-bold">{filteredPosts.length}</span> articles
              {selectedTopic !== "all" && (
                <span className="ml-2 inline-flex items-center gap-1.5 bg-purple-50 text-[#76248a] border border-purple-200 text-xs px-2.5 py-0.5 rounded-full font-bold">
                  {selectedTopic}
                  <button onClick={() => setSelectedTopic("all")} className="hover:text-rose-600">×</button>
                </span>
              )}
            </div>

            {selectedTopic !== "all" && (
              <button
                onClick={() => setSelectedTopic("all")}
                className="text-xs font-bold text-[#76248a] hover:underline"
              >
                Clear Filter
              </button>
            )}
          </div>

          {/* Blog Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentPosts.map((post) => {
              const views = viewsMap[post.id] || post.initialViews || 350;

              return (
                <article
                  key={post.id}
                  className="xmas-snow-card rounded-3xl overflow-hidden flex flex-col justify-between picture-card-pro group"
                >
                  <div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className={`block h-52 overflow-hidden relative picture-glaze ${
                        post.isBreaking ? "bg-[#2e0744]" : ""
                      }`}
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        className={`w-full h-full img-zoom-hover group-hover:scale-105 transition-transform duration-700 ${
                          post.isBreaking ? "object-contain" : "object-cover"
                        }`}
                      />
                      <span
                        className={`absolute top-3 left-3 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-sm z-10 ${
                          post.isBreaking
                            ? "bg-[#dc2626] text-white border border-[#fde047]"
                            : "floating-photo-badge text-[#76248a] border border-purple-100"
                        }`}
                      >
                        {post.isBreaking ? "Featured Announcement" : post.category}
                      </span>
                      {post.videoUrl && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-gray-950/80 text-[#fef08a] text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-[#40ddd3]/50 z-10">
                          <i className="fa-solid fa-play text-[9px]" />
                          Video
                        </span>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </Link>
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 font-medium">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <i className="fa-solid fa-calendar-days text-[#76248a]"></i>
                            {post.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <i className="fa-solid fa-clock text-[#76248a]"></i>
                            {post.readTime}
                          </span>
                        </div>

                        {/* Real-Time LocalStorage Views Counter Badge */}
                        <span className="inline-flex items-center gap-1 bg-[#40ddd3]/15 text-[#218981] border border-[#40ddd3]/30 font-bold text-[11px] px-2 py-0.5 rounded-md">
                          <i className="fa-regular fa-eye"></i>
                          <span>{views.toLocaleString()} views</span>
                        </span>
                      </div>

                      <h2 className="text-xl font-bold text-gray-900 leading-snug">
                        <Link to={`/blog/${post.slug}`} className="group-hover:text-[#76248a] transition-colors">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-5 mt-2 border-t border-purple-100 flex items-center justify-between bg-purple-50/30">
                    <span className="text-xs font-semibold text-gray-600 flex items-center gap-1.5">
                      <i className="fa-solid fa-user-pen text-[#76248a]"></i>
                      {post.author}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 bg-[#76248a] hover:bg-[#561868] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition-all hover:scale-105 button-shimmer"
                    >
                      <span>Read Article</span>
                      <i className="fa-solid fa-arrow-right text-xs text-white"></i>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-8 pb-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="border-[#76248a] text-[#76248a] hover:bg-purple-50 font-bold rounded-xl disabled:opacity-40"
              >
                <i className="fa-solid fa-chevron-left mr-1.5 text-xs"></i>
                Previous
              </Button>

              <div className="flex items-center gap-1.5">
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;
                  const isActive = currentPage === pageNum;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-xl font-black text-xs transition-all ${
                        isActive
                          ? "bg-[#76248a] text-white shadow-md scale-105"
                          : "bg-white text-gray-700 hover:bg-purple-50 border border-purple-100"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="border-[#76248a] text-[#76248a] hover:bg-purple-50 font-bold rounded-xl disabled:opacity-40"
              >
                Next
                <i className="fa-solid fa-chevron-right ml-1.5 text-xs"></i>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Facebook Video Stories & Caregiver Spotlights - Placed at the bottom */}
      {videoPosts.length > 0 && (
        <section className="py-14 md:py-20 bg-gradient-to-b from-purple-50/70 via-white to-[#f0f9ff] border-t border-purple-100">
          <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 text-left">
                <div className="inline-flex items-center gap-2 bg-purple-50 text-[#76248a] border border-purple-200 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                  <i className="fa-brands fa-facebook text-[#1877f2] text-sm"></i>
                  <span>Featured Video Stories</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                  Watch & Learn: Proactive Home Care in Action
                </h2>
                <p className="text-gray-600 text-sm max-w-2xl leading-relaxed">
                  Watch our latest clinical reels and educational spotlights from the official Akirapa Facebook page, paired with in-depth companion articles written by our certified nursing assistants and care managers.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="https://www.facebook.com/61593883607014"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1877f2] hover:bg-[#166fe5] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md transition-all hover:scale-105"
                >
                  <i className="fa-brands fa-facebook"></i>
                  <span>Akirapa on Facebook</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                </a>
              </div>
            </div>

            {/* Video Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {videoPosts.map((post) => (
                <div
                  key={`video-${post.id}`}
                  className="xmas-snow-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all group hover:shadow-xl"
                >
                  <div className="p-4 sm:p-5 space-y-4">
                    {/* Embedded Facebook Video/Post Player */}
                    <FacebookVideoEmbed
                      embedHtml={post.videoEmbed}
                      url={post.facebookUrl}
                      title={post.title}
                      type={post.videoEmbed?.includes("plugins/post.php") ? "post" : "video"}
                      className="shadow-md"
                    />

                    {/* Metadata & Title */}
                    <div className="space-y-2 text-left pt-1">
                      <div className="flex items-center justify-between text-xs font-medium text-gray-500">
                        <span className="bg-purple-50 text-[#76248a] border border-purple-100 font-extrabold text-[10px] uppercase px-2.5 py-0.5 rounded-full">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1 text-[11px]">
                          <i className="fa-solid fa-clock text-gray-400"></i>
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-[#76248a] transition-colors">
                        <Link to={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-4 sm:p-5 pt-0 mt-auto flex items-center justify-between gap-3 border-t border-purple-100 bg-purple-50/30">
                    <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1.5 truncate">
                      <i className="fa-solid fa-user-pen text-[#76248a]"></i>
                      {post.author}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 bg-[#76248a] hover:bg-[#561868] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all hover:scale-105 shrink-0"
                    >
                      <span>Read Article</span>
                      <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Blog;
