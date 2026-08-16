import { useState } from "react";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialConfig?: string;
}

export function QuoteModal({ isOpen, onClose, initialConfig }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    product: initialConfig || "Custom Fuel Tanker T-800",
    message: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2500);
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl">
      <div className="glass-panel-dark text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 rounded-3xl relative shadow-[0_0_60px_rgba(0,0,0,0.8)] animate-in fade-in zoom-in duration-200">
        <div className="accent-glow-bar absolute top-0 left-0 w-full" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32] uppercase tracking-widest block mb-1">
                ENGINEERING CONSULTATION REQUEST
              </span>
              <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white uppercase">
                Request Formal Equipment Quote
              </h3>
              {initialConfig && (
                <div className="mt-2.5 bg-black/40 border border-white/10 p-2.5 rounded-xl text-xs font-['IBM_Plex_Mono'] text-[#D88A32]">
                  ATTACHED SPECIFICATION: {initialConfig}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-['IBM_Plex_Mono'] text-xs text-slate-400 uppercase block mb-1">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-white/15 text-white p-3 text-sm rounded-xl focus:border-[#D88A32] outline-none"
                  />
                </div>

                <div>
                  <label className="font-['IBM_Plex_Mono'] text-xs text-[#8e9193] uppercase block mb-1">
                    Company / Organization *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Apex Global Logistics"
                    className="w-full bg-black/40 border border-white/15 text-white p-3 text-sm rounded-xl focus:border-[#D88A32] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-['IBM_Plex_Mono'] text-xs text-[#8e9193] uppercase block mb-1">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jdoe@apexlogistics.com"
                    className="w-full bg-black/40 border border-white/15 text-white p-3 text-sm rounded-xl focus:border-[#D88A32] outline-none"
                  />
                </div>

                <div>
                  <label className="font-['IBM_Plex_Mono'] text-xs text-[#8e9193] uppercase block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 019-2831"
                    className="w-full bg-black/40 border border-white/15 text-white p-3 text-sm rounded-xl focus:border-[#D88A32] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#8e9193] uppercase block mb-1">
                  Target Project Requirements / Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify fluid types, delivery timelines, or special delivery site requirements..."
                  className="w-full bg-black/40 border border-white/15 text-white p-3 text-sm rounded-xl focus:border-[#D88A32] outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full glass-button-primary text-black font-['Space_Grotesk'] text-base font-bold uppercase py-4 rounded-xl transition-all cursor-pointer"
                >
                  Submit Engineering Request
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-[#D88A32]/20 border border-[#D88A32] rounded-full flex items-center justify-center mx-auto text-[#D88A32]">
              <span className="material-symbols-outlined text-3xl">verified</span>
            </div>
            <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-white uppercase">
              Specification Received
            </h3>
            <p className="font-['Geist'] text-sm text-slate-300 max-w-md mx-auto">
              Our chief engineering team has received your equipment configuration. An engineer will reach out within 4 business hours with formal CAD drawings and quote docs.
            </p>
            <div className="font-['IBM_Plex_Mono'] text-xs text-[#D88A32]">
              TICKET REF: #TTN-2026-{(Math.random() * 8999 + 1000).toFixed(0)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
