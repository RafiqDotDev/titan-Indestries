import { useState, useEffect } from "react";

export function RFIDTech() {
  const [activeNozzle, setActiveNozzle] = useState(false);
  const [dispensedLiters, setDispensedLiters] = useState(124.8);
  const [selectedTag, setSelectedTag] = useState("TAG-US-MIL-8892");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeNozzle) {
      interval = setInterval(() => {
        setDispensedLiters((prev) => +(prev + 0.4).toFixed(1));
      }, 300);
    }
    return () => clearInterval(interval);
  }, [activeNozzle]);

  return (
    <section className="py-24 relative" id="rfid-tech">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block mb-3 text-center">
          03 / INTEGRATED TELEMETRY
        </span>
        <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold text-white text-center uppercase max-w-3xl mx-auto mb-16">
          Smarter Refueling. Military-Grade RFID Telemetry.
        </h2>

        {/* RFID Interactive Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Information & Controls */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white">
              Automated Asset Verification & Flow Metering
            </h3>
            <p className="font-['Geist'] text-base text-slate-300 leading-relaxed">
              Eliminate fuel theft, manual logging, and cross-contamination errors. Our patent-pending nozzle reader automatically detects asset transponders before valve authorization, logging precise GPS, gallonage, and asset IDs straight to your enterprise telemetry dashboard.
            </p>

            {/* Glass Architecture Pipeline Graphic */}
            <div className="glass-panel p-4 rounded-2xl font-['IBM_Plex_Mono'] text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D88A32]">nfc</span>
                <span>[VEHICLE RFID]</span>
              </div>
              <span className="material-symbols-outlined text-[#D88A32] hidden sm:block">
                arrow_forward
              </span>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D88A32]">local_gas_station</span>
                <span>[NOZZLE LOCK]</span>
              </div>
              <span className="material-symbols-outlined text-[#D88A32] hidden sm:block">
                arrow_forward
              </span>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#D88A32]">cloud_sync</span>
                <span>[CLOUD HUB]</span>
              </div>
            </div>

            {/* Interactive Controller Simulator */}
            <div className="glass-panel-dark p-6 rounded-3xl space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-white/10">
                <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-slate-400 uppercase">
                  Telemetry Nozzle Simulator
                </span>
                <span
                  className={`font-['IBM_Plex_Mono'] text-xs px-3 py-1 rounded-full border ${
                    activeNozzle
                      ? "bg-[#D88A32]/20 border-[#D88A32] text-[#D88A32] animate-pulse font-bold"
                      : "bg-black/30 border-white/10 text-slate-400"
                  }`}
                >
                  {activeNozzle ? "FLOWING" : "STANDBY"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-['IBM_Plex_Mono'] text-[11px] text-slate-400 uppercase block mb-1">
                    Select Target Vehicle Tag
                  </label>
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="w-full bg-black/50 border border-white/15 text-white font-['IBM_Plex_Mono'] text-xs p-2.5 rounded-xl focus:border-[#D88A32] outline-none"
                  >
                    <option value="TAG-US-MIL-8892">TAG-US-MIL-8892 (Tanker Chassis)</option>
                    <option value="TAG-MINING-CAT797">TAG-MINING-CAT797 (Hauler Fleet)</option>
                    <option value="TAG-GENSET-9901">TAG-GENSET-9901 (Field Gen)</option>
                  </select>
                </div>
                <div>
                  <span className="font-['IBM_Plex_Mono'] text-[11px] text-slate-400 uppercase block mb-1">
                    Flow Metering
                  </span>
                  <div className="bg-black/50 border border-white/15 p-2.5 rounded-xl text-[#D88A32] font-['IBM_Plex_Mono'] text-sm font-bold">
                    {dispensedLiters} LITERS
                  </div>
                </div>
              </div>

              <div className="pt-2 flex gap-4">
                <button
                  onClick={() => setActiveNozzle(!activeNozzle)}
                  className={`flex-1 font-['Space_Grotesk'] text-sm font-bold uppercase py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    activeNozzle
                      ? "bg-red-600/90 hover:bg-red-600 text-white border border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                      : "glass-button-primary text-black"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">
                    {activeNozzle ? "pause_circle" : "play_circle"}
                  </span>
                  {activeNozzle ? "Stop Refueling Valve" : "Simulate RFID Valve Engage"}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: High Precision Hardware Photo in Glass Frame */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden glass-panel group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGKYSVhXwBpuw0L5pXvitTqnxhp_bLKG6njFmugalN6_UkdOX2R0kWQJ00HXgg6qNYI84yz72wpOtHmjhk0n208C7kgYWy7Glv2oOECkxRGTRjpY31dmlb88CGqWEejz_LdbnyNjkQmbP7iTMLowrpMs4aCRnlVTe65mOpI1MywilZvOsFfahiYPbdSZvMmrPuSphD7TmrQygmvX3AQfNqCYER9kcnBcY0fNTPMZa-e8h8g5c4s7sI"
              alt="Industrial Fuel Nozzle with RFID Interface"
              className="w-full h-[480px] object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent opacity-80" />

            {/* Overlaid Live HUD Glass Readout */}
            <div className="absolute top-4 right-4 glass-panel p-3.5 rounded-2xl space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D88A32] animate-ping" />
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-white font-semibold">
                  RFID SENSOR: ACTIVE
                </span>
              </div>
              <p className="font-['IBM_Plex_Mono'] text-[10px] text-slate-400">
                DETECTED: {selectedTag}
              </p>
            </div>

            <div className="absolute bottom-4 left-4 right-4 glass-panel-dark p-4 rounded-2xl flex justify-between items-center">
              <div>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-slate-400 uppercase block">
                  Hardware Model
                </span>
                <span className="font-['Space_Grotesk'] text-base font-bold text-white">
                  TITAN SENTRY-RFID NOZZLE v4
                </span>
              </div>
              <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] glass-panel px-3 py-1 rounded-full font-bold">
                MIL-STD-810H CERTIFIED
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
