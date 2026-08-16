import { useState } from "react";

export function ClientROICalculator() {
  const [fleetSize, setFleetSize] = useState(12);
  const [monthlyVolume, setMonthlyVolume] = useState(45000); // Gallons per unit
  const [shrinkageRate, setShrinkageRate] = useState(4.5); // % theft/manual error

  // ROI Math
  const totalMonthlyFuel = fleetSize * monthlyVolume;
  const fuelPricePerGallon = 3.85; // USD
  const totalMonthlySpend = totalMonthlyFuel * fuelPricePerGallon;
  
  // Theft & error savings via RFID automation
  const monthlyShrinkageLoss = totalMonthlySpend * (shrinkageRate / 100);
  const annualSavings = monthlyShrinkageLoss * 12;
  const paybackMonths = Math.max(2, +( (fleetSize * 8500) / monthlyShrinkageLoss ).toFixed(1));

  return (
    <section className="py-16 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="glass-panel-dark p-6 sm:p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="accent-glow-bar absolute top-0 left-0 w-full" />

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
            <span className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs font-semibold text-[#D88A32] tracking-widest uppercase block">
              ENTERPRISE FINANCIAL IMPACT
            </span>
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl md:text-5xl font-bold text-white uppercase leading-tight">
              Client ROI & Theft-Prevention Calculator
            </h2>
            <p className="font-['Geist'] text-sm sm:text-base text-slate-300">
              Calculate instant projected annual cost recovery achieved by deploying Titan RFID telemetry across your commercial or defense refueling fleet.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders Input Form (Left 7 Cols) */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 glass-panel p-5 sm:p-8 rounded-2xl border border-white/10">
              {/* Slider 1: Fleet Size */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 mb-2">
                  <label className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs font-semibold text-[#D88A32] uppercase">
                    1. Refueling Fleet Size
                  </label>
                  <span className="font-['IBM_Plex_Mono'] text-xs sm:text-sm font-bold text-white glass-panel px-3 py-1 rounded-full w-fit">
                    {fleetSize} Active Units
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={fleetSize}
                  onChange={(e) => setFleetSize(Number(e.target.value))}
                  className="w-full h-2.5 bg-black/50 accent-[#D88A32] cursor-pointer rounded-full"
                />
                <div className="flex justify-between text-[9px] sm:text-[10px] font-['IBM_Plex_Mono'] text-slate-400 mt-1">
                  <span>1 Unit</span>
                  <span>50 Units</span>
                  <span>100 Units Fleet</span>
                </div>
              </div>

              {/* Slider 2: Fuel Volume */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 mb-2">
                  <label className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs font-semibold text-[#D88A32] uppercase">
                    2. Monthly Throughput per Unit
                  </label>
                  <span className="font-['IBM_Plex_Mono'] text-xs sm:text-sm font-bold text-white glass-panel px-3 py-1 rounded-full w-fit">
                    {monthlyVolume.toLocaleString()} Gal/Mo
                  </span>
                </div>
                <input
                  type="range"
                  min={10000}
                  max={200000}
                  step={5000}
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                  className="w-full h-2.5 bg-black/50 accent-[#D88A32] cursor-pointer rounded-full"
                />
                <div className="flex justify-between text-[9px] sm:text-[10px] font-['IBM_Plex_Mono'] text-slate-400 mt-1">
                  <span>10k Gal</span>
                  <span>100k Gal</span>
                  <span>200k Gal/Mo</span>
                </div>
              </div>

              {/* Slider 3: Shrinkage Rate */}
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 mb-2">
                  <label className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs font-semibold text-[#D88A32] uppercase">
                    3. Estimated Theft & Manual Logging Shrinkage
                  </label>
                  <span className="font-['IBM_Plex_Mono'] text-xs sm:text-sm font-bold text-white glass-panel px-3 py-1 rounded-full w-fit">
                    {shrinkageRate}% Industry Shrink
                  </span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={10.0}
                  step={0.5}
                  value={shrinkageRate}
                  onChange={(e) => setShrinkageRate(Number(e.target.value))}
                  className="w-full h-2.5 bg-black/50 accent-[#D88A32] cursor-pointer rounded-full"
                />
                <div className="flex justify-between text-[9px] sm:text-[10px] font-['IBM_Plex_Mono'] text-slate-400 mt-1">
                  <span>1% Low Risk</span>
                  <span>5% Average Fleet Loss</span>
                  <span>10% Severe Risk</span>
                </div>
              </div>
            </div>

            {/* Savings Result Card (Right 5 Cols) */}
            <div className="lg:col-span-5 bg-black/60 border border-[#D88A32]/60 p-6 md:p-8 rounded-2xl text-center space-y-5 sm:space-y-6 shadow-[0_0_40px_rgba(216,138,50,0.2)]">
              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] sm:text-xs font-semibold text-slate-400 uppercase block mb-1">
                  PROJECTED ANNUAL SAVINGS
                </span>
                <span className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl font-bold text-[#D88A32] drop-shadow-[0_0_20px_rgba(216,138,50,0.4)] block">
                  ${Math.round(annualSavings).toLocaleString()} USD
                </span>
                <span className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs text-slate-300 block mt-2">
                  Recovered from eliminated fuel shrinkage
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 text-left">
                <div>
                  <span className="font-['IBM_Plex_Mono'] text-[9px] sm:text-[10px] text-slate-400 uppercase block">
                    Telemetry Payback
                  </span>
                  <span className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-white">
                    {paybackMonths} Months
                  </span>
                </div>
                <div>
                  <span className="font-['IBM_Plex_Mono'] text-[9px] sm:text-[10px] text-slate-400 uppercase block">
                    Monthly Fuel Volume
                  </span>
                  <span className="font-['Space_Grotesk'] text-base sm:text-lg font-bold text-white">
                    {totalMonthlyFuel.toLocaleString()} Gal
                  </span>
                </div>
              </div>

              <div className="pt-1 sm:pt-2">
                <a
                  href="#configurator"
                  className="w-full glass-button-primary text-black font-['Space_Grotesk'] text-xs sm:text-sm font-bold uppercase py-3.5 rounded-xl block text-center shadow-md"
                >
                  Download Formal Executive ROI Report
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
