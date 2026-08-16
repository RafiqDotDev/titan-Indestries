import { useState } from "react";

const pillars = [
  {
    id: "trailers",
    number: "01",
    title: "Custom Built Trailers",
    subtitle: "Heavy Haul & Multi-Axle Lowboys",
    icon: "fire_truck",
    description:
      "Precision fabricated chassis rated up to 60 tons payload for extreme terrain mining, construction machinery, and specialized industrial transport.",
    specs: ["T-1 High-Tensile Steel", "Hydraulic Gooseneck", "Air-Ride Suspension"],
  },
  {
    id: "tankers",
    number: "02",
    title: "Tactical Fuel Tankers",
    subtitle: "Hazardous Liquid Double-Wall Vessels",
    icon: "local_gas_station",
    description:
      "DOT 407 / 412 certified 316L stainless steel tankers engineered with anti-slosh baffles and thermal insulation for volatile fluid haulage.",
    specs: ["12,500 Gal Capacity", "316L Stainless Vessel", "Pneumatic E-Shutoff"],
  },
  {
    id: "refueling",
    number: "03",
    title: "Mobile Refueling Systems",
    subtitle: "Turnkey Field Fuel Dispatchers",
    icon: "local_shipping",
    description:
      "Autonomous self-contained mobile refueling rigs equipped with high-flow pumps, digital custody meters, and rugged hose reel assemblies.",
    specs: ["120 GPM High-Flow Pump", "Auxiliary Power Unit", "Multi-Hose Reels"],
  },
  {
    id: "rfid",
    number: "04",
    title: "Integrated RFID Telemetry",
    subtitle: "Automated Nozzle & Flow Verification",
    icon: "nfc",
    description:
      "Patent-pending RFID transponder nozzle locks preventing fuel theft and cross-contamination with live satellite GPS cloud tracking.",
    specs: ["ATEX Zone 1 Certified", "Automated Valve Lock", "Satellite Cloud Uplink"],
  },
  {
    id: "iso",
    number: "05",
    title: "ISO-Containerized Solutions",
    subtitle: "Intermodal Station Depot Modules",
    icon: "inventory_2",
    description:
      "Rapid-deployment 20ft and 40ft ISO container fuel hubs featuring dual dispensaries, solar power fallbacks, and secondary containment bunds.",
    specs: ["Standard ISO Twistlocks", "Secondary Bunded Tank", "Hybrid Solar Gen"],
  },
];

export function EquipmentSpectrum() {
  const [activePillar, setActivePillar] = useState(pillars[0]);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Header Quote */}
        <div className="glass-panel-dark p-8 md:p-10 rounded-3xl relative overflow-hidden mb-12">
          <div className="accent-glow-bar absolute top-0 left-0 w-full" />
          <div className="max-w-4xl space-y-4">
            <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block">
              ENGINEERING DEPTH STATEMENT
            </span>
            <blockquote className="font-['Space_Grotesk'] text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug">
              “Manufacturing custom built trailers, tankers and mobile refueling systems with integrated RFID and ISO-containerized solutions is impressive engineering depth, especially across such varied vehicle and equipment types.”
            </blockquote>
            <p className="font-['IBM_Plex_Mono'] text-xs text-slate-400">
              — Titan Industrial Engineering Directive & Multi-System Standard
            </p>
          </div>
        </div>

        {/* 5 Core Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pillar Selector Buttons (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-semibold tracking-wider uppercase block mb-1">
              Select Equipment Category
            </span>
            {pillars.map((pillar) => {
              const isSelected = activePillar.id === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-4 ${
                    isSelected
                      ? "glass-panel-dark border-[#D88A32] text-white shadow-[0_0_20px_rgba(216,138,50,0.25)]"
                      : "glass-card-interactive text-slate-300"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                      isSelected
                        ? "bg-[#D88A32] text-black shadow-md"
                        : "bg-white/5 border border-white/10 text-slate-400"
                    }`}
                  >
                    {pillar.number}
                  </div>
                  <div>
                    <span className="font-['Space_Grotesk'] text-base font-bold block">
                      {pillar.title}
                    </span>
                    <span className="font-['IBM_Plex_Mono'] text-[11px] text-[#D88A32]">
                      {pillar.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Inspector Card (Right 7 Cols) */}
          <div className="lg:col-span-7 glass-panel-dark p-6 sm:p-8 rounded-3xl relative space-y-6">
            <div className="accent-glow-bar absolute top-0 left-0 w-full" />

            <div className="flex justify-between items-start">
              <div>
                <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-bold tracking-widest uppercase">
                  CATEGORY {activePillar.number} ARCHITECTURE
                </span>
                <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white mt-1">
                  {activePillar.title}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#D88A32]/15 border border-[#D88A32]/40 flex items-center justify-center text-[#D88A32]">
                <span className="material-symbols-outlined text-2xl">{activePillar.icon}</span>
              </div>
            </div>

            <p className="font-['Geist'] text-base text-slate-300 leading-relaxed">
              {activePillar.description}
            </p>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="font-['IBM_Plex_Mono'] text-xs text-slate-400 font-semibold uppercase block">
                Engineering Highlights & Material Standards
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activePillar.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="glass-panel p-3 rounded-xl border border-white/10 font-['IBM_Plex_Mono'] text-xs text-white font-bold text-center"
                  >
                    {spec}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
