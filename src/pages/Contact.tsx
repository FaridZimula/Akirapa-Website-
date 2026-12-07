import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useData } from "@/context/DataContext";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";
import { HollySprigIcon } from "@/components/christmas/SantaHatOrnament";

const Contact = () => {
  const { toast } = useToast();
  const { sendMessage } = useData();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    careType: "hourly",
    city: "",
    message: "",
  });

  const faqs = [
    {
      question: "Does having home care result in a loss of independence?",
      answer:
        "No, in fact home care enhances independence! Our trained caregivers assist with routine daily activities so seniors can continue living safely, comfortably, and confidently in their own homes."
    },
    {
      question: "How can I trust a caregiver in my home?",
      answer:
        "All Akirapa caregivers undergo thorough multi-state criminal background checks, reference verifications, and comprehensive in-person interviews. We only hire compassionate professionals we would trust in our own homes."
    },
    {
      question: "How does Akirapa Home Care attract the best caregivers?",
      answer:
        "We offer competitive compensation, ongoing specialized nursing training, and a supportive family-oriented culture. Only 1 in 25 applicants meet our rigorous hiring standards."
    },
    {
      question: "What if we don't like our caregiver?",
      answer:
        "Your total comfort and peace of mind are paramount. If for any reason the personality or care match isn't perfect, we will promptly pair you with an alternative caregiver who aligns with your preferences."
    },
    {
      question: "Will we have a choice in selecting the caregiver?",
      answer:
        "Yes! We involve you and your family in the matching process to ensure personality compatibility, care skills alignment, and mutual confidence."
    },
    {
      question: "What is the process of finding a caregiver?",
      answer:
        "It begins with a free in-home assessment to evaluate your specific care needs. We then craft a customized care plan and introduce a dedicated, licensed caregiver tailored to your family."
    },
    {
      question: "Where can I find the best home care and non-emergency transportation in Massachusetts?",
      answer:
        "Akirapa Home Care provides comprehensive home care and 24/7 non-emergency medical transportation across Middlesex, Essex, Norfolk, and Suffolk counties. You can contact our Burlington headquarters at 281 Cambridge Street, Burlington, MA 01803 anytime for immediate dispatch."
    },
    {
      question: "Is it possible to receive home care and medical transportation from the same agency?",
      answer:
        "Yes, Akirapa Home Care provides both in home care services and non-emergency medical transportation (NEMT) with door-to-door escort, wheelchair, staircase, and stretcher facilities, giving you a single trusted point of contact."
    },
    {
      question: "Do you provide healthcare staffing for facilities and certified caregiver training?",
      answer:
        "Yes. We connect healthcare organizations with CNAs, HHAs, LPNs, RNs, medical assistants, and phlebotomy technicians. We also offer state-approved CNA/HHA training courses and American Heart Association CPR/BLS certification."
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Save message to Supabase & DataContext
      await sendMessage({
        full_name: formData.name,
        email: formData.email,
        subject: `Care Request (${formData.careType}) - ${formData.city || 'Burlington'}`,
        content: `Phone: ${formData.phone} | Program: ${formData.careType} | City: ${formData.city || 'N/A'} | Message: ${formData.message || 'N/A'}`
      });

      const response = await fetch("https://formsubmit.co/ajax/info@akirapahomecareus.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          _subject: `New Free Care Assessment Request from ${formData.name}`,
          _template: "table",
          _captcha: "false",
          "Full Name": formData.name,
          "Phone Number": formData.phone,
          "Email Address": formData.email,
          "Care Program": formData.careType,
          "City/Town": formData.city || "Not provided",
          "Care Needs / Message": formData.message || "None provided",
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        toast({
          title: "Assessment Requested!",
          description: "Thank you for reaching out to Akirapa Home Care. Our care manager will contact you shortly.",
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch (error) {
      // Fallback submission indication
      setSubmitted(true);
      toast({
        title: "Request Received!",
        description: "Thank you for reaching out to Akirapa Home Care.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      <SEO
        title="Contact Us & Free In-Home Assessment | Burlington & Massachusetts | Akirapa"
        description="Contact Akirapa Home Care at 281 Cambridge Street, Burlington, MA 01803. Call our 24/7 hotline at +1 781-226-9910 to schedule a complimentary, contract-free senior care assessment anywhere in Massachusetts."
        keywords="contact home care Burlington MA, free senior care assessment Massachusetts, hire caregiver Burlington, home health helpline MA, 781-226-9910"
        path="/contact"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact & Free Assessment", path: "/contact" }
        ]}
        faqs={faqs}
      />

      {/* Hero Header - Bright Christmas */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 left-0 right-0 z-20" />
        <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none z-0" />
        <div className="hidden lg:block absolute top-14 right-8 w-52 opacity-90 pointer-events-none z-10">
          <SantaSleighIllustration className="w-full h-auto" />
        </div>
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/CARE GIVER  (19).jpg"
            alt="Akirapa Contact Caregivers"
            className="w-full h-full object-cover opacity-[0.22] mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#dc2626]/70 via-[#b91c1c]/65 to-[#dc2626]/80" />
        </div>

        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md text-[#fef08a] px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-[#fde047]/40">
            <HollySprigIcon className="w-4 h-4 shrink-0" />
            <span>24/7 Family Care Helpline</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white drop-shadow-sm">
            Contact Akirapa Home Care
          </h1>
          <p className="text-white/95 text-lg max-w-2xl mx-auto font-medium">
            Have questions about senior care options or need immediate assistance? We are here to help 24/7.
          </p>
        </div>
        <SnowDriftDivider fillColor="#f0f9ff" className="z-10" />
      </section>

      {/* Main Contact Section */}
      <section className="section-padding xmas-winter-sky">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Left: Contact Info Cards */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl font-black text-gray-900">
                Burlington, MA Office & 24/7 Helpline
              </h2>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Address Card */}
                <div className="xmas-snow-card p-6 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center mb-2 shadow-xs">
                    <i className="fa-solid fa-location-dot text-lg text-white"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">Office Address</h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    281 Cambridge Street<br />
                    Burlington, MA 01803
                  </p>
                </div>

                {/* Phone Card */}
                <div className="xmas-snow-card p-6 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#15803d] text-white flex items-center justify-center mb-2 shadow-xs">
                    <i className="fa-solid fa-phone text-lg text-white"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">24/7 Helpline</h4>
                  <a href="tel:+17812269910" className="text-[#15803d] font-black text-lg block hover:underline">
                    +1 781-226-9910
                  </a>

                </div>

                {/* Email Card */}
                <div className="xmas-snow-card p-6 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center mb-2 shadow-xs">
                    <i className="fa-solid fa-envelope text-lg text-white"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">Email Enquiries</h4>
                  <p className="text-gray-600 text-xs">info@akirapahomecareus.com</p>
                </div>

                {/* Hours Card */}
                <div className="xmas-snow-card p-6 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-[#15803d] text-white flex items-center justify-center mb-2 shadow-xs">
                    <i className="fa-solid fa-clock text-lg text-white"></i>
                  </div>
                  <h4 className="font-bold text-gray-900 text-base">Hours of Operation</h4>
                  <p className="text-gray-600 text-xs">Office: Mon–Fri (8am - 6pm)</p>
                  <p className="text-[#b91c1c] font-bold text-xs">Care Services: 24/7 Available</p>
                </div>

                {/* Social Channels Card */}
                <div className="sm:col-span-2 bg-gradient-to-r from-red-50 via-white to-amber-50/40 p-4 sm:p-6 rounded-2xl border border-red-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#dc2626] text-white flex items-center justify-center shadow-sm shrink-0">
                      <i className="fa-solid fa-share-nodes text-xl text-[#fef08a]"></i>
                    </div>
                    <div>
                      <h4 className="font-black text-gray-900 text-base">Connect On Social Media</h4>
                      <p className="text-gray-600 text-xs">Follow our community updates, caregiver stories, and eldercare tips.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href="https://www.instagram.com/akirapahomecare/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      title="Follow Akirapa on Instagram"
                      className="w-10 h-10 rounded-xl bg-white hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] text-[#b91c1c] hover:text-white flex items-center justify-center transition-all shadow-sm border border-red-100 hover:scale-110"
                    >
                      <i className="fa-brands fa-instagram text-lg"></i>
                    </a>
                    <a
                      href="https://x.com/akirapahomecare"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X (Twitter)"
                      title="Follow Akirapa on X"
                      className="w-10 h-10 rounded-xl bg-white hover:bg-black text-[#b91c1c] hover:text-white flex items-center justify-center transition-all shadow-sm border border-red-100 hover:scale-110"
                    >
                      <i className="fa-brands fa-x-twitter text-lg"></i>
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61593883607014"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      title="Follow Akirapa on Facebook"
                      className="w-10 h-10 rounded-xl bg-white hover:bg-[#1877F2] text-[#b91c1c] hover:text-white flex items-center justify-center transition-all shadow-sm border border-red-100 hover:scale-110"
                    >
                      <i className="fa-brands fa-facebook-f text-lg"></i>
                    </a>
                  </div>
                </div>
              </div>

              {/* Trust Box */}
              <div className="xmas-green-panel text-white p-6 rounded-2xl space-y-3 shadow-lg flex items-center gap-4">
                <i className="fa-solid fa-shield-halved text-3xl text-[#fef08a] shrink-0"></i>
                <div>
                  <h4 className="font-bold text-white text-base">Contract-Free & Flexible</h4>
                  <p className="text-white/90 text-xs">No long-term commitments required. Modify your care hours as needed.</p>
                </div>
              </div>
            </div>

            {/* Right: Consultation Request Form */}
            <div className="lg:col-span-6">
              <div className="xmas-snow-card rounded-3xl p-5 sm:p-8 md:p-10 space-y-6 relative overflow-hidden">
                <div className="h-1.5 w-full xmas-candy-border absolute top-0 left-0 right-0" />
                <div>
                  <h3 className="text-2xl font-black text-gray-900">Request a Free In-Home Assessment</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Fill out the form below and our care coordinator will reach out to discuss your options.
                  </p>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="text-xs font-semibold text-gray-700">Your Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-gray-50 mt-1"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone" className="text-xs font-semibold text-gray-700">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          required
                          placeholder="+1 781-226-9910"
                          value={formData.phone}
                          onChange={handleChange}
                          className="bg-gray-50 mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-xs font-semibold text-gray-700">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="info@akirapahomecareus.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="bg-gray-50 mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="careType" className="text-xs font-semibold text-gray-700">Care Program Needed</Label>
                        <select
                          id="careType"
                          name="careType"
                          value={formData.careType}
                          onChange={handleChange}
                          className="w-full h-10 mt-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none"
                        >
                          <option value="hourly">Hourly Home Care</option>
                          <option value="daily">Daily & 24/7 Home Care</option>
                          <option value="hospital">Hospital to Home Recovery</option>
                          <option value="respite">Respite Care</option>
                          <option value="specialized">Specialized Alzheimer's Care</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="city" className="text-xs font-semibold text-gray-700">City / Town in MA</Label>
                        <Input
                          id="city"
                          name="city"
                          placeholder="e.g. Burlington, MA"
                          value={formData.city}
                          onChange={handleChange}
                          className="bg-gray-50 mt-1"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-xs font-semibold text-gray-700">Care Needs or Questions</Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Please describe your family's current care situation..."
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-gray-50 mt-1 h-28"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      size="lg"
                      className="w-full bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold text-base h-12 rounded-xl shadow-md"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <i className="fa-solid fa-circle-notch fa-spin text-lg"></i>
                          Submitting...
                        </span>
                      ) : (
                        "Request Free Assessment"
                      )}
                    </Button>

                    <p className="text-[11px] text-gray-500 text-center pt-2 leading-relaxed">
                      <i className="fa-solid fa-shield-halved text-[#dc2626] mr-1"></i>
                      Your health information is strictly confidential. By submitting, you agree to our{" "}
                      <Link to="/terms" className="text-[#b91c1c] font-bold underline hover:text-[#991b1b]">Terms of Service</Link>{" "}
                      and acknowledge our{" "}
                      <Link to="/privacy" className="text-[#b91c1c] font-bold underline hover:text-[#991b1b]">Privacy Policy & HIPAA Notice</Link>.
                    </p>
                  </form>
                ) : (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center space-y-3">
                    <i className="fa-solid fa-circle-check text-4xl text-green-600 mx-auto"></i>
                    <h4 className="text-2xl font-bold text-green-900">Assessment Request Received!</h4>
                    <p className="text-green-800 text-sm">
                      Thank you {formData.name}. Our Burlington care manager will contact you at {formData.phone} shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section (Placed Below Contact Form) */}
      <section className="py-16 md:py-24 bg-white border-t border-red-100">
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Side: Expandable FAQ Questions List */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#b91c1c] tracking-tight">
                Frequently asked questions
              </h2>

              <div className="space-y-3 pt-2">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="border-b border-red-100 pb-4 transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full text-left flex items-start gap-3 py-2 group cursor-pointer focus:outline-none"
                      >
                        <span className="text-[#15803d] text-xl font-bold shrink-0 transition-transform duration-200 mt-0.5">
                          {isOpen ? "−" : "+"}
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#b91c1c] group-hover:text-[#991b1b] transition-colors leading-snug">
                          {faq.question}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pl-7 pt-2 text-sm text-gray-600 leading-relaxed animate-fadeIn">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Blog Insights Preview Card */}
            <div className="lg:col-span-5 xmas-snow-card rounded-3xl p-6 sm:p-8 space-y-6 text-left">
              <div className="space-y-6">
                <Link to="/blog" className="flex items-start gap-4 group">
                  <div className="bg-[#dc2626] text-white p-3 rounded-xl flex flex-col items-center justify-center font-bold shrink-0 w-14 text-center shadow-xs">
                    <span className="text-xl font-black leading-none">21</span>
                    <span className="text-[10px] font-bold uppercase leading-none mt-1 text-[#fef08a]">Mar</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#b91c1c] transition-colors leading-snug">
                      5 ways to regain your energy after caregiver burnout
                    </h4>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                      As a caregiver of an aging loved one, practical strategies can restore your well-being...
                    </p>
                  </div>
                </Link>

                <div className="border-t border-red-100 pt-5">
                  <Link to="/blog" className="flex items-start gap-4 group">
                    <div className="bg-[#15803d] text-white p-3 rounded-xl flex flex-col items-center justify-center font-bold shrink-0 w-14 text-center shadow-xs">
                      <span className="text-xl font-black leading-none">17</span>
                      <span className="text-[10px] font-bold uppercase leading-none mt-1 text-[#fef08a]">Mar</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#15803d] transition-colors leading-snug">
                        How family caregivers can benefit from respite care
                      </h4>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                        What is Respite Care? Respite care provides temporary, contract-free support...
                      </p>
                    </div>
                  </Link>
                </div>

                <div className="border-t border-red-100 pt-5">
                  <Link to="/blog" className="flex items-start gap-4 group">
                    <div className="bg-[#dc2626] text-white p-3 rounded-xl flex flex-col items-center justify-center font-bold shrink-0 w-14 text-center shadow-xs">
                      <span className="text-xl font-black leading-none">14</span>
                      <span className="text-[10px] font-bold uppercase leading-none mt-1 text-[#fef08a]">Mar</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base group-hover:text-[#b91c1c] transition-colors leading-snug">
                        Four fall prevention strategies for seniors
                      </h4>
                      <p className="text-gray-500 text-xs mt-1 line-clamp-2">
                        Implement essential environmental and physical modifications to keep your home safe...
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Burlington Location Map */}
      <section className="section-padding bg-white">
        <div className="container-narrow mx-auto text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl font-black text-gray-900">Visit Our Burlington Office</h2>
            <p className="text-gray-600 text-sm">281 Cambridge Street, Burlington, MA 01803</p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-200 h-[280px] sm:h-[400px]">
            <iframe
              title="Akirapa Home Care Burlington MA Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://maps.google.com/maps?q=281+Cambridge+Street,+Burlington,+MA+01803&t=&z=15&ie=UTF8&iwloc=&output=embed"
            ></iframe>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
