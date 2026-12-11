import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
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
  "Werkschau privater KI- und Softwareprojekte von Sascha Schumbera: Dokumentenprüfung, lokales RAG mit Quellenpflicht, autonome Content-Pipelines und lokale Alltags-Tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sascha-schumbera.de"),
  title: {
    default: "Sascha Schumbera — Private KI-Projekte",
    template: "%s | Sascha Schumbera",
  },
  description: siteDescription,
  keywords: [
    "Private KI-Projekte",
    "Dokumentenanalyse",
    "RAG",
    "OCR",
    "LLM",
    "Agentic AI",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Sascha Schumbera", url: "https://sascha-schumbera.de" }],
  creator: "Sascha Schumbera",
  openGraph: {
    type: "website",
    url: "https://sascha-schumbera.de",
    siteName: "Sascha Schumbera — Private KI-Projekte",
    title: "Sascha Schumbera — Private KI-Projekte",
    description: siteDescription,
    locale: "de_DE",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sascha Schumbera — Private KI-Projekte",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Synchronisiert gespeichertes Farbschema vor dem ersten Paint (Standard: dunkel).
const themeInitScript = `(function(){try{var s=localStorage.getItem("beleg_theme");if(s==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
