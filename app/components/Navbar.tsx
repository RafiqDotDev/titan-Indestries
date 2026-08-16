import { useState } from "react";
import { Link, NavLink } from "react-router";

interface NavbarProps {
  onOpenQuote: () => void;
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pitchMode, setPitchMode] = useState(false);

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `font-['IBM_Plex_Mono'] text-xs uppercase tracking-widest transition-all py-1 px-3 rounded-full ${
      isActive
        ? pitchMode
          ? "text-cyan-400 bg-cyan-400/15 border border-cyan-400/40 font-semibold shadow-[0_0_15px_rgba(34,211,238,0.3)]"
          : "text-[#D88A32] bg-[#D88A32]/15 border border-[#D88A32]/40 font-semibold shadow-[0_0_15px_rgba(216,138,50,0.2)]"
        : "text-[#c4c7c9] hover:text-white hover:bg-white/5"
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 px-3 sm:px-6 md:px-12 py-3 sm:py-4 transition-all">
      <div className="max-w-7xl mx-auto h-16 flex justify-between items-center glass-panel px-4 sm:px-6 rounded-2xl">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-mono font-bold text-black text-sm sm:text-base rounded-lg group-hover:scale-105 transition-all shadow-md ${
              pitchMode
                ? "bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                : "bg-gradient-to-br from-[#D88A32] to-[#b46919] shadow-[0_0_15px_rgba(216,138,50,0.4)]"
            }`}
          >
            T
          </div>
          <div>
            <span className="font-['Space_Grotesk'] text-base sm:text-lg font-bold tracking-tight text-white block leading-none">
              TITAN INDUSTRIAL
            </span>
            <span
              className={`font-['IBM_Plex_Mono'] text-[8px] sm:text-[9px] tracking-widest uppercase block mt-1 ${
                pitchMode ? "text-cyan-400" : "text-[#D88A32]"
              }`}
            >
              {pitchMode ? "Executive Pitch Mode" : "Tactical HUD Mode"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex gap-2 items-center bg-black/30 p-1.5 rounded-full border border-white/10">
          <NavLink to="/solutions" className={navItemClass}>
            Solutions
          </NavLink>
          <NavLink to="/rfid-telemetry" className={navItemClass}>
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`w-1.5 h-1.5 rounded-full animate-ping ${
                  pitchMode ? "bg-cyan-400" : "bg-[#D88A32]"
                }`}
              />
              RFID Telemetry
            </span>
          </NavLink>
          <NavLink to="/capabilities" className={navItemClass}>
            Capabilities
          </NavLink>
          <NavLink to="/configurator" className={navItemClass}>
            Configurator
          </NavLink>
        </div>

        {/* Pitch Mode Toggle & CTA Button */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={() => setPitchMode(!pitchMode)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-['IBM_Plex_Mono'] text-[10px] font-bold uppercase transition-all border cursor-pointer ${
              pitchMode
                ? "bg-cyan-400/20 text-cyan-400 border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.3)]"
                : "bg-white/5 text-slate-300 border-white/10 hover:border-white/30"
            }`}
            title="Toggle Executive Pitch Mode"
          >
            <span className="material-symbols-outlined text-sm">
              {pitchMode ? "visibility" : "tune"}
            </span>
            <span>{pitchMode ? "Executive" : "Tactical"}</span>
          </button>

          <button
            onClick={onOpenQuote}
            className={`hidden md:inline-flex items-center gap-2 text-black font-['IBM_Plex_Mono'] text-xs font-bold uppercase px-4 sm:px-5 py-2.5 rounded-xl cursor-pointer transition-all ${
              pitchMode
                ? "bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                : "glass-button-primary"
            }`}
          >
            <span className="material-symbols-outlined text-sm">request_quote</span>
            Request Quote
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto glass-panel p-5 sm:p-6 rounded-2xl space-y-3 animate-in fade-in duration-200">
          <div className="flex justify-between items-center pb-2 border-b border-white/10">
            <span className="font-['IBM_Plex_Mono'] text-xs text-slate-400 uppercase">
              Navigation Menu
            </span>
            <button
              onClick={() => setPitchMode(!pitchMode)}
              className="text-[10px] font-['IBM_Plex_Mono'] text-[#D88A32] bg-[#D88A32]/10 border border-[#D88A32]/30 px-2.5 py-1 rounded-full uppercase"
            >
              Mode: {pitchMode ? "Executive" : "Tactical"}
            </button>
          </div>

          <NavLink
            to="/solutions"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-['IBM_Plex_Mono'] text-sm text-white py-2 border-b border-white/10"
          >
            Trailers & Tankers
          </NavLink>
          <NavLink
            to="/rfid-telemetry"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-['IBM_Plex_Mono'] text-sm text-white py-2 border-b border-white/10"
          >
            RFID Telemetry
          </NavLink>
          <NavLink
            to="/capabilities"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-['IBM_Plex_Mono'] text-sm text-white py-2 border-b border-white/10"
          >
            Engineering Capabilities
          </NavLink>
          <NavLink
            to="/configurator"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-['IBM_Plex_Mono'] text-sm text-white py-2 border-b border-white/10"
          >
            Custom Configurator
          </NavLink>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuote();
            }}
            className="w-full mt-4 glass-button-primary text-black font-['IBM_Plex_Mono'] text-xs font-bold uppercase py-3 rounded-xl flex justify-center items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">request_quote</span>
            Request Quote
          </button>
        </div>
      )}
    </nav>
  );
}
