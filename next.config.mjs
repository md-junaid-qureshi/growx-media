/** @type {import('next').NextConfig} */
const isProduction = process.env.VERCEL_ENV === "production";

const nextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  reactStrictMode: true,
  transpilePackages: ["framer-motion"],
  images: {
    unoptimized: true,
  },
  devIndicators: false,
  async headers() {
    const baseRouteHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
    ];

    if (!isProduction) {
      baseRouteHeaders.push({
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive, nosnippet",
      });
    }

    return [
      {
        source: "/:path*",
        headers: baseRouteHeaders,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet",
          },
        ],
      },
      {
        source: "/work/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "www.growxmedia.digital" }],
        destination: "https://growxmedia.digital/",
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: "www.growxmedia.digital" }],
        destination: "https://growxmedia.digital/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
