import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { TrustMarquee } from "../components/TrustMarquee";
import { EquipmentSpectrum } from "../components/EquipmentSpectrum";
import { ClientROICalculator } from "../components/ClientROICalculator";
import { QuoteModal } from "../components/QuoteModal";
import { Footer } from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "TITAN INDUSTRIAL | Custom Trailers, Tankers, Mobile Refueling & RFID" },
    {
      name: "description",
      content:
        "Manufacturing custom built trailers, tankers and mobile refueling systems with integrated RFID and ISO-containerized solutions with impressive engineering depth across varied vehicle and equipment types.",
    },
  ];
}

export default function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const handleOpenQuote = () => {
    setIsQuoteOpen(true);
  };

  return (
    <div className="min-h-screen text-[#f1f5f9] font-['Geist'] selection:bg-[#D88A32] selection:text-black">
      {/* Top Fixed Liquid Glass Navbar */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Landing Content */}
      <main>
        {/* Cinematic Hero with CAD Hotspot Inspector */}
        <Hero onOpenQuote={handleOpenQuote} />

     

        {/* Interactive Equipment Spectrum (5 Core Engineering Depth Pillars) */}
        <EquipmentSpectrum />

        {/* Operational Key Metrics Glass Bar */}
        <section className="py-12 relative z-20">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass-panel p-6 rounded-2xl text-center space-y-1">
                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white tracking-tight">
                  15,000+
                </span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-semibold uppercase block">
                  Barrels Dispatched Daily
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl text-center space-y-1">
                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white tracking-tight">
                  99.9%
                </span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-semibold uppercase block">
                  RFID Asset Precision
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl text-center space-y-1">
                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white tracking-tight">
                  60 TONS
                </span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-semibold uppercase block">
                  Max Payload Capacity
                </span>
              </div>

              <div className="glass-panel p-6 rounded-2xl text-center space-y-1">
                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-[#D88A32] tracking-tight">
                  ATEX Z1
                </span>
                <span className="font-['IBM_Plex_Mono'] text-xs text-slate-300 font-semibold uppercase block">
                  Explosion Certified
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Module Gateway Showcase Grid */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block">
                MISSION DEPLOYMENT MODULES
              </span>
              <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold text-white uppercase">
                Engineering Architecture
              </h2>
              <p className="font-['Geist'] text-base text-slate-300">
                Explore specialized equipment systems, live RFID telemetry, manufacturing standards, and custom unit cost estimation engines.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1: Fleet Solutions */}
              <Link
                to="/solutions"
                className="glass-card-interactive p-6 rounded-3xl flex flex-col justify-between group h-full relative overflow-hidden"
              >
                <div className="accent-glow-bar absolute top-0 left-0 w-full group-hover:h-1 transition-all" />
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#D88A32]/15 border border-[#D88A32]/40 flex items-center justify-center text-[#D88A32]">
                    <span className="material-symbols-outlined text-2xl">local_gas_station</span>
                  </div>
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-bold block mb-1">
                      01 / FLEET UNITS
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2">
                      Trailers & Tankers
                    </h3>
                    <p className="font-['Geist'] text-sm text-slate-300 line-clamp-3">
                      12,500G hazardous fluid tankers, lowboy flatbeds, mobile refuelers, and containerized ISO depots.
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-2 font-['IBM_Plex_Mono'] text-xs font-bold text-[#D88A32] group-hover:translate-x-1.5 transition-transform">
                  <span>Explore Fleet Solutions</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </div>
              </Link>

              {/* Card 2: RFID Telemetry */}
              <Link
                to="/rfid-telemetry"
                className="glass-card-interactive p-6 rounded-3xl flex flex-col justify-between group h-full relative overflow-hidden"
              >
                <div className="accent-glow-bar absolute top-0 left-0 w-full group-hover:h-1 transition-all" />
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/40 flex items-center justify-center text-sky-400">
                    <span className="material-symbols-outlined text-2xl">nfc</span>
                  </div>
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-sky-400 font-bold block mb-1">
                      02 / SMART TECH
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2">
                      RFID Telemetry
                    </h3>
                    <p className="font-['Geist'] text-sm text-slate-300 line-clamp-3">
                      Automated nozzle transponder validation, flow metering, and real-time cloud satellite sync.
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-2 font-['IBM_Plex_Mono'] text-xs font-bold text-sky-400 group-hover:translate-x-1.5 transition-transform">
                  <span>Launch Telemetry Simulator</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </div>
              </Link>

              {/* Card 3: Capabilities */}
              <Link
                to="/capabilities"
                className="glass-card-interactive p-6 rounded-3xl flex flex-col justify-between group h-full relative overflow-hidden"
              >
                <div className="accent-glow-bar absolute top-0 left-0 w-full group-hover:h-1 transition-all" />
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/15 border border-purple-400/40 flex items-center justify-center text-purple-400">
                    <span className="material-symbols-outlined text-2xl">precision_manufacturing</span>
                  </div>
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-purple-400 font-bold block mb-1">
                      03 / FABRICATION
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2">
                      Capabilities
                    </h3>
                    <p className="font-['Geist'] text-sm text-slate-300 line-clamp-3">
                      Robotic seam welding, finite element stress modeling, and 150% hydrostatic pressure certification.
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-2 font-['IBM_Plex_Mono'] text-xs font-bold text-purple-400 group-hover:translate-x-1.5 transition-transform">
                  <span>View Engineering Process</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </div>
              </Link>

              {/* Card 4: Configurator */}
              <Link
                to="/configurator"
                className="glass-card-interactive p-6 rounded-3xl flex flex-col justify-between group h-full relative overflow-hidden"
              >
                <div className="accent-glow-bar absolute top-0 left-0 w-full group-hover:h-1 transition-all" />
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-2xl">build_circle</span>
                  </div>
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-emerald-400 font-bold block mb-1">
                      04 / BUILD ENGINE
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white mb-2">
                      Configurator
                    </h3>
                    <p className="font-['Geist'] text-sm text-slate-300 line-clamp-3">
                      Interactive chassis selection, capacity sliders, vessel alloy options, and instant price estimates.
                    </p>
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-2 font-['IBM_Plex_Mono'] text-xs font-bold text-emerald-400 group-hover:translate-x-1.5 transition-transform">
                  <span>Launch Custom Builder</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Client ROI & Fuel Loss Calculator */}
        <ClientROICalculator />

        {/* Liquid Consultation CTA Banner */}
        <section className="py-16 relative">
          <div className="max-w-7xl mx-auto px-4 md:px-12">
            <div className="glass-panel-dark p-8 md:p-12 rounded-3xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="accent-glow-bar absolute top-0 left-0 w-full" />

              <div className="space-y-3 text-center lg:text-left max-w-2xl">
                <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block">
                  READY TO BUILD YOUR FLEET?
                </span>
                <h3 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white uppercase">
                  Reserve Your Build Slot Today
                </h3>
                <p className="font-['Geist'] text-base text-slate-300">
                  Connect with our chief engineering team for CAD schematics, volume delivery specs, and formal quotes.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <button
                  onClick={handleOpenQuote}
                  className="glass-button-primary text-black font-['Space_Grotesk'] text-base font-bold uppercase px-8 py-4 rounded-2xl cursor-pointer flex justify-center items-center gap-2"
                >
                  <span className="material-symbols-outlined text-xl">request_quote</span>
                  Request Consultation
                </button>
                <Link
                  to="/configurator"
                  className="glass-button-secondary text-white font-['Space_Grotesk'] text-base font-bold uppercase px-8 py-4 rounded-2xl flex justify-center items-center text-center"
                >
                  Estimate Custom Unit
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
      />
    </div>
  );
}
