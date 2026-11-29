import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Process } from "@/components/Process";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "GrowX Media",
    "image": "https://growxmedia.site/assets/growxmedia-logo.png",
    "founder": {
      "@type": "Person",
      "name": "Nitin Tailor",
    },
    "url": "https://growxmedia.site",
    "telephone": "+916376399485",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN",
    },
    "areaServed": "India",
    "description":
      "GrowX Media is a creative and digital marketing agency founded by Nitin Tailor, offering website development, branding, video editing, videography shoots, social media management, digital ads, SEO, and lead generation Pan India.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Creative & Digital Marketing Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Website Development",
            "description": "Fast, high-converting websites and digital flagships built for modern businesses.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Graphic Design & Branding",
            "description": "Visual identities, logos, and design systems crafted for brand recall.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Video Editing",
            "description": "Engaging reels, shorts, and corporate promo edits that retain attention.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Videography & Photography",
            "description": "On-location commercial shoots, product visuals, and brand storytelling films.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Social Media Management",
            "description": "Strategic, consistent, and on-brand social presence across platforms.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Digital Marketing & Performance Ads",
            "description": "Targeted Meta and Google ad campaigns optimized for profitable ROI and inbound inquiries.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "SEO & Online Presence",
            "description": "Technical, on-page, and local search engine optimization to capture inbound search demand.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Lead Generation & Funnels",
            "description": "High-converting landing pages and direct enquiry acquisition funnels.",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="flex min-h-screen flex-col bg-brand-lightBg text-brand-darkText">
        <Navbar />
        <main id="top" className="flex-1 overflow-x-clip">
          <Hero />
          <Marquee />
          <TrustStrip />
          <About />
          <Services />
          <FeaturedWork />
          <Process />
          <CtaBand />
          <Faq />
          <Contact />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}
