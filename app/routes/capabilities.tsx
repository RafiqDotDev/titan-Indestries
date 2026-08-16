import { useState } from "react";
import type { Route } from "./+types/capabilities";
import { Navbar } from "../components/Navbar";
import { Capabilities } from "../components/Capabilities";
import { QuoteModal } from "../components/QuoteModal";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Engineering Capabilities | TITAN INDUSTRIAL" },
    {
      name: "description",
      content:
        "Vertically integrated precision fabrication, finite element stress analysis, and certified hydrostatic pressure testing.",
    },
  ];
}

export default function CapabilitiesRoute() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-['Geist'] selection:bg-[#D88A32] selection:text-black">
      <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />
      <main className="pt-20">
        <Capabilities />
      </main>
      <Footer />
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </div>
  );
}
