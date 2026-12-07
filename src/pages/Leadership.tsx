import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { leaders } from "@/data/leadership";
import { FestiveCornerFlourish } from "@/components/christmas/FestiveCornerFlourish";
import { FairyLightsStrand } from "@/components/christmas/FairyLightsStrand";

const Leadership = () => {

  return (
    <Layout>
      <SEO
        title="About Us & Leadership | #1 Best Home Care Company in Massachusetts | Akirapa"
        description="Learn about Akirapa Home Care, ranked the #1 best home care company in Massachusetts. Founded by Cathy Akirapa (CNA) and Stuart Ssemwogerere in Burlington, MA. Zero contracts, GPS-verified EVV, and 24/7 care."
        keywords="about Akirapa Home Care, best home care company Massachusetts, Burlington MA senior care agency, Cathy Akirapa, home care leaders Massachusetts, trusted home health Burlington MA"
        path="/about"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us & Leadership", path: "/about" }
        ]}
      />

      {/* Hero Header with 29% Opacity Background Image & Living Canvas */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 christmas-hero-gradient text-white overflow-hidden border-b border-[#d4af37]/35">
        {/* Background Image with Ken Burns Motion */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/CARE GIVER  (18).jpg"
            alt="About Akirapa Home Care"
            className="w-full h-full object-cover opacity-[0.29] mix-blend-luminosity scale-105 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#431052]/92 via-[#76248a]/78 to-[#14533c]/90" />
          <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-[#f3d98b]/20 blur-3xl pointer-events-none animate-aurora" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 rounded-full bg-[#40ddd3]/20 blur-3xl pointer-events-none animate-aurora [animation-delay:3s]" />
        </div>
        <FairyLightsStrand className="absolute top-0 inset-x-0 z-10 opacity-85" />
        <FestiveCornerFlourish position="top-left" variant="gold" className="z-10 opacity-30" />
        <FestiveCornerFlourish position="bottom-right" variant="gold" className="z-10 opacity-30" />

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <h1 className="text-3xl sm:text-5xl font-black text-white animate-word-fade">
            About Akirapa Home Care
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto font-medium animate-word-fade [animation-delay:150ms]">
            Dedicated to providing dignified, personalized, and contract-free in-home care for seniors and individuals across Massachusetts.
          </p>
        </div>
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
                <div className="flex items-start gap-4 p-4 rounded-2xl christmas-card-frost border">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#76248a] to-[#561868] text-[#f3d98b] flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ring-1 ring-[#f3d98b]/50">
                    2013
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Founded in Burlington, MA</h4>
                    <p className="text-xs text-gray-600">Established by Cathy Akirapa & Stuart Ssemwogerere to provide personal in-home care.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl christmas-card-frost border">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#14533c] to-[#0f3d2e] text-[#f3d98b] flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ring-1 ring-[#f3d98b]/50">
                    2015
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Official Incorporation & Caregiver Standards</h4>
                    <p className="text-xs text-gray-600">Incorporated as a licensed home health care organization with certified nursing assistants.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl christmas-card-frost border">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#76248a] to-[#14533c] text-[#f3d98b] flex items-center justify-center font-bold text-sm shrink-0 shadow-xs ring-1 ring-[#f3d98b]/50">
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
              <div className="christmas-luxury-panel text-white p-5 sm:p-8 md:p-10 rounded-3xl space-y-6 relative overflow-hidden">
                <FairyLightsStrand className="absolute top-0 inset-x-0 opacity-80" />
                <FestiveCornerFlourish position="top-right" variant="gold" className="opacity-25" />
                <FestiveCornerFlourish position="bottom-left" variant="frost" className="opacity-20" />
                <div className="w-14 h-14 rounded-2xl bg-[#40ddd3] text-gray-950 flex items-center justify-center shadow-md ring-2 ring-[#f3d98b]/70 relative z-10">
                  <i className="fa-solid fa-award text-2xl text-gray-950"></i>
                </div>
                <h3 className="text-2xl font-black text-white relative z-10">Our Mission & Promises</h3>
                <ul className="space-y-4 text-sm text-white/90 relative z-10">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#f3d98b] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Dignity & Respect:</strong> Treating every client like a cherished family member.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#f3d98b] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Flexibility Without Contracts:</strong> No long-term lock-in contracts; change care schedules anytime.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#f3d98b] text-lg shrink-0 mt-0.5"></i>
                    <span><strong>Family Communication:</strong> Keeping relatives updated in real time via our care coordination portal.</span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-white/20 text-xs text-[#f3d98b] font-semibold relative z-10">
                  Headquarters: 281 Cambridge Street, Burlington, MA 01803
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Free Senior Care Decision Guides & Downloadable Resources */}
      <section className="section-padding bg-[#fdfbf7] border-t border-[#d4af37]/25 relative overflow-hidden">
        <div className="absolute inset-0 christmas-snow-pattern opacity-35 pointer-events-none" />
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
            <div className="christmas-card-frost p-6 rounded-2xl border space-y-3">
              <i className="fa-solid fa-file-lines text-3xl text-[#76248a]"></i>
              <h4 className="font-bold text-gray-900">Senior In-Home Care Decision Guide</h4>
              <p className="text-xs text-gray-600">A step-by-step checklist comparing home care vs assisted living facilities.</p>
              <Button variant="outline" size="sm" asChild className="w-full border-[#76248a] text-[#76248a] hover:bg-[#76248a] hover:text-white">
                <Link to="/contact">Request PDF Copy</Link>
              </Button>
            </div>

            <div className="christmas-card-frost p-6 rounded-2xl border space-y-3">
              <i className="fa-solid fa-file-lines text-3xl text-[#14533c]"></i>
              <h4 className="font-bold text-gray-900">Caregiver Burnout & Respite Handbook</h4>
              <p className="text-xs text-gray-600">Strategies for family members managing elder care responsibilities.</p>
              <Button variant="outline" size="sm" asChild className="w-full border-[#76248a] text-[#76248a] hover:bg-[#76248a] hover:text-white">
                <Link to="/contact">Request PDF Copy</Link>
              </Button>
            </div>

            <div className="christmas-card-frost p-6 rounded-2xl border space-y-3">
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
    </Layout>
  );
};

export default Leadership;
