import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Weiche Serifenschrift fuer Ueberschriften (freundlicherer Auftritt seit Dezember 2026).
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const siteDescription =
  "AI-orientierter Softwareentwickler mit Schwerpunkt auf KI-gestützten Anwendungen und Automatisierungslösungen. Erfahrung in Finance, Banking und End-to-End AI-Produktentwicklung.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sascha-schumbera.de"),
  title: {
    default: "Sascha Schumbera — AI Developer",
    template: "%s | Sascha Schumbera",
  },
  description: siteDescription,
  keywords: [
    "AI Developer",
    "KI-Entwickler",
    "Softwareentwickler",
    "Kreditrisikosteuerung",
    "Dokumentenanalyse",
    "OCR",
    "LLM",
    "Multi-Agent-Systeme",
    "Python",
    "Finance",
  ],
  authors: [{ name: "Sascha Schumbera", url: "https://sascha-schumbera.de" }],
  creator: "Sascha Schumbera",
  openGraph: {
    type: "website",
    url: "https://sascha-schumbera.de",
    siteName: "Sascha Schumbera — AI Developer",
    title: "Sascha Schumbera — AI Developer",
    description: siteDescription,
    locale: "de_DE",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sascha Schumbera — AI Developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
