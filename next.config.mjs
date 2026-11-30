/** @type {import('next').NextConfig} */
const configuredBackendUrl = process.env.BACKEND_URL?.trim().replace(/\/+$/, "");
if (process.env.NODE_ENV === "production" && !configuredBackendUrl) {
  throw new Error("BACKEND_URL must be set before building for production.");
}
const BACKEND_URL = configuredBackendUrl || "http://localhost:5000";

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
        source: "/api/gallery/:path*",
        destination: `${BACKEND_URL}/api/gallery/:path*`,
      },
      {
        source: "/api/contact/:path*",
        destination: `${BACKEND_URL}/api/contact/:path*`,
      },
      {
        source: "/api/contact",
        destination: `${BACKEND_URL}/api/contact`,
      },
      {
        source: "/api/partners/:path*",
        destination: `${BACKEND_URL}/api/partners/:path*`,
      },
      {
        source: "/api/partners",
        destination: `${BACKEND_URL}/api/partners`,
      },
      {
        source: "/api/admin/:path*",
        destination: `${BACKEND_URL}/api/admin/:path*`,
      },
      {
        source: "/api/articles/:path*",
        destination: `${BACKEND_URL}/api/articles/:path*`,
      },
      {
        source: "/api/articles",
        destination: `${BACKEND_URL}/api/articles`,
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