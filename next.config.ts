import type { NextConfig } from "next";

const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
const weekly = [{ key: "Cache-Control", value: "public, max-age=604800" }];

const policy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https:${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "media-src 'self' blob: https:",
  `connect-src 'self' https: wss:${process.env.NODE_ENV === "development" ? " ws:" : ""}`,
  "frame-src https:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { inlineCss: true, globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82],
    deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2560, 3840],
  },
  async headers() {
    return [
      { source: "/hero/:file*", headers: immutable },
      { source: "/film/:file*", headers: weekly },
      { source: "/bolge/:file*", headers: weekly },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: policy },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/portfolio/:slug*", destination: "/", permanent: true },
      { source: "/sss", destination: "/merak-edilenler", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
  },
};

export default config;
