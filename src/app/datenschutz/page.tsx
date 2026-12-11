import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import DatenschutzContent from "@/components/legal/DatenschutzContent";

export const metadata: Metadata = {
  title: "Datenschutz / Privacy Policy | Sascha Schumbera",
  description: "Datenschutzerklärung und Privacy Policy für diese Website.",
};

export default function DatenschutzPage() {
  return <><Navbar /><DatenschutzContent /><Footer /><ChatBot /></>;
}