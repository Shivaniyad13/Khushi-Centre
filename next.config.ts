import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: "https", hostname: "khushicentre.in" },
      { protocol: "https", hostname: "www.khushicentre.in" },
      { protocol: "https", hostname: "res.cloudinary.com" },   // ⬅️ Cloudinary add karo (testimonial videos ke liye)
    ],
  },
};

export default nextConfig;