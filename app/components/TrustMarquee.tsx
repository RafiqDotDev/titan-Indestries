const certs = [
  { code: "MIL-STD-810H", label: "US Defense Environmental Standards", icon: "military_tech" },
  { code: "DOT 407/412", label: "Hazardous Liquid Transport Certified", icon: "verified" },
  { code: "ATEX ZONE 1", label: "Explosion-Proof Electrical Standard", icon: "bolt" },
  { code: "AWS D1.1", label: "Certified Structural Fusion Welding", icon: "handyman" },
  { code: "ISO 9001:2015", label: "Quality Management System Certified", icon: "workspace_premium" },
  { code: "ASME SEC IX", label: "Pressure Vessel Boiler Code", icon: "shield" },
];

export function TrustMarquee() {
  return (
    <div className="py-6 glass-panel relative overflow-hidden border-y border-white/10 my-12">
      <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
        {certs.concat(certs).map((cert, idx) => (
          <div key={idx} className="flex items-center gap-3 px-4 shrink-0">
            <div className="w-8 h-8 rounded-xl bg-[#D88A32]/15 border border-[#D88A32]/40 flex items-center justify-center text-[#D88A32]">
              <span className="material-symbols-outlined text-lg">{cert.icon}</span>
            </div>
            <div>
              <span className="font-['IBM_Plex_Mono'] text-xs font-bold text-white block">
                {cert.code}
              </span>
              <span className="font-['Geist'] text-[10px] text-slate-400 block">
                {cert.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
