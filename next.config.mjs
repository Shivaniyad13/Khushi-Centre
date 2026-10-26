/** @type {import('next').NextConfig} */
const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

const nextConfig = {
  allowedDevOrigins: ["192.168.1.5", "192.168.1.9", "10.122.254.187"],

  turbopack: {
    root: import.meta.dirname,
  },

  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "5000" },
      { protocol: "http", hostname: "127.0.0.1", port: "5000" },
      { protocol: "https", hostname: "khushicentre.in" },
      { protocol: "https", hostname: "www.khushicentre.in" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/backend/:path*",
        destination: `${BACKEND_URL}/:path*`,
      },
      {
        source: "/api/cashfree/:path*",
        destination: `${BACKEND_URL}/api/cashfree/:path*`,
      },
      {
        source: "/api/donation",
        destination: `${BACKEND_URL}/api/donation`,
      },
      {
        source: "/api/donations/:path*",
        destination: `${BACKEND_URL}/api/donations/:path*`,
      },
      {
        source: "/uploads/:path*",
        destination: `${BACKEND_URL}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;