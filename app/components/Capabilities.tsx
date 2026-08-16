import { useState } from "react";

const capabilities = [
  {
    step: "01",
    title: "Mission Requirements Analysis",
    subtitle: "Fluid Dynamics & Stress Modeling",
    description:
      "We analyze payload viscosity, ambient temperature thresholds, transport terrain gradients, and legal compliance before striking a single arc.",
    details: [
      "FEA (Finite Element Analysis) structural simulation",
      "Center of gravity & anti-slosh fluid dynamic modeling",
      "HAZMAT class load certification planning",
    ],
  },
  {
    step: "02",
    title: "Precision Metal Fabrication",
    subtitle: "Robotic Welding & Alloy Construction",
    description:
      "TIG and MIG certified robotic welding on 316L Stainless Steel and high-tensile T-1 structural steel alloys designed to resist corrosion and structural fatigue.",
    details: [
      "X-Ray verified full-penetration seam welds",
      "Automated plasma cutting with 0.1mm tolerance",
      "Corrosion-resistant epoxy-polyurethane coating",
    ],
  },
  {
    step: "03",
    title: "Smart Hardware Integration",
    subtitle: "Valves, Telemetry & Metering",
    description:
      "Seamless assembly of pneumatic emergency valves, RFID sensors, satellite telemetry uplinks, and custody-transfer digital flow meters.",
    details: [
      "ATEX Zone 1 explosion-proof electrical wiring",
      "CAN bus vehicle integration harness",
      "Over-the-air firmware updates for telemetry hubs",
    ],
  },
  {
    step: "04",
    title: "Hydrostatic & Field Testing",
    subtitle: "100% Quality Guarantee Before Deployment",
    description:
      "Every finished tanker undergoes hydrostatic pressure testing to 1.5x working pressure and real-world off-road proving ground trials.",
    details: [
      "150% Hydrostatic pressure vessel certification",
      "Vibration and extreme climate thermal chamber test",
      "Full digital calibration certificate issue",
    ],
  },
];

export function Capabilities() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 relative" id="capabilities">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        <div className="max-w-3xl mb-16">
          <span className="font-['IBM_Plex_Mono'] text-xs font-semibold text-[#D88A32] tracking-widest uppercase block mb-3">
            01 / ENGINEERING CAPABILITIES
          </span>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-bold text-white uppercase leading-tight mb-4">
            From Blueprint Schematics to Heavy Field Deployment.
          </h2>
          <p className="font-['Geist'] text-lg text-slate-300">
            Our vertically integrated engineering shop controls every phase of production under one roof to guarantee military-grade reliability.
          </p>
        </div>

        {/* Step Glass Cards Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {capabilities.map((cap, idx) => (
            <button
              key={cap.step}
              onClick={() => setActiveStep(idx)}
              className={`p-5 rounded-2xl text-left transition-all cursor-pointer relative overflow-hidden ${
                activeStep === idx
                  ? "glass-panel-dark border-[#D88A32] shadow-[0_0_25px_rgba(216,138,50,0.25)]"
                  : "glass-card-interactive"
              }`}
            >
              <div
                className={`accent-glow-bar absolute top-0 left-0 w-full ${
                  activeStep === idx ? "h-1" : "h-0"
                }`}
              />
              <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-bold block mb-1">
                PHASE {cap.step}
              </span>
              <span className="font-['Space_Grotesk'] text-sm font-bold text-white line-clamp-1">
                {cap.title}
              </span>
            </button>
          ))}
        </div>

        {/* Detailed Capability Glass Panel */}
        <div className="glass-panel-dark p-8 md:p-10 rounded-3xl relative overflow-hidden">
          <div className="accent-glow-bar absolute top-0 left-0 w-full" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block bg-[#D88A32]/15 border border-[#D88A32]/40 px-3.5 py-1.5 rounded-full font-['IBM_Plex_Mono'] text-xs text-[#D88A32] font-semibold">
                PROCESS STEP {capabilities[activeStep].step}
              </div>
              <h3 className="font-['Space_Grotesk'] text-3xl font-bold text-white">
                {capabilities[activeStep].title}
              </h3>
              <p className="font-['IBM_Plex_Mono'] text-sm text-[#D88A32] font-semibold">
                {capabilities[activeStep].subtitle}
              </p>
              <p className="font-['Geist'] text-base text-slate-300 leading-relaxed">
                {capabilities[activeStep].description}
              </p>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <h4 className="font-['IBM_Plex_Mono'] text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Quality & Protocol Standard
                </h4>
                {capabilities[activeStep].details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-3 font-['Geist'] text-sm text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-[#D88A32] shadow-[0_0_8px_rgba(216,138,50,0.8)]" />
                    {detail}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-black/40 border border-white/10 p-6 rounded-2xl space-y-4 font-['IBM_Plex_Mono'] text-xs backdrop-blur-md">
              <div className="flex justify-between border-b border-white/10 pb-2 text-slate-400">
                <span>FACILITY BENCHMARK</span>
                <span className="text-[#D88A32] font-bold">TITAN MAIN SHOP</span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="text-slate-400 block">ISO CERTIFICATION</span>
                  <span className="text-white font-semibold">ISO 9001:2015 & ISO 3834-2</span>
                </div>
                <div>
                  <span className="text-slate-400 block">WELDING STANDARDS</span>
                  <span className="text-white font-semibold">AWS D1.1 / ASME SECTION IX</span>
                </div>
                <div>
                  <span className="text-slate-400 block">PRESSURE TESTING</span>
                  <span className="text-white font-semibold">UP TO 2,500 PSI HYDROSTATIC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
