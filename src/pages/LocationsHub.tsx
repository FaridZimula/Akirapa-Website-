import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { massachusettsLocations } from "@/data/massachusettsLocations";
import { FestiveCornerFlourish } from "@/components/christmas/FestiveCornerFlourish";
import { FairyLightsStrand } from "@/components/christmas/FairyLightsStrand";

export default function LocationsHub() {
  const hubItemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Massachusetts Senior Home Care Service Areas",
    "description": "Cities and communities served by Akirapa Home Care across Middlesex County and Massachusetts.",
    "numberOfItems": massachusettsLocations.length,
    "itemListElement": massachusettsLocations.map((loc, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": `Akirapa Home Care in ${loc.cityName}, MA`,
      "url": `https://akirapahomecareus.com/locations/${loc.slug}`
    }))
  };

  return (
    <Layout>
      <SEO
        title="Massachusetts Service Areas & Communities | Akirapa Home Care"
        description="Explore Massachusetts cities and towns served by Akirapa Home Care. Headquartered in Burlington, MA with 24/7 CNA care in Lexington, Woburn, Bedford, Concord, Boston, and beyond."
        keywords="home care Massachusetts locations, senior care Middlesex County, home care Burlington MA, in home care Lexington, senior care Woburn, home health aide Boston MA"
        path="/locations"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/locations" }
        ]}
        schemaExtra={[hubItemListSchema]}
      />

      {/* Hero Header */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 christmas-hero-gradient text-white overflow-hidden text-center border-b border-[#d4af37]/35">
        <div className="absolute inset-0 christmas-snow-pattern opacity-25 pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-80 h-80 rounded-full bg-[#f3d98b]/20 blur-3xl pointer-events-none animate-aurora" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full bg-[#40ddd3]/15 blur-3xl pointer-events-none animate-aurora [animation-delay:3s]" />
        <FairyLightsStrand className="absolute top-0 inset-x-0 z-10 opacity-85" />
        <FestiveCornerFlourish position="top-left" variant="gold" className="z-10 opacity-30" />
        <FestiveCornerFlourish position="bottom-right" variant="gold" className="z-10 opacity-30" />
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <span className="inline-flex items-center gap-2 bg-[#40ddd3] text-gray-950 font-black px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-sm ring-1 ring-[#f3d98b]/60">
            <i className="fa-solid fa-map-location-dot"></i>
            <span>Middlesex County & Greater Massachusetts</span>
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Massachusetts Communities We Proudly Serve
          </h1>

          <p className="text-white/90 text-lg sm:text-xl max-w-3xl mx-auto font-medium leading-relaxed">
            Headquartered at 281 Cambridge Street in Burlington, MA, Akirapa Home Care provides dedicated local caregiver pods and immediate nurse supervisor check-ins across Eastern Massachusetts.
          </p>

          <div className="pt-2">
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-2 bg-[#40ddd3] hover:bg-[#34c4ba] text-gray-950 font-black px-8 py-3.5 rounded-2xl shadow-lg ring-2 ring-[#f3d98b]/60 transition-transform hover:scale-105 active:scale-95 text-sm sm:text-base button-shimmer"
            >
              <i className="fa-solid fa-phone"></i>
              <span>24/7 Care Helpline: +1 781-226-9910</span>
            </a>
          </div>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16 md:py-24 bg-[#fdfbf7] border-b border-[#d4af37]/20">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
              Select Your Community for Local Care Details
            </h2>
            <p className="text-gray-600 text-base">
              Every town in our service network is covered by licensed CNAs, real-time AkiVault™ GPS arrival verification, and a strict contract-free policy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {massachusettsLocations.map((loc) => {
              const isHQ = loc.slug === "burlington-ma";
              return (
                <div
                  key={loc.slug}
                  className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between ${
                    isHQ
                      ? "bg-gradient-to-br from-purple-50 via-[#fdfbf7] to-amber-50/50 border-[#d4af37] shadow-md ring-2 ring-[#d4af37]/30"
                      : "christmas-card-frost hover:border-[#76248a]/50"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-[#76248a] bg-white px-3 py-1 rounded-full border border-[#d4af37]/40">
                        {isHQ ? "★ Headquarters" : loc.county}
                      </span>
                      <span className="text-xs font-semibold text-gray-500">
                        {loc.distanceFromHQ}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {loc.cityName}, MA
                      </h3>
                      <p className="text-xs text-gray-500 font-medium">
                        Zip Codes: {loc.zipCodes.join(", ")}
                      </p>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                      {loc.shortDescription}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-[#d4af37]/20 flex items-center justify-between">
                    <Link
                      to={`/locations/${loc.slug}`}
                      className="text-sm font-bold text-[#76248a] hover:text-[#14533c] inline-flex items-center gap-1.5"
                    >
                      <span>View {loc.cityName} Care Page</span>
                      <i className="fa-solid fa-arrow-right text-xs"></i>
                    </Link>
                    <span className="text-[11px] font-bold bg-[#40ddd3]/20 text-[#0f5c56] px-2 py-0.5 rounded-full">
                      CNAs Available
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick FAQ / Guidance */}
          <div className="christmas-card-frost rounded-3xl p-8 max-w-4xl mx-auto border space-y-4">
            <h3 className="text-xl font-bold text-gray-900">
              Don't See Your Exact Massachusetts Town Listed?
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              We frequently accommodate clients throughout Middlesex, Suffolk, Essex, and Norfolk Counties. Contact our Burlington care coordination office at <strong>+1 781-226-9910</strong> to confirm caregiver availability in your neighborhood.
            </p>
            <div className="pt-2">
              <Button asChild className="bg-gradient-to-r from-[#76248a] to-[#561868] hover:from-[#561868] hover:to-[#14533c] text-white font-bold rounded-xl text-sm">
                <Link to="/contact">Request Care Assessment</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
