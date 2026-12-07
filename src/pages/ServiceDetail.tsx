import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { detailedServices, DetailedService } from "@/data/detailedServicesData";
import { massachusettsLocations } from "@/data/massachusettsLocations";
import { BurlingtonCareQuestions } from "@/components/BurlingtonCareQuestions";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";

interface ServiceDetailProps {
  customSlug?: string;
}

export default function ServiceDetail({ customSlug }: ServiceDetailProps = {}) {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const slug = customSlug || routeSlug;
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const service = detailedServices.find((s) => s.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const conditionFocus: "general" | "dementia" | "post-hospital" | "24-hour" =
    service.slug.includes("dementia") || service.slug.includes("alzheimers")
      ? "dementia"
      : service.slug.includes("hospital") || service.slug.includes("recovery")
      ? "post-hospital"
      : service.slug.includes("24-hour") || service.slug.includes("live-in")
      ? "24-hour"
      : "general";

  // Related services
  const related = detailedServices
    .filter((s) => service.relatedServiceSlugs.includes(s.slug) || (s.category === service.category && s.slug !== service.slug))
    .slice(0, 3);

  // Schema.org Service Definition
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://akirapahomecareus.com/services/${service.slug}#service`,
    "name": `${service.title} in Massachusetts`,
    "serviceType": service.title,
    "description": service.shortDescription,
    "provider": {
      "@type": ["MedicalBusiness", "MedicalOrganization", "LocalBusiness"],
      "@id": "https://akirapahomecareus.com/#organization",
      "name": "Akirapa Home Care",
      "url": "https://akirapahomecareus.com/",
      "telephone": "+1 781-226-9910",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "281 Cambridge Street",
        "addressLocality": "Burlington",
        "addressRegion": "MA",
        "postalCode": "01803",
        "addressCountry": "US"
      }
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Massachusetts" },
      { "@type": "City", "name": "Burlington" },
      { "@type": "City", "name": "Woburn" },
      { "@type": "City", "name": "Lexington" },
      { "@type": "City", "name": "Bedford" },
      { "@type": "City", "name": "Billerica" },
      { "@type": "City", "name": "Winchester" },
      { "@type": "City", "name": "Arlington" },
      { "@type": "City", "name": "Boston" },
      { "@type": "City", "name": "Cambridge" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": service.title,
      "itemListElement": service.whatIsIncluded.map((item) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": item
        }
      }))
    }
  };

  return (
    <Layout>
      <SEO
        title={`${service.title} in Massachusetts | Akirapa Home Care`}
        description={`${service.shortDescription} Expert in-home care in Burlington, Middlesex County, Greater Boston, and across Massachusetts. Call +1 781-226-9910.`}
        keywords={`${service.title.toLowerCase()} Massachusetts, ${service.title.toLowerCase()} Burlington MA, senior home care Middlesex County, elder care Boston MA, home health aides Massachusetts`}
        path={`/services/${service.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Care Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` }
        ]}
        faqs={service.faqs}
        schemaExtra={[serviceSchema]}
      />

      {/* Hero Header */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 inset-x-0 z-20" />
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/CARE GIVER  (4).jpg"
            alt={`${service.title} - Akirapa Home Care`}
            className="w-full h-full object-cover opacity-[0.22] mix-blend-luminosity scale-105 animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#b91c1c]/90 via-[#dc2626]/80 to-[#e11d48]/88" />
          <div className="absolute inset-0 xmas-snow-dots opacity-45 pointer-events-none" />
        </div>
        <SantaSleighIllustration className="hidden lg:block absolute top-10 right-12 w-60 opacity-95 z-10" />

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-20">
          <div className="inline-flex items-center gap-2 bg-[#fef08a] text-gray-950 font-black px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-sm">
            <i className={`${service.icon} text-sm text-[#b91c1c]`}></i>
            <span>{service.category} • Massachusetts</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            {service.title} in Massachusetts
          </h1>

          <p className="text-white/95 text-lg sm:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            {service.tagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="tel:+17812269910"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#fef08a] hover:bg-[#fde047] text-gray-950 font-extrabold px-8 py-4 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 button-shimmer text-base"
            >
              <i className="fa-solid fa-phone text-lg text-[#b91c1c]"></i>
              <span>Call 24/7: +1 781-226-9910</span>
            </a>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white bg-white/10 text-white hover:bg-white hover:text-[#b91c1c] font-bold text-base h-14 px-8 rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95">
              <Link to="/contact">Request Free Assessment</Link>
            </Button>
          </div>
        </div>
        <SnowDriftDivider fillColor="#ffffff" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* Main Content Section */}
      <section className="section-padding bg-white border-b border-red-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Detailed Definition */}
          <div className="max-w-4xl mx-auto space-y-6">
            <span className="text-xs uppercase font-extrabold text-[#b91c1c] tracking-wider bg-red-50 border border-red-200 px-3 py-1 rounded-full inline-block">
              Comprehensive Care Overview
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
              Understanding {service.title} for Your Loved One
            </h2>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              {service.fullDefinition}
            </p>
          </div>

          {/* 2-Column Benefits & Included Grid */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 max-w-5xl mx-auto items-stretch">
            {/* Who Can Benefit */}
            <div className="xmas-snow-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#dc2626] text-white flex items-center justify-center shadow-xs">
                  <i className="fa-solid fa-users text-xl text-[#fef08a]"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Who Benefits Most</h3>
                <p className="text-gray-600 text-sm">
                  This care program is designed for seniors and adults in Massachusetts facing any of the following circumstances:
                </p>
                <ul className="space-y-3 pt-2">
                  {service.whoCanBenefit.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                      <i className="fa-solid fa-circle-check text-[#dc2626] text-base shrink-0 mt-0.5"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* What is Included */}
            <div className="xmas-snow-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#15803d] text-white flex items-center justify-center shadow-xs">
                  <i className="fa-solid fa-list-check text-xl text-[#fef08a]"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">What Is Included</h3>
                <p className="text-gray-600 text-sm">
                  Our certified caregivers follow custom, physician-aligned care protocols including:
                </p>
                <ul className="space-y-3 pt-2">
                  {service.whatIsIncluded.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                      <i className="fa-solid fa-circle-check text-[#15803d] text-base shrink-0 mt-0.5"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Family Planning Considerations */}
          {service.familyConsiderations && service.familyConsiderations.length > 0 && (
            <div className="max-w-4xl mx-auto bg-red-50/60 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 border border-red-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center shadow-xs">
                  <i className="fa-solid fa-lightbulb text-lg text-[#fef08a]"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Important Family Considerations</h3>
              </div>
              <ul className="space-y-2.5 pt-2">
                {service.familyConsiderations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                    <span className="text-[#dc2626] font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Massachusetts Service Areas Callout */}
          <div className="max-w-4xl mx-auto xmas-snow-card rounded-3xl p-5 sm:p-8 text-center md:text-left space-y-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs uppercase font-extrabold text-[#b91c1c] tracking-wider bg-red-50 px-3 py-1 rounded-full">
                  Regional Coverage
                </span>
                <h3 className="text-xl font-bold text-gray-900">
                  Massachusetts Communities We Serve
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
                  Akirapa Home Care provides {service.title.toLowerCase()} across Middlesex County including Burlington, Woburn, Lexington, Bedford, Billerica, Winchester, Arlington, Concord, and throughout Greater Boston and Massachusetts.
                </p>
              </div>
              <Button asChild size="lg" className="w-full md:w-auto bg-[#dc2626] hover:bg-[#b91c1c] text-white font-extrabold rounded-2xl shrink-0">
                <Link to="/ma-home-care-directory">Compare MA Agencies</Link>
              </Button>
            </div>
          </div>

          {/* Proof Where Families Look Callout Banner */}
          <div className="max-w-4xl mx-auto xmas-red-panel text-white rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs font-bold text-[#fef08a] uppercase tracking-wider block">
                  Transparency & Proof
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  See Real Proof Before You Decide
                </h3>
                <p className="text-white/90 text-xs sm:text-sm max-w-xl leading-relaxed">
                  Explore an authentic dummy AkiVault shift report, review our CNA verification standards, or read our transparent pricing guide for Burlington.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
                <Link
                  to="/sample-shift-report"
                  className="px-4 py-2 rounded-xl bg-[#fef08a] hover:bg-[#fde047] text-gray-950 font-bold text-xs shadow-sm transition-all"
                >
                  <i className="fa-solid fa-file-waveform mr-1.5"></i>
                  Real Shift Report
                </Link>
                <Link
                  to="/standards"
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/30 transition-all"
                >
                  <i className="fa-solid fa-shield-check mr-1.5 text-[#fef08a]"></i>
                  Our Standards
                </Link>
                <Link
                  to="/pricing"
                  className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs border border-white/30 transition-all"
                >
                  <i className="fa-solid fa-tag mr-1.5 text-[#fef08a]"></i>
                  Pricing Guide
                </Link>
              </div>
            </div>
          </div>

          {/* Plain-Language Burlington Answers Component */}
          <div className="max-w-4xl mx-auto">
            <BurlingtonCareQuestions conditionFocus={conditionFocus} />
          </div>

          {/* Frequently Asked Questions */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="max-w-4xl mx-auto space-y-6 pt-4">
              <div className="text-center md:text-left space-y-2">
                <span className="text-xs uppercase font-extrabold text-[#b91c1c] tracking-wider bg-red-50 px-3 py-1 rounded-full inline-block">
                  Common Questions
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                  Frequently Asked Questions About {service.title}
                </h2>
              </div>

              <div className="space-y-3 pt-2">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-red-100 rounded-2xl overflow-hidden bg-white shadow-xs transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-gray-900 hover:text-[#b91c1c] transition-colors focus:outline-none"
                      >
                        <span className="text-base sm:text-lg">{faq.question}</span>
                        <i className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"} text-sm text-[#dc2626] shrink-0`}></i>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-red-50">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Related Services */}
          {related.length > 0 && (
            <div className="max-w-5xl mx-auto pt-8 border-t border-red-100 space-y-6">
              <div className="text-center md:text-left space-y-1">
                <span className="text-xs uppercase font-extrabold text-[#b91c1c] tracking-wider">
                  Explore More Care Options
                </span>
                <h3 className="text-2xl font-black text-gray-900">
                  Related Care Programs in Massachusetts
                </h3>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {related.map((rel, idx) => (
                  <div key={rel.slug} className="p-6 rounded-3xl xmas-snow-card flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className={`w-10 h-10 rounded-xl text-white flex items-center justify-center text-sm shadow-xs ${
                        idx % 2 === 0 ? "bg-[#dc2626]" : "bg-[#15803d]"
                      }`}>
                        <i className={rel.icon}></i>
                      </div>
                      <h4 className="font-bold text-gray-900 text-base">{rel.title}</h4>
                      <p className="text-gray-600 text-xs line-clamp-2 leading-relaxed">{rel.shortDescription}</p>
                    </div>
                    <Link
                      to={`/services/${rel.slug}`}
                      className="text-[#b91c1c] font-bold text-xs uppercase tracking-wider hover:text-[#15803d] flex items-center justify-between transition-colors pt-2 border-t border-red-100"
                    >
                      <span>Learn More</span>
                      <i className="fa-solid fa-arrow-right text-xs"></i>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Local Massachusetts Communities Served */}
          <div className="max-w-4xl mx-auto pt-8 border-t border-red-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-gray-900">
                Massachusetts Communities Where We Provide {service.title}
              </h3>
              <Link to="/locations" className="text-xs font-bold text-[#b91c1c] hover:underline">
                View All Service Areas →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {massachusettsLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-50/70 hover:bg-[#dc2626] text-gray-700 hover:text-white transition-all"
                >
                  {loc.cityName}, MA
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Immediate Helpline CTA */}
      <section className="relative min-h-[340px] pt-14 pb-20 md:pt-16 md:pb-24 xmas-bright-hero text-white overflow-hidden flex items-center justify-center">
        <ChristmasGarlandStrip className="absolute top-0 inset-x-0 z-20" />
        <div className="absolute inset-0 xmas-snow-dots opacity-45 pointer-events-none" />
        <div className="container-narrow mx-auto px-4 text-center space-y-4 relative z-20 w-full">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            Ready to Arrange {service.title} in Massachusetts?
          </h2>
          <p className="text-white/95 text-base sm:text-lg max-w-2xl mx-auto font-medium">
            No long-term contracts. Start with a free in-home clinical consultation tailored to your family's schedule.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <a
              href="tel:+17812269910"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#fef08a] hover:bg-[#fde047] text-gray-950 font-black text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 button-shimmer"
            >
              <i className="fa-solid fa-phone text-lg text-[#b91c1c]"></i>
              <span>Call +1 781-226-9910</span>
            </a>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto border-2 border-white bg-white/10 text-white hover:bg-white hover:text-[#b91c1c] font-bold text-base sm:text-lg h-14 px-8 rounded-2xl transition-all duration-300 hover:scale-105">
              <Link to="/contact">Book Free Consultation</Link>
            </Button>
          </div>
        </div>
        <SnowDriftDivider fillColor="#ffffff" className="absolute bottom-0 inset-x-0 z-20" />
      </section>
    </Layout>
  );
}
