import { useState } from "react";

interface SolutionItem {
  id: string;
  category: "trailers" | "tankers" | "iso" | "refueling";
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  image: string;
  specs: { label: string; value: string }[];
  features: string[];
}

const solutions: SolutionItem[] = [
  {
    id: "tanker-t800",
    category: "tankers",
    title: "T-800 Fuel Tanker",
    subtitle: "High-Capacity Hazardous Liquid Transport",
    tag: "DOT 407 / 412 COMPLIANT",
    description:
      "Engineered with premium stainless steel inner vessels, dual-wall spill containment, and smart anti-slosh baffle architecture for extreme stability in long-haul heavy operations.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-yDpjGZP6xBytsckmKumJIIAWhyXzO_4Np25b--SzGx3xfk9fvk9q_PalxZxk9h_DRK2WBpBhbMGcR2u7gs_fyT4GwKalmCI53QjqNC2bPkzO7ZplAhoTh6ckDxySqmvVre3A2h021zrkXpmrs34kvrgTp2BfA1Joy9yNlh4zNuFsyaqoZrIqWlb0CgUGx3xzO3mzt4ea8ZXihmmAzK-w14-mGRe6425dwe2LeCwwGEJ8aXYQryvC",
    specs: [
      { label: "Capacity", value: "12,500 Gal" },
      { label: "Material", value: "316L Stainless" },
      { label: "Axle Rating", value: "25,000 lbs/ea" },
      { label: "Telemetry", value: "Integrated RFID" },
    ],
    features: [
      "Integrated emergency pneumatic shutdown",
      "Vapor recovery system & overfill protection",
      "Thermal insulation jacket for temperature-sensitive fluids",
      "Digital flow meter with cellular cloud sync",
    ],
  },
  {
    id: "trailer-hd60",
    category: "trailers",
    title: "HD-60 Heavy Hauler Trailer",
    subtitle: "Custom Lowboy Flatbed Trailer",
    tag: "RUGGED CHASSIS FABRICATION",
    description:
      "Designed for extreme machinery payloads up to 60 tons across unpaved mining roads, desert tracks, and construction battlegrounds with hydraulic detachable goosenecks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDaaYofhBCE39VRfuFuhBlHsgIBn6oRfmL1Ia1KZtCLdKz2cfWN2qMBxsW2slFdQfOhy5w8wLx_kt47yyQrl-bIvxoTZ6Ia89IH2giAk9FDucMHXqYfpgzKIUA27uyY2QEw5QK8Iaz6vUeMgfhLgbSsBZ5Is-LcXVRjhDeL7hURvyZGcgd6mH-754b-A6YCgGIzwtq6nXfNGj3GDSFxNDXs2wAsFgjXj9rPtsrk8gZ2lzTyBWUeRH1j",
    specs: [
      { label: "Payload Capacity", value: "60 Tons" },
      { label: "Deck Length", value: "32 Feet" },
      { label: "Suspension", value: "Heavy Air Ride" },
      { label: "Ramp System", value: "Hydraulic Power" },
    ],
    features: [
      "High-tensile T-1 steel main beam construction",
      "Outrigger extension brackets for extra-wide cargo",
      "Wireless remote control for hydraulic deck lowering",
      "LED perimeter lighting & reflective safety striping",
    ],
  },
  {
    id: "refueling-mfr20",
    category: "refueling",
    title: "Mobile Refueling Dispatcher Rig",
    subtitle: "Turnkey Autonomous Field Refueler",
    tag: "RFID DISPENSE AUTOMATION",
    description:
      "Self-contained mobile refueling system mounted on heavy chassis with high-flow pumps, custody digital flow meters, and RFID transponder nozzle locks.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCGKYSVhXwBpuw0L5pXvitTqnxhp_bLKG6njFmugalN6_UkdOX2R0kWQJ00HXgg6qNYI84yz72wpOtHmjhk0n208C7kgYWy7Glv2oOECkxRGTRjpY31dmlb88CGqWEejz_LdbnyNjkQmbP7iTMLowrpMs4aCRnlVTe65mOpI1MywilZvOsFfahiYPbdSZvMmrPuSphD7TmrQygmvX3AQfNqCYER9kcnBcY0fNTPMZa-e8h8g5c4s7sI",
    specs: [
      { label: "Pump Flow", value: "120 GPM" },
      { label: "Tank Size", value: "5,000 Gal" },
      { label: "Metering", value: "Custody Digital" },
      { label: "Security", value: "RFID Nozzle" },
    ],
    features: [
      "Automated vehicle RFID tag identification",
      "Auxiliary diesel generator for standalone operation",
      "Heavy dual hose reel with automatic retraction",
      "Cellular satellite telemetry logging to cloud dashboard",
    ],
  },
  {
    id: "iso-module-40",
    category: "iso",
    title: "ISO Container Fuel System",
    subtitle: "Autonomous Station Depot Module",
    tag: "INTERMODAL DEPLOYABLE",
    description:
      "Turnkey containerized refueling hub featuring self-contained diesel generators, solar power fallback, dual dispensaries, and cloud automated RFID asset logging.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBgwuLhZ5Ry7ikERBXSqHDFhKW1syogivGM9YcTdLbVpE-RRrKRcC-sz38iL3f7q7aTXVg5qFVJP9NrZ-cEEQyHQdlOvhP1yCam5Dxxj06dZDd85eVdcmuU_fifTUthmeSdt4MDRittC3Xo6NJoFrVckSs17wrMEBurpTv30roO9GPzrigLhtp1jXUPtm1h60_DCavVh1aBvOiID1BycvxsBWobkPvdgTXRvnxAI7fHR2wrHh_C7bn2",
    specs: [
      { label: "Container Size", value: "20ft / 40ft ISO" },
      { label: "Dispense Rate", value: "120 GPM" },
      { label: "Power Source", value: "Solar + Hybrid Gen" },
      { label: "Security", value: "Biometric + RFID" },
    ],
    features: [
      "Rapid deployment via standard ISO twist-locks",
      "Full secondary containment bund with leak detection",
      "Cellular & satellite telemetry for inventory tracking",
      "Explosion-proof ATEX Zone 1 electrical rating",
    ],
  },
];

interface SolutionsProps {
  onOpenQuote: () => void;
  onSelectProduct: (productName: string) => void;
}

export function Solutions({ onOpenQuote, onSelectProduct }: SolutionsProps) {
  const [filter, setFilter] = useState<"all" | "trailers" | "tankers" | "refueling" | "iso">("all");
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(solutions[0]);

  const filteredSolutions =
    filter === "all" ? solutions : solutions.filter((s) => s.category === filter);

  return (
    <section className="py-24 relative" id="solutions">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block mb-2">
              02 / FLEET SOLUTIONS & EQUIPMENT SPECTRUM
            </span>
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl font-bold text-white uppercase">
              Trailers, Tankers, Mobile Refuelers & ISO Containers
            </h2>
          </div>

          {/* Liquid Glass Filter Pills */}
          <div className="flex flex-wrap gap-2 border-b md:border-b-0 border-white/10 pb-4 md:pb-0">
            {(["all", "tankers", "trailers", "refueling", "iso"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-['IBM_Plex_Mono'] text-xs uppercase px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  filter === cat
                    ? "glass-button-primary text-black font-bold"
                    : "glass-button-secondary text-slate-300 hover:text-white"
                }`}
              >
                {cat === "all" ? "All Systems" : cat === "refueling" ? "Mobile Refuelers" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Liquid Glass Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSolutions.map((item) => {
            const isSelected = selectedSolution?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedSolution(item)}
                className={`glass-card-interactive rounded-3xl overflow-hidden relative cursor-pointer flex flex-col justify-between ${
                  isSelected ? "border-[#D88A32] shadow-[0_0_30px_rgba(216,138,50,0.3)]" : ""
                }`}
              >
                {/* Header Accent Glow */}
                <div
                  className={`accent-glow-bar absolute top-0 left-0 w-full z-10 transition-all ${
                    isSelected ? "h-1" : "h-0.5"
                  }`}
                />

                {/* Card Image */}
                <div>
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 glass-panel px-3 py-1 rounded-full">
                      <span className="font-['IBM_Plex_Mono'] text-[10px] font-bold text-[#D88A32]">
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-['Space_Grotesk'] text-xl font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="font-['IBM_Plex_Mono'] text-[11px] text-[#D88A32] font-semibold mb-3">
                      {item.subtitle}
                    </p>
                    <p className="font-['Geist'] text-xs text-slate-300 line-clamp-3 mb-4">
                      {item.description}
                    </p>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10 bg-black/30 p-3 rounded-xl border border-white/5">
                      {item.specs.map((spec) => (
                        <div key={spec.label}>
                          <span className="font-['IBM_Plex_Mono'] text-[9px] text-slate-400 uppercase block">
                            {spec.label}
                          </span>
                          <span className="font-['IBM_Plex_Mono'] text-[11px] font-bold text-white">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-5 pt-0 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(item.title);
                    }}
                    className="flex-1 glass-button-primary text-black font-['IBM_Plex_Mono'] text-xs font-bold uppercase py-2.5 rounded-xl transition-all cursor-pointer text-center"
                  >
                    Configure
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSolution(item);
                    }}
                    className="px-3 glass-button-secondary text-white hover:text-[#D88A32] rounded-xl transition-colors"
                    title="View Details"
                  >
                    <span className="material-symbols-outlined text-lg leading-none">visibility</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Product Detail Panel Modal */}
        {selectedSolution && (
          <div className="mt-12 glass-panel-dark p-8 rounded-3xl relative">
            <div className="accent-glow-bar absolute top-0 left-0 w-full" />
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="w-full lg:w-1/3">
                <img
                  src={selectedSolution.image}
                  alt={selectedSolution.title}
                  className="w-full h-64 object-cover rounded-2xl border border-white/10"
                />
              </div>

              <div className="w-full lg:w-2/3 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] uppercase tracking-widest font-semibold">
                      SYSTEM ARCHITECTURE SPECIFICATION
                    </span>
                    <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white">
                      {selectedSolution.title}
                    </h3>
                  </div>
                  <span className="glass-panel text-[#D88A32] font-['IBM_Plex_Mono'] text-xs px-3 py-1 rounded-full font-semibold">
                    {selectedSolution.tag}
                  </span>
                </div>

                <p className="font-['Geist'] text-base text-slate-300">
                  {selectedSolution.description}
                </p>

                <div className="pt-2">
                  <h4 className="font-['IBM_Plex_Mono'] text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Mission Features & Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {selectedSolution.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 font-['Geist'] text-sm text-slate-200"
                      >
                        <span className="material-symbols-outlined text-[#D88A32] text-sm">
                          check_circle
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap gap-4">
                  <button
                    onClick={() => onSelectProduct(selectedSolution.title)}
                    className="glass-button-primary text-black font-['Space_Grotesk'] text-sm font-bold uppercase px-6 py-3 rounded-xl transition-all cursor-pointer"
                  >
                    Open Configurator with {selectedSolution.title}
                  </button>
                  <button
                    onClick={onOpenQuote}
                    className="glass-button-secondary text-white font-['Space_Grotesk'] text-sm font-bold uppercase px-6 py-3 rounded-xl transition-all cursor-pointer"
                  >
                    Request Instant Engineering Spec
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
