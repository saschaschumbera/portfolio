import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Business from "@/components/Business";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import AssistantStage from "@/components/AssistantStage";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sascha Schumbera",
  url: "https://sascha-schumbera.de",
  image: "https://sascha-schumbera.de/profile.jpg",
  description:
    "Werkschau privater KI- und Softwareprojekte zu Dokumentenprüfung, Wissenssuche, Content-Automation und Haushaltsplanung.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Korschenbroich",
    addressRegion: "NRW",
    addressCountry: "DE",
  },
  sameAs: [
    "https://github.com/saschaschumbera",
    "https://www.linkedin.com/in/sascha-schumbera/",
  ],
  knowsAbout: [
    "Künstliche Intelligenz",
    "LLM-Anwendungen",
    "Dokumentenanalyse",
    "OCR",
    "Kreditrisikosteuerung",
    "Python",
    "SQL",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <AssistantStage />
        <About />
        <Business />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
