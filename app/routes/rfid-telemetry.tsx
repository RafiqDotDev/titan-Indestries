import { useState } from "react";
import type { Route } from "./+types/rfid-telemetry";
import { Navbar } from "../components/Navbar";
import { RFIDTech } from "../components/RFIDTech";
import { QuoteModal } from "../components/QuoteModal";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Integrated RFID Telemetry | TITAN INDUSTRIAL" },
    {
      name: "description",
      content:
        "Automated asset verification, satellite flow tracking, and ATEX explosion-proof refueling nozzle sensors.",
    },
  ];
}

export default function RfidTelemetryRoute() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#141313] text-[#e5e2e1] font-['Geist'] selection:bg-[#D88A32] selection:text-black">
      <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />
      <main className="pt-20">
        <RFIDTech />
      </main>
      <Footer />
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </div>
  );
}
