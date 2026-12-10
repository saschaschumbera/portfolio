import type { NextConfig } from "next";

const configuredDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Statische Seite fuer den Webspace bei All-Inkl (seit Dezember 2026, vorher Vercel).
// Sicherheits-Header und HTTPS-Weiterleitung stehen in public/.htaccess.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(configuredDevOrigins.length > 0 ? { allowedDevOrigins: configuredDevOrigins } : {}),
};

export default nextConfig;
