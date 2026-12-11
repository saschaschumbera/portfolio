import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import ImpressumContent from "@/components/legal/ImpressumContent";

export const metadata: Metadata = {
  title: "Impressum / Legal Notice | Sascha Schumbera",
  description: "Rechtliche Anbieterkennzeichnung und Legal Notice.",
};

export default function ImpressumPage() {
  return <><Navbar /><ImpressumContent /><Footer /><ChatBot /></>;
}