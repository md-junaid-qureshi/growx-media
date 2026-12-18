import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { TrustStrip } from "@/components/TrustStrip";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Process } from "@/components/Process";
import { CoursesAndCertificates } from "@/components/CoursesAndCertificates";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_NAME, SITE_URL, siteConfig } from "@/lib/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        "name": SITE_NAME,
        "url": `${SITE_URL}/`,
        "logo": `${SITE_URL}/assets/growxmedia-logo.png`,
        "image": `${SITE_URL}/assets/growxmedia-logo.png`,
        "telephone": `+${siteConfig.phoneRaw}`,
        "founder": {
          "@type": "Person",
          "name": "Nitin Tailor",
        },
        "areaServed": {
          "@type": "Country",
          "name": "India",
        },
        "serviceType": [
          "Website Development",
          "Graphic Design & Branding",
          "Video Editing",
          "Videography & Photography",
          "Social Media Management",
          "Meta & Google Ads",
          "SEO",
          "Lead Generation",
        ],
        "description":
          "GrowX Media is a creative and digital marketing agency founded by Nitin Tailor, offering website development, branding, video editing, videography shoots, social media management, digital ads, SEO, and lead generation Pan India.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": `${SITE_URL}/`,
        "name": SITE_NAME,
        "publisher": {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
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
          <CoursesAndCertificates />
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
