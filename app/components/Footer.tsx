import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="w-full py-16 relative border-t border-white/10 mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-[#D88A32] to-[#b46919] flex items-center justify-center font-mono font-bold text-black text-base rounded-lg">
              T
            </div>
            <span className="font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white">
              TITAN INDUSTRIAL
            </span>
          </Link>
          <p className="font-['Geist'] text-sm text-slate-300 max-w-md leading-relaxed">
            Custom-built heavy haul trailers, fuel tankers, and containerized RFID refueling systems engineered for mission-critical industrial reliability.
          </p>
          <div className="font-['IBM_Plex_Mono'] text-xs text-slate-500">
            © 2026 TITAN INDUSTRIAL ENGINEERING LLC. ALL RIGHTS RESERVED.
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="md:col-span-2 space-y-3 font-['IBM_Plex_Mono'] text-xs">
          <span className="text-white font-semibold uppercase block border-b border-white/10 pb-2">
            Solutions
          </span>
          <ul className="space-y-2 text-slate-400">
            <li>
              <Link to="/solutions" className="hover:text-[#D88A32] transition-colors">
                Custom Trailers
              </Link>
            </li>
            <li>
              <Link to="/solutions" className="hover:text-[#D88A32] transition-colors">
                Fuel Tankers
              </Link>
            </li>
            <li>
              <Link to="/solutions" className="hover:text-[#D88A32] transition-colors">
                ISO Container Depots
              </Link>
            </li>
            <li>
              <Link to="/configurator" className="hover:text-[#D88A32] transition-colors">
                Unit Configurator
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="md:col-span-2 space-y-3 font-['IBM_Plex_Mono'] text-xs">
          <span className="text-white font-semibold uppercase block border-b border-white/10 pb-2">
            Technology
          </span>
          <ul className="space-y-2 text-slate-400">
            <li>
              <Link to="/rfid-telemetry" className="hover:text-[#D88A32] transition-colors">
                RFID Nozzle Metering
              </Link>
            </li>
            <li>
              <Link to="/rfid-telemetry" className="hover:text-[#D88A32] transition-colors">
                Satellite Telemetry
              </Link>
            </li>
            <li>
              <Link to="/capabilities" className="hover:text-[#D88A32] transition-colors">
                Robotic Fabrication
              </Link>
            </li>
            <li>
              <Link to="/capabilities" className="hover:text-[#D88A32] transition-colors">
                Hydrostatic Testing
              </Link>
            </li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="md:col-span-3 space-y-3 font-['IBM_Plex_Mono'] text-xs">
          <span className="text-white font-semibold uppercase block border-b border-white/10 pb-2">
            Global Operations
          </span>
          <div className="text-slate-400 space-y-2">
            <p>HQ & Fabrication: Houston, TX</p>
            <p>Field Telemetry Ops: Calgary, AB</p>
            <p className="text-[#D88A32] font-semibold pt-2">24/7 Support: +1 (800) 555-TITAN</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
