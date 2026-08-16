import { useState, useEffect } from "react";
import { Link } from "react-router";

interface HeroProps {
  onOpenQuote: () => void;
}

const hotspots = [
  {
    id: "tank",
    label: "Double-Wall Vessel",
    code: "HOTSPOT #01",
    spec: "316L Stainless Steel Double-Wall Void",
    status: "100% HYDROSTATIC VERIFIED",
    pressure: "2,500 PSI MAX RATING",
  },
  {
    id: "rfid",
    label: "ATEX RFID Reader",
    code: "HOTSPOT #02",
    spec: "Intrinsically Safe Zone 1 Nozzle Transponder",
    status: "GPS & CLOUD LINKED",
    pressure: "AUTOMATED LOCKOUT ACTIVE",
  },
  {
    id: "satellite",
    label: "Satellite Uplink",
    code: "HOTSPOT #03",
    spec: "Iridium SBD Orbital Telemetry Module",
    status: "99.9% UPTIME SYNC",
    pressure: "0.2s LATENCY FEED",
  },
  {
    id: "valve",
    label: "Pneumatic Valves",
    code: "HOTSPOT #04",
    spec: "Emergency Fast-Action Air Actuated Shutoff",
    status: "PASSIVE FAILSAFE READY",
    pressure: "150 PSI OPERATING AIR",
  },
];

export function Hero({ onOpenQuote }: HeroProps) {
  const [telemetryCount, setTelemetryCount] = useState(14820);
  const [activeTab, setActiveTab] = useState<"tanker" | "trailer" | "iso">("tanker");
  const [activeHotspot, setActiveHotspot] = useState(hotspots[0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetryCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const heroDetails = {
    tanker: {
      title: "ENGINEERED FOR UNMATCHED MISSION DEPTH.",
      tag: "TRAILERS • TANKERS • MOBILE REFUEILING • RFID • ISO",
      spec1: "12,000 GALLONS",
      spec2: "CLASS 3 FLAMMABLE",
      spec3: "DOUBLE-WALL STAINLESS",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-yDpjGZP6xBytsckmKumJIIAWhyXzO_4Np25b--SzGx3xfk9fvk9q_PalxZxk9h_DRK2WBpBhbMGcR2u7gs_fyT4GwKalmCI53QjqNC2bPkzO7ZplAhoTh6ckDxySqmvVre3A2h021zrkXpmrs34kvrgTp2BfA1Joy9yNlh4zNuFsyaqoZrIqWlb0CgUGx3xzO3mzt4ea8ZXihmmAzK-w14-mGRe6425dwe2LeCwwGEJ8aXYQryvC",
    },
    trailer: {
      title: "HEAVY-DUTY TERRAIN DOMINANCE.",
      tag: "MODULAR TRANSPORT TRAILER • HD-60",
      spec1: "60-TON PAYLOAD",
      spec2: "ALL-TERRAIN AXLE",
      spec3: "HYDRAULIC RAMP",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaaYofhBCE39VRfuFuhBlHsgIBn6oRfmL1Ia1KZtCLdKz2cfWN2qMBxsW2slFdQfOhy5w8wLx_kt47yyQrl-bIvxoTZ6Ia89IH2giAk9FDucMHXqYfpgzKIUA27uyY2QEw5QK8Iaz6vUeMgfhLgbSsBZ5Is-LcXVRjhDeL7hURvyZGcgd6mH-754b-A6YCgGIzwtq6nXfNGj3GDSFxNDXs2wAsFgjXj9rPtsrk8gZ2lzTyBWUeRH1j",
    },
    iso: {
      title: "REMOTE OFF-GRID FUEL DEPOTS.",
      tag: "CONTAINERIZED ISO DEPLOYMENT • ISO-40",
      spec1: "20,000L CAPACITY",
      spec2: "SOLAR TELEMETRY",
      spec3: "AUTOMATED DISPENSE",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgwuLhZ5Ry7ikERBXSqHDFhKW1syogivGM9YcTdLbVpE-RRrKRcC-sz38iL3f7q7aTXVg5qFVJP9NrZ-cEEQyHQdlOvhP1yCam5Dxxj06dZDd85eVdcmuU_fifTUthmeSdt4MDRittC3Xo6NJoFrVckSs17wrMEBurpTv30roO9GPzrigLhtp1jXUPtm1h60_DCavVh1aBvOiID1BycvxsBWobkPvdgTXRvnxAI7fHR2wrHh_C7bn2",
    },
  };

  const current = heroDetails[activeTab];

  return (
    <section className="relative w-full min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-20 flex items-center overflow-hidden">
      {/* Background Graphic & Fluid Gradient Overlays (Positioned Below Navbar) */}
      <div className="absolute inset-x-0 top-20 sm:top-24 bottom-0 z-0">
        <img
          src={current.img}
          alt={current.title}
          className="w-full h-full object-cover opacity-35 transition-opacity duration-700 filter brightness-95 contrast-125 rounded-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-[#0b0c10]/60 to-transparent rounded-3xl" />

        {/* Liquid Radial Glow Effects */}
        <div className="absolute top-1/3 left-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#D88A32]/20 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-sky-500/15 rounded-full blur-[120px] sm:blur-[140px] pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-end">
        {/* Main Text Panel */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6">
          {/* Status Glass Badge */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-1.5 sm:py-2 glass-panel rounded-full border border-white/20">
            <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D88A32] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-[#D88A32]" />
            </span>
            <span className="font-['IBM_Plex_Mono'] text-[10px] sm:text-xs font-semibold text-[#D88A32] tracking-widest uppercase">
              {current.tag}
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] tracking-tight uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
            {current.title}
          </h1>

          {/* Explicit Client Requirement Subheading */}
          <p className="font-['Geist'] text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
            Manufacturing custom built trailers, tankers and mobile refueling systems with integrated RFID and ISO-containerized solutions with impressive engineering depth across varied vehicle and equipment types.
          </p>

          {/* Liquid Glass Selector Tabs */}
          <div className="pt-1 flex flex-wrap gap-2 sm:gap-3">
            {[
              { id: "tanker", label: "01. Fuel Tankers" },
              { id: "trailer", label: "02. Custom Trailers" },
              { id: "iso", label: "03. ISO Containers" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`font-['IBM_Plex_Mono'] text-[11px] sm:text-xs uppercase px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "glass-button-primary text-black font-bold"
                    : "glass-button-secondary text-slate-300 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <Link
              to="/solutions"
              className="glass-button-primary text-black font-['Space_Grotesk'] text-sm sm:text-base font-bold uppercase tracking-wider px-6 sm:px-8 py-3.5 sm:py-4 text-center rounded-2xl flex justify-center items-center gap-2"
            >
              Explore Fleet Solutions
              <span className="material-symbols-outlined text-lg sm:text-xl">arrow_forward</span>
            </Link>
            <button
              onClick={onOpenQuote}
              className="glass-button-secondary text-white hover:text-[#D88A32] font-['Space_Grotesk'] text-sm sm:text-base font-bold uppercase tracking-wider px-6 sm:px-8 py-3.5 sm:py-4 text-center rounded-2xl cursor-pointer"
            >
              Request Custom Quote
            </button>
          </div>
        </div>

        {/* Live CAD Hotspot Diagnostic Liquid Glass Panel (Right Side 5 Cols) */}
        <div className="lg:col-span-5 glass-panel-dark p-5 sm:p-6 rounded-3xl relative overflow-hidden space-y-4 sm:space-y-5">
          <div className="accent-glow-bar absolute top-0 left-0 w-full" />
          
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <span className="font-['IBM_Plex_Mono'] text-[11px] sm:text-xs font-semibold text-slate-400 uppercase tracking-widest">
              CAD Diagnostic Inspector
            </span>
            <span className="font-['IBM_Plex_Mono'] text-[9px] sm:text-[10px] text-[#D88A32] bg-[#D88A32]/15 border border-[#D88A32]/40 px-2.5 py-0.5 rounded-full font-bold">
              HOTSPOT ACTIVE
            </span>
          </div>

          {/* Hotspot Selector Buttons */}
          <div>
            <span className="font-['IBM_Plex_Mono'] text-[10px] text-slate-400 uppercase block mb-2">
              Select Chassis Hotspot:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {hotspots.map((hs) => (
                <button
                  key={hs.id}
                  onClick={() => setActiveHotspot(hs)}
                  className={`p-2 sm:p-2.5 rounded-xl border text-left font-['IBM_Plex_Mono'] text-[11px] sm:text-xs transition-all cursor-pointer ${
                    activeHotspot.id === hs.id
                      ? "bg-[#D88A32]/20 border-[#D88A32] text-[#D88A32] font-bold shadow-[0_0_12px_rgba(216,138,50,0.3)]"
                      : "bg-black/30 border-white/10 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  <span className="text-[9px] opacity-75 block">{hs.code}</span>
                  {hs.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Hotspot Spec Box */}
          <div className="bg-black/50 border border-white/15 p-3.5 sm:p-4 rounded-2xl space-y-2">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-['IBM_Plex_Mono'] text-slate-400">
              <span>{activeHotspot.code}</span>
              <span className="text-[#D88A32] font-bold">{activeHotspot.status}</span>
            </div>
            <p className="font-['Space_Grotesk'] text-sm sm:text-base font-bold text-white">
              {activeHotspot.spec}
            </p>
            <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[11px] sm:text-xs font-['IBM_Plex_Mono'] text-slate-300">
              <span>OPERATIONAL LIMIT:</span>
              <span className="text-[#D88A32] font-bold">{activeHotspot.pressure}</span>
            </div>
          </div>

          {/* Live Telemetry Barrel Counter */}
          <div className="pt-1">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-['IBM_Plex_Mono'] text-slate-400 mb-1">
              <span>Active RFID Telemetry Sync</span>
              <span className="text-[#D88A32] font-bold">{telemetryCount.toLocaleString()} BARRELS</span>
            </div>
            <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div className="h-full bg-gradient-to-r from-[#D88A32] to-amber-400 rounded-full w-3/4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
