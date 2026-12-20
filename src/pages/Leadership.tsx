import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Expand, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";
import { ChristmasTreeGiftIllustration } from "@/components/christmas/ChristmasTreeGiftIllustration";

const CATHY_PORTRAIT_SRC = "/Blog Posters/WhatsApp Image 2026-12-21 at 12.36.11 AM (1).jpeg";

const Leadership = () => {
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);

  useEffect(() => {
    if (!isPortraitOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsPortraitOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPortraitOpen]);

  return (
    <Layout>
      <SEO
        title="About Us & Leadership | #1 Best Home Care Company in Massachusetts | Akirapa"
        description="Learn about Akirapa Home Care, ranked the #1 best home care company in Massachusetts. Founded by Cathy Akirapa (CNA) and Stuart Ssemwogerere in Burlington, MA. Zero contracts, GPS-verified EVV, and 24/7 care."
        keywords="about Akirapa Home Care, best home care company Massachusetts, Burlington MA senior care agency, Cathy Akirapa, home care leaders Massachusetts, trusted home health Burlington MA"
        image={encodeURI(CATHY_PORTRAIT_SRC)}
        path="/about"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us & Leadership", path: "/about" }
        ]}
      />

      {/* Hero Header with Bright Christmas Company Purple Banner & Snow Drift */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 inset-x-0 z-20" />
        {/* Background Image with Ken Burns Motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/CARE GIVER  (18).jpg"
            alt="About Akirapa Home Care"
            className="w-full h-full object-cover opacity-[0.22] mix-blend-luminosity scale-105 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#561868]/90 via-[#76248a]/80 to-[#8e24aa]/88" />
          <div className="absolute inset-0 xmas-snow-dots opacity-45 pointer-events-none" />
        </div>
        <SantaSleighIllustration className="hidden lg:block absolute top-10 right-12 w-60 opacity-95 z-10" />

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-20">
          <h1 className="text-3xl sm:text-5xl font-black text-white animate-word-fade">
            About Akirapa Home Care
          </h1>
          <p className="text-white/95 text-lg max-w-2xl mx-auto font-medium animate-word-fade [animation-delay:150ms]">
            Dedicated to providing dignified, personalized, and contract-free in-home care for seniors and individuals across Massachusetts.
          </p>
        </div>
        <SnowDriftDivider fillColor="#ffffff" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* History & Timeline */}
      <section className="section-padding bg-white">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
                Over a Decade of Healthcare Compassion
              </h2>
              <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                Founded in 2013 by <strong>Cathy Akirapa</strong> (CNA & Financial Professional) and <strong>Stuart Ssemwogerere</strong> (Executive Director), Akirapa Home Care was created out of a deep personal commitment to senior well-being and accessible healthcare management.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                After official incorporation in 2015, Akirapa Home Care expanded regional caregiver training programs in 2017, establishing a benchmark for high-quality, contract-free in-home support across Burlington, MA and neighboring communities.
              </p>

              {/* Milestones List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 p-4 rounded-2xl xmas-snow-card">
                  <div className="w-10 h-10 rounded-xl bg-[#76248a] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    2013
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Founded in Burlington, MA</h4>
                    <p className="text-xs text-gray-600">Established by Cathy Akirapa & Stuart Ssemwogerere to provide personal in-home care.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl xmas-snow-card">
                  <div className="w-10 h-10 rounded-xl bg-[#561868] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    2015
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Official Incorporation & Caregiver Standards</h4>
                    <p className="text-xs text-gray-600">Incorporated as a licensed home health care organization with certified nursing assistants.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl xmas-snow-card">
                  <div className="w-10 h-10 rounded-xl bg-[#76248a] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    2017
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Healthcare Provider Partnerships & Portal Launch</h4>
                    <p className="text-xs text-gray-600">Established partnerships with regional hospitals and introduced real-time family care portals.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="xmas-red-panel text-white p-5 sm:p-8 md:p-10 rounded-3xl space-y-6 relative overflow-hidden">
                <div className="w-14 h-14 rounded-2xl bg-[#40ddd3] text-[#561868] flex items-center justify-center shadow-md relative z-10">
                  <i className="fa-solid fa-award text-2xl"></i>
                </div>
                <h3 className="text-2xl font-black text-white relative z-10">Our Mission & Promises</h3>
                <ul className="space-y-4 text-sm text-white/95 relative z-10">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#40ddd3] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Dignity & Respect:</strong> Treating every client like a cherished family member.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#40ddd3] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Flexibility Without Contracts:</strong> No long-term lock-in contracts; change care schedules anytime.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#40ddd3] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Family Communication:</strong> Keeping relatives updated in real time via our care coordination portal.</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-white/25 text-xs text-[#fef08a] font-semibold relative z-10">
                  Headquarters: 281 Cambridge Street, Burlington, MA 01803
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Woman Behind Akirapa Home Care - Founder's Story */}
      <section id="founders-story" className="section-padding bg-gradient-to-b from-purple-50/70 via-white to-white border-t border-purple-100">
        <div className="container-narrow mx-auto max-w-5xl">
          {/* Header */}
          <div className="text-center space-y-3 mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 bg-[#76248a]/10 border border-[#76248a]/20 text-[#561868] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full">
              <i className="fa-solid fa-heart text-[#76248a]"></i>
              <span>Founder's Story</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-gray-900 leading-tight">
              The Woman Behind Akirapa Home Care
            </h2>
            <p className="text-lg sm:text-xl font-bold text-[#76248a]">
              The Story of Cathy Akirapa – Founder &amp; Entrepreneur
            </p>
            <p className="text-base sm:text-lg font-semibold text-gray-600 italic">
              Turning Determination into Compassionate Care
            </p>
          </div>

          {/* Story Content */}
          <article className="xmas-snow-card rounded-3xl p-6 sm:p-10 md:p-12 space-y-6 text-gray-700 text-base sm:text-[17px] leading-relaxed">
            {/* Editorial Split Opening: Portrait + Lead Narrative */}
            <div className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-center pb-2">
              {/* Cathy Akirapa Portrait Frame */}
              <figure className="lg:col-span-6 w-full max-w-md mx-auto lg:max-w-none">
                <div className="p-[3px] rounded-2xl bg-gradient-to-br from-[#76248a] via-[#d4af37]/75 to-[#40ddd3] shadow-[0_20px_48px_-14px_rgba(86,24,104,0.3)]">
                  <div className="overflow-hidden rounded-[13px] bg-white">
                    <button
                      type="button"
                      onClick={() => setIsPortraitOpen(true)}
                      className="group relative block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#76248a] focus-visible:ring-inset"
                      aria-label="View full-size portrait of Cathy Akirapa, Founder of Akirapa Home Care Inc."
                    >
                      <img
                        src={CATHY_PORTRAIT_SRC}
                        alt="Cathy Akirapa, Founder & Entrepreneur of Akirapa Home Care Inc., standing beside the Akirapa Home Care signage and podium"
                        className="block w-full h-auto aspect-[1312/1199] object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </button>
                    <figcaption className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#561868] via-[#76248a] to-[#561868] px-4 py-2.5 text-white">
                      <div className="min-w-0">
                        <p className="text-sm font-black tracking-wide leading-tight truncate">
                          Cathy Akirapa
                        </p>
                        <p className="text-[11px] font-semibold text-[#fef08a] leading-tight truncate">
                          Founder &amp; Entrepreneur · Akirapa Home Care Inc.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPortraitOpen(true)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/30 bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white transition-colors hover:bg-white hover:text-[#561868]"
                        aria-label="Expand portrait of Cathy Akirapa"
                      >
                        <Expand className="h-3 w-3" />
                        <span>View</span>
                      </button>
                    </figcaption>
                  </div>
                </div>
              </figure>

              {/* Opening Story Paragraphs */}
              <div className="lg:col-span-6 space-y-4">
                <p className="text-gray-900 font-medium text-base sm:text-[18px] leading-relaxed">
                  Building a business is never easy. Building one in a new country, navigating unfamiliar systems, and overcoming financial and institutional barriers requires something even greater: courage, resilience, and an unwavering belief in one&apos;s vision.
                </p>
                <p>
                  For Cathy Akirapa, founder of Akirapa Home Care Inc., that belief became the foundation of a business dedicated to helping individuals live with dignity, independence, and compassionate support.
                </p>
                <p>
                  As an African immigrant woman who came to the United States with aspirations of building something meaningful, Cathy understood that success would not come without challenges. Establishing a business in a highly regulated industry meant learning new systems, navigating complex approval processes, understanding operational requirements, and finding ways to compete in an established marketplace.
                </p>
              </div>
            </div>

            <div className="border-t border-purple-100" />

            <p>
              There were moments when the financial demands and administrative obstacles made the journey particularly difficult. Yet, rather than abandon her vision, Cathy remained committed to building an organization that could make a meaningful difference in people&apos;s lives.
            </p>
            <p>
              That commitment gave birth to Akirapa Home Care Inc., a Massachusetts-based, woman-founded home care company established to address an important need: helping older adults and individuals who require assistance remain comfortable, supported, and independent in their own homes.
            </p>
            <p>
              Cathy recognized that behind every individual receiving care is a family with concerns, responsibilities, and hopes for their loved one&apos;s well-being. She wanted Akirapa to be more than a company that provides care services. She envisioned an organization that understands families, values human connections, and treats every client with dignity and respect.
            </p>

            {/* Three Guiding Principles */}
            <div className="py-4 space-y-4">
              <p className="font-bold text-gray-900">
                Akirapa&apos;s philosophy is built around three guiding principles:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="rounded-2xl bg-purple-50/70 border border-[#76248a]/15 p-5 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#76248a] text-white flex items-center justify-center shadow-xs">
                    <i className="fa-solid fa-heart-pulse text-base"></i>
                  </div>
                  <h3 className="text-base font-black text-[#561868]">Predictive Care</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Anticipating individual needs and providing thoughtful, proactive support.
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50/70 border border-[#76248a]/15 p-5 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#561868] text-white flex items-center justify-center shadow-xs">
                    <i className="fa-solid fa-people-group text-base"></i>
                  </div>
                  <h3 className="text-base font-black text-[#561868]">Connected Families</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Strengthening communication, trust, and meaningful connections between clients and their loved ones.
                  </p>
                </div>

                <div className="rounded-2xl bg-purple-50/70 border border-[#76248a]/15 p-5 space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#76248a] text-white flex items-center justify-center shadow-xs">
                    <i className="fa-solid fa-hands-holding-circle text-base"></i>
                  </div>
                  <h3 className="text-base font-black text-[#561868]">Empowered Independence</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Helping individuals maintain their dignity, confidence, and ability to live as independently as possible.
                  </p>
                </div>
              </div>
            </div>

            <p>
              One of Cathy&apos;s most significant milestones was successfully navigating the demanding process of obtaining approval to participate in state-supported care programs. This achievement represented more than administrative progress. It was proof that persistence could turn an ambitious vision into a tangible business opportunity.
            </p>
            <p>
              However, Cathy understands that obtaining approval is only the beginning. Building a sustainable home care organization requires financial investment, qualified caregivers, reliable technology, operational infrastructure, and strong community relationships.
            </p>
            <p>
              As a small, woman-founded business, Akirapa continues to face the financial realities of competing in an established industry while building the capacity needed to serve more families.
            </p>
            <p>
              Her vision extends beyond the growth of one company. Cathy wants Akirapa to create employment opportunities, support caregivers, expand access to dependable home care, and demonstrate what immigrant women entrepreneurs can accomplish when determination meets opportunity.
            </p>
            <p>
              She believes that the experience of building a business should not be defined by the barriers encountered along the way, but by the lives that business ultimately touches.
            </p>
            <p>
              For Cathy, Akirapa is more than a business. It is a story of resilience, purpose, and the determination to turn a personal dream into a service that strengthens families and communities.
            </p>
            <p>
              Her journey is still unfolding, but the mission remains clear: to make compassionate care accessible, keep families connected, and empower individuals to live with dignity and independence.
            </p>

            {/* Closing Tagline */}
            <div className="pt-4">
              <div className="xmas-red-panel rounded-2xl px-6 py-5 text-center text-white">
                <p className="text-sm sm:text-base font-black tracking-wide text-[#fef08a]">
                  Akirapa Home Care – Predictive Care. Connected Families. Empowered Independence.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Free Senior Care Decision Guides & Downloadable Resources */}
      <section className="section-padding xmas-winter-sky border-t border-purple-100 relative overflow-hidden">
        <ChristmasTreeGiftIllustration className="hidden lg:block absolute bottom-4 right-6 w-28 opacity-90 pointer-events-none" />
        <div className="container-narrow mx-auto text-center space-y-8 relative z-10">
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-black text-gray-900">
              Senior Care Decision Guides & Handbooks
            </h2>
            <p className="text-gray-600 text-sm">
              Download our complimentary resources to help navigate home care choices and consumer rights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="xmas-snow-card p-6 rounded-2xl space-y-3 relative">
              <i className="fa-solid fa-file-lines text-3xl text-[#76248a]"></i>
              <h4 className="font-bold text-gray-900">Senior In-Home Care Decision Guide</h4>
              <p className="text-xs text-gray-600">A step-by-step checklist comparing home care vs assisted living facilities.</p>
              <Button variant="outline" size="sm" asChild className="w-full border-[#76248a] text-[#76248a] hover:bg-[#76248a] hover:text-white">
                <Link to="/contact">Request PDF Copy</Link>
              </Button>
            </div>

            <div className="xmas-snow-card p-6 rounded-2xl space-y-3 relative">
              <i className="fa-solid fa-file-lines text-3xl text-[#76248a]"></i>
              <h4 className="font-bold text-gray-900">Caregiver Burnout & Respite Handbook</h4>
              <p className="text-xs text-gray-600">Strategies for family members managing elder care responsibilities.</p>
              <Button variant="outline" size="sm" asChild className="w-full border-[#76248a] text-[#76248a] hover:bg-[#76248a] hover:text-white">
                <Link to="/contact">Request PDF Copy</Link>
              </Button>
            </div>

            <div className="xmas-snow-card p-6 rounded-2xl space-y-3 relative">
              <i className="fa-solid fa-file-lines text-3xl text-[#76248a]"></i>
              <h4 className="font-bold text-gray-900">Massachusetts Consumer Rights Guide</h4>
              <p className="text-xs text-gray-600">Understanding home health care regulations, privacy, and client safeguards.</p>
              <Button variant="outline" size="sm" asChild className="w-full border-[#76248a] text-[#76248a] hover:bg-[#76248a] hover:text-white">
                <Link to="/contact">Request PDF Copy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Size Portrait Lightbox Modal */}
      {isPortraitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Portrait of Cathy Akirapa, Founder of Akirapa Home Care Inc."
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140321]/90 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsPortraitOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-3xl overflow-hidden rounded-2xl border-2 border-[#d4af37]/70 bg-[#2e0744] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsPortraitOpen(false)}
              aria-label="Close full-size portrait"
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#2e0744] hover:bg-[#76248a] hover:text-white transition-colors shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={CATHY_PORTRAIT_SRC}
              alt="Cathy Akirapa, Founder & Entrepreneur of Akirapa Home Care Inc."
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Leadership;
