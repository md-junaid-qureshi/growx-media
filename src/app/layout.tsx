/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

export const metadata: Metadata = {
  title: "GrowX Media – We make brands look better. Grow bigger.",
  description:
    "Websites, videos and ad campaigns that work together, so people notice your brand and then message you. Creative and digital marketing agency serving brands Pan India.",
  keywords: [
    "GrowX Media",
    "Nitin Tailor",
    "Digital Marketing Agency India",
    "Website Development Pan India",
    "Branding and Graphic Design",
    "Video Editing",
    "Videography",
    "Photography",
    "Social Media Management",
    "Meta Ads",
    "Google Ads",
    "SEO",
    "Lead Generation",
  ],
  authors: [{ name: "GrowX Media" }, { name: "Nitin Tailor" }],
  creator: "GrowX Media",
  metadataBase: new URL("https://growxmedia.site"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://growxmedia.site",
    title: "GrowX Media – We make brands look better. Grow bigger.",
    description:
      "Websites, videos and ad campaigns that work together, so people notice your brand and then message you.",
    siteName: "GrowX Media",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "GrowX Media – Creative & Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowX Media – We make brands look better. Grow bigger.",
    description:
      "Websites, videos and ad campaigns that work together, so people notice your brand and then message you.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0D4817",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Figtree:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#F7FAF4] text-brand-darkText antialiased selection:bg-brand-lime selection:text-brand-forest">
        {/* Google Analytics 4 (only if NEXT_PUBLIC_GA_ID is set) */}
        {gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { page_path: window.location.pathname });
              `}
            </Script>
          </>
        )}

        {/* Meta Pixel (only if NEXT_PUBLIC_META_PIXEL_ID is set) */}
        {metaPixelId && (
          <Script id="meta-pixel-init" strategy="afterInteractive">
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${metaPixelId}');
              fbq('track', 'PageView');
            `}
          </Script>
        )}

        <ScrollProgressBar />
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
