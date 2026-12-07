import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";
import { HollySprigIcon } from "@/components/christmas/SantaHatOrnament";

const comparisonData = [
  {
    feature: "Clock-In & Attendance",
    traditional: "Paper time logs, manual signatures, zero proof of arrival",
    akirapa: "GPS Geofenced EVV with live distance offset verification & audit logs",
    advantage: "100% Punctuality Guarantee",
  },
  {
    feature: "Client Health & Welfare Tracking",
    traditional: "Basic verbal updates or weekly paper notes",
    akirapa: "Mandatory 8-Point Shift Welfare Checks (appetite, meds, mood, fatigue, mobility, pain)",
    advantage: "Early Risk & Fall Detection",
  },
  {
    feature: "Emergency Incident & Alerting",
    traditional: "Delayed phone calls hours or days after an incident",
    akirapa: "Instant automated Red-Flag Alerts sent immediately to Coordinators & Family",
    advantage: "Immediate Emergency Response",
  },
  {
    feature: "Caregiver Continuity & Familiarity",
    traditional: "Random unvetted strangers sent on short notice",
    akirapa: "Dedicated Care Pods (Primary + 2 Secondary Caregivers) matching client preferences",
    advantage: "98% Caregiver Retention & Trust",
  },
  {
    feature: "Family Visibility & Peace of Mind",
    traditional: "No access to care details unless calling during office hours",
    akirapa: "24/7 HIPAA-Compliant Live Family Portal with shift logs, notes, and direct messaging",
    advantage: "Real-Time Family Transparency",
  },
  {
    feature: "End-of-Shift Accountability",
    traditional: "Caregivers leave without structured shift debriefs",
    akirapa: "Mandatory Clock-Out Questionnaires & overtime tracking safeguards",
    advantage: "Zero Missed Care Steps",
  },
];

const technologyPillars = [
  {
    icon: "fa-location-dot",
    title: "GPS-Verified EVV & Geofencing",
    description:
      "Automated Electronic Visit Verification confirms caregivers are physically on site before clocking in, preventing shift fraud and ensuring punctuality.",
    badge: "Verification Engine",
  },
  {
    icon: "fa-clipboard-check",
    title: "8-Point Welfare Diagnostics",
    description:
      "Standardized end-of-shift questions track appetite drops, medication compliance, mood shifts, fall risks, and pain levels in real time.",
    badge: "Clinical Intelligence",
  },
  {
    icon: "fa-user-group",
    title: "Smart Care Pod Allocation",
    description:
      "Algorithmically assigns primary and backup caregivers to form consistent Care Pods, ensuring clients never receive a stranger at their door.",
    badge: "Care Continuity",
  },
  {
    icon: "fa-triangle-exclamation",
    title: "Instant Red-Flag Safeguards",
    description:
      "Any concerning welfare check response instantly triggers high-priority alerts to Care Coordinators and family members.",
    badge: "Real-Time Protection",
  },
  {
    icon: "fa-shield-halved",
    title: "HIPAA Family Portal & Messaging",
    description:
      "Encrypted messaging and real-time activity feeds keep family members informed of shift completions, vitals, and caregiver updates.",
    badge: "Family Transparency",
  },
  {
    icon: "fa-file-shield",
    title: "Immutable Compliance & Audits",
    description:
      "Complete timestamped audit logging tracks every shift modification, location override, and coordinator review for total compliance.",
    badge: "Regulatory Standard",
  },
];

export default function AkiVault() {
  const [activeRoleTab, setActiveRoleTab] = useState<"family" | "caregiver" | "coordinator">("family");

  return (
    <Layout>
      <SEO
        title="AkiVault Technology Platform | Secured In-Home Care Infrastructure | Akirapa"
        description="Discover AkiVault, Akirapa Home Care's proprietary technology engine: GPS geofenced EVV verification, 8-point shift welfare checks, Care Pod allocation, and 24/7 HIPAA family portal in Massachusetts."
        path="/akivault"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "AkiVault Technology", path: "/akivault" }
        ]}
      />

      {/* Hero Header - Bright Christmas */}
      <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 left-0 right-0 z-20" />
        <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none z-0" />
        <div className="hidden lg:block absolute top-14 right-8 w-56 opacity-90 pointer-events-none z-10">
          <SantaSleighIllustration className="w-full h-auto" />
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-[#fef08a] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-[#fde047]/40 mb-5">
            <HollySprigIcon className="w-4 h-4 shrink-0" />
            <span>Akirapa Digital Care Infrastructure</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto mb-6">
            Inside <span className="text-[#fef08a]">AkiVault</span>: Why Akirapa Redefines Senior In-Home Care
          </h1>

          <p className="text-lg sm:text-xl text-white/95 font-medium max-w-3xl mx-auto leading-relaxed mb-8">
            Traditional caregiving relies on paper logs and guesswork. Akirapa’s proprietary system combines <span className="text-[#fef08a] font-bold">GPS Geofencing</span>, <span className="text-[#fef08a] font-bold">Automated 8-Point Welfare Checks</span>, and <span className="text-[#fef08a] font-bold">Dedicated Care Pods</span> to guarantee safety and total transparency.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-[#15803d] hover:bg-[#166534] text-white font-extrabold text-base h-14 px-8 rounded-2xl shadow-lg border-2 border-[#fde047]">
              <a href="https://akivualt.vercel.app/" target="_blank" rel="noopener noreferrer">
                Experience Akirapa Care
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-white/15 hover:bg-white/25 border-white/40 text-white font-bold text-base h-14 px-8 rounded-2xl backdrop-blur-sm">
              <a href="#comparison">Compare vs Traditional Care</a>
            </Button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/20 max-w-4xl mx-auto">
            <div className="p-4 rounded-xl bg-white/15 backdrop-blur-sm border border-[#fde047]/30">
              <div className="text-3xl font-black text-[#fef08a]">100%</div>
              <div className="text-xs text-white/90 font-semibold uppercase mt-1">GPS Verified Shifts</div>
            </div>
            <div className="p-4 rounded-xl bg-white/15 backdrop-blur-sm border border-[#fde047]/30">
              <div className="text-3xl font-black text-[#fef08a]">8 Points</div>
              <div className="text-xs text-white/90 font-semibold uppercase mt-1">Welfare Check Each Shift</div>
            </div>
            <div className="p-4 rounded-xl bg-white/15 backdrop-blur-sm border border-[#fde047]/30">
              <div className="text-3xl font-black text-[#fef08a]">Instant</div>
              <div className="text-xs text-white/90 font-semibold uppercase mt-1">Red-Flag Alerts</div>
            </div>
            <div className="p-4 rounded-xl bg-white/15 backdrop-blur-sm border border-[#fde047]/30">
              <div className="text-3xl font-black text-[#fef08a]">24/7</div>
              <div className="text-xs text-white/90 font-semibold uppercase mt-1">Family Portal Access</div>
            </div>
          </div>
        </div>
        <SnowDriftDivider fillColor="#f0f9ff" className="z-10" />
      </section>

      {/* Side-by-Side Comparison Matrix Section */}
      <section id="comparison" className="py-16 md:py-24 xmas-winter-sky border-b border-red-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-[#b91c1c] font-extrabold text-sm uppercase tracking-wider bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              Head-to-Head Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Why Akirapa Outperforms Traditional Caregiving Companies
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              See how our digital care infrastructure eliminates the uncertainties and risks of legacy home care agencies.
            </p>
          </div>

          <div className="xmas-snow-card rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-[#dc2626] text-white">
                    <th className="p-5 text-base font-bold w-1/4">Key Capability</th>
                    <th className="p-5 text-base font-bold w-1/3 bg-red-950/25">Traditional Care Agencies</th>
                    <th className="p-5 text-base font-bold w-1/3 bg-[#15803d] text-white border-l border-[#fde047]/40">
                      <div className="flex items-center gap-2">
                        <i className="fa-solid fa-shield-halved text-[#fef08a] text-lg"></i>
                        <span>Akirapa Home Care System</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-100">
                  {comparisonData.map((item, idx) => (
                    <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-red-50/20"}>
                      <td className="p-5 font-bold text-gray-900 text-sm sm:text-base">
                        <div className="flex items-center gap-2">
                          <i className="fa-solid fa-angle-right text-[#dc2626]"></i>
                          <span>{item.feature}</span>
                        </div>
                        <span className="inline-block mt-1 text-[11px] font-bold text-[#b91c1c] bg-red-50 border border-red-100 px-2 py-0.5 rounded">
                          {item.advantage}
                        </span>
                      </td>
                      <td className="p-5 text-sm text-gray-600 bg-red-50/40">
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-xmark text-red-500 mt-1 shrink-0"></i>
                          <span>{item.traditional}</span>
                        </div>
                      </td>
                      <td className="p-5 text-sm font-semibold text-gray-900 bg-emerald-50/60 border-l-2 border-[#15803d]">
                        <div className="flex items-start gap-2">
                          <i className="fa-solid fa-circle-check text-[#15803d] mt-1 shrink-0"></i>
                          <span>{item.akirapa}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Technology Pillars Grid */}
      <section id="pillars" className="py-16 md:py-24 bg-white border-b border-red-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#b91c1c] font-extrabold text-sm uppercase tracking-wider bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              System Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              The 6 Technological Pillars of AkiVault
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Built ground-up with HIPAA-grade security, real-time telemetry, and clinical accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologyPillars.map((pillar, index) => {
              const isGreen = index % 2 === 1;
              return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="xmas-snow-card rounded-3xl p-8 card-hover-pro card-shine group relative overflow-hidden"
              >
                <div className={`w-14 h-14 rounded-2xl text-white flex items-center justify-center mb-6 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 ${
                  isGreen ? "bg-[#15803d] group-hover:bg-[#166534]" : "bg-[#dc2626] group-hover:bg-[#b91c1c]"
                }`}>
                  <i className={`fa-solid ${pillar.icon} text-2xl`}></i>
                </div>
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full transition-colors ${
                  isGreen
                    ? "text-[#15803d] bg-emerald-50 border border-emerald-200 group-hover:bg-[#15803d] group-hover:text-white"
                    : "text-[#b91c1c] bg-red-50 border border-red-200 group-hover:bg-[#dc2626] group-hover:text-white"
                }`}>
                  {pillar.badge}
                </span>
                <h3 className={`text-xl font-bold text-gray-900 mt-3 mb-2 transition-colors ${
                  isGreen ? "group-hover:text-[#15803d]" : "group-hover:text-[#b91c1c]"
                }`}>{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.description}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Based Interactive Experience Switcher */}
      <section className="py-16 md:py-24 xmas-winter-sky">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-[#15803d] font-extrabold text-sm uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Tailored Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Designed for Everyone in the Care Ecosystem
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Switch roles to explore how AkiVault empowers families, caregivers, and care coordinators alike.
            </p>
          </div>

          {/* Role Tabs */}
          <div className="flex flex-wrap sm:flex-nowrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 w-full max-w-xl mx-auto">
            <button
              onClick={() => setActiveRoleTab("family")}
              className={`flex-1 min-w-[100px] py-2.5 sm:py-3 px-2 sm:px-6 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-base transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                activeRoleTab === "family"
                  ? "bg-[#dc2626] text-white shadow-xl ring-2 ring-[#fde047] scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-red-50 hover:text-[#b91c1c] active:scale-95 border border-red-100"
              }`}
            >
              <i className="fa-solid fa-house-medical text-xs sm:text-sm"></i>
              <span>For Families</span>
            </button>
            <button
              onClick={() => setActiveRoleTab("caregiver")}
              className={`flex-1 min-w-[100px] py-2.5 sm:py-3 px-2 sm:px-6 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-base transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                activeRoleTab === "caregiver"
                  ? "bg-[#15803d] text-white shadow-xl ring-2 ring-[#fde047] scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-emerald-50 hover:text-[#15803d] active:scale-95 border border-red-100"
              }`}
            >
              <i className="fa-solid fa-user-nurse text-xs sm:text-sm"></i>
              <span>For Caregivers</span>
            </button>
            <button
              onClick={() => setActiveRoleTab("coordinator")}
              className={`flex-1 min-w-[100px] py-2.5 sm:py-3 px-2 sm:px-6 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-base transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                activeRoleTab === "coordinator"
                  ? "bg-[#dc2626] text-white shadow-xl ring-2 ring-[#fde047] scale-[1.02]"
                  : "bg-white text-gray-700 hover:bg-red-50 hover:text-[#b91c1c] active:scale-95 border border-red-100"
              }`}
            >
              <i className="fa-solid fa-clipboard-user text-xs sm:text-sm"></i>
              <span>For Coordinators</span>
            </button>
          </div>

          {/* Role Content Card */}
          <div id="family" className="xmas-snow-card rounded-3xl p-5 sm:p-8 md:p-12 max-w-4xl mx-auto card-hover-pro card-shine animate-tab-slide">
            {activeRoleTab === "family" && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-[#dc2626] border border-red-100 flex items-center justify-center font-bold text-xl">
                    <i className="fa-solid fa-heart"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900">Complete Peace of Mind for Families</h3>
                    <p className="text-gray-500 text-sm">Stay connected to your loved one's care from anywhere in the world.</p>
                  </div>
                </div>
                <ul className="space-y-3 text-gray-700 font-medium">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Real-Time Notifications: Know the exact minute your caregiver arrives and clocks out via GPS.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Shift Notes & Vitals: Read caregiver daily updates, mood ratings, and meal logs.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Red-Flag Early Warning: Get notified instantly if appetite drops, pain increases, or confusion occurs.</span>
                  </li>
                </ul>
              </div>
            )}

            {activeRoleTab === "caregiver" && (
              <div id="caregivers" className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#15803d] border border-emerald-100 flex items-center justify-center font-bold text-xl">
                    <i className="fa-solid fa-user-nurse"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900">Streamlined Workflows for Certified Caregivers</h3>
                    <p className="text-gray-500 text-sm">Empowering caregivers with clear tasks and effortless mobile check-ins.</p>
                  </div>
                </div>
                <ul className="space-y-3 text-gray-700 font-medium">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#15803d] mt-1"></i>
                    <span>One-Tap GPS Clock-In: Automatic location check-in without cumbersome paperwork.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#15803d] mt-1"></i>
                    <span>Structured Task Checklist: Personalized client care tasks (medication checks, meals, mobility).</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#15803d] mt-1"></i>
                    <span>Guided Welfare Check: Simple 8-point check-off ensures every shift detail is safely documented.</span>
                  </li>
                </ul>
              </div>
            )}

            {activeRoleTab === "coordinator" && (
              <div id="coordinators" className="space-y-6 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 text-[#d97706] border border-amber-200 flex items-center justify-center font-bold text-xl">
                    <i className="fa-solid fa-chart-line"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900">Complete Control for Care Coordinators</h3>
                    <p className="text-gray-500 text-sm">Managing shifts, scheduling Care Pods, and resolving alerts in real time.</p>
                  </div>
                </div>
                <ul className="space-y-3 text-gray-700 font-medium">
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Live Shift Monitor: Instant dashboard view of confirmed, in-progress, and completed shifts.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Care Pod Matcher: Intelligent caregiver recommendations based on proximity, skills, and client history.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="fa-solid fa-circle-check text-[#dc2626] mt-1"></i>
                    <span>Audit & Compliance Logs: Full timestamped trail of overrides, distance metrics, and shift notes.</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section id="cta" className="relative py-20 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 left-0 right-0 z-10" />
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10 pt-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Ready for Better, Safer In-Home Care?</h2>
          <p className="text-lg text-white/95 max-w-2xl mx-auto font-medium">
            Contact our Burlington, MA senior care team to learn how the Akirapa Home Care System provides unparalleled peace of mind.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button asChild size="lg" className="bg-[#15803d] hover:bg-[#166534] text-white font-extrabold text-base h-14 px-8 rounded-2xl shadow-xl border-2 border-[#fde047]">
              <Link to="/contact">Schedule Free Consultation</Link>
            </Button>
            <a
              href="tel:+17812269910"
              className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 text-white font-extrabold text-base h-14 px-8 rounded-2xl backdrop-blur-md border border-white/30"
            >
              <i className="fa-solid fa-phone text-[#fef08a]"></i>
              <span>Call 24/7: +1 781-226-9910</span>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
