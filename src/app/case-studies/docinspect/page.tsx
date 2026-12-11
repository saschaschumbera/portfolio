import type { Metadata } from "next";
import DocInspectCaseStudy from "@/components/case-studies/DocInspect";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Case Study: DocInspect",
  description:
    "Privates Projekt zur Prüfung synthetischer Gehaltsabrechnungen mit OCR, nachrechenbaren Regeln, PDF-Forensik und Arbeitgeber-Recherche.",
  alternates: { canonical: "/case-studies/docinspect/" },
};

export default function DocInspectPage() {
  return (
    <>
      <Navbar />
      <main>
        <DocInspectCaseStudy />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
