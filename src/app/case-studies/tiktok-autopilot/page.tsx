import type { Metadata } from "next";
import WorkflowCaseStudy from "@/components/case-studies/WorkflowCaseStudy";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export const metadata: Metadata = {
  title: "Case Study: Content Autopilot",
  description: "Private Content-Pipeline mit SQLite-Auftragsbuch, getrennten Ausführungsspuren und lokalem Dashboard für sechs Kanäle auf TikTok, Instagram und YouTube.",
  alternates: { canonical: "/case-studies/tiktok-autopilot/" },
};

export default function TikTokAutopilotPage() {
  return (
    <>
      <Navbar />
      <main>
        <WorkflowCaseStudy id="tiktok-autopilot" />
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
