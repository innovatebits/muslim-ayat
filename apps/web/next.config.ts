import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  distDir: process.env.PLAYWRIGHT_NEXT_DIST_DIR ?? ".next",
  transpilePackages: [
    "@qiraathub/database",
    "@qiraathub/quran-data",
    "@qiraathub/shared",
    "@qiraathub/ui",
  ],
  async headers() {
    const publicContent = [{ key: "X-Qiraathub-Cache", value: "public" }];
    const security = buildSecurityHeaders({
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
      isDevelopment: process.env.NODE_ENV !== "production",
      reportOnly: process.env.CSP_MODE === "report-only",
    });
    return [
      { source: "/:path*", headers: security },
      { source: "/quran/:path*", headers: publicContent },
      { source: "/surah/:surahId/:path*", headers: publicContent },
    ];
  },
};

export default nextConfig;
