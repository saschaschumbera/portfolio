import type { Metadata } from "next";
import PapierkramOrakelCaseStudy from "@/components/case-studies/PapierkramOrakel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Case Study: Papierkram-Orakel",
  description:
    "Lokales RAG-System für private Dokumente mit Quellenpflicht: ganzes Wissensgebiet im Kontext oder Hybrid-Suche (sqlite-vec + BM25, Reciprocal Rank Fusion) mit Cross-Encoder-Reranking, Tesseract-OCR und austauschbarem LLM. Open Source.",
  alternates: { canonical: "/case-studies/papierkram-orakel/" },
};

export default function PapierkramOrakelPage() {
  return (
    <>
      <Navbar />
      <main>
        <PapierkramOrakelCaseStudy />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
