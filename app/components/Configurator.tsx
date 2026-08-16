import { useState } from "react";

interface ConfiguratorProps {
  preselectedProduct?: string;
  onOpenQuoteWithConfig: (configSummary: string) => void;
}

export function Configurator({ preselectedProduct, onOpenQuoteWithConfig }: ConfiguratorProps) {
  const [unitType, setUnitType] = useState<"tanker" | "trailer" | "iso">(
    preselectedProduct?.toLowerCase().includes("trailer")
      ? "trailer"
      : preselectedProduct?.toLowerCase().includes("iso")
      ? "iso"
      : "tanker"
  );
  const [capacity, setCapacity] = useState(10000);
  const [material, setMaterial] = useState("316L Stainless Steel");
  const [axles, setAxles] = useState(3);
  const [rfidTelemetry, setRfidTelemetry] = useState(true);
  const [explosionProof, setExplosionProof] = useState(true);
  const [solarBackup, setSolarBackup] = useState(false);

  // Price Calculation Engine
  const basePrice = unitType === "tanker" ? 85000 : unitType === "trailer" ? 65000 : 95000;
  const capacityCost = (capacity / 1000) * 2200;
  const materialCost = material.includes("316L") ? 12000 : 6000;
  const axleCost = axles * 4500;
  const rfidCost = rfidTelemetry ? 8500 : 0;
  const exProofCost = explosionProof ? 6000 : 0;
  const solarCost = solarBackup ? 4500 : 0;

  const estimatedTotal =
    basePrice + capacityCost + materialCost + axleCost + rfidCost + exProofCost + solarCost;

  const configSummary = `${unitType.toUpperCase()} | ${capacity.toLocaleString()} Gal | ${material} | ${axles} Axles | RFID:${rfidTelemetry ? "YES" : "NO"}`;

  return (
    <section className="py-24 relative" id="configurator">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block mb-3">
            04 / INTERACTIVE UNIT CONFIGURATOR
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold text-white uppercase">
            Build & Estimate Your Custom Titan System
          </h2>
          <p className="font-['Geist'] text-base text-slate-300 mt-4">
            Select base chassis parameters, material specs, and smart telemetry options to instantly calculate payload parameters and estimated unit quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Form (Left 7 Cols Liquid Glass Panel) */}
          <div className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-3xl space-y-8 relative">
            <div className="accent-glow-bar absolute top-0 left-0 w-full" />

            {/* Step 1: Unit Type */}
            <div>
              <label className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] uppercase tracking-wider block mb-3">
                1. Select Equipment Base Chassis
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "tanker", label: "Fuel Tanker", icon: "local_gas_station" },
                  { id: "trailer", label: "Flatbed Trailer", icon: "fire_truck" },
                  { id: "iso", label: "ISO Container Depot", icon: "inventory_2" },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setUnitType(type.id as any)}
                    className={`p-4 rounded-2xl text-center transition-all cursor-pointer flex flex-col items-center gap-2 ${
                      unitType === type.id
                        ? "glass-button-primary text-black font-bold"
                        : "glass-button-secondary text-slate-200"
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{type.icon}</span>
                    <span className="font-['Space_Grotesk'] text-xs font-semibold uppercase">
                      {type.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Capacity Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] uppercase tracking-wider">
                  2. Fluid / Payload Capacity
                </label>
                <span className="font-['IBM_Plex_Mono'] text-sm font-bold text-white glass-panel px-3 py-1 rounded-full">
                  {capacity.toLocaleString()} Gallons
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={20000}
                step={1000}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full h-2.5 bg-black/40 accent-[#D88A32] cursor-pointer rounded-full"
              />
              <div className="flex justify-between font-['IBM_Plex_Mono'] text-[10px] text-slate-400 mt-1">
                <span>2,000 Gal (Compact)</span>
                <span>10,000 Gal (Standard)</span>
                <span>20,000 Gal (Heavy Haul)</span>
              </div>
            </div>

            {/* Step 3: Material & Axles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] uppercase tracking-wider block mb-2">
                  3. Primary Vessel Material
                </label>
                <select
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full bg-black/40 border border-white/15 text-white font-['IBM_Plex_Mono'] text-xs p-3 rounded-xl focus:border-[#D88A32] outline-none"
                >
                  <option value="316L Stainless Steel">316L Stainless Steel (Corrosive / Food-Grade)</option>
                  <option value="Carbon Steel T-1">Carbon Steel T-1 (Standard Diesel & Fuel)</option>
                  <option value="Aircraft Grade Aluminum 5083">Aluminum 5083 (Lightweight Aviation)</option>
                </select>
              </div>

              <div>
                <label className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] uppercase tracking-wider block mb-2">
                  4. Axle Configuration
                </label>
                <div className="flex gap-2">
                  {[2, 3, 4, 5].map((a) => (
                    <button
                      key={a}
                      onClick={() => setAxles(a)}
                      className={`flex-1 p-2.5 rounded-xl border font-['IBM_Plex_Mono'] text-xs cursor-pointer transition-all ${
                        axles === a
                          ? "glass-button-primary text-black font-bold"
                          : "glass-button-secondary text-slate-300"
                      }`}
                    >
                      {a} Axle
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Addon Options */}
            <div>
              <label className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] uppercase tracking-wider block mb-3">
                5. Telemetry & Safety Modules
              </label>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3.5 glass-panel rounded-2xl cursor-pointer hover:border-[#D88A32]/60 transition-colors">
                  <input
                    type="checkbox"
                    checked={rfidTelemetry}
                    onChange={(e) => setRfidTelemetry(e.target.checked)}
                    className="accent-[#D88A32] w-4 h-4"
                  />
                  <div>
                    <span className="font-['Space_Grotesk'] text-sm font-bold text-white block">
                      Titan Sentry RFID Telemetry Hub (+ $8,500)
                    </span>
                    <span className="font-['Geist'] text-xs text-slate-400">
                      Automated nozzle transponder validation & satellite flow tracking.
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3.5 glass-panel rounded-2xl cursor-pointer hover:border-[#D88A32]/60 transition-colors">
                  <input
                    type="checkbox"
                    checked={explosionProof}
                    onChange={(e) => setExplosionProof(e.target.checked)}
                    className="accent-[#D88A32] w-4 h-4"
                  />
                  <div>
                    <span className="font-['Space_Grotesk'] text-sm font-bold text-white block">
                      ATEX Zone 1 Explosion-Proof Electrical Harness (+ $6,000)
                    </span>
                    <span className="font-['Geist'] text-xs text-slate-400">
                      Intrinsically safe wiring for high volatility fuels.
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3.5 glass-panel rounded-2xl cursor-pointer hover:border-[#D88A32]/60 transition-colors">
                  <input
                    type="checkbox"
                    checked={solarBackup}
                    onChange={(e) => setSolarBackup(e.target.checked)}
                    className="accent-[#D88A32] w-4 h-4"
                  />
                  <div>
                    <span className="font-['Space_Grotesk'] text-sm font-bold text-white block">
                      Off-Grid Solar Auxiliary Battery Array (+ $4,500)
                    </span>
                    <span className="font-['Geist'] text-xs text-slate-400">
                      Continuous telemetry power even when tractor engine is shut down.
                    </span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Live Estimate Summary Card (Right 5 Cols Floating Glass Panel) */}
          <div className="lg:col-span-5 glass-panel-dark p-6 md:p-8 rounded-3xl flex flex-col justify-between relative">
            <div className="accent-glow-bar absolute top-0 left-0 w-full" />

            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-white/10">
                <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase">
                  CONFIGURATION BREAKDOWN
                </span>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-slate-400">
                  EST. BUILD TIME: 4-6 WEEKS
                </span>
              </div>

              {/* Breakdown List */}
              <div className="space-y-3 font-['IBM_Plex_Mono'] text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Chassis ({unitType.toUpperCase()})</span>
                  <span className="text-white font-bold">${basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Capacity Vol ({capacity} Gal)</span>
                  <span className="text-white font-bold">${capacityCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Vessel Material</span>
                  <span className="text-white font-bold">${materialCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{axles} Heavy Duty Axles</span>
                  <span className="text-white font-bold">${axleCost.toLocaleString()}</span>
                </div>
                {rfidTelemetry && (
                  <div className="flex justify-between text-[#D88A32]">
                    <span>+ RFID Telemetry System</span>
                    <span className="font-bold">$8,500</span>
                  </div>
                )}
                {explosionProof && (
                  <div className="flex justify-between text-[#D88A32]">
                    <span>+ ATEX Explosion Rating</span>
                    <span className="font-bold">$6,000</span>
                  </div>
                )}
                {solarBackup && (
                  <div className="flex justify-between text-[#D88A32]">
                    <span>+ Solar Telemetry Array</span>
                    <span className="font-bold">$4,500</span>
                  </div>
                )}
              </div>

              {/* Total Investment Box */}
              <div className="bg-black/50 border border-white/15 p-5 rounded-2xl text-center mt-6 shadow-inner">
                <span className="font-['IBM_Plex_Mono'] text-[11px] text-slate-400 uppercase block mb-1">
                  ESTIMATED UNIT INVESTMENT
                </span>
                <span className="font-['Space_Grotesk'] text-4xl font-bold text-[#D88A32] drop-shadow-[0_0_15px_rgba(216,138,50,0.3)]">
                  ${estimatedTotal.toLocaleString()} USD
                </span>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-slate-400 block mt-1">
                  Excluding local freight & taxes
                </span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-6">
              <button
                onClick={() => onOpenQuoteWithConfig(configSummary)}
                className="w-full glass-button-primary text-black font-['Space_Grotesk'] text-base font-bold uppercase py-4 rounded-2xl transition-all flex justify-center items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined">send</span>
                Submit Config & Reserve Build Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
