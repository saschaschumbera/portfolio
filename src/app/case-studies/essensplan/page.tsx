import type { Metadata } from "next";
import WorkflowCaseStudy from "@/components/case-studies/WorkflowCaseStudy";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Case Study: Essensplan",
  description: "Private Web-App im Heim-WLAN für Rezepte, Wochenplan, Vorratscheck und verifizierte Warenkorb-Übertragung.",
  alternates: { canonical: "/case-studies/essensplan/" },
};

export default function EssensplanPage() {
  return (
    <>
      <Navbar />
      <main><WorkflowCaseStudy id="essensplan" /></main>
      <Footer />
      <ChatBot />
    </>
  );
}
