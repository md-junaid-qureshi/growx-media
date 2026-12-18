import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { IS_PRODUCTION, SITE_NAME, SITE_URL } from "@/lib/site";

const displayFont = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display",
});

const bodyFont = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GrowX Media – We make brands look better. Grow bigger.",
    template: "%s | GrowX Media",
  },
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
  authors: [{ name: SITE_NAME }, { name: "Nitin Tailor" }],
  creator: SITE_NAME,
  alternates: {
    canonical: "./",
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: "GrowX Media – We make brands look better. Grow bigger.",
    description:
      "Websites, videos and ad campaigns that work together, so people notice your brand and then message you.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GrowX Media – We make brands look better. Grow bigger.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GrowX Media – We make brands look better. Grow bigger.",
    description:
      "Websites, videos and ad campaigns that work together, so people notice your brand and then message you.",
    images: ["/og-image.png"],
  },
  robots: {
    index: IS_PRODUCTION,
    follow: IS_PRODUCTION,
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
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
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
