import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { careServices, CareService } from "@/data/careServices";
import { detailedServices } from "@/data/detailedServicesData";
import { CareQuoteCalculator } from "@/components/CareQuoteCalculator";
import { FestiveCornerFlourish } from "@/components/christmas/FestiveCornerFlourish";
import { FairyLightsStrand } from "@/components/christmas/FairyLightsStrand";

const visualServices = [
  {
    id: "hourly-home-care",
    title: "Hourly home care",
    image: "/CARE GIVER  (1).jpg",
  },
  {
    id: "daily-home-care",
    title: "Daily home care",
    image: "/CARE GIVER  (5).jpg",
  },
  {
    id: "hospital-to-home",
    title: "Hospital to home care",
    image: "/CARE GIVER  (8).jpg",
  },
  {
    id: "respite-home-care",
    title: "Respite home care",
    image: "/CARE GIVER  (14).jpg",
  },
  {
    id: "specialized-care",
    title: "Specialized care",
    image: "/CARE GIVER  (16).jpg",
  },
  {
    id: "transportation",
    title: "Transportation",
    image: "/CARE GIVER  (7).jpg",
  },
  {
    id: "consultancy",
    title: "Consultancy",
    image: "/CARE GIVER  (9).jpg",
  },
];

const Projects = () => {
  const [selectedService, setSelectedService] = useState<CareService>(careServices[0]);

  return (
    <Layout>
      <SEO
        title="Senior In-Home Care Services in Massachusetts | Akirapa"
        description="Explore 16 specialized in-home senior care programs in Massachusetts. Hourly care, 24/7 live-in care, dementia support, and certified CNAs. Call +1 781-226-9910."
        keywords="home care services Massachusetts, senior care Burlington MA, in-home care Middlesex County, 24 hour home care MA, dementia care Massachusetts, senior transportation Massachusetts, geriatric care consultancy MA, companion care Burlington MA, Akirapa Home Care"
        path="/services"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Care Services", path: "/services" }
        ]}
      />

      {/* Hero Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 christmas-hero-gradient text-white overflow-hidden border-b border-[#d4af37]/35">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/CARE GIVER  (2).jpg"
            alt="Akirapa Care Services"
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
          <h1 className="text-4xl sm:text-5xl font-black text-white animate-word-fade">
            In-Home Senior Care Services in Massachusetts
          </h1>
          <p className="text-white/90 text-lg max-w-2xl mx-auto font-medium animate-word-fade [animation-delay:150ms]">
            From flexible hourly visits to 24/7 around-the-clock specialized care, we come to your convenient location in Burlington, MA and surrounding Middlesex County.
          </p>
        </div>
      </section>

      {/* Service Selection Tabs & Detail Section */}
      <section className="section-padding bg-[#fdfbf7] relative overflow-hidden">
        <div className="absolute inset-0 christmas-snow-pattern opacity-35 pointer-events-none" />
        <div className="container-narrow mx-auto relative z-10">
          {/* 5 Services Images Grid */}
          <div className="mb-8 sm:mb-12">
            {/* Mobile Swipe Cue */}
            <div className="lg:hidden flex items-center justify-between text-xs text-[#76248a] font-bold px-1 mb-2.5">
              <span className="flex items-center gap-1.5">
                <i className="fa-solid fa-arrows-left-right text-[#40ddd3] animate-pulse"></i>
                <span>Tap or swipe to select a care service</span>
              </span>
              <span className="text-[10px] bg-purple-100 text-[#76248a] px-2 py-0.5 rounded-full font-black border border-[#d4af37]/30">
                {selectedService.title.split(' ')[0]} Active
              </span>
            </div>

            <div className="flex overflow-x-auto gap-3 sm:gap-4 lg:gap-3 xl:gap-4 pt-2 pb-4 snap-x snap-mandatory scrollbar-none no-scrollbar touch-scroll-x -mx-4 px-4 sm:-mx-6 sm:px-6 lg:grid lg:grid-cols-7 lg:mx-0 lg:px-0 lg:overflow-visible">
              {visualServices.map((item) => {
                const matched = careServices.find((s) => s.id === item.id);
                const isSelected = selectedService.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (matched) setSelectedService(matched);
                    }}
                    className={`group space-y-2.5 sm:space-y-3.5 text-center w-[180px] xs:w-[200px] sm:w-[230px] shrink-0 snap-start lg:w-auto lg:shrink transition-transform cursor-pointer focus:outline-none picture-card-pro ${
                      isSelected ? "scale-[1.03]" : "hover:scale-[1.02]"
                    }`}
                  >
                    <div
                      className={`aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-500 border relative picture-glaze ${
                        isSelected
                          ? "border-3 sm:border-4 border-[#d4af37] shadow-xl ring-2 sm:ring-4 ring-[#76248a]/30"
                          : "border-[#d4af37]/25 bg-white"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover img-zoom-hover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#76248a]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </div>
                    <h3
                      className={`text-xs sm:text-base font-bold transition-all duration-300 ${
                        isSelected ? "text-[#76248a] font-black scale-105" : "text-gray-800 group-hover:text-[#14533c]"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Pills */}
          <div className="flex overflow-x-auto no-scrollbar touch-scroll-x sm:flex-wrap justify-start sm:justify-center gap-2 sm:gap-3 mb-8 sm:mb-12 pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {careServices.map((service) => {
              const isSelected = selectedService.id === service.id;
              return (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all flex items-center gap-2 shrink-0 sm:shrink cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-[#76248a] to-[#561868] text-white shadow-lg ring-2 ring-[#f3d98b]/70 scale-105"
                      : "bg-white text-gray-700 hover:bg-[#f3d98b]/15 border border-[#d4af37]/30"
                  }`}
                >
                  <i className={`${service.icon} text-sm sm:text-base ${isSelected ? "text-[#f3d98b]" : "text-[#76248a]"}`}></i>
                  <span>{service.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active Service Showcase Card */}
          <div className="christmas-card-frost rounded-3xl p-5 sm:p-8 md:p-12 shadow-xl border border-[#d4af37]/35 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start relative overflow-hidden">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#76248a] to-[#14533c] text-white flex items-center justify-center shadow-md ring-1 ring-[#f3d98b]/60 shrink-0">
                  <i className={`${selectedService.icon} text-xl sm:text-2xl text-[#f3d98b]`}></i>
                </div>
                <div>
                  <h2 className="text-xl sm:text-3xl font-black text-gray-900 leading-tight">
                    {selectedService.title}
                  </h2>
                  <p className="text-[#76248a] font-bold text-[11px] sm:text-xs uppercase tracking-wider">
                    {selectedService.tagline}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {selectedService.detailedDescription}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-gray-900 text-sm sm:text-base">Key Program Features:</h4>
                <div className="grid sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm text-gray-700">
                  {selectedService.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <i className="fa-solid fa-circle-check text-[#14533c] text-sm sm:text-base shrink-0 mt-0.5"></i>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 christmas-luxury-panel text-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl space-y-6 relative overflow-hidden">
              <FestiveCornerFlourish position="top-right" variant="gold" className="opacity-25" />
              <h3 className="text-xl font-bold text-white relative z-10">Ideal For:</h3>
              <ul className="space-y-3 text-sm text-white/90 relative z-10">
                {selectedService.idealFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#f3d98b] font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/20 space-y-3 relative z-10">
                <p className="text-xs text-white/80">
                  Ready to set up {selectedService.title.toLowerCase()} for your family?
                </p>
                <Button asChild size="lg" className="w-full bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold rounded-xl shadow-md button-shimmer">
                  <Link to="/contact">{selectedService.callToAction}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 15 Dedicated Services Directory */}
      <section className="section-padding bg-white border-t border-[#d4af37]/20">
        <div className="container-narrow mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[#76248a] font-extrabold text-xs uppercase tracking-wider bg-[#76248a]/10 border border-[#d4af37]/30 px-3.5 py-1 rounded-full inline-block">
              Dedicated Service Directory
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              All 16 Specialized Care Programs
            </h2>
            <p className="text-gray-600 text-base">
              Click into any of our dedicated care programs below to read full service descriptions, eligibility criteria, family considerations, and FAQs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detailedServices.map((srv) => (
              <div key={srv.slug} className="p-6 rounded-3xl christmas-card-frost border flex flex-col justify-between space-y-4 group">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#76248a] to-[#14533c] text-white flex items-center justify-center shadow-xs ring-1 ring-[#f3d98b]/50 group-hover:scale-110 transition-transform">
                      <i className={`${srv.icon} text-lg text-[#f3d98b]`}></i>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">{srv.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-3">{srv.shortDescription}</p>
                </div>

                <div className="pt-3 border-t border-[#d4af37]/20">
                  <Link
                    to={`/services/${srv.slug}`}
                    className="text-[#76248a] font-bold text-xs uppercase tracking-wider hover:text-[#14533c] flex items-center justify-between transition-colors"
                  >
                    <span>Read Full Service Guide</span>
                    <i className="fa-solid fa-arrow-right text-xs"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotline Assistance Banner */}
      <section className="relative min-h-[300px] py-10 md:py-12 christmas-hero-gradient text-white overflow-hidden flex items-center justify-center border-y border-[#d4af37]/35">
        <div className="absolute inset-0 z-0">
          <img
            src="/CARE GIVER  (10).jpg"
            alt="Akirapa Caregivers Support"
            className="w-full h-full object-cover opacity-[0.29] mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#431052]/90 via-[#76248a]/75 to-[#14533c]/88" />
        </div>
        <FairyLightsStrand className="absolute top-0 inset-x-0 z-10 opacity-90" />
        <FestiveCornerFlourish position="top-left" variant="gold" className="z-10 opacity-25" />
        <FestiveCornerFlourish position="bottom-right" variant="gold" className="z-10 opacity-25" />

        <div className="container-narrow mx-auto px-4 text-center space-y-4 relative z-10 w-full">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Have Questions About Senior Care Coverage?
          </h3>
          <p className="text-white/90 text-base sm:text-lg max-w-xl mx-auto font-medium">
            Our Burlington care managers are ready to walk you through options, schedule assessments, and answer questions 24/7.
          </p>
          <div className="pt-2">
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-3 bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-extrabold px-8 py-3.5 rounded-2xl shadow-xl ring-2 ring-[#f3d98b]/60 transition-all hover:scale-105 text-base sm:text-lg button-shimmer"
            >
              <i className="fa-solid fa-phone text-lg text-gray-950"></i>
              <span>Call Helpline: +1 781-226-9910</span>
            </a>
          </div>
        </div>
      </section>

      {/* Instant Care Cost Estimator / Quote Calculator */}
      <section className="section-padding bg-[#fdfbf7]">
        <div className="container-narrow mx-auto">
          <CareQuoteCalculator />
        </div>
      </section>
    </Layout>
  );
};

export default Projects;
